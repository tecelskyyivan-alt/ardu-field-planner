/* Headless regression for the BROWSER/ANDROID MAVLink path (web/mav/link.js)
 * against a fake ArduPilot vehicle over an in-process loopback. The Python link is
 * covered by test_mavlink.py; this guards the JS port the phone/PWA actually use.
 *
 * Run:  node test_jsmav.mjs        (needs Node 18+; no browser, no hardware)
 *
 * Covers the field-reported failures over an ELRS link:
 *   • mission upload over a SLOW link must not time out mid-transfer (progress timeout)
 *   • a dropped first MISSION_COUNT recovers (re-announce)
 *   • a HIGH-LATENCY first response must NOT trigger a COUNT spam that resets the
 *     vehicle's mission receiver (the v1.8 regression: 1 s resend reset the upload)
 *   • telemetry streams self-heal: GPS/position only arrive after the GCS keeps
 *     re-requesting SET_MESSAGE_INTERVAL — proving "? · ? sat" is fixed.
 */
import fs from "fs";
import vm from "vm";
import { fileURLToPath } from "url";
import path from "path";

const MAVDIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "web-stable", "mav");
vm.runInThisContext(fs.readFileSync(path.join(MAVDIR, "mavlink.js"), "utf8"));
vm.runInThisContext(fs.readFileSync(path.join(MAVDIR, "link.js"), "utf8"));
const { MAVLINK, MAV_LINK } = globalThis;
MAVLINK.setSpecs(JSON.parse(fs.readFileSync(path.join(MAVDIR, "specs.json"), "utf8")));

let failed = 0;
const check = (name, cond) => { console.log((cond ? "  OK  " : " FAIL ") + name); if (!cond) failed++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TARGET_LOST_WAIT = 5600;   // link.js TARGET_LOST_MS (5 s) + its 0.5 s age timer

// Fake vehicle over a loopback transport.
//   opts.itemDelay        ms before answering each item request (slow RF link)
//   opts.dropFirstCount   ignore the first MISSION_COUNT (tests re-announce)
//   opts.firstReqDelay    ms to delay the FIRST request after a COUNT (high latency)
//   opts.streamsOnRequest only stream GPS/position AFTER a SET_MESSAGE_INTERVAL(511)
function makeVehicle(opts = {}) {
  const veh = MAVLINK.createParser();
  let n = 0, streamReqSeen = 0;
  const t = { ondata: null, close() {}, _countSeen: 0, _streaming: !opts.streamsOnRequest };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  const reqInt = (seq) => send("MISSION_REQUEST_INT", { target_system: 255, target_component: 0, seq, mission_type: 0 });
  const ack = () => send("MISSION_ACK", { target_system: 255, target_component: 0, type: 0, mission_type: 0 });
  t.write = (bytes) => {
    for (const m of veh.push(bytes)) {
      if (m.name === "MISSION_COUNT") {
        t._countSeen++;
        if (opts.dropFirstCount && t._countSeen === 1) continue;
        n = m.fields.count;
        const first = () => reqInt(0);
        if (opts.firstReqDelay) setTimeout(first, opts.firstReqDelay); else first();
      } else if (m.name === "MISSION_ITEM_INT") {
        const seq = m.fields.seq;
        const next = () => { if (seq + 1 < n) reqInt(seq + 1); else ack(); };
        opts.itemDelay ? setTimeout(next, opts.itemDelay) : next();
      } else if (m.name === "COMMAND_LONG" && m.fields.command === 511) {
        // SET_MESSAGE_INTERVAL for GPS/position → start streaming telemetry.
        // Key on msg 33 only = one trigger per request BURST (a burst sends 511 for
        // several ids). dropFirstStreamReq simulates the first burst lost on RF — only
        // a re-request makes telemetry flow (proves the self-heal loop, not one-shot).
        if (m.fields.param1 === 33) {
          streamReqSeen++;
          if (!opts.dropFirstStreamReq || streamReqSeen > 1) t._streaming = true;
        }
      }
    }
  };
  // Always heartbeat (so connect resolves). Stream GPS only when enabled.
  const hb = setInterval(() => {
    send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: 0, custom_mode: 4, system_status: 3, mavlink_version: 3 });
    if (t._streaming) {
      send("GPS_RAW_INT", { fix_type: 3, satellites_visible: 11, lat: 494900000, lon: 240100000 });
      send("GLOBAL_POSITION_INT", { lat: 494900000, lon: 240100000, relative_alt: 0, hdg: 27000 });
    }
  }, 200);
  t._stopHb = () => clearInterval(hb);
  return t;
}

