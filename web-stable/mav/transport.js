/* Byte transports for the in-browser MAVLink link. Each returns a uniform
 * object { write(Uint8Array), close(), ondata } where the link sets `ondata` to
 * receive raw incoming bytes. Three transports cover every field scenario:
 *   • WebSerial  — PC over a USB cable / SiK radio (Chrome/Edge desktop)
 *   • WebUSB     — Android over USB-OTG (Chrome) where WebSerial isn't available
 *   • WebSocket  — SITL / a TCP↔WS bridge (browsers can't open raw TCP/UDP)
 * All work offline (no server) once the page is loaded.
 */
(function (root) {
  "use strict";

  // ---- WebSocket (SITL via a tcp<->ws bridge; also any ws telemetry relay) ----
  async function openWebSocket(url) {
    const ws = new WebSocket(url);
    ws.binaryType = "arraybuffer";
    const t = {
      ondata: null,
      write(bytes) { if (ws.readyState === 1) ws.send(bytes); },
      close() { try { ws.close(); } catch (e) {} },
    };
    ws.onmessage = (ev) => { if (t.ondata) t.ondata(new Uint8Array(ev.data)); };
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = () => reject(new Error("Не вдалося відкрити WebSocket " + url));
    });
    return t;
  }

  // ---- Popup relay (web on GitHub Pages -> local UDP bridge) ----
  // Chrome blocks a public page from reaching 127.0.0.1, but not from opening it as a
  // popup: relay.html served by scripts/udp_ws_bridge.py holds the WebSocket and
  // passes bytes through postMessage. Must be called inside the click (popup blocker).
  let relayWin = null, relayOrigin = null;
  // A relay window left open by an earlier page load (or connect) announces itself every
  // second; reusing it means no new tab/window and no jump to it.
  function findRelay(origins, ms) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => { window.removeEventListener("message", onHere); resolve(null); }, ms);
      function onHere(ev) {
        if (!origins.includes(ev.origin) || !ev.data || ev.data.fmp !== "here") return;
        clearTimeout(timer); window.removeEventListener("message", onHere); resolve({ win: ev.source, origin: ev.origin });
      }
      window.addEventListener("message", onHere);
    });
  }
  // hello -> ready from the relay page in `w` (served from `origin`), or reject after `ms`.
  function relayHandshake(w, origin, ms, label) {
    return new Promise((resolve, reject) => {
      const send = () => { try { w.postMessage({ fmp: "hello" }, origin); } catch (e) {} };
      const hello = setInterval(send, 300); send();
      const timer = setTimeout(() => { done(); reject(new Error("Міст не відповів (вікно " + label + ").")); }, ms);
      function onReady(ev) { if (ev.origin === origin && ev.source === w && ev.data && ev.data.fmp === "ready") { done(); resolve(); } }
      function done() { clearInterval(hello); clearTimeout(timer); window.removeEventListener("message", onReady); }
      window.addEventListener("message", onReady);
    });
  }
  // pageUrls: one relay page, or candidates tried in order in the SAME window (one popup per
  // click; the opener may navigate it on). msPerTry: how long each candidate gets (one number,
  // or one per candidate).
  // The transport's `url` is the candidate that answered.
  async function openRelay(pageUrls, msPerTry) {
    const urls = [].concat(pageUrls), origins = urls.map((u) => new URL(u).origin);
    const msAt = (i) => [].concat(msPerTry || 8000)[i] || [].concat(msPerTry || 8000)[0];
    let w = null, url = null;
    if (!relayWin || relayWin.closed || !origins.includes(relayOrigin)) {
      const f = await findRelay(origins, 1200);
      if (f) { relayWin = f.win; relayOrigin = f.origin; }
    }
    if (relayWin && !relayWin.closed && origins.includes(relayOrigin)) {
      try { await relayHandshake(relayWin, relayOrigin, msAt(origins.indexOf(relayOrigin)), relayOrigin); w = relayWin; url = urls[origins.indexOf(relayOrigin)]; }
      catch (e) {}
    }
    let err = null;
    for (let i = 0; !w && i < urls.length; i++) {
      if (!relayWin || relayWin.closed) {
        // Small, in the bottom-right corner; FMP takes the focus back once the link is up.
        const left = (screen.availLeft || 0) + screen.availWidth - 340, top = (screen.availTop || 0) + screen.availHeight - 150;
        relayWin = window.open(urls[i], "fmp-udp-relay", "popup,width=320,height=110,left=" + left + ",top=" + top);
        if (!relayWin) throw Object.assign(new Error("Браузер заблокував вікно моста — дозволь спливні вікна для цього сайту."), { code: "popup-blocked" });
      } else relayWin.location.href = urls[i];
      relayOrigin = origins[i];
      try { await relayHandshake(relayWin, origins[i], msAt(i), urls[i]); w = relayWin; url = urls[i]; }
      catch (e) { err = e; }
    }
    if (!w) throw (urls.length > 1 ? new Error("Міст не відповів (вікно " + urls.join(", ") + ").") : err);
    const origin = relayOrigin;
    const t = {
      url,
      ondata: null,
      write(bytes) { if (!w.closed) w.postMessage({ fmp: "tx", data: bytes }, origin); },
      close() { window.removeEventListener("message", onMsg); },   // the window stays for the next connect
    };
    function onMsg(ev) {
      if (ev.origin !== origin || ev.source !== w || !ev.data) return;
      if (ev.data.fmp === "rx" && t.ondata) t.ondata(new Uint8Array(ev.data.data));
    }
    window.addEventListener("message", onMsg);
    try { window.focus(); } catch (e) {}
    return t;
  }

  // ---- WebSerial (PC: USB cable / SiK radio) ----
  // Mirrors how Betaflight/ESC Configurator do it: getPorts() lists ports the
  // user already granted, and a SEPARATE requestPort() click (pure user gesture,
  // no filters → shows ALL serial devices) grants a new one. Connecting then just
  // opens an already-granted SerialPort. This is far more reliable than calling
  // requestPort() at connect time (the gesture is easy to lose / the popup easy
  // to miss → "doesn't see the controller").
  function serialSupported() { return typeof navigator !== "undefined" && !!navigator.serial; }
  async function serialRequestPort() {
    if (!navigator.serial) throw new Error("Web Serial недоступний (потрібен Chrome/Edge на ПК).");
    return navigator.serial.requestPort({});   // {} = no vendor filter → list every serial device
  }
  async function serialGetPorts() {
    if (!navigator.serial) return [];
    try { return await navigator.serial.getPorts(); } catch (e) { return []; }
  }
  // Open an ALREADY-GRANTED SerialPort (from serialRequestPort/serialGetPorts).
  async function openSerial(port, baud) {
    if (!port) throw new Error("USB-порт не вибрано.");
    await port.open({ baudRate: baud || 115200, bufferSize: 8192 });
    const writer = port.writable.getWriter();
    const t = {
      ondata: null,
      _closed: false,
      _reader: null,
      write(bytes) { writer.write(bytes).catch(() => {}); },
      async close() {
        this._closed = true;
        try { await this._reader.cancel(); } catch (e) {}
        try { writer.releaseLock(); } catch (e) {}
        try { await port.close(); } catch (e) {}
      },
    };
    (async () => {
      const reader = port.readable.getReader();
      t._reader = reader;
      try {
        while (!t._closed) {
          const { value, done } = await reader.read();
          if (done) break;
          if (value && t.ondata) t.ondata(value);
        }
      } catch (e) { /* cancelled / unplugged */ }
    })();
    return t;
  }

  // ---- WebUSB (Android USB-OTG to the FC / radio) ----
  // Best-effort USB-serial over WebUSB: claim the first interface that has a bulk
  // IN + bulk OUT endpoint (CDC-ACM data iface or a vendor serial chip), set the
  // CDC line state, and pump transfers. Needs on-device validation per FC.
  async function openWebUSB() {
    if (!navigator.usb) throw new Error("WebUSB недоступний (потрібен Chrome на Android).");
    const dev = await navigator.usb.requestDevice({ filters: [] });
    await dev.open();
    if (dev.configuration === null) await dev.selectConfiguration(1);

    let ifaceNum = null, epIn = null, epOut = null;
    for (const iface of dev.configuration.interfaces) {
      const alt = iface.alternate;
      let bin = null, bout = null;
      for (const ep of alt.endpoints) {
        if (ep.type === "bulk" && ep.direction === "in") bin = ep.endpointNumber;
        if (ep.type === "bulk" && ep.direction === "out") bout = ep.endpointNumber;
      }
      if (bin !== null && bout !== null) { ifaceNum = iface.interfaceNumber; epIn = bin; epOut = bout; break; }
    }
    if (ifaceNum === null) { try { await dev.close(); } catch (e) {} throw new Error("Не знайдено USB-serial інтерфейсу на пристрої."); }
    await dev.claimInterface(ifaceNum);
    // CDC SET_CONTROL_LINE_STATE (DTR|RTS) — harmless on most serial chips.
    try {
      await dev.controlTransferOut({ requestType: "class", recipient: "interface", request: 0x22, value: 0x03, index: ifaceNum });
    } catch (e) {}

    const t = {
      ondata: null,
      _closed: false,
      write(bytes) { dev.transferOut(epOut, bytes).catch(() => {}); },
      async close() {
        this._closed = true;
        try { await dev.releaseInterface(ifaceNum); } catch (e) {}
        try { await dev.close(); } catch (e) {}
      },
    };
    (async () => {
      while (!t._closed) {
        try {
          const r = await dev.transferIn(epIn, 64);
          if (r.data && r.data.byteLength && t.ondata) t.ondata(new Uint8Array(r.data.buffer));
        } catch (e) { break; }
      }
    })();
    return t;
  }

  // ---- Android native bridge (window.AndroidSerial) ----
  // The native APK shell exposes a usb-serial-for-android bridge that DOES reach
  // CDC-ACM flight controllers (STM32 VCP / Pixhawk) and FTDI/CP210x/CH340/PL2303
  // — which the browser cannot on Android. Bytes cross the bridge base64-encoded.
  function _b64enc(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  function _b64dec(b64) {
    const s = atob(b64);
    const u = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    return u;
  }
  async function openAndroidSerial(deviceId, baud) {
    const A = window.AndroidSerial;
    if (!A) throw new Error("AndroidSerial недоступний.");
    const t = {
      ondata: null,
      _closed: false,
      write(bytes) { if (!this._closed) { try { A.write(_b64enc(bytes)); } catch (e) {} } },
      close() {
        this._closed = true;
        try { A.close(); } catch (e) {}
        if (window.__androidSerialData === onData) window.__androidSerialData = null;
      },
    };
    const onData = (b64) => { if (t.ondata && !t._closed) { try { t.ondata(_b64dec(b64)); } catch (e) {} } };
    window.__androidSerialData = onData;
    const id = parseInt(deviceId, 10);
    await new Promise((resolve, reject) => {
      let done = false;
      const finish = (fn, arg) => { if (done) return; done = true; window.__androidSerialEvent = null; clearTimeout(to); fn(arg); };
      const to = setTimeout(() => finish(reject, new Error("Тайм-аут підключення USB (немає дозволу або порт зайнятий?).")), 25000);
      window.__androidSerialEvent = (type, ok, detail) => {
        if (type === "open") finish(ok ? resolve : reject, ok ? undefined : new Error(detail || "Не вдалося відкрити USB-порт."));
      };
      let r;
      try { r = A.connect(isNaN(id) ? -1 : id, baud | 0); } catch (e) { return finish(reject, e); }
      try { const j = JSON.parse(r); if (j && j.ok === false) finish(reject, new Error(j.error || "USB-порт недоступний.")); } catch (e) {}
    });
    return t;
  }

  // ---- Android native UDP (window.AndroidUdp) ----
  // For MAVLink-over-WiFi (an ExpressLRS TX Backpack forwards MAVLink on UDP
  // 14550). Browsers can't open raw UDP, so the native APK does it; the phone
  // joins the backpack's WiFi and becomes a wireless GCS over ELRS.
  async function openAndroidUdp(port) {
    const A = window.AndroidUdp;
    if (!A) throw new Error("AndroidUdp недоступний (потрібен APK).");
    const t = {
      ondata: null,
      _closed: false,
      write(bytes) { if (!this._closed) { try { A.write(_b64enc(bytes)); } catch (e) {} } },
      close() {
        this._closed = true;
        try { A.close(); } catch (e) {}
        if (window.__androidUdpData === onData) window.__androidUdpData = null;
      },
    };
    const onData = (b64) => { if (t.ondata && !t._closed) { try { t.ondata(_b64dec(b64)); } catch (e) {} } };
    window.__androidUdpData = onData;
    await new Promise((resolve, reject) => {
      let done = false;
      const finish = (fn, arg) => { if (done) return; done = true; window.__androidUdpEvent = null; clearTimeout(to); fn(arg); };
      const to = setTimeout(() => finish(reject, new Error("Не вдалося відкрити UDP-порт.")), 8000);
      window.__androidUdpEvent = (type, ok, detail) => {
        if (type === "open") finish(ok ? resolve : reject, ok ? undefined : new Error(detail || "UDP помилка."));
      };
      let r;
      try { r = A.open(port | 0); } catch (e) { return finish(reject, e); }
      try { const j = JSON.parse(r); if (j && j.ok === false) finish(reject, new Error(j.error || "UDP недоступний.")); } catch (e) {}
    });
    return t;
  }

  // ---- Android native Bluetooth LE (window.AndroidBle) ----
  // A SpeedyBee-style FC (or any NUS/HM-10 BLE-UART module) bridges an FC UART to
  // BLE GATT. Web Bluetooth doesn't exist in the Android WebView, so the native
  // shell scans/connects and shovels raw MAVLink bytes across, base64-encoded —
  // same contract as AndroidUdp. Scanning is driven from app.js (AndroidBle.startScan
  // + window.__androidBleScan); this factory only opens a picked device.
  async function openAndroidBle(addr) {
    const A = window.AndroidBle;
    if (!A) throw new Error("AndroidBle недоступний (потрібен APK).");
    const t = {
      ondata: null,
      _closed: false,
      write(bytes) { if (!this._closed) { try { A.write(_b64enc(bytes)); } catch (e) {} } },
      close() {
        this._closed = true;
        try { A.close(); } catch (e) {}
        if (window.__androidBleData === onData) window.__androidBleData = null;
      },
    };
    const onData = (b64) => { if (t.ondata && !t._closed) { try { t.ondata(_b64dec(b64)); } catch (e) {} } };
    window.__androidBleData = onData;
    await new Promise((resolve, reject) => {
      let done = false;
      const finish = (fn, arg) => { if (done) return; done = true; window.__androidBleEvent = null; clearTimeout(to); fn(arg); };
      // BLE connect + MTU + discovery + retries is slower than a UDP bind — give it 20 s.
      const to = setTimeout(() => finish(reject, new Error("Тайм-аут BLE-підключення. Дрон увімкнений і поруч?")), 20000);
      window.__androidBleEvent = (type, ok, detail) => {
        if (type === "open") finish(ok ? resolve : reject, ok ? undefined : new Error(detail || "BLE помилка."));
      };
      let r;
      try { r = A.connect(String(addr || "")); } catch (e) { return finish(reject, e); }
      try { const j = JSON.parse(r); if (j && j.ok === false) finish(reject, new Error(j.error || "BLE недоступний.")); } catch (e) {}
    });
    return t;
  }

  // ---- iOS native UDP (window.webkit.messageHandlers.fmpUdp) ----
  // Same job as openAndroidUdp, for the native iOS shell (ios/). iOS Safari has no
  // WebSerial/WebUSB/raw-UDP, so the WKWebView host opens the UDP socket and bridges
  // bytes: JS→native via postMessage({op}), native→JS via window.__iosUdp* globals.
  async function openIosUdp(port) {
    const H = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.fmpUdp;
    if (!H) throw new Error("iOS UDP-міст недоступний (потрібен застосунок iOS).");
    const t = {
      ondata: null,
      _closed: false,
      write(bytes) { if (!this._closed) { try { H.postMessage({ op: "write", data: _b64enc(bytes) }); } catch (e) {} } },
      close() {
        this._closed = true;
        try { H.postMessage({ op: "close" }); } catch (e) {}
        if (window.__iosUdpData === onData) window.__iosUdpData = null;
      },
    };
    const onData = (b64) => { if (t.ondata && !t._closed) { try { t.ondata(_b64dec(b64)); } catch (e) {} } };
    window.__iosUdpData = onData;
    await new Promise((resolve, reject) => {
      let done = false;
      const finish = (fn, arg) => { if (done) return; done = true; window.__iosUdpEvent = null; clearTimeout(to); fn(arg); };
      const to = setTimeout(() => finish(reject, new Error("Не вдалося відкрити UDP-порт (iOS).")), 8000);
      window.__iosUdpEvent = (type, ok, detail) => {
        if (type === "open") finish(ok ? resolve : reject, ok ? undefined : new Error(detail || "UDP помилка (iOS)."));
      };
      try { H.postMessage({ op: "open", port: port | 0 }); } catch (e) { return finish(reject, e); }
    });
    return t;
  }

  root.MAV_TRANSPORT = {
    openWebSocket, openRelay, openSerial, openWebUSB, openAndroidSerial, openAndroidUdp, openAndroidBle, openIosUdp,
    serialSupported, serialRequestPort, serialGetPorts,
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