// Fake vehicle that STORES a mission and serves it for download/verify.
//   stored: [{seq,command,frame,x,y,z}] — x,y are int32 1e-7°, z is metres.
//   opts.legacyOnly: answer ONLY MISSION_REQUEST (ignore MISSION_REQUEST_INT) — INAV / bridge dialect
//   opts.itemDelay:  ms before answering each item request (slow RF link)
function makeMissionVehicle(stored, opts = {}) {
  const veh = MAVLINK.createParser();
  const t = { ondata: null, close() {} };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  const sendItem = (seq) => {
    const it = stored[seq]; if (!it) return;
    send("MISSION_ITEM_INT", { target_system: 255, target_component: 0, seq, frame: it.frame, command: it.command,
      current: 0, autocontinue: 1, param1: 0, param2: 0, param3: 0, param4: 0, x: it.x, y: it.y, z: it.z, mission_type: 0 });
  };
  t.write = (bytes) => {
    for (const m of veh.push(bytes)) {
      if (m.name === "MISSION_REQUEST_LIST") {
        const c = () => send("MISSION_COUNT", { target_system: 255, target_component: 0, count: stored.length, mission_type: 0 });
        opts.countDelay ? setTimeout(c, opts.countDelay) : c();   // slow list phase (late COUNT)
      } else if (m.name === "MISSION_REQUEST_INT") {
        if (opts.legacyOnly) continue;            // legacy-only приймач не має _INT-хендлера
        const seq = m.fields.seq; opts.itemDelay ? setTimeout(() => sendItem(seq), opts.itemDelay) : sendItem(seq);
      } else if (m.name === "MISSION_REQUEST") {
        const seq = m.fields.seq; opts.itemDelay ? setTimeout(() => sendItem(seq), opts.itemDelay) : sendItem(seq);
      }
    }
  };
  const hb = setInterval(() => send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: 0, custom_mode: 4, system_status: 3, mavlink_version: 3 }), 200);
  t._stopHb = () => clearInterval(hb);
  return t;
}
// Convert built (lat/lon/alt) items → stored MISSION_ITEM_INT field objects.
const toStored = (exp) => exp.map((e) => ({ seq: e.seq, command: e.command, frame: e.frame, x: Math.round(e.lat * 1e7), y: Math.round(e.lon * 1e7), z: e.alt }));

const wps = Array.from({ length: 60 }, (_, i) => [49.49 + i * 1e-4, 24.0 + i * 1e-4]);
const items = MAV_LINK.buildMissionItems([49.49, 24.0, 0], 30, wps, 30, true, 7);

async function upload(label, opts) {
  const t = makeVehicle(opts);
  const link = new MAV_LINK.MavLink();
  const c = await link.connect(t);
  check(`[${label}] connect ok`, c.ok === true);
  const up = await link.uploadMission(items);
  check(`[${label}] upload ok`, up.ok === true);
  check(`[${label}] correct count (${items.length})`, up.count === items.length);
  link.disconnect(); t._stopHb();
  return { t, up };
}

console.log("== happy path ==");
await upload("fast", {});

console.log("\n== slow link (80 ms/item) must not time out mid-transfer ==");
await upload("slow", { itemDelay: 80 });

console.log("\n== first MISSION_COUNT dropped -> re-announce, upload completes ==");
await upload("retransmit", { dropFirstCount: true });

console.log("\n== HIGH LATENCY (first response after 2.5 s) must NOT spam/reset COUNT ==");
{
  const { t } = await upload("high-latency", { firstReqDelay: 2500 });
  check("[high-latency] vehicle got exactly ONE COUNT (no reset spam)", t._countSeen === 1);
}

console.log("\n== telemetry self-heals: 1st stream request dropped, RE-request makes GPS flow ==");
{
  const t = makeVehicle({ streamsOnRequest: true, dropFirstStreamReq: true });
  const link = new MAV_LINK.MavLink();
  const logs = [];
  link.onLog = (s) => logs.push(s);          // capture the diagnostic log
  const c = await link.connect(t);
  check("[streams] connect ok", c.ok === true);
  check("[streams] no GPS after the first (dropped) request", link.status().fix_type == null);
  let got = false;
  for (let i = 0; i < 60 && !got; i++) { await sleep(100); const s = link.status(); if (s.fix_type != null && s.sats != null && s.lat != null) got = true; }
  const s = link.status();
  check("[streams] GPS/position arrived after the GCS re-requested streams", got);
  check("[streams] fix_type parsed (3)", s.fix_type === 3);
  check("[streams] sats parsed (11)", s.sats === 11);
  // diagnostic log + stats (for the "analyze errors" export)
  check("[log] recorded the stream re-request", logs.some((l) => l.includes("requesting telemetry streams")));
  check("[log] recorded telemetry start", logs.some((l) => l.includes("telemetry streaming")));
  check("[log] recorded the autopilot heartbeat source", logs.some((l) => l.includes("heartbeat src") && l.includes("autopilot")));
  const st = link.getStats();
  check("[log] getStats counts received messages", st.msgCounts.HEARTBEAT > 0 && st.msgCounts.GPS_RAW_INT > 0);
  link.disconnect(); t._stopHb();
}

console.log("\n== readback dialect: unknown autopilot must use legacy MISSION_REQUEST ==");
{
  const exp = MAV_LINK.buildMissionItems([49.49, 24.0, 0], 30, wps, 30, true, 7);
  const t = makeMissionVehicle(toStored(exp), { legacyOnly: true });   // vehicle only answers legacy REQUEST
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  t._stopHb();                        // stop heartbeats so the override below survives
  link._tlm.autopilot = null;         // simulate a bridge that forwards but never revealed the autopilot
  const dl = await link.downloadMission(3000);
  check("[dialect] download completed over legacy-only link", dl.ok === true);
  check("[dialect] read back all items", dl.ok && dl.count === exp.length);
  link.disconnect();
}

console.log("\n== mismatch message carries a metre delta (cos-lat scaled) ==");
{
  const exp = MAV_LINK.buildMissionItems([49.49, 24.0, 0], 30, wps, 30, true, 7);
  const stored = toStored(exp);
  // shift ONE real waypoint east by ~5.5 m (500 units of 1e-7° lon) — well past the 1.1 m gate
  const wpIdx = stored.findIndex((s) => s.command === 16 && s.seq !== 0);
  stored[wpIdx].y += 500;
  const t = makeMissionVehicle(stored, {});
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  const v = await link.verifyMission(exp, 4000);
  check("[metres] verdict is a real mismatch", v.ok === true && v.verified === false);
  const line = (v.mismatches || []).find((s) => s.includes("координати"));
  check("[metres] coord mismatch names a metre delta", !!line && /~\d+(\.\d+)?\s*м/.test(line));
  link.disconnect(); t._stopHb();
}

console.log("\n== verify has its own short cap → VERIFY-INCOMPLETE, not a 10-min hang ==");
{
  const wpsC = Array.from({ length: 24 }, (_, i) => [49.49 + i * 1e-4, 24.0 + i * 1e-4]);
  const exp = MAV_LINK.buildMissionItems([49.49, 24.0, 0], 30, wpsC, 30, true, 7);
  // Items trickle IN-progress (150 ms < the 700 ms stall window, so the stall never fires),
  // but the full read-back would take ~4 s — the cap must cut it WHILE progress is happening,
  // proving it's the hard cap, not the stall window. Without the cap: runs to completion → ok:true.
  const t = makeMissionVehicle(toStored(exp), { itemDelay: 150 });
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  const t0 = Date.now();
  const v = await link.verifyMission(exp, 700);                       // 700 ms cap for the test
  const dtMs = Date.now() - t0;
  check("[cap] verify returned incomplete (ok:false)", v.ok === false && v.verified === false);
  check("[cap] verify honoured the cap (< 2 s, not the full trickle)", dtMs < 2000);
  link.disconnect(); t._stopHb();
}

console.log("\n== verify cap bounds the WHOLE call (list retries + items), not each phase ==");
{
  const exp = MAV_LINK.buildMissionItems([49.49, 24.0, 0], 30, wps, 30, true, 7);
  // COUNT arrives late (list phase eats ~500 ms), THEN items trickle and never finish in time.
  // A per-phase cap would allow ~500 ms (list) + ~700 ms (items) ≈ 1.2 s; a whole-call cap ≈ 700 ms.
  const t = makeMissionVehicle(toStored(exp), { countDelay: 500, itemDelay: 150 });
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  const t0 = Date.now();
  const v = await link.verifyMission(exp, 700);      // 700 ms cap for the WHOLE call
  const dtMs = Date.now() - t0;
  check("[cap-whole] verify returned incomplete", v.ok === false);
  check("[cap-whole] bounded by the whole-call cap (< 1.1 s, not additive ~1.2 s)", dtMs < 1100);
  link.disconnect(); t._stopHb();
}

console.log("\n== GPS-denied: EKF origin read only when asked (origin_watch), via REQUEST_MESSAGE 49 ==");
for (const watch of [false, true]) {
  const veh = MAVLINK.createParser();
  let asked = 0;
  const t = { ondata: null, close() {} };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  t.write = (bytes) => {
    for (const m of veh.push(bytes)) {
      if (m.name === "COMMAND_LONG" && m.fields.command === 512 && m.fields.param1 === 49) {
        asked++;
        send("GPS_GLOBAL_ORIGIN", { latitude: 495275000, longitude: 240040000, altitude: 365000 });
      }
    }
  };
  const hb = setInterval(() => send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: 0, custom_mode: 4, system_status: 3, mavlink_version: 3 }), 100);
  const link = new MAV_LINK.MavLink();
  link.origin_watch = watch;
  await link.connect(t);
  await sleep(600);
  const st = link.status();
  if (watch) {
    check("[origin] asked once, not every heartbeat (8 s throttle)", asked === 1);
    check("[origin] GPS_GLOBAL_ORIGIN parsed to degrees", st.origin_lat === 49.5275 && st.origin_lon === 24.004);
  } else {
    check("[origin] not asked without origin_watch (narrow ELRS link)", asked === 0 && st.origin_lat == null);
  }
  link.disconnect(); clearInterval(hb);
}

console.log("\n== the FC's unique number (AUTOPILOT_VERSION uid2): whose flights the battery rate is ==");
for (const autopilot of [3, 0]) {
  const veh = MAVLINK.createParser();
  let asked = 0, boot = 100000, uid2 = [0x3a, 0, 0x2b, ...Array(9).fill(7), ...Array(6).fill(0)];
  const t = { ondata: null, close() {} };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  t.write = (bytes) => {
    for (const m of veh.push(bytes))
      if (m.name === "COMMAND_LONG" && m.fields.command === 512 && m.fields.param1 === 148) { asked++; send("AUTOPILOT_VERSION", { uid2 }); }
  };
  const hb = setInterval(() => {
    send("HEARTBEAT", { type: 2, autopilot, base_mode: 0, custom_mode: 4, system_status: 3, mavlink_version: 3 });
    send("GLOBAL_POSITION_INT", { time_boot_ms: boot += 100, lat: 494900000, lon: 240100000, relative_alt: 0, hdg: 0 });
  }, 100);
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  await sleep(500);
  if (autopilot === 3) {
    check("[uid] asked once, read as hex", asked === 1 && link.status().fc_uid === "3a002b" + "07".repeat(9) + "00".repeat(6));
    uid2 = [1, ...Array(17).fill(0)]; boot = 0; link._lastUidReq = 0;
    await sleep(500);
    check("[uid] another drone after a power-up: asked again", asked === 2 && link.status().fc_uid === "01" + "00".repeat(17));
  } else check("[uid] INAV is not asked", asked === 0 && link.status().fc_uid === null);
  link.disconnect(); clearInterval(hb);
}

console.log("\n== GPS-denied: setOrigin writes home, read-back is the verdict ==");
for (const held of [null, [495300000, 240100000]]) {
  const veh = MAVLINK.createParser();
  let origin = held;
  const t = { ondata: null, close() {} };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  t.write = (bytes) => {
    for (const m of veh.push(bytes)) {
      if (m.name === "SET_GPS_GLOBAL_ORIGIN" && origin === null) origin = [m.fields.latitude, m.fields.longitude];
      if (m.name === "COMMAND_LONG" && m.fields.command === 512 && m.fields.param1 === 49 && origin)
        send("GPS_GLOBAL_ORIGIN", { latitude: origin[0], longitude: origin[1], altitude: 0 });
    }
  };
  const hb = setInterval(() => send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: 0, custom_mode: 4, system_status: 3, mavlink_version: 3 }), 100);
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  await sleep(300);
  const r = await link.setOrigin(49.5275, 24.004, 365);
  if (!held) check("[setOrigin] FC without an origin takes home -> ok", r.ok === true && link.status().origin_lat === 49.5275);
  else check("[setOrigin] FC holding another origin -> ok false + where", r.ok === false && r.held[0] === 49.53 && r.held[1] === 24.01);
  link.disconnect(); clearInterval(hb);
}

console.log("\n== GPS-denied (VIO) profile: same layout as backend/mission.py, verifies (#54) ==");
{
  const two = [[49.501, 24.0], [49.502, 24.0]];
  const v = MAV_LINK.buildMissionItems([49.5275, 24.004, 0], 30, two, 30, true, 12, { vio: true });
  check("[vio] commands = home, TAKEOFF, LOITER 5, LOITER 105 m, SPEED, legs, WP home, LOITER 25, LAND (= test_vio_home_upload.py)",
    JSON.stringify(v.map((i) => i.command)) === JSON.stringify([16, 22, 19, 19, 178, 16, 16, 16, 19, 21]));
  check("[vio] holds 5 / 25 s, LAND on home", v[2].p1 === 5 && v[8].p1 === 25 && v[9].lat === 49.5275 && v[9].lon === 24.004);
  check("[vio] up over home to 105 m (home keys to 100 m, Ivan 05.11), then on to the first leg at the mission height, descending in motion (Ivan 16.11)",
    v[3].alt === 105 && v[3].p1 === 3 && v[3].frame === 3 && v[3].lat === 49.5275 && v[3].lon === 24.004 &&
    v[4].command === 178 && v[5].command === 16 && v[5].alt === 30 && v[5].lat === 49.501 &&
    v.filter((i) => i.command === 19).length === 3);   // hold 5 s, 105 m, hold 25 s: no hover back over home
  const tv = MAV_LINK.buildMissionItems([49.5275, 24.004, 0], 30, two, 30, true, 12, { vio: true, terrain: true });
  check("[vio] terrain: frames 0,3,3,3,3,10,10,10,10,3 (the climb over home stays relative)",
    JSON.stringify(tv.map((i) => i.frame)) === JSON.stringify([0, 3, 3, 3, 3, 10, 10, 10, 10, 3]));
  const sh = MAV_LINK.missionShape(12, true, { vio: true }), sg = MAV_LINK.missionShape(0, true, {});
  check("[vio] missionShape lead/tail = items around the route (VIO 5/3, GPS no speed 2/1)",
    sh.lead === 5 && sh.tail === 3 && v.length === sh.lead + two.length + sh.tail && sg.lead === 2 && sg.tail === 1);
  // Ivan 07.11: no climb to 105 m when the forecast at the end is <= 40 m — the layout of 2.5.104, and the lead with it
  const nc = MAV_LINK.buildMissionItems([49.5275, 24.004, 0], 30, two, 30, true, 12, { vio: true, climb: false });
  const shn = MAV_LINK.missionShape(12, true, { vio: true, climb: false });
  check("[vio] climb: false -> home, TAKEOFF, LOITER 5, SPEED, legs, WP home, LOITER 25, LAND; lead 4 = its items",
    JSON.stringify(nc.map((i) => i.command)) === JSON.stringify([16, 22, 19, 178, 16, 16, 16, 19, 21]) &&
    !nc.some((i) => i.alt === 105) && shn.lead === 4 && nc.length === shn.lead + two.length + shn.tail);
  check("[vio] climb: true or left out -> the climb (the safe side)",
    JSON.stringify(MAV_LINK.buildMissionItems([49.5275, 24.004, 0], 30, two, 30, true, 12, { vio: true, climb: true })
      .map((i) => [i.command, i.alt])) === JSON.stringify(v.map((i) => [i.command, i.alt])) &&
    MAV_LINK.missionShape(12, true, { vio: true, climb: true }).lead === 5);
  // the FC reports terrain as frame 11 (_INT) — still the same mission
  const stored = toStored(tv).map((e) => (e.frame === 10 ? Object.assign({}, e, { frame: 11 }) : e));
  const t = makeMissionVehicle(stored);
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  const ver = await link.verifyMission(tv, 3000);
  check("[vio] read-back of the terrain mission (frame 11 back) verifies", ver.ok && ver.verified);
  link.disconnect(); t._stopHb();
}

console.log("\n== companion STATUSTEXT (#59) and FC reboot (#58) ==");
{
  check("[vio] families: VIOSUP: / VIOFS: / VIO / MISSION; others null",
    MAV_LINK.vioFamily("VIOSUP: hold 1.2s") === "VIOSUP" && MAV_LINK.vioFamily("VIOFS: LAND") === "VIOFS" &&
    MAV_LINK.vioFamily("VIO ok 101 fps") === "VIO" && MAV_LINK.vioFamily("MISSION MATCH 16") === "MISSION" &&
    MAV_LINK.vioFamily("Mission: 3 WP") === null && MAV_LINK.vioFamily("VIOLET") === null);
  const veh = MAVLINK.createParser();
  const t = { ondata: null, close() {}, write(b) { veh.push(b); } };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  const link = new MAV_LINK.MavLink();
  let boot = 50000;
  const hb = setInterval(() => {
    send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: 0, custom_mode: 4, system_status: 3, mavlink_version: 3 });
    send("GLOBAL_POSITION_INT", { time_boot_ms: boot, lat: 494900000, lon: 240100000, relative_alt: 0, hdg: 27000 });
    boot += 200;
  }, 100);
  await link.connect(t);
  send("STATUSTEXT", { severity: 6, text: "VIOSUP: hold 1.2s" });
  send("STATUSTEXT", { severity: 6, text: "MISSION MATCH 16" });
  await sleep(300);
  const s1 = link.status();
  check("[vio] STATUSTEXT kept per family", s1.vio_msgs.VIOSUP && s1.vio_msgs.VIOSUP.text === "VIOSUP: hold 1.2s" &&
    s1.vio_msgs.MISSION.text === "MISSION MATCH 16");
  check("[reboot] no reboot while the clock runs forward", s1.boot_count === 0);
  link._tlm.origin_lat = 49.5; link._tlm.origin_lon = 24.0;
  boot = 1200;                                     // FC rebooted
  await sleep(400);
  const s2 = link.status();
  check("[reboot] time_boot_ms back -> boot_count 1, the origin is asked again", s2.boot_count === 1 && s2.origin_lat == null);
  clearInterval(hb); link.disconnect();
}

console.log("\n== crossing fixes counted since arming (field 05.11: seven went by unseen) ==");
{
  const veh = MAVLINK.createParser();
  const t = { ondata: null, close() {}, write(b) { veh.push(b); } };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  const link = new MAV_LINK.MavLink();
  let armed = 0, boot = 50000;
  const hb = setInterval(() => {
    send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: armed, custom_mode: 4, system_status: 3, mavlink_version: 3 });
    send("GLOBAL_POSITION_INT", { time_boot_ms: boot, lat: 494900000, lon: 240100000, relative_alt: 0, hdg: 27000 });
    boot += 200;
  }, 100);
  await link.connect(t);
  await sleep(250);
  armed = 0x80;
  await sleep(250);
  send("STATUSTEXT", { severity: 6, text: "VIO: crossing fix 4.3 m (+1.2 N -4.1 E)" });
  send("STATUSTEXT", { severity: 6, text: "VIO: crossing fix 12.3 m REJECTED > 9.0 m" });
  send("STATUSTEXT", { severity: 6, text: "VIO: crossing fix 7.1 m (-3.0 N +6.4 E)" });
  await sleep(250);
  const c1 = link.status().crossing;
  check("[crossing] two applied, the refused one not counted; last 7.1 m", c1.n === 2 && c1.last_m === 7.1);
  armed = 0;
  await sleep(250);
  check("[crossing] disarming keeps the count for the debrief", link.status().crossing.n === 2);
  armed = 0x80;
  await sleep(250);
  const c2 = link.status().crossing;
  check("[crossing] the next arming starts a new count", c2.n === 0 && c2.last_m === null);
  clearInterval(hb); link.disconnect();
}

console.log("\n== ArduPilot 4.7 over ELRS: plain MISSION_REQUEST, ~1 s round trip, ACK 13 on a stale item ==");
{
  // Field 05.11 (FMP log 12:01, Mac via the backpack): COUNT 17 -> first REQUEST after
  // 1.06 s -> MISSION_ACK 13 after 4 s, upload failed. ArduPilot 4.7 always asks with a
  // plain MISSION_REQUEST (MissionItemProtocol.cpp:370), answers an item whose seq is
  // not the one it asked for with ACK INVALID_SEQUENCE (:272) and KEEPS the transfer,
  // re-asking every 1 s (:406). FMP's 0.8 s re-send of the last item lands as stale on
  // a 1 s round trip; FMP took that ACK as the end.
  const half = 500;                                   // one way; round trip 1 s
  const veh = MAVLINK.createParser();
  let n = 0, expect = 0, lastReq = 0, acks13 = 0, done = false, items = 0;
  const t = { ondata: null, close() {} };
  const send = (name, f) => setTimeout(() => { const b = MAVLINK.encode(name, f, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); }, half);
  const req = () => { lastReq = Date.now(); send("MISSION_REQUEST", { target_system: 255, target_component: 0, seq: expect, mission_type: 0 }); };
  const ackT = (type) => send("MISSION_ACK", { target_system: 255, target_component: 0, type, mission_type: 0 });
  t.write = (bytes) => setTimeout(() => {
    for (const m of veh.push(bytes)) {
      if (m.name === "MISSION_COUNT") { n = m.fields.count; expect = 0; done = false; req(); }
      else if ((m.name === "MISSION_ITEM" || m.name === "MISSION_ITEM_INT") && !done) {
        items++;
        if (m.fields.seq !== expect) { acks13++; ackT(13); continue; }
        expect++;
        if (expect < n) req(); else { done = true; ackT(0); }
      }
    }
  }, half);
  const hb = setInterval(() => {
    send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: 0, custom_mode: 0, system_status: 3, mavlink_version: 3 });
    if (n && !done && Date.now() - lastReq > 1000) req();      // ArduPilot's own re-request
  }, 200);
  const its = MAV_LINK.buildMissionItems([49.49, 24.0, 0], 30, wps.slice(0, 10), 30, true, 7);
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  const up = await link.uploadMission(its, 60000);
  check(`[ap47] upload ok over a 1 s round trip (stale items ACKed 13: ${acks13})`, up.ok === true && done);
  check("[ap47] the vehicle stored every item", expect === its.length);
  clearInterval(hb); link.disconnect();
}

console.log("\n== a STATUSTEXT over 50 characters: MAVLink 2 chunks joined (14.11, the aircraft's FC) ==");
{
  const veh = MAVLINK.createParser();
  const t = { ondata: null, close() {}, write(b) { veh.push(b); } };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  const link = new MAV_LINK.MavLink();
  const hb = setInterval(() => {
    send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: 0, custom_mode: 4, system_status: 3, mavlink_version: 3 });
  }, 100);
  await link.connect(t);
  await sleep(150);
  // exactly as the FC sent it: id 3, chunk 0 of 50 characters, then the tail
  send("STATUSTEXT", { severity: 4, text: "VIOFS: no VISION_POSITION_ESTIMATE flow yet (compa", id: 3, chunk_seq: 0 });
  await sleep(100);
  const mid = link.status();
  check("[chunks] the first chunk alone is not a message yet", !(mid.msg_log || []).some((m) => /compa$/.test(m.text)));
  send("STATUSTEXT", { severity: 4, text: "nion down?)", id: 3, chunk_seq: 1 });
  send("STATUSTEXT", { severity: 6, text: "PreArm: RC not found", id: 0, chunk_seq: 0 });
  await sleep(150);
  const s = link.status(), log = s.msg_log;
  const full = "VIOFS: no VISION_POSITION_ESTIMATE flow yet (companion down?)";
  check("[chunks] joined in the log, severity of the message kept",
    log.length === 2 && log[0].text === full && log[0].sev === 4 && log[1].text === "PreArm: RC not found");
  check("[chunks] the VIO panel's VIOFS line is the whole text", s.vio_msgs.VIOFS && s.vio_msgs.VIOFS.text === full);
  check("[chunks] the HUD's last message is the newest whole one", s.last_text === "PreArm: RC not found");
  // a chunked message whose tail never comes is shown as it stands with the next STATUSTEXT 2 s on
  send("STATUSTEXT", { severity: 4, text: "VIOFS: no VISION_POSITION_ESTIMATE flow yet (compa", id: 4, chunk_seq: 0 });
  await sleep(2100);
  send("STATUSTEXT", { severity: 6, text: "VIO ok", id: 0, chunk_seq: 0 });
  await sleep(150);
  const l2 = link.status().msg_log;
  check("[chunks] a lost tail: the head is shown, then the next message",
    l2[l2.length - 2].text === "VIOFS: no VISION_POSITION_ESTIMATE flow yet (compa" && l2[l2.length - 1].text === "VIO ok");
  clearInterval(hb); link.disconnect();
}

console.log("\n== every STATUSTEXT kept, the newest 12, with its severity (2.5.106) ==");
{
  const veh = MAVLINK.createParser();
  const t = { ondata: null, close() {}, write(b) { veh.push(b); } };
  const send = (name, fields) => { const b = MAVLINK.encode(name, fields, { sys: 1, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  const link = new MAV_LINK.MavLink();
  const hb = setInterval(() => {
    send("HEARTBEAT", { type: 2, autopilot: 3, base_mode: 0, custom_mode: 4, system_status: 3, mavlink_version: 3 });
  }, 100);
  await link.connect(t);
  await sleep(150);
  for (let i = 0; i < 14; i++) send("STATUSTEXT", { severity: i === 13 ? 2 : 6, text: "VIO msg " + i });
  await sleep(200);
  const log = link.status().msg_log;
  check("[log] the newest 12 kept, oldest first", log.length === 12 && log[0].text === "VIO msg 2" && log[11].text === "VIO msg 13");
  check("[log] severity kept, NUL padding trimmed", log[11].sev === 2 && !/\0/.test(log[11].text) && log[10].sev === 6);
  check("[log] timestamps in order", log.every((m, i) => i === 0 || m.ts >= log[i - 1].ts));
  clearInterval(hb); link.disconnect();
}

// Several autopilots on one transport — one ELRS handset, a receiver on each drone (elrs-mesh).
//   drones: {sysid: {mode, armed, lat, lon, alt, volt}}; flip `t.alive[sysid] = false` to silence one.
//   ARM: the drone it is addressed to refuses (4) 50 ms later; every OTHER drone instantly "accepts" (crosstalk).
//   Drone 1 also takes a mission; drone 2 answers its first item with a stray MISSION_ACK 0.
function makeSwarm(drones) {
  const veh = MAVLINK.createParser();
  const t = { ondata: null, close() {}, alive: {}, armTargets: [], stored: 0, countTo: [] };
  const send = (sys, name, f) => { const b = MAVLINK.encode(name, f, { sys, comp: 1, seq: 0 }); if (t.ondata) t.ondata(b); };
  t.send = send;
  for (const s of Object.keys(drones)) t.alive[s] = true;
  let n = 0, stray = false;
  t.write = (bytes) => {
    for (const m of veh.push(bytes)) {
      const f = m.fields;
      if (m.name === "COMMAND_LONG" && f.command === 400) {
        t.armTargets.push(f.target_system);
        for (const s of Object.keys(drones)) if (+s !== f.target_system) send(+s, "COMMAND_ACK", { command: 400, result: 0 });
        setTimeout(() => send(f.target_system, "COMMAND_ACK", { command: 400, result: 4 }), 50);
      } else if (m.name === "MISSION_COUNT") {
        t.countTo.push(f.target_system);
        if (f.target_system !== 1) continue;
        n = f.count; t.stored = 0;
        send(1, "MISSION_REQUEST", { target_system: 255, target_component: 0, seq: 0, mission_type: 0 });
      } else if ((m.name === "MISSION_ITEM_INT" || m.name === "MISSION_ITEM") && f.target_system === 1) {
        if (f.seq !== t.stored) continue;
        t.stored++;
        if (!stray && drones[2]) { stray = true; send(2, "MISSION_ACK", { target_system: 255, target_component: 0, type: 0, mission_type: 0 }); }
        const next = () => t.stored < n
          ? send(1, "MISSION_REQUEST", { target_system: 255, target_component: 0, seq: t.stored, mission_type: 0 })
          : send(1, "MISSION_ACK", { target_system: 255, target_component: 0, type: 0, mission_type: 0 });
        setTimeout(next, 20);
      }
    }
  };
  const hb = setInterval(() => {
    for (const [s, d] of Object.entries(drones)) {
      if (!t.alive[s]) continue;
      send(+s, "HEARTBEAT", { type: 2, autopilot: 3, base_mode: d.armed ? 0x80 : 0, custom_mode: d.mode, system_status: 3, mavlink_version: 3 });
      send(+s, "GLOBAL_POSITION_INT", { lat: d.lat * 1e7, lon: d.lon * 1e7, relative_alt: d.alt * 1000, hdg: 9000 });
      send(+s, "SYS_STATUS", { voltage_battery: d.volt * 1000, battery_remaining: 50 });
      if (d.home) send(+s, "HOME_POSITION", { latitude: d.lat * 1e7, longitude: d.lon * 1e7 });
    }
  }, 100);
  t._stopHb = () => clearInterval(hb);
  return t;
}
const D1 = { mode: 5, armed: false, lat: 49.49, lon: 24.01, alt: 10, volt: 16.8, home: true };   // LOITER, disarmed
const D2 = { mode: 3, armed: true, lat: 50.0, lon: 25.0, alt: 50, volt: 14.0 };      // AUTO, armed

console.log("\n== two drones on one link (elrs-mesh): FMP follows one, nothing of the other leaks ==");
{
  const t = makeSwarm({ 1: D1, 2: D2 });
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  let leaked = 0;
  for (let i = 0; i < 10; i++) {
    await sleep(60);
    const s = link.status();
    if (s.lat !== 49.49 || s.mode !== "LOITER" || s.armed !== false || s.battery_v !== 16.8 || s.alt_rel !== 10) leaked++;
  }
  check("[swarm] target stays drone 1", link.getStats().target === "1:1");
  check("[swarm] position / mode / armed / battery are drone 1's in 10 of 10 samples", leaked === 0);
  check("[swarm] the HUD knows whose it is and who else is on the link",
    link.status().sysid === 1 && JSON.stringify(link.status().others) === "[2]");
  t.send(2, "STATUSTEXT", { severity: 4, text: "PreArm: drone two" });
  t.send(255, "STATUSTEXT", { severity: 6, text: "VIO READY home 3 keys" });   // the companion Pi
  await sleep(50);
  const s = link.status();
  check("[swarm] drone 2's text stays out of the HUD and the log",
    !/drone two/.test(s.last_text || "") && !s.msg_log.some((x) => /drone two/.test(x.text)));
  check("[swarm] the companion (sys 255) still reaches the VIO panel", !!(s.vio_msgs && s.vio_msgs.VIO) && s.last_text === "VIO READY home 3 keys");
  const r = await link.arm(true);
  check("[swarm] ARM goes to drone 1 only", t.armTargets.length > 0 && t.armTargets.every((x) => x === 1));
  check("[swarm] drone 2's instant ACCEPT does not answer our ARM (drone 1 refused)", r.ok === false);
  const its = MAV_LINK.buildMissionItems([49.49, 24.0, 0], 30, wps.slice(0, 10), 30, true, 7);
  const up = await link.uploadMission(its, 20000);
  check("[swarm] upload goes to drone 1 only", t.countTo.length > 0 && t.countTo.every((x) => x === 1));
  check(`[swarm] drone 2's stray MISSION_ACK does not end it: drone 1 stored ${t.stored}/${its.length}`,
    up.ok === true && t.stored === its.length);
  // Drone 1 goes quiet: FMP must say so — never slide over to drone 2, which was there all along.
  t.alive[1] = false;
  await sleep(TARGET_LOST_WAIT);
  const q = link.status();
  check("[swarm] drone 1 silent → link shown lost, still drone 1", q.connected === false && link.getStats().target === "1:1");
  check("[swarm] ... and drone 2's data never moved in", q.lat === 49.49 && q.mode === "LOITER" && JSON.stringify(q.others) === "[2]");
  t.alive[2] = false; link._apLast.set(2, Date.now() - 6000);   // drone 2 gone 6 s ago
  check("[swarm] a drone gone from the link drops out of «also on the link»", link.status().others.length === 0);
  t._stopHb(); link.disconnect();
}

console.log("\n== the drone comes back under a new MAV_SYSID (rebooted for it): FMP follows ==");
{
  const t = makeSwarm({ 1: D1, 7: Object.assign({}, D1, { lat: 49.5, mode: 4, home: false }) });
  t.alive[7] = false;                       // sys 7 appears only after sys 1 went quiet
  const link = new MAV_LINK.MavLink();
  await link.connect(t);
  await sleep(300);
  check("[resysid] locked on drone 1", link.getStats().target === "1:1" && link.status().lat === 49.49);
  t.alive[1] = false;
  await sleep(TARGET_LOST_WAIT);
  t.alive[7] = true;
  await sleep(400);
  const s = link.status();
  check("[resysid] now follows sys 7", link.getStats().target === "7:1" && s.sysid === 7 && s.connected === true);
  check("[resysid] its own telemetry, a reboot counted (the app re-verifies the mission)",
    s.lat === 49.5 && s.mode === "GUIDED" && s.boot_count === 1 && s.others.length === 0);
  check("[resysid] the old drone's home is not carried over", s.home_lat === null);
  t._stopHb(); link.disconnect();
}

console.log("\n== VIO glide: 105 m -> mission height over several waypoints (Ivan 18.11) ==");
{
  const GH = [49.72625, 29.61988, 0];
  const GW = [[49.72679, 29.61988], [49.72679, 29.62600], [49.72715, 29.62600], [49.72715, 29.61988],
    [49.72751, 29.61988], [49.72751, 29.62600]];
  const GLIDE = [100.9, 70.9, 68.1, 40, 40, 40];   // = tests/test_vio_home_upload.py (backend/mission.py _glide_alts)
  const alts = (opts) => MAV_LINK.buildMissionItems(GH, 40, GW, 40, true, 22, opts)
    .filter((i) => i.command === 16).slice(1, 1 + GW.length).map((i) => i.alt);
  check("[glide] VIO with the climb: the same altitudes as the backend", JSON.stringify(alts({ vio: true })) === JSON.stringify(GLIDE));
  check("[glide] VIO without the climb and GPS: every waypoint at the mission height",
    alts({ vio: true, climb: false }).every((a) => a === 40) && alts({}).every((a) => a === 40));
}

// ---- audit 29.11: plane mode numbers, PARAM_SET confirmation, a bridge heartbeat is not the FC ----
{
  // A bare vehicle: answers COMMAND_LONG with an ACK, PARAM_REQUEST_READ with `paramValue`.
  const bare = (hbType, paramValue) => {
    const veh = MAVLINK.createParser();
    const t = { ondata: null, close() {}, modeSent: null, apHb: true };
    const send = (name, fields, sys) => { if (t.ondata) t.ondata(MAVLINK.encode(name, fields, { sys: sys || 1, comp: 1, seq: 0 })); };
    t.write = (bytes) => {
      for (const m of veh.push(bytes)) {
        if (m.name === "COMMAND_LONG") {
          if (m.fields.command === 176) t.modeSent = m.fields.param2;
          send("COMMAND_ACK", { command: m.fields.command, result: 0 });
        } else if (m.name === "PARAM_REQUEST_READ") {
          send("PARAM_VALUE", { param_id: m.fields.param_id, param_value: paramValue, param_type: 9, param_count: 1, param_index: 0 });
        }
      }
    };
    const hb = setInterval(() => {
      if (t.apHb) send("HEARTBEAT", { type: hbType, autopilot: 3, base_mode: 0, custom_mode: 0, system_status: 3, mavlink_version: 3 });
      send("HEARTBEAT", { type: 6, autopilot: 8, base_mode: 0, custom_mode: 0, system_status: 4, mavlink_version: 3 }, 255);   // the bridge
    }, 200);
    t._stopHb = () => clearInterval(hb);
    return t;
  };
  for (const [label, hbType, want] of [["plane", 1, 11], ["copter", 2, 6]]) {
    const t = bare(hbType, 0), link = new MAV_LINK.MavLink();
    await link.connect(t);
    await new Promise((r) => setTimeout(r, 300));
    await link.setMode("RTL");
    check(`[audit] RTL on a ${label} sends mode ${want} (sent ${t.modeSent})`, t.modeSent === want);
    link.disconnect(); t._stopHb();
  }
  {
    const t = bare(2, 2), link = new MAV_LINK.MavLink();   // the FC still holds 2
    await link.connect(t);
    const r = await link.setParam("WP_YAW_BEHAVIOR", 1);
    check("[audit] setParam: an unchanged value (asked 1, FC says 2) is NOT confirmed", r.ok === false);
    link.disconnect(); t._stopHb();
  }
  {
    const t = bare(2, 0), link = new MAV_LINK.MavLink();
    await link.connect(t);
    await new Promise((r) => setTimeout(r, 400));
    t.apHb = false;                                        // the FC goes silent, the bridge keeps talking
    await new Promise((r) => setTimeout(r, 6500));
    const st = link.status();
    check("[audit] FC silent 6.5 s behind a live bridge -> not connected (age " + st.heartbeat_age + " s)", st.connected === false && st.heartbeat_age > 5);
    link.disconnect(); t._stopHb();
  }
}

// ---- a late send after disconnect() is dropped, not thrown (user log 20.11) ----------
{
  const link = new MAV_LINK.MavLink();
  link.disconnect();
  let threw = false;
  try { link._send("HEARTBEAT", { type: 6, autopilot: 8, base_mode: 0, custom_mode: 0, system_status: 4, mavlink_version: 3 }); } catch (e) { threw = true; }
  check("_send() after disconnect() does not throw", !threw);
  const man = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../android/app/src/main/AndroidManifest.xml"), "utf8");
  check("APK may read the network list (WiFi bind of the UDP socket)", man.includes("android.permission.ACCESS_NETWORK_STATE"));
  // Every permission the APK asks for is explained on the privacy page (Play listing).
  const priv = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../web-stable/fmp-privacy.html"), "utf8");
  const undocumented = [...man.matchAll(/uses-permission[^>]*android\.permission\.([A-Z_]+)/g)].map((m) => m[1]).filter((p) => !priv.includes(p));
  check("privacy page names every APK permission (missing: " + undocumented.join(", ") + ")", undocumented.length === 0);
}

console.log("\nRESULT: " + (failed ? `${failed} FAILURE(S)` : "ALL CHECKS PASSED"));
process.exit(failed ? 1 : 0);
