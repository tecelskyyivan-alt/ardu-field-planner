/* UA → EN translation table for Field Mission Planner.
 *
 * Ukrainian is the SOURCE language (the strings in index.html / app.js). Each key
 * is the EXACT Ukrainian text (internal whitespace collapsed to single spaces, as
 * the DOM walker in app.js normalises it). app.js reads this as `window.FMP_TR`.
 * Add a key here to translate a new string; a missing key falls back to Ukrainian.
 */
window.FMP_TR = {
  // ---- static UI: buttons / labels / panel titles ----
  "ArduCopter · обприскування поля": "ArduCopter · field spraying",
  "План": "Plan",
  "Політ": "Flight",
  "Додаток": "App",
  "Параметри маршруту": "Route parameters",
  "Побудова та експорт": "Build & export",
  "Побудувати маршрут": "Build route",
  "Скасувати побудову маршруту": "Cancel route build",
  "Показувати покриття та накладання": "Show coverage & overlap",
  "Ширина внесення (крок проходів), м": "Swath width (pass spacing), m",
  "Кут проходів, °": "Pass angle, °",
  "Кут проходів": "Pass angle",
  "Автокут — мінімальний час польоту": "Auto angle — minimum flight time",
  "Відступ від країв, м": "Edge margin, m",
  "Висота польоту (над точкою зльоту), м": "Flight altitude (above take-off), m",
  "Швидкість, м/с": "Speed, m/s",
  // Spray planning fields (issue #5) — added 2026-08-17.
  "Повернення (RTL) в кінці місії": "Return (RTL) at mission end",
  "Круглий розворот (діаметр = крок гонів)": "Rounded turn (diameter = pass spacing)",
  "Дрон робить круглий розворот вкінці кожного гону радіусом «крок / 2» — виставляється автопілоту при заливці по кабелю (WP_RADIUS_M). Точки маршруту не додаються; на більшому радіусі дрон трохи зрізає торці гонів.":
    "The drone flies a rounded U-turn at each pass end with a radius of «spacing / 2» — set on the autopilot at upload over the cable (WP_RADIUS_M). No extra waypoints are added; a larger radius makes the drone cut the pass ends slightly.",

  // ---- exclusions / contour ----
  "Додати виріз": "Add cut-out",
  "Зберегти вирізи": "Save cut-outs",
  "Очистити вирізи": "Clear cut-outs",
  "Редагувати вирізи": "Edit cut-outs",
  "Редагувати вершини контуру": "Edit contour vertices",
  "Очистити": "Clear",
  "Усі поля на карті": "All fields on the map",

  // ---- export / import ----
  "Експорт / Імпорт": "Export / Import",
  "Експорт маршруту:": "Route export:",
  "Геозона (контур):": "Geofence (contour):",
  "Геозона .plan": "Geofence .plan",
  "Контур .geojson": "Contour .geojson",
  "Контур .kml": "Contour .kml",
  "Імпорт .kml": "Import .kml",
  "Проєкт (поле + параметри):": "Project (field + parameters):",
  "Зберегти проєкт": "Save project",
  "Завантажити проєкт": "Load project",
  "Журнал польотів (JSON)": "Flight log (JSON)",
  "Записи робіт (CSV)": "Work records (CSV)",
  "Зберегти карту району офлайн": "Save area map offline",

  // ---- connection / MAVLink ----
  "Підключення до дрона": "Connect to drone",
  "Тип зʼєднання": "Connection type",
  "Кабель (USB) / радіо / мережа. Маршрут — у вкладці «План».": "Cable (USB) / radio / network. Route is on the «Plan» tab.",
  "Кабель / пульт EdgeTX / радіо (COM-порт)": "Cable / EdgeTX handset / radio (COM port)",
  "COM-порт": "COM port",
  "Оновити список портів": "Refresh port list",
  "Вибрати пристрій (USB)": "Select device (USB)",
  "UDP (мережа / SITL)": "UDP (network / SITL)",
  "Адреса (host:port) — авто": "Address (host:port) — auto",
  "авто: 0.0.0.0:14550": "auto: 0.0.0.0:14550",
  "Будую маршрут…": "Building the route…",
  "Закрити пораду": "Close the tip",
  "Бекпак не відповів. Онови його прошивкою FMP — кнопка й кроки під «Підключити». Якщо вже прошито — впиши IP бекпака в «Адреса».": "The backpack didn't answer. Flash it with the FMP firmware — button and steps under «Connect». Already flashed? Type the backpack's IP into «Address».",
  "Онови прошивку бекпака": "Update the backpack firmware",
  "Браузер на телефоні з'єднується з дроном лише через бекпак ELRS із прошивкою FMP: стокова дає тільки UDP, а браузер його не вміє.": "A phone browser reaches the drone only through an ELRS backpack with the FMP firmware: the stock one speaks only UDP, which a browser can't.",
  "Завантажити прошивку бекпака": "Download the backpack firmware",
  "Візьми файл": "Take the file",
  "(RadioMaster Ranger, Ranger Micro, Ranger Nano) або": "(RadioMaster Ranger, Ranger Micro, Ranger Nano) or",
  "Відкрий сторінку бекпака: його IP у твоїй WiFi або": "Open the backpack's page: its IP on your WiFi or",
  "на його точці «ExpressLRS TX Backpack» → Update → вибери файл.": "on its «ExpressLRS TX Backpack» access point → Update → pick the file.",
  "На пульті: ELRS Lua → Backpack → Telemetry →": "On the radio: ELRS Lua → Backpack → Telemetry →",
  "Телефон у тій самій WiFi, що й бекпак → «Підключити» з порожньою адресою.": "Phone on the same WiFi as the backpack → «Connect» with the address empty.",
  "Уже прошито? Впиши IP бекпака в «Адреса». Застосунку FMP для Android прошивка не потрібна.": "Already flashed? Type the backpack's IP into «Address». The FMP Android app doesn't need the firmware.",
  "Офлайн-рушій не зміг побудувати маршрут: ": "The offline engine could not build the route: ",
  "Зв'язок перервався, поки екран був вимкнений — перепідключаюсь…": "The link dropped while the screen was off — reconnecting…",
  "Порожнє = слухати всі мережі на 14550.": "Empty = listen on all interfaces on 14550.",
  "Швидкість (baud)": "Baud rate",
  "Підключити": "Connect",
  "Відключити": "Disconnect",
  "Завантажити місію в дрон": "Upload mission to drone",
  "Місія в дроні": "Mission on drone",
  "Стежити за дроном (центрувати карту)": "Follow the drone (center the map)",
  "Геозона: залити межі поля в дрон": "Geofence: upload field boundary",
  "Опційно: заливає межу поля (+ вирізи) як точки geofence. FENCE_ENABLE НЕ вмикається — увімкни сам, коли будеш готовий.":
    "Optional: uploads the field boundary (+ cut-outs) as geofence points. FENCE_ENABLE is NOT switched on — enable it yourself when ready.",

  // ---- GPS guard ----
  "Захист GPS (глушіння / спуфінг)": "GPS guard (jamming / spoofing)",
  "Захист GPS (глушіння/спуфінг)": "GPS guard (jamming/spoofing)",
  "Контроль супутників / HDOP і стрибків позиції. При глушінні чи спуфінгу — звуковий сигнал і вібрація. Рішення (посадка / зміна режиму) — за оператором.":
    "Monitors satellites / HDOP and position jumps. On jamming or spoofing it beeps and vibrates. The decision (land / change mode) is the operator's.",
  "ЗАГРОЗА GPS": "GPS THREAT",
  "Зрозумів — заглушити сигнал": "Got it — silence the alarm",

  // ---- flight control ----
  "Керування польотом": "Flight control",
  "Режим польоту": "Flight mode",
  "Встановити режим": "Set mode",
  "Старт місії (AUTO)": "Start mission (AUTO)",
  "AUTO (місія)": "AUTO (mission)",
  "RTL (додому)": "RTL (home)",
  "LOITER (пауза)": "LOITER (hold)",
  "LAND (посадка)": "LAND",
  "BRAKE (стоп)": "BRAKE (stop)",
  "ARM/СТАРТ/RTL «протягни-щоб-підтвердити»": "ARM/START/RTL «slide-to-confirm»",
  "Послідовність: ARM → «Старт місії» (AUTO). Тримайте готовність до перехоплення керування.":
    "Sequence: ARM → «Start mission» (AUTO). Stay ready to take over control.",
  "Кожен виліт логується офлайн і калібрує оцінку часу / заряду.": "Every flight is logged offline and calibrates the time / battery estimate.",
  "Лог для аналізу (надіслати/зберегти)": "Log for analysis (send/save)",
  // Bug report without a server (#11) — added 2026-10-25.
  "Надіслати поштою": "Send by email",
  "Створити issue": "Open an issue",
  "Лог ({0} рядків) скопійовано в буфер. Щоб надіслати розробнику — «Надіслати поштою» або «Створити issue».": "Log ({0} lines) copied to the clipboard. To send it to the developer, use «Send by email» or «Open an issue».",
  "Відкрито лист розробнику. Повний лог — у буфері: встав його в лист, якщо треба.": "An email to the developer is open. The full log is in the clipboard: paste it into the email if needed.",
  "Відкрито issue на GitHub. Він публічний: там лише версія й текст помилок, без особистих даних. Повний лог надіслано розробнику приватно — не вставляй його в issue.": "A GitHub issue is open. It is public: it holds only the version and the error text, no personal data. The full log was sent to the developer privately — do not paste it into the issue.",

  // ---- baud options ----
  "115200 (USB-кабель)": "115200 (USB cable)",
  "57600 (радіо SiK)": "57600 (SiK radio)",
  "Авто (підібрати)": "Auto (detect)",

  // ---- update / install / app tab ----
  "Перевірити / оновити додаток": "Check / update the app",
  "Перевірити оновлення": "Check for updates",
  "Перевіряє сервер на нову версію й оновлює прямо тут: веб-версія — миттєво, APK — завантажить новий і запропонує встановити.":
    "Checks the server for a new version and updates right here: web — instantly, APK — downloads the new one and offers to install.",
  "Встановити додаток": "Install the app",
  "Встановити як додаток (ПК / Android-веб)": "Install as an app (PC / Android web)",
  "Офлайн-додаток. Тут завжди актуальна версія — встановив раз, далі працює без інтернету.":
    "Offline app. Always the current version here — install once, then it works without internet.",
  "У Chrome: меню (⋮) → «Встановити додаток» / «Додати на головний екран».":
    "In Chrome: menu (⋮) → «Install app» / «Add to Home screen».",
  "Android — нативний (APK):": "Android — native (APK):",
  "Завантажити Android APK — БЕТА v2.6.6-beta": "Download Android APK — BETA v2.6.6-beta",
  "Версія стабільного APK:": "Stable APK version:",
  "Бета (тестова збірка):": "Beta (test build):",
  "прямий зв'язок з польотником (STM32 / Pixhawk) по USB-кабелю. Завантаж → дозволь встановлення з невідомих джерел → відкрий.":
    "direct link to the flight controller (STM32 / Pixhawk) over USB. Download → allow install from unknown sources → open.",
  "iOS — TestFlight (скоро)": "iOS — TestFlight (soon)",
  "ПК (Windows / Mac):": "PC (Windows / Mac):",
  "дрон по USB-кабелю": "drone over the USB cable",
  "просто відкрий цей додаток у": "just open this app in",
  "нові функції на перевірку. Ставиться": "new features to test. Installs",

  // ---- backup-sync (own server, opt-in) (#10) ----
  "Резервна копія (свій сервер)": "Backup (own server)",
  "Опційно: зберігає поля, журнал польотів і параметри на твоєму сервері, щоб не втратити їх при заміні або втраті телефону. Дані йдуть лише на твій сервер.":
    "Optional: backs up fields, flight log and settings to your own server, so you don't lose them if the phone is replaced or lost. Data goes only to your server.",
  "Автосинхронізація": "Auto-sync",
  "Синхронізувати зараз": "Sync now",
  "Відновити з сервера": "Restore from server",
  "вимкнено": "off",
  "остання синхронізація: {0}": "last sync: {0}",
  "синхронізацій ще не було": "no sync yet",
  "Сервер не налаштовано.": "Server not configured.",
  "Не вдалося синхронізувати із сервером.": "Could not sync with the server.",
  "Синхронізовано із сервером.": "Synced with the server.",
  "Отримую копію з сервера…": "Fetching the server copy…",
  "Немає копії на сервері.": "No copy on the server.",
  "Копія на сервері від {0}, полів: {1}.": "Server copy from {0}, fields: {1}.",
  "Локально зараз полів: {0}.": "Locally right now, fields: {0}.",
  "Перезаписати локальні дані копією з сервера? Застосунок перезавантажиться.":
    "Overwrite local data with the server copy? The app will reload.",
  "Відновлено з сервера. Перезавантаження…": "Restored from the server. Reloading…",
  "Відновлено частково — перевір поля/статистику.": "Partially restored — check fields/stats.",
  "оновлюється з середини додатку": "updates from inside the app",

  // ---- fragmented help sentences (translated node-by-node) ----
  "(USB Apple забороняє).": "(Apple forbids USB).",
  "(WebSerial). Тисни «Встановити» нижче, щоб був як окремий застосунок і працював офлайн.":
    "(WebSerial). Tap «Install» below to make it a standalone app that works offline.",
  "(захист від випадкових дотиків у полі); фікс пропуску вузьких ділянок поля.":
    "(protection against accidental touches in the field); fix for skipping narrow field areas.",
  "(потрібен Apple Developer Program, $99/рік) — тоді тут з'явиться посилання-запрошення. Поки iOS-збірка готова й перевірена, але не опублікована. Зв'язок з дроном на iOS — лише":
    "(requires the Apple Developer Program, $99/yr) — then an invite link appears here. For now the iOS build is ready and tested, but not published. Drone link on iOS is only via",
  "(тапни версію вгорі → «Оновити») — далі не треба качати вручну.":
    "(tap the version at the top → «Update») — no more manual downloads.",
  "APK вище": "the APK above",
  "Android у браузері": "Android in a browser",
  "Mac + Xcode по кабелю (безкоштовний Apple ID, сертифікат діє 7 днів) — шлях розробника; або":
    "Mac + Xcode over cable (free Apple ID, certificate valid 7 days) — the developer path; or",
  "WiFi / ELRS-бекпак": "WiFi / ELRS backpack",
  "», стабільну не замінює й не видаляє. Зараз у беті:": "», it does not replace or remove the stable one. Currently in beta:",
  "З версії 2.6.5 бета": "Since version 2.6.5 the beta",
  "НОВИЙ польовий інтерфейс": "NEW field interface",
  "На": "On",
  "ОКРЕМО": "SEPARATELY",
  "від стабільної — інша іконка «": "from the stable one — a different icon «",
  "не дозволяє": "does not allow",
  "ставити додатки із сайту, як APK — тому «завантажити й відкрити» на iOS неможливо. Нативний застосунок ставиться лише через:":
    "installing apps from a website like an APK — so «download & open» is impossible on iOS. The native app installs only via:",
  "— карта на весь екран + великі кнопки по кроках Поле→Маршрут→Дрон→Політ (видно, що тиснути далі); керування":
    "— full-screen map + big step buttons Field→Route→Drone→Flight (you see what to press next); controls",
  "— лише ПЛАНУВАННЯ (браузер Android не має доступу до USB). Для дрона на телефоні —":
    "— PLANNING only (an Android browser has no USB access). For the drone on a phone —",
  "— оновити список —": "— refresh the list —",
  "— повний функціонал: планування +": "— full functionality: planning +",

  // ---- misc ----
  "Меню / параметри": "Menu / parameters",
  "Закрити панель": "Close panel",
  "Увімкнено": "On",
  "Маршрут не побудовано.": "No route built.",
  // ---- GPS-denied (VIO) compatibility: FMP #52-#60 (2026-11-03) ----
  "Висота над землею (рамка рельєфу, далекомір)": "Height above ground (terrain frame, rangefinder)",
  "АКБ, А·год": "Battery, Ah",
  "Витрата, А·год/хв": "Consumption, Ah/min",
  "Місія без GPS: зліт, 5 с над домом, маршрут, повернення на висоті, 25 с над домом (прив'язка дому), посадка. Поле понад 80 % АКБ ділиться на вильоти.": "No-GPS mission: takeoff, 5 s over home, the route, back at altitude, 25 s over home (home fix), land. A field over 80 % of the battery is split into sorties.",
  "Вильоти — спочатку": "Sorties — start over",
  "Досяжність за польотами апарата (найгірше ": "Reach from this aircraft's flights (worst ",
  " % шляху) при допуску ": " % of path) at a tolerance of ",
  " м: ~": " m: ~",
  " км": " km",
  " (понад найдовший виміряний політ ": " (past the longest measured flight, ",
  " км)": " km)",
  "Довідково, публічні дані MARS-LVIG": "For reference, public MARS-LVIG data",
  "Виліт {0} з {1}: ": "Sortie {0} of {1}: ",
  "Політ: ": "Flight: ",
  " А·год = ": " Ah = ",
  " % АКБ": " % of battery",
  " — понад 80 %.": " — over 80 %.",
  "Кінець маршруту: ": "Route ends ",
  " — якщо спрацює BATT_CRT (LAND), дрон сяде там, у полі.": " — if BATT_CRT (LAND) fires, the drone lands there, in the field.",
  "{0} з {1} галсів коротші за {2} м — {3} м/с на них не набирається (розгін і гальмування).": "{0} of {1} legs are shorter than {2} m — {3} m/s is not reached on them (acceleration and braking).",
  "Галси довші за {0} м — {1} м/с набирається.": "Legs are longer than {0} m — {1} m/s is reached.",
  "Навіть одна точка маршруту не влазить у 80 % АКБ — перевір АКБ і витрату.": "Not even one route point fits in 80 % of the battery — check the battery and consumption.",
  "Усі {0} вильоти поля пройдено.": "All {0} sorties of the field are flown.",
  "Поле ділиться на {0} вильоти (кожен ≤ 80 % АКБ). Пройдено: {1}. Залити — виліт {2}: точки {3}–{4} з {5}.": "The field is split into {0} sorties (each ≤ 80 % of the battery). Flown: {1}. Upload — sortie {2}: points {3}–{4} of {5}.",
  " с тому)": " s ago)",
  "Почати вильоти поля спочатку (виліт 1)?": "Start the field's sorties over (sortie 1)?",
  "Виліт {0} з {1} пройдено — після заміни АКБ залий наступний.": "Sortie {0} of {1} flown — after the battery swap upload the next one.",
  "перед ARM": "before ARM",
  "Місія у FC НЕ та, що залив FMP. Увімкнути мотори все одно?": "The FC's mission is NOT the one FMP uploaded. Arm anyway?",
  "після перезавантаження FC": "after the FC reboot",
  "Перевіряю місію у FC": "Checking the FC's mission",
  "Місію у FC не перевірено: ": "The FC's mission was not checked: ",
  "Місія у FC та сама, що залив FMP": "The FC's mission is the one FMP uploaded",
  "Місія у FC НЕ та, що залив FMP": "The FC's mission is NOT the one FMP uploaded",
  "Залий місію ще раз.": "Upload the mission again.",
  "«Висота над землею» потребує далекоміра на FC (RNGFND1_TYPE = 0): без нього FC на першій точці сяде (Terrain Unavailable). Вимкни опцію або налаштуй далекомір.": "«Height above ground» needs a rangefinder on the FC (RNGFND1_TYPE = 0): without one the FC lands at the first waypoint (Terrain Unavailable). Turn the option off or set up the rangefinder.",
  "Лише з далекоміром на FC (RNGFND1_*): без нього FC сяде на першій точці.": "Only with a rangefinder on the FC (RNGFND1_*): without one the FC lands at the first waypoint.",
  " від носа": " of the nose",
  "Компас нездоровий — калібруй до зльоту.": "Compass unhealthy — calibrate before takeoff.",
  "Поле задалеко: на дорогу туди й назад не вистачить АКБ.": "Field too far: the battery won't cover the way there and back.",
  "Виліт {0} з {1}": "Sortie {0} of {1}",
  "Задовгий виліт — точність VIO не гарантована.": "Sortie too long — VIO accuracy not guaranteed.",
  "Галси закороткі для {0} м/с.": "Legs too short for {0} m/s.",
  "Поправок на перетинах: {0} · у кінці ~{1} м": "Crossing fixes: {0} · at the end ~{1} m",
  " · маршрут навпаки": " · route reversed",
  " · замикання +{0} м": " · closing loop +{0} m",
  "У кінці ~{0} м — понад 20 м, дім може не знайтися.": "At the end ~{0} m — over 20 m, home may not be found.",
  "Борт сам шукає дім (--home-ring 70)": "Companion finds home itself (--home-ring 70)",
  "Познач, лише якщо цей прапорець увімкнено на борту: тоді підйому до 105 м над домом не буде на маршрутах до ~10 км, а не до ~4 км.": "Tick only if this flag is on in the companion: routes up to ~10 km, instead of ~4 km, then skip the climb over home to 105 m.",
  "Підйом над домом до 105 м: без поправок у кінці ~{0} м, понад {1} м.": "Climb over home to 105 m: ~{0} m at the end without fixes, over {1} m.",
  "Без підйому до 105 м: навіть без поправок у кінці ~{0} м, до {1} м.": "No climb to 105 m: even without fixes ~{0} m at the end, within {1} m.",
  "Обійти виріз чи небезпеку не вдалося — переліт іде над ними напряму.": "Could not route round a cut-out or hazard — the transit flies straight over it.",
  "Прогноз поправок на перетинах — рахую…": "Crossing-fix forecast — computing…",
  "FC тримає інший дім — перезавантаж FC на старті й залий місію ще раз.": "The FC holds another home — reboot the FC at the start point and upload again.",
  "Дім у FC не записано — залий місію ще раз.": "Home not written to the FC — upload the mission again.",
  "Дім у FC не збігається з цим — залий місію ще раз.": "The FC's home differs from this one — upload the mission again.",
  "Постав дім.": "Set home.",
  "Постав дім там, де дрон стоятиме на старті — решту FMP зробить сам.": "Set home where the drone will stand at takeoff — FMP does the rest.",
};

// ---- dynamic user-facing strings (messages / statuses / stats labels) ----
Object.assign(window.FMP_TR, {
  // stats panel labels + section
  "Точок маршруту": "Route waypoints",
  "Площа": "Area",
  "Вирізано (перешкоди)": "Cut out (obstacles)",
  "Покрита площа": "Sprayed area",
  "Робочий розчин": "Working liquid",
  "Заправок бака": "Tank refills",
  "Довжина": "Length",
  "Орієнт. час": "Est. time",
  "Покриття поля": "Field coverage",
  "Перекриття": "Overlap",
  "Відступ": "Margin",
  "Секцій (рівні за площею)": "Sections (equal area)",
  "Висоти поля (макс · мін · перепад)": "Field elevation (max · min · range)",
  // build / route
  "Будую…": "Building…",
  "Готую офлайн-рушій…": "Preparing the offline engine…",
  "Побудову маршрут скасовано.": "Route build cancelled.",
  "Побудову маршруту скасовано.": "Route build cancelled.",
  "Маршрут не побудовано.": "No route built.",
  "Контур поля задано.": "Field contour set.",
  "Спочатку задай поле на карті.": "Set the field on the map first.",
  "Спочатку задай поле.": "Set the field first.",
  "Спочатку задайте контур поля на карті.": "Set the field contour on the map first.",
  "Офлайн-рушій не зміг побудувати маршрут. Онови застосунок у вкладці «Додаток» (або перевстанови APK).":
    "The offline engine could not build the route. Update the app on the «App» tab (or reinstall the APK).",
  "Рушій недоступний (немає ні офлайн-рушія, ні сервера).": "Engine unavailable (no offline engine and no server).",
  "Площа внесення недоступна — застаріла версія рушія. Повністю закрий і знову відкрий додаток, щоб завершити оновлення.":
    "Spray area unavailable — outdated engine. Fully close and reopen the app to finish updating.",
  // cut-outs / drawing
  "Виріз додано.": "Cut-out added.",
  "Виріз видалено.": "Cut-out removed.",
  "Вирізи оновлено.": "Cut-outs updated.",
  "Вирізи очищено.": "Cut-outs cleared.",
  "Малюєш ВИРІЗ-перешкоду.": "Drawing an obstacle CUT-OUT.",
  "Малюєш КОНТУР поля.": "Drawing the field CONTOUR.",
  "Намалюй полігон-перешкоду на карті (вирізається з покриття).": "Draw an obstacle polygon on the map (cut from coverage).",
  "Спершу додай виріз (), потім редагуй вузли.": "Add a cut-out () first, then edit the vertices.",
  "Тягни вершини контуру — маршрут оновлюється наживо.": "Drag the contour vertices — the route updates live.",
  "Тягни вузли вирізів. Натисни «ГОТОВО» коли завершиш.": "Drag the cut-out vertices. Tap «DONE» when finished.",
  // button text toggles
  "ГОТОВО — зберегти вузли": "DONE — save vertices",
  "Готово (редагування)": "Done (editing)",
  "Редагувати вершини контуру": "Edit contour vertices",
  "Редагувати вирізи": "Edit cut-outs",
  // fields / projects / export
  "Відновлено останнє поле.": "Restored the last field.",
  "Немає збережених полів. Намалюй контур і збережи ().": "No saved fields. Draw a contour and save ().",
  "Збережених полів немає — імпортую з файлу…": "No saved fields — importing from a file…",
  "Проєкт завантажено з файлу.": "Project loaded from a file.",
  "Контур експортовано в .kml.": "Contour exported to .kml.",
  "Контур поля задано.": "Field contour set.",
  "KML без коректного контуру поля.": "KML without a valid field contour.",
  "У KML немає полігонів (Polygon).": "The KML has no polygons.",
  "Помилка читання KML: ": "KML read error: ",
  "Помилка читання проєкту: ": "Project read error: ",
  "Не вдалося зберегти: ": "Could not save: ",
  "Збережено: ": "Saved: ",
  "Скасовано.": "Cancelled.",
  "Не вдалося зберегти.": "Could not save.",
  "API недоступний.": "API unavailable.",
  "pywebview API недоступний.": "pywebview API unavailable.",
  // elevation / GPS location
  "Рахую висоти точок контуру…": "Computing contour elevations…",
  "Намалюй контур поля — тоді на «Карті висот» з'являться найвища й найнижча точки.":
    "Draw the field contour — then the «Elevation map» shows the highest and lowest points.",
  "Не вдалося отримати висоти (потрібен інтернет).": "Could not fetch elevations (internet required).",
  "Не вдалося отримати висоти.": "Could not fetch elevations.",
  "Точка зльоту: центр поля (з'явиться після побудови маршруту).": "Take-off point: field centre (appears after building the route).",
  "Шукаю ваше розташування…": "Locating you…",
  "Показую ваше розташування наживо.": "Showing your live location.",
  "Показ розташування вимкнено.": "Location display off.",
  "Геолокація недоступна на цьому пристрої.": "Geolocation is unavailable on this device.",
  "Не вдалося отримати GPS. Вийди на відкрите небо й спробуй ще раз.": "Could not get GPS. Go under open sky and try again.",
  "Локація заборонена. Дозволь: Налаштування → Додатки → Field Mission Planner → Дозволи → Локація.":
    "Location denied. Allow it: Settings → Apps → Field Mission Planner → Permissions → Location.",
  // connection / MAVLink / flight
  "Підключаюсь до дрона…": "Connecting to the drone…",
  "Відключено від дрона.": "Disconnected from the drone.",
  "Обери COM-порт або введи адресу.": "Choose a COM port or enter an address.",
  "Пристрій додано.": "Device added.",
  "Вибір скасовано (або Web Serial недоступний).": "Selection cancelled (or Web Serial unavailable).",
  "MAVLink-модуль не завантажено.": "MAVLink module not loaded.",
  "Заливаю місію в дрон…": "Uploading the mission to the drone…",
  "Зчитую місію з дрона…": "Reading the mission from the drone…",
  "Помилка заливки: ": "Upload error: ",
  "Помилка зчитування: ": "Read error: ",
  "Помилка підключення: ": "Connection error: ",
  "Не вдалося зчитати: ": "Could not read: ",
  "Маршрут НЕ залито в дрон. Натисни «Залити місію».": "Route NOT uploaded. Tap «Upload mission».",
  "План ЗМІНЕНО після заливки — у дроні СТАРА місія. Залий заново!": "Plan CHANGED after upload — the drone has the OLD mission. Upload again!",
  "Перевірено зчитуванням — збігається.": "Verified by read-back — matches.",
  "Спершу увімкни мотори: ARM (за потреби постав режим GUIDED).": "Arm the motors first: ARM (set GUIDED mode if needed).",
  "Місію завершено — остання точка досягнута.": "Mission complete — the last waypoint was reached.",
  "Посадка — апарат на землі (DISARM).": "Landed — the aircraft is on the ground (DISARM).",
  // ---- geofence upload (#12p3, opt-in) ----
  "Геозона залита: межа поля. Увімкни FENCE_ENABLE=1, коли будеш готовий.":
    "Geofence uploaded: field boundary. Enable it yourself (FENCE_ENABLE=1) when ready.",
  "Геозона залита: межа поля + {0} вирізів. Увімкни FENCE_ENABLE=1, коли будеш готовий.":
    "Geofence uploaded: field boundary + {0} cut-outs. Enable it yourself (FENCE_ENABLE=1) when ready.",
  "Геозону НЕ залито: {0}. Місія залита нормально.": "Geofence NOT uploaded: {0}. Mission uploaded fine.",
  "Контур поля передано сторожу ({0} вершин); геозона FC вимкнена.":
    "Field contour sent to the edge guard ({0} vertices); FC geofence is off.",
  "Контур поля сторожу: підтвердження не прийшло — на борту може лишитися старий контур. Перезалий місію.":
    "Field contour for the edge guard: no confirmation — the vehicle may still hold an old contour. Upload the mission again.",
  "Контур поля сторожу НЕ передано: {0}. Місія залита нормально.":
    "Field contour NOT sent to the edge guard: {0}. Mission uploaded fine.",
  "Дім поза межею поля — з увімкненим fence дрон не озброїться на цьому місці.":
    "Home is outside the field boundary — with the fence enabled, the drone will refuse to arm here.",
  "невідома помилка": "unknown error",
  // update
  "Перевіряю оновлення на сервері…": "Checking the server for updates…",
  "Не вдалося перевірити оновлення (немає інтернету / сервер недоступний).": "Could not check for updates (no internet / server unavailable).",
  "Не вдалося завантажити APK. Скачай вручну з вкладки «Додаток».": "Could not download the APK. Get it manually from the «App» tab.",
  // log
  "надіслано на сервер для аналізу": "sent to the server for analysis",
  "на сервер не пішло — скопійовано в буфер": "did not reach the server — copied to the clipboard",
  "Журнал польотів порожній.": "The flight log is empty.",
  "Журнал польотів порожній — ще не було записаних вильотів.": "The flight log is empty — no flights recorded yet.",
  // GPS guard states
  "GPS у нормі": "GPS OK",
  "GPS втрачено (немає 3D-фіксу) — ймовірне глушіння": "GPS lost (no 3D fix) — likely jamming",
  "ГЛУШІННЯ GPS": "GPS JAMMING",
  "СПУФІНГ GPS": "GPS SPOOFING",
  "HOME дрона (точка arm)": "Drone HOME (arm point)",
  // yes/no + online
  "так": "yes", "ні": "no",
  "● онлайн": "● online", "○ немає heartbeat": "○ no heartbeat",
  "● онлайн · дрон {0}, ще на лінку: {1}": "● online · drone {0}, also on the link: {1}",
  "○ дрон {0} мовчить, на лінку: {1}": "○ drone {0} silent, on the link: {1}",
  // ---- interpolated templates (used with tf(), {0}=value) ----
  "Місію залито в дрон ({0} пунктів).": "Mission uploaded to the drone ({0} items).",
  "У дроні поточна місія: {0} точок.": "Current mission on the drone: {0} waypoints.",
  "Режим {0} не дозволяє ARM — перемикаю на GUIDED…": "Mode {0} does not allow ARM — switching to GUIDED…",
  "У вас остання версія (v{0}).": "You have the latest version (v{0}).",
  "Заливаю місію в дрон… {0}/{1} точок": "Uploading the mission… {0}/{1} waypoints",
  "{0} збережених полів на карті — натисни на поле, щоб обрати для роботи.": "{0} saved fields on the map — tap a field to select it for work.",
});

Object.assign(window.FMP_TR, {
  "Зчитана місія НЕ збігається ({0}).": "The read-back mission does NOT match ({0}).",
  "розбіжності": "discrepancies",
  "Не вдалося залити місію.": "Could not upload the mission.",
});

Object.assign(window.FMP_TR, {
  "Статистика": "Statistics",
  "Статистика польотів": "Flight statistics",
  "Польотів": "Flights",
  "Годин": "Hours",
  "Кілометрів": "Kilometres",
  "Покрито": "Covered",
  "Сер. Га/хв": "Avg ha/min",
  "Га/хв": "ha/min",
  "Дата": "Date",
  "Поле": "Field",
  "Відстань": "Distance",
  "Час": "Time",
  "Батарея": "Battery",
  "Поправки": "Fixes",
  "{0}, остання {1} м": "{0}, last {1} m",
  "Журнал VIO": "VIO log",
  "{0} с": "{0} s",
  "{0} хв": "{0} min",
  "Сер. швидкість": "Avg speed",
  "з початку години": "This hour",
  "з початку дня": "Today",
  "усе": "All",
  "Немає польотів за обраний період.": "No flights in the selected period.",
});

Object.assign(window.FMP_TR, {
  "зроблено {0} · лишилось {1} га": "done {0} · left {1} ha",
  "виконано {0} {1}": "completed {0} {1}",
});

Object.assign(window.FMP_TR, {
  "Остання відома місія (з пам'яті) — підключись і перевір, чи вона ще в дроні.":
    "Last known mission (from memory) — connect and verify it's still on the drone.",
});

Object.assign(window.FMP_TR, {
  "Небезпеки (ЛЕП / стовпи)": "Hazards (power lines / poles)",
  "+ Стовп": "+ Pole",
  "+ ЛЕП": "+ Power line",
  "Запас обходу, м": "Avoidance clearance, m",
  "Підтягнути ЛЕП з OSM (тест)": "Import power lines from OSM (test)",
  "Вирізи ЛЕП / рельєф": "Power-line cuts / relief",
  "Ширина вирізу, м": "Cut width, m",
  "Знайти ЛЕП і вирізати (OSM)": "Find power lines and cut (OSM)",
  "Накреслити виріз вручну": "Draw a cut manually",
  "OSM неповний — перевір очима, це НЕ гарантія. Немає ЛЕП в OSM? Накресли виріз вручну.": "OSM is incomplete — verify with your eyes, it is NOT a guarantee. No lines in OSM? Draw a cut manually.",
  "Запас висоти над рельєфом, м": "Height clearance over relief, m",
  "Рельєф: висотні ліміти (карта висот)": "Relief: altitude limits (elevation map)",
  "Ширина вирізу ЛЕП, м": "Power-line cut width, m",
  "ЛЕП → вирізи (з шириною)": "Power lines → exclusion cuts (with width)",
  "OSM може бути неповним — перевір очима, це НЕ гарантія.": "OSM may be incomplete — verify with your eyes, it is NOT a guarantee.",
  "Небезпек: {0} (стовпів {1} · ліній {2})": "Hazards: {0} (poles {1} · lines {2})",
});


Object.assign(window.FMP_TR, {
  "Прогалини": "Gaps",
});

// ---- release-hygiene: EN entries missing for release 2.5.72 features (audit fix wave) ----
Object.assign(window.FMP_TR, {
  // "Швидка перевірка" verify-fast checkbox (label + tooltip)
  "Швидка перевірка (лише кількість точок)": "Fast verify (point count only)",
  "Лише кількість точок — швидше на слабкому ELRS, але НЕ звіряє координати":
    "Count only — faster on a weak ELRS link, but does NOT compare coordinates",
  // amber (verify-incomplete) verdict on a full upload + its "таймаут" fallback
  "Місію залито, але ПЕРЕВІРКА ЧИТАННЯМ НЕ ВДАЛАСЯ ({0}) — link заслабкий. Підійди ближче / під'єднай USB.":
    "Mission uploaded, but READ-BACK VERIFICATION FAILED ({0}) — the link is too weak. Move closer / connect USB.",
  "таймаут": "timeout",
  // resume (battery-swap remainder) upload verify verdicts — now built with tf({0},{1})
  "Залишок залито ({0} пунктів), але ЗЧИТАНА НЕ ЗБІГАЄТЬСЯ ({1}) — перевір перед стартом.":
    "The remainder was uploaded ({0} waypoints), but the READ-BACK DOES NOT MATCH ({1}) — check before starting.",
  "Залишок залито ({0} пунктів), але ПЕРЕВІРКА ЧИТАННЯМ НЕ ВДАЛАСЯ ({1}) — link заслабкий.":
    "The remainder was uploaded ({0} waypoints), but READ-BACK VERIFICATION FAILED ({1}) — the link is too weak.",
  // fence lost-ACK "ok with warning" — must read as uncertain, not stored
  "Геозона: підтвердження не прийшло — перевір перед увімкненням FENCE_ENABLE.":
    "Geofence: confirmation did not arrive — check before enabling FENCE_ENABLE.",
  // hazards (#13) dynamic action feedback
  "Стовп додано.": "Pole added.",
  "ЛЕП додано.": "Power line added.",
  "Постав стовп на карті.": "Place the pole on the map.",
  "Малюй лінію ЛЕП (подвійний клік = кінець).": "Draw the power line (double-click = end).",
  "Спочатку задай поле — імпорт ЛЕП шукає в його межах.": "Set the field first — power-line import searches within its boundary.",
  "Немає інтернету — імпорт ЛЕП недоступний офлайн.": "No internet — power-line import is unavailable offline.",
  "Шукаю ЛЕП в OSM…": "Searching OSM for power lines…",
  "Overpass недоступний — спробуй пізніше (планування не заблоковано).": "Overpass is unavailable — try again later (planning is not blocked).",
  "ЛЕП не знайдено в OSM для цього поля — це НЕ доказ, що їх нема. Перевір очима!":
    "No power lines found in OSM for this field — this is NOT proof there are none. Verify with your eyes!",
  "Небезпек: {0} (стовпів {1} · ліній {2} · рельєф {3})": "Hazards: {0} ({1} poles · {2} lines · {3} relief)",
  "Висота {0} м мінус запас {1} м → ліміт ≤ 0: на цій висоті лімітує будь-який рельєф. Збільш висоту або зменш запас.": "Altitude {0} m minus clearance {1} m → limit ≤ 0: any relief is limiting at this altitude. Raise the altitude or reduce the clearance.",
  "Вирізано {0} ділянок ЛЕП з OSM (ширина {1} м). OSM неповний — ПЕРЕВІР ОЧИМА! Зміни ширину й тисни ще раз — старі авто-вирізи заміняться. Перебудуй маршрут.": "Cut {0} power-line segments from OSM ({1} m wide). OSM is incomplete — VERIFY WITH YOUR EYES! Change the width and press again — the old auto-cuts are replaced. Rebuild the route.",
  "Виріз завширшки {0} м створено. Перебудуй маршрут — він його обійде.": "A {0} m wide cut was created. Rebuild the route — it will avoid it.",
  "Створено {0} виріз(ів) шириною {1} м з ліній ЛЕП. Перебудуй маршрут — він їх обійде; вирізи підуть і в геозону.": "Created {0} exclusion cut(s) {1} m wide from the power lines. Rebuild the route — it will avoid them; the cuts also go into the geofence.",
  "Рахую карту висот ({0} точок)…": "Sampling the elevation map ({0} points)…",
  "Рельєф: {0} зон(и), де поверхня ближче ніж {1} м до площини польоту (макс +{2} м від зльоту). Дані ~90 м — стовпи/дроти НЕ видно, перевір очима! Зони лише показуються (клік — видалити).": "Relief: {0} zone(s) where the surface is closer than {1} m to the flight plane (max +{2} m above takeoff). ~90 m data — poles/wires are NOT visible, verify with your eyes! Zones are display-only (click to delete).",
  "Рельєф ок: макс перепад +{0} м від точки зльоту, запас до площини польоту ≥ {1} м. (Дані ~90 м — стовпи не видно.)": "Relief OK: max rise +{0} m above takeoff, clearance to the flight plane ≥ {1} m. (~90 m data — poles not visible.)",
  "Підтягнуто {0} об'єктів ЛЕП з OSM (лише показ — перевір очима; уникання вимкнено за замовч.).":
    "Imported {0} power-line objects from OSM (display only — verify with your eyes; avoidance is off by default).",
  // safe-transit (#12) degradation warnings + map tooltip
  "Безпечний шлях на старт / додому": "Safe path to the start / home",
  "Безпечний шлях до старту не побудовано — політ напряму. Перевір межу поля та вирізи.":
    "Safe path to the start could not be built — flying straight. Check the field boundary and cut-outs.",
  "Безпечний шлях додому не побудовано — політ напряму. Перевір межу поля та вирізи.":
    "Safe path home could not be built — flying straight. Check the field boundary and cut-outs.",
  "Безпечний шлях до старту не побудовано — зліт напряму до першої точки.":
    "Safe path to the start could not be built — taking off straight to the first waypoint.",
  "Безпечний шлях додому не побудовано — RTL напряму.": "Safe path home could not be built — RTL straight.",
});

// ---- map drawing tools (Leaflet.draw) --------------------------------------
// Leaflet.draw's own strings are English; app.js feeds it the Ukrainian below via
// L.drawLocal and re-applies them (through t()) on a language switch.
Object.assign(window.FMP_TR, {
  "Скасувати креслення": "Cancel drawing",
  "Завершити креслення": "Finish drawing",
  "Завершити": "Finish",
  "Видалити останню точку": "Delete the last point",
  "Прибрати точку": "Undo point",
  "Накреслити контур поля або виріз": "Draw a field boundary or a cut-out",
  "Натисни на карті, щоб почати межу": "Click the map to start the boundary",
  "Натисни, щоб додати точку": "Click to add a point",
  "Натисни першу точку, щоб замкнути": "Click the first point to close the shape",
  "Зберегти зміни": "Save changes",
  "Скасувати зміни": "Discard changes",
  "Видалити все": "Delete all",
  "Редагувати вузли": "Edit vertices",
  "Немає що редагувати": "Nothing to edit",
  "Видалити фігуру": "Delete a shape",
  "Немає що видаляти": "Nothing to delete",
  "Тягни вузли, щоб виправити межу": "Drag the vertices to correct the boundary",
  "«Скасувати» — відкинути зміни": "«Discard changes» reverts your edits",
  "Натисни на фігуру, щоб видалити": "Click a shape to delete it",
  "Телеметрія на карті": "Telemetry on the map",
});

// ---- static UI strings that had no translation yet -------------------------
Object.assign(window.FMP_TR, {
  "BLE-пристрій": "BLE device",
  "— натисни «Сканувати» —": "— press «Scan» —",
  "Сканувати": "Scan",
  "Польотник зі SpeedyBee-Bluetooth або BLE-UART модуль. На BT-UART польотника має бути MAVLink (SERIALx_PROTOCOL=2), не MSP.":
    "A flight controller with SpeedyBee Bluetooth, or a BLE-UART module. The controller's BT UART must be set to MAVLink (SERIALx_PROTOCOL=2), not MSP.",
  "Якщо політник мовчить по Bluetooth — просто підключись раз по USB-OTG або WiFi: додаток сам налаштує його Bluetooth і перепідключиться.":
    "If the controller stays silent over Bluetooth, connect once over USB-OTG or WiFi: the app configures its Bluetooth itself and reconnects.",
  "Пауза місії": "Pause the mission",
  "Пауза тримає дрон на маршруті й на висоті — продовження без ризику.":
    "Pause holds the drone on the route at altitude — resuming is safe.",
  "Продовжувати місію після заміни батареї": "Resume the mission after a battery swap",
  "Мова / Language": "Language / Мова",
});

// ---- «Додаток» tab, rebuilt as one card per platform ------------------------
Object.assign(window.FMP_TR, {
  "Обприскування поля · ArduCopter та ArduPlane": "Field spraying · ArduCopter and ArduPlane",
  "Працює офлайн. Встановив раз — далі оновлюється звідси.":
    "Works offline. Install once — it updates itself from here.",
  "Веб-версія оновиться миттєво, APK — завантажиться й запропонує встановлення.":
    "The web version updates instantly; the APK downloads and offers to install.",
  "Android — APK": "Android — APK",
  "Повний зв'язок з польотником: USB-кабель, Bluetooth, WiFi. Завантаж → дозволь встановлення з невідомих джерел → відкрий.":
    "Full link to the flight controller: USB cable, Bluetooth, WiFi. Download → allow installation from unknown sources → open.",
  "Завантажити APK": "Download the APK",
  "У браузері на Android — лише планування: доступу до USB браузер не має.":
    "In an Android browser it plans only — the browser has no USB access.",
  "ПК — Windows / Mac": "PC — Windows / Mac",
  "Планування + дрон по USB-кабелю (WebSerial). Встанови окремим застосунком, щоб працювало офлайн.":
    "Planning + the drone over a USB cable (WebSerial). Install it as its own app to work offline.",
  "Встановити як додаток": "Install as an app",
  "У Chrome: меню (⋮) → «Встановити додаток».": "In Chrome: menu (⋮) → «Install app».",
  "iPhone / iPad": "iPhone / iPad",
  "скоро": "soon",
  "Apple не дозволяє ставити додатки із сайту. Збірка готова й перевірена, але чекає на TestFlight. Зв'язок з дроном на iOS — лише WiFi / ELRS-бекпак.":
    "Apple does not allow installing apps from a website. The build is ready and tested but waiting on TestFlight. On iOS the drone link is WiFi / ELRS backpack only.",
  "Бета-збірка": "Beta build",
  "Стара експериментальна гілка інтерфейсу": "An old experimental interface branch",
  "Ставиться": "Installs",
  "окремо": "separately",
  "Завантажити бету": "Download the beta",
});

Object.assign(window.FMP_TR, {
  "Записи зʼявляться після першого польоту з підключеним дроном — наліт, площа, га/хв.":
    "Records appear after the first flight with a connected drone — airtime, area, ha/min.",
});

// ---- wording fixes: one term per concept, labels that match what messages say ----
Object.assign(window.FMP_TR, {
  "Круглий розворот (діаметр = крок проходів)": "Rounded turn (diameter = pass spacing)",
  "Дрон закруглює розворот у кінці кожного проходу радіусом «крок / 2» — радіус виставляється автопілоту при заливці місії (будь-яким зʼєднанням; на INAV не діє). Точок маршруту не додається; на більшому радіусі дрон трохи зрізає торці проходів.":
    "The drone rounds the turn at the end of each pass with a radius of «spacing / 2» — the radius is set on the autopilot when the mission is uploaded (over any link; INAV ignores it). No extra waypoints are added; with a larger radius the drone trims the pass ends slightly.",
  "Залити місію в дрон": "Upload the mission to the drone",
  "Немає збережених полів. Намалюй контур на карті — поле збережеться саме.":
    "No saved fields yet. Draw a boundary on the map — the field saves itself.",
  "У браузері на Android USB йде через WebUSB — працює не з кожним польотником. Для польоту бери APK.":
    "In an Android browser USB goes through WebUSB — it does not work with every flight controller. For flying, use the APK.",
  "Карту НЕ збережено: жоден тайл не завантажився. Перевір мережу й спробуй ще раз.":
    "The map was NOT saved: not a single tile downloaded. Check the network and try again.",
});

Object.assign(window.FMP_TR, {
  "Оновлення для цієї збірки приходять через Google Play — відкрий Play і онови застосунок там.":
    "This build updates through Google Play — open Play and update the app there.",
});

Object.assign(window.FMP_TR, {
  "Політика конфіденційності": "Privacy policy",
});

// ---- the strings JS builds at runtime: status messages, map tooltips, confirms ----
// These stayed Ukrainian in EN mode because nothing ever looked them up. NOTE the
// TRAILING SPACES on the prefixes: t() matches the key EXACTLY (no whitespace
// collapsing, unlike the DOM walker), and these are concatenated with a value.
Object.assign(window.FMP_TR, {
  // terrain / elevation
  "Спочатку задай поле — рельєф перевіряється в його межах.":
    "Set the field first — the terrain is checked inside its boundary.",
  "Немає інтернету — карта висот недоступна офлайн.":
    "No internet — the elevation map is not available offline.",
  "Карта висот недоступна: ": "The elevation map is unavailable: ",
  "Карта висот недоступна (сервіс відповів не повністю).":
    "The elevation map is unavailable (the service replied incompletely).",

  // power lines (ЛЕП) → cut-outs
  "Спочатку задай поле — пошук ЛЕП іде в його межах.":
    "Set the field first — the power-line search runs inside its boundary.",
  "Немає інтернету — авто-пошук ЛЕП недоступний офлайн.":
    "No internet — the automatic power-line search does not work offline.",
  "Задай ширину вирізу, м.": "Set the cut-out width, m.",
  "Overpass недоступний — спробуй пізніше або накресли виріз вручну (планування не заблоковано).":
    "Overpass is unavailable — try later or draw the cut-out by hand (planning is not blocked).",
  "ЛЕП не знайдено в OSM для цього поля — це НЕ доказ, що їх нема. Перевір очима або накресли вручну!":
    "No power lines found in OSM for this field — that is NOT proof there are none. Check with your own eyes, or draw them by hand!",
  "Веди лінію вздовж ЛЕП (подвійний клік = кінець) — стане вирізом заданої ширини.":
    "Draw a line along the power line (double-click to finish) — it becomes a cut-out of the width you set.",
  "Замало точок для лінії.": "Not enough points for a line.",

  // drawing toolbar + destructive clear
  "Скасувати": "Cancel",
  "Зберегти": "Save",
  "Очистити поле? Контур, вирізи та маршрут буде видалено. Скасувати це неможливо.":
    "Clear the field? The boundary, the cut-outs and the route will be deleted. This cannot be undone.",

  // offline map download
  "Офлайн-карта недоступна в цьому середовищі.": "The offline map is not available in this environment.",
  "Немає активного шару карти.": "No active map layer.",
  "Немає тайлів для завантаження.": "No tiles to download.",

  // fields: pick / merge / import
  "Поле «": "Field «",
  "Обрано «": "Selected «",
  "Натисни, щоб працювати з «": "Tap to work with «",
  "Невірний вибір.": "Invalid selection.",
  "Модуль об'єднання недоступний.": "The merge module is unavailable.",
  "Вибрані контури не суміжні — в одне суцільне поле не зливаються (":
    "The selected boundaries are not adjacent — they do not merge into one continuous field (",
  "Об'єднано ": "Merged ",
  "Імпортовано контур із .kml": "Boundary imported from .kml",
  "Не вдалося прочитати файл. Спробуй «Відкрити через FMP» з файлового менеджера.":
    "Could not read the file. Try «Open with FMP» from the file manager.",

  // map tooltips (drawn per build, so they follow the language of the last build)
  "Виріз — клікни, щоб видалити (або «Редагувати вирізи» для вузлів)":
    "Cut-out — click to delete (or «Edit cut-outs» for its vertices)",
  "Межа проходів (півширини внесення від краю)": "Pass boundary (half a swath in from the edge)",
  "Площа внесення (ширина смуги = крок)": "Applied area (band width = spacing)",
  "Накладання — подвійне внесення": "Overlap — double application",
  "Прогалини — пропущено (не оброблено)": "Gaps — missed, not treated",
  "Сектор ": "Sector ",
  "Старт": "Start",
  "Фініш": "Finish",
  "Я тут": "I am here",
  "Дрон": "Drone",
  "Наступна точка": "Next waypoint",
  "Місія на дроні: старт": "Mission on the drone: start",
  "Безпечний шлях на старт / додому": "Safe path to the start / home",
  "HOME дрона (точка arm)": "Drone HOME (the arm point)",

  // Bluetooth / BLE
  "BLE-скан недоступний: ": "BLE scan unavailable: ",
  "Автоматично перепідключаюсь по Bluetooth…": "Reconnecting over Bluetooth automatically…",
  "Плата не зʼявилась по Bluetooth за 25 с — натисни «Сканувати» і підключись вручну.":
    "The board did not appear over Bluetooth within 25 s — tap «Scan» and connect manually.",
  "Bluetooth уже налаштований (": "Bluetooth is already configured (",
  "Bluetooth налаштовано (": "Bluetooth configured (",
  "Не знайшов UART для Bluetooth (усі зайняті) — надішли лог кнопкою «Лог».":
    "No free UART for Bluetooth — they are all taken. Send the log with the «Log» button.",
  "Bluetooth активовано — плата перезавантажується (~10 с). Далі: тип «Bluetooth (BLE)» → Сканувати → Підключити.":
    "Bluetooth enabled — the board is rebooting (~10 s). Then: type «Bluetooth (BLE)» → Scan → Connect.",

  // flight / mission
  "INAV: телеметрія й заливка/читання місій працюють; arm/режим/старт/RTL — лише з пульта (INAV не приймає їх по MAVLink).":
    "INAV: telemetry and mission upload/read work; arm/mode/start/RTL are transmitter-only — INAV does not accept them over MAVLink.",
  "Увімкнути мотори (ARM)? Тримай апарат під контролем.":
    "Arm the motors (ARM)? Keep the aircraft under control.",
  "Немає звʼязку з дроном.": "No link to the drone.",
  "Заливаю залишок місії…": "Uploading the rest of the mission…",
  "Залишок залито (": "Remainder uploaded (",
  "Продовжити місію": "Resume the mission",
  "У дроні НЕ поточний план (або місію не залито). Спершу натисни ":
    "The drone does NOT hold the current plan (or no mission was uploaded). First press ",
  "Продовжити з місця зупинки?\n\nПройдено ": "Resume from where it stopped?\n\nCompleted ",

  // log / sync
  "Лог (": "Log (",
  "Не вдалося синхронізувати: ": "Could not sync: ",
  "Помилка відновлення: ": "Restore error: ",
  // GPS-denied (VIO) mode
  "Без GPS (VIO): дім — точка на мапі": "No GPS (VIO): home is a point on the map",
  "Без GPS дрон знає, де він, лише відносно точки старту, яку компаньйон задає як origin EKF (vio_onboard --origin), а куди дивиться — з компаса. Постав дім точно там, де дрон стоятиме на старті.": "Without GPS the drone knows where it is only relative to the take-off point, which the companion sets as the EKF origin (vio_onboard --origin), and which way it faces from the compass. Put home exactly where the drone will stand at take-off.",
  "Поставити дім на мапі": "Set home on the map",
  "Допуск дрейфу, м": "Drift tolerance, m",
  "mount_yaw виміряно (rig.json)": "mount_yaw measured (rig.json)",
  "Копіювати --origin для vio.args": "Copy --origin for vio.args",
  "Дім не поставлено.": "Home is not set.",
  "Дім (старт без GPS)": "Home (GPS-denied take-off)",
  "Поле: ": "Field: ",
  " м на ": " m at ",
  ") від дому": ") from home",
  "Поле ще не задано.": "No field yet.",
  "Ніс дрона: ": "Drone nose: ",
  " — поле ": " — field ",
  " під ": " at ",
  "попереду": "ahead",
  "позаду": "behind",
  "праворуч": "to the right",
  "ліворуч": "to the left",
  "Ніс дрона: невідомо (немає звʼязку з FC).": "Drone nose: unknown (no link to the FC).",
  "Маршрут: найдальша точка ": "Route: farthest point ",
  " м від дому, з дорогою туди й назад ~": " m from home, with the way out and back ~",
  " м.": " m.",
  "Досяжність VIO при допуску ": "VIO reach at a tolerance of ",
  " м": " m",
  " (без калібрування)": " (uncalibrated)",
  "недосяжно навіть 100 м": "not even 100 m",
  "понад виміряне": "beyond the measured data",
  " — маршрут довший, точність не гарантована.": " — the route is longer, accuracy is not assured.",
  "Origin на FC: ": "Origin on the FC: ",
  " м від дому": " m from home",
  " — vio_onboard відмовить (код 16): перевір точку старту й --origin.": " — vio_onboard will refuse (exit 16): check the take-off point and --origin.",
  "Origin на FC ще не задано — його ставить Pi на старті vio_onboard.": "No origin on the FC yet — the Pi sets it when vio_onboard starts.",
  "Координати дому: два числа «широта, довгота».": "Home coordinates: two numbers, \"lat, lon\".",
  "Клікни на мапі точку старту дрона.": "Click the drone's take-off point on the map.",
  "Дім поставлено.": "Home set.",
  "Дім підтверджено.": "Home confirmed.",
  "Дім «Д» відновлено з пам'яті поля. Торкнись його на мапі, якщо дрон стоїть там, і залий знову.":
    "Home «D» was restored from the field's memory. Tap it on the map if the drone stands there, and upload again.",
  "Увага: телефон за {0} м від «Д» (GPS телефона може брехати).":
    "Warning: the phone is {0} m from «D» (the phone's GPS may lie).",
  "Скопійовано: два рядки для vio.args.": "Copied: two lines for vio.args.",
  "Скопіюй у vio.args:": "Copy into vio.args:",
  "Дім записано у FC як origin — Pi візьме його сам.": "Home written to the FC as the origin — the Pi takes it from there.",
  "FC уже тримає інший origin за ": "The FC already holds another origin ",
  " м — перезавантаж FC на точці старту й залий місію ще раз.": " m away — reboot the FC at the take-off point and upload the mission again.",
  "Origin у FC не записано: ": "Origin not written to the FC: ",
  "Компас здоровий.": "Compass healthy.",
  "Компас нездоровий — без GPS курс лише з нього: калібрування (А3) до зльоту.": "Compass unhealthy — without GPS it is the only heading: calibrate it (A3) before take-off.",
  "Постав дім точно там, де дрон стоятиме на старті. При заливці місії FMP запише його у FC як точку відліку (origin) — далі Pi і FC беруть її самі; курс дає компас.": "Put home exactly where the drone will stand at take-off. On upload FMP writes it to the FC as the origin — the Pi and the FC take it from there; heading comes from the compass.",
  "Супутник + назви (Google)": "Satellite + labels (Google)",
  "Esri супутник + назви": "Esri satellite + labels",
  "Схема (назви)": "Street map",
  "Карта висот (рельєф)": "Elevation map (relief)",
  // ---- last user-visible strings of #3: log message, default field name, the public issue ----
  "FMP лог": "FMP log",
  " рядків) ": " lines) ",
  "надіслано на сервер для аналізу": "sent to the developer for analysis",
  "збережено — надішлеться автоматично, коли зʼявиться інтернет (скопійовано в буфер)": "saved — it will be sent automatically once there is internet (copied to the clipboard)",
  " — звіт про помилку": " — bug report",
  "\nпомилок у лозі: ": "\nerrors in the log: ",
  "ID звіту: ": "Report ID: ",
  " (повний лог — у розробника, приватно)": " (the full log is with the developer, privately)",
  "повний лог не надіслано (немає інтернету)": "the full log was not sent (no internet)",
  "\n--- помилки (останні ": "\n--- errors (last ",
  "Вкажи висоту польоту — щонайменше 1 м.": "Enter the flight altitude — at least 1 m.",
  "Увага: {0} м маршруту йде через виріз або за межею поля — перевір на карті.": "Warning: {0} m of the route runs through a cut-out or outside the field — check it on the map.",
  "Контур перетинає сам себе — перемалюй поле, обходячи його по колу.": "The contour crosses itself — redraw the field, going around it in one direction.",
  "оновити": "update",
  "Доступна нова версія v{0}. Натисни на номер версії вгорі панелі, щоб оновити.": "A new version v{0} is available. Tap the version number at the top of the panel to update.",
  // ---- planning-engine errors (engine/api.py) — shown through setMsg(), #88 ----
  "Потрібно щонайменше 3 точки полігону.": "The field contour needs at least 3 points.",
  "Забагато ліній поділу — зменши кількість секторів.": "Too many split lines — use fewer sectors.",
  "Сектор замалий для покриття — змісти лінію поділу або зменши крок/відступ.": "A sector is too small to cover — move the split line or reduce the spacing / edge margin.",
  "Поле замале для цього кроку — зменши крок або відступ.": "The field is too small for this spacing — reduce the spacing or the edge margin.",
  "Не вдалося побудувати проходи — спробуй менший крок або інший кут.": "Couldn't build the passes — try a smaller spacing or another pass angle.",
  "Вкажи порт/адресу (напр. COM7 або udp:127.0.0.1:14550).": "Enter a port or address (e.g. COM7 or udp:127.0.0.1:14550).",
  "Спочатку побудуй маршрут.": "Build the route first.",
  "image_b64 не декодується як base64.": "The photo could not be decoded (bad base64).",
  "Немає зв'язку ні з мостом UDP, ні з бекпаком: ": "No link to the UDP bridge or to the backpack: ",
  " Бекпак із прошивкою FMP на тій самій WiFi знаходиться сам (або впиши його IP в «Адреса»); стоковий — лише через міст: python3 scripts/udp_ws_bridge.py (з репозиторію FMP) на цьому комп'ютері, тоді «Підключити» ще раз. Або під'єднайся кабелем.": " A backpack with the FMP firmware on the same WiFi is found automatically (or type its IP into «Address»); a stock one works only through the bridge: run python3 scripts/udp_ws_bridge.py (from the FMP repository) on this computer, then press «Connect» again. Or connect by cable.",
  "Браузер заблокував вікно моста — дозволь спливні вікна для цього сайту.": "The browser blocked the connection window — allow pop-ups for this site and press Connect again.",
  // ---- dynamic strings built in app.js (issue #3, 2026-11-12) ----
  "Моє місце (наживо)": "My location (live)",
  "Стежити за дроном": "Follow the drone",
  "макс": "max",
  "мін": "min",
  "я": "me",
  "до макс": "to max",
  "Найвища точка контуру": "Highest point of the outline",
  "Найнижча точка контуру": "Lowest point of the outline",
  "Висоти поля: макс {0} · мін {1} · Δ {2} м": "Field elevations: max {0} · min {1} · Δ {2} m",
  " · моя {0} м · до макс {1} м": " · mine {0} m · to max {1} m",
  " · увімкни «Моє місце» для своєї висоти": " · turn on «My location» for your own elevation",
  "Контур": "Outline",
  "Виріз": "Cut-out",
  "Стовп": "Pole",
  "Рельєф": "Terrain",
  "Рельєф +{0} м": "Terrain +{0} m",
  " (карта висот ~90 м — перевір очима!)": " (elevation map ~90 m — check by eye!)",
  "ЛЕП": "Power line",
  " (OSM — перевір очима!)": " (OSM — check by eye!)",
  " — клікни, щоб видалити": " — click to remove",
  "Помилка виклику сервера: ": "Server call failed: ",
  "Немає інтернету, а офлайн-рушій недоступний. Перезапусти застосунок.": "No internet, and the offline engine is unavailable. Restart the app.",
  "Невідома помилка.": "Unknown error.",
  "• Секція {0}": "• Section {0}",
  "Кут {0}° — маршрут оновлено наживо.": "Angle {0}° — route updated live.",
  "Маршрут готовий. Можна експортувати маршрут або контур.": "Route ready. You can export the route or the outline.",
  "Це ~{0} тайлів — багато. Намалюй поле або зменши масштаб. Все одно качати?": "That is ~{0} tiles — a lot. Draw the field or zoom out. Download anyway?",
  "Завантажую карту офлайн: {0}/{1}…": "Downloading the offline map: {0}/{1}…",
  "Карту збережено частково: {0} з {1} тайлів ({2} не вдалося). Місцями буде порожньо — повтори при кращій мережі.": "Map saved partly: {0} of {1} tiles ({2} failed). Some spots will be blank — repeat on a better network.",
  "Карту збережено офлайн: {0} тайлів. Район працює без мережі.": "Map saved offline: {0} tiles. The area works without a network.",
  "Вирізи збережено ({0}). Зберігаються з проєктом («Зберегти»). Перебудуй маршрут.": "Cut-outs saved ({0}). They are kept with the project («Save»). Rebuild the route.",
  "Немає вирізів. Намалюй виріз (Додати виріз).": "No cut-outs. Draw one (Add cut-out).",
  "Точка зльоту (центр поля): {0} · висота ґрунту…": "Take-off point (field centre): {0} · ground elevation…",
  "Точка зльоту (центр поля): {0} · висота ґрунту ~{1} м": "Take-off point (field centre): {0} · ground elevation ~{1} m",
  "Точка зльоту (центр поля): {0}": "Take-off point (field centre): {0}",
  "Поле «{0}» обрано для роботи. Натисни «Побудувати маршрут».": "Field «{0}» selected. Press «Build route».",
  "Поле ": "Field ",
  "Поле збережено автоматично як «{0}» (на цьому пристрої).": "Field saved automatically as «{0}» (on this device).",
  " · зроблено {0} га · ×{1}": " · done {0} ha · ×{1}",
  "Поля на цьому пристрої:\n{0}\n\nНОМЕР — відкрити · «del N» — видалити · «file» — з файлу:": "Fields on this device:\n{0}\n\nNUMBER — open · «del N» — delete · «file» — from a file:",
  "Поле «{0}» видалено.": "Field «{0}» deleted.",
  "Поле «{0}» завантажено.": "Field «{0}» loaded.",
  "Файл не є коректним KML/XML (можливо, це KMZ-архів — розпакуй у .kml).": "The file is not valid KML/XML (it may be a KMZ archive — unzip it to .kml).",
  "У KML не знайдено контуру (Polygon/LineString).": "No outline found in the KML (Polygon/LineString).",
  "Контур ": "Outline ",
  "Порожньо.": "Empty.",
  "{0} га · торкнись, щоб вибрати": "{0} ha · tap to select",
  "Торкнись контуру на карті": "Tap an outline on the map",
  "Працювати з полем": "Work with this field",
  "Об'єднати {0} контурів у одне": "Merge {0} outlines into one",
  "Обрано «{0}». Автозбереження — при заливці в дрон.": "Selected «{0}». Saved automatically on upload to the drone.",
  "Вибрані контури не суміжні — в одне суцільне поле не зливаються ({0} окремих частин). Обери контури, що торкаються.": "The selected outlines are not adjacent — they do not merge into one solid field ({0} separate parts). Pick outlines that touch.",
  "Об'єднане поле": "Merged field",
  "Об'єднано {0} контурів у одне поле.": "Merged {0} outlines into one field.",
  "{0} контурів у файлі — торкайся, щоб вибрати (один або кілька), далі кнопка знизу.": "{0} outlines in the file — tap to select (one or several), then the button below.",
  "Недавні:": "Recent:",
  "Переімпортувати ": "Re-import ",
  "Збережено прогрес: пройдено {0} з {1} точок. Щоб продовжити — натисни «Старт місії» ТУТ (і на землі, і в повітрі): додаток заллє залишок ({2} точок) і дрон підніметься на задану висоту, перш ніж летіти далі. УВАГА: якщо просто повернути AUTO тумблером на пульті, ArduPilot полетить до точки навскіс з поточної висоти — саме тому продовжуй через додаток.": "Progress saved: {0} of {1} points flown. To continue, press «Start mission» HERE (on the ground or in the air): the app uploads the rest ({2} points) and the drone climbs to the set altitude before flying on. WARNING: if you just switch back to AUTO on the transmitter, ArduPilot flies to the point diagonally from its current altitude — that is why you continue through the app.",
  " — драйвер невідомий": " — unknown driver",
  "USB-пристрій не знайдено — під'єднай політник кабелем (OTG) і онови.": "No USB device found — connect the flight controller with a cable (OTG) and refresh.",
  "USB-послідовний пристрій": "USB serial device",
  "Натисни «Вибрати пристрій» і обери свій політник у вікні браузера.": "Press «Choose device» and pick your flight controller in the browser window.",
  "Прямий USB недоступний у цьому браузері. На Android встанови APK (кнопка «Android» нижче) або під'єднайся через мережу (UDP/TCP).": "Direct USB is not available in this browser. On Android install the APK (the «Android» button below) or connect over the network (UDP/TCP).",
  "Bluetooth доступний лише в Android-застосунку (APK).": "Bluetooth is only available in the Android app (APK).",
  "BLE-пристрій не вибрано — натисни «Сканувати» і вибери зі списку.": "No BLE device chosen — press «Scan» and pick one from the list.",
  "Немає зв'язку з мостом UDP: {0} Браузер не приймає UDP напряму — запусти на цьому комп'ютері міст: python3 scripts/udp_ws_bridge.py (з репозиторію FMP), тоді «Підключити» ще раз. Або під'єднайся кабелем.": "No connection to the UDP bridge: {0} The browser cannot take UDP directly — run the bridge on this computer: python3 scripts/udp_ws_bridge.py (from the FMP repository), then «Connect» again. Or connect with a cable.",
  "Пристрій не вибрано. Натисни «Вибрати пристрій», обери політник у списку, тоді «Підключити».": "No device chosen. Press «Choose device», pick the flight controller in the list, then «Connect».",
  "Цей браузер не підтримує USB. На Android потрібен Chrome; або під'єднайся через мережу (TCP/UDP до WiFi-моста).": "This browser does not support USB. On Android you need Chrome; or connect over the network (TCP/UDP to a WiFi bridge).",
  "Пристрій не вибрано (або діалог не відкрився). Натисни «Підключити» ще раз і обери порт у списку.": "No device chosen (or the dialog did not open). Press «Connect» again and pick the port in the list.",
  "USB-порт не відкрився: {0}. На Android Chrome частина польотників невидна для WebUSB (система перехоплює USB-serial) — тоді треба нативний APK або підключення через WiFi/мережу.": "The USB port did not open: {0}. On Android Chrome some flight controllers are invisible to WebUSB (the system grabs USB-serial) — then you need the native APK or a WiFi/network connection.",
  "Не вдалося завантажити MAVLink-специфікації.": "Could not load the MAVLink specifications.",
  "Немає звʼязку.": "No connection.",
  "У цій сесії місію не заливали — нема з чим порівняти.": "No mission was uploaded in this session — nothing to compare with.",
  "Спочатку побудуй маршрут.": "Build the route first.",
  "Зчитана місія не збігається — перевір.": "The mission read back does not match — check it.",
  "контур поля вироджений — замало вершин для геозони": "the field outline is degenerate — too few vertices for a geofence",
  "стан моторів не змінився": "the motor state did not change",
  "Увімкнення моторів не підтверджено: {0}": "Arming not confirmed: {0}",
  "Вимкнення моторів не підтверджено: {0}": "Disarming not confirmed: {0}",
  "Невідома дія: ": "Unknown action: ",
  "(без імені)": "(no name)",
  "Скан не запустився.": "The scan did not start.",
  "Bluetooth уже налаштований ({0}), але минула BLE-спроба мовчала — надішли лог кнопкою «Лог».": "Bluetooth is already set up ({0}), but the last BLE attempt stayed silent — send the log with the «Log» button.",
  "Bluetooth налаштовано ({0}). Перезавантажую плату і перепідключусь сам…": "Bluetooth set up ({0}). Rebooting the board, I will reconnect by myself…",
  "Підключено до дрона.": "Connected to the drone.",
  " Політник мовчить — запамʼятав: підключись по USB-OTG або WiFi, і я налаштую Bluetooth сам і перепідключусь автоматично.": " The flight controller is silent — noted: connect over USB-OTG or WiFi and I will set up Bluetooth myself and reconnect automatically.",
  "Не вдалося підключитись.": "Could not connect.",
  "немає": "none",
  "Сигнал у нормі": "Signal OK",
  "Критично мало супутників ({0}) — ймовірне глушіння": "Critically few satellites ({0}) — likely jamming",
  "Дуже погана точність GPS (HDOP {0}) — глушіння/перешкоди": "Very poor GPS accuracy (HDOP {0}) — jamming/interference",
  "Слабкий сигнал (супутників {0}, HDOP {1})": "Weak signal (satellites {0}, HDOP {1})",
  "Стрибок позиції {0} м за {1} с (≈{2} м/с) при швидкості {3} м/с — підозра на СПУФІНГ": "Position jump of {0} m in {1} s (≈{2} m/s) at a speed of {3} m/s — SPOOFING suspected",
  "Перевіряю сигнал GPS…": "Checking the GPS signal…",
  "Захист вимкнено": "Protection off",
  "Немає звʼязку з дроном": "No link to the drone",
  "Очікую фікс GPS…": "Waiting for a GPS fix…",
  "Слабкий сигнал GPS": "Weak GPS signal",
  "фікс {0}, супутників {1}": "fix {0}, satellites {1}",
  "Політ записано ({0} хв, частковий). Оцінки часу відкалібруються.": "Flight logged ({0} min, partial). Time estimates will calibrate.",
  "Політ записано ({0} хв). Оцінки часу відкалібруються.": "Flight logged ({0} min). Time estimates will calibrate.",
  "Журнал експортовано ({0} вильотів).": "Log exported ({0} sorties).",
  "Записи робіт експортовано ({0}) у CSV.": "Work records exported ({0}) to CSV.",
  "Лінк": "Link",
  "Режим": "Mode",
  "Стан": "State",
  "Телеметрія": "Telemetry",
  "Висота": "Altitude",
  "Швидкість": "Speed",
  "Точка": "Waypoint",
  "Прогрес": "Progress",
  "До точки": "To waypoint",
  "Лишилось": "Remaining",
  "До завершення": "To finish",
  "До посадки": "To landing",
  "Повідомл.": "Message",
  "лише heartbeat — потоки не йдуть (канал/ціль?)": "heartbeat only — streams are not coming (link/target?)",
  "потоки йдуть, але GPS без фіксу — під небо": "streams are coming, but GPS has no fix — get under open sky",
  "телеметрія + GPS": "telemetry + GPS",
  "зліт": "take-off",
  "повертається додому": "returning home",
  "Не вдалося залити залишок.": "Could not upload the remainder.",
  "Натисни «Старт місії» — дрон підніметься вертикально на задану висоту і продовжить.": "Press «Start mission» — the drone climbs vertically to the set altitude and continues.",
  "Увімкни мотори і натисни «Старт місії» — дрон злетить на задану висоту і продовжить.": "Arm the motors and press «Start mission» — the drone takes off to the set altitude and continues.",
  "Залишок залито ({0} пунктів).": "Remainder uploaded ({0} items).",
  "Продовження місії": "Continue the mission",
  "{0}: виконано.": "{0}: done.",
  "не вдалося": "failed",
  "{0}: помилка {1}": "{0}: error {1}",
  "Режим {0}": "Mode {0}",
  "Доступна v{0}. Завантажую APK — встановлення почнеться автоматично, лише підтверди.": "v{0} is available. Downloading the APK — installation starts automatically, just confirm.",
  "Доступна v{0}. На ПК відкрий додаток у Chrome/Edge — там завжди свіжа версія (і дрон по кабелю працює).": "v{0} is available. On a PC open the app in Chrome/Edge — it is always the latest version there (and the drone over a cable works).",
  "Доступна v{0}. Оновлюю…": "v{0} is available. Updating…",
  "немає звʼязку": "no connection",
  "На дроні: {0} пунктів ({1} точок маршруту) — показано блакитним.": "On the drone: {0} items ({1} route points) — shown in light blue.",
  " Збігається з планом.": " Matches the plan.",
  "У дроні НЕ поточний план (або місію не залито). Спершу натисни «Залити місію». Все одно запустити те, що ЗАРАЗ у дроні?": "The drone does NOT hold the current plan (or no mission was uploaded). Press «Upload mission» first. Start what is IN the drone NOW anyway?",
  "Дрон у повітрі: він підніметься ВЕРТИКАЛЬНО на задану висоту, а тоді полетить далі.": "The drone is in the air: it climbs VERTICALLY to the set altitude, then flies on.",
  "Дрон злетить на задану висоту і продовжить обробіток.": "The drone takes off to the set altitude and continues the work.",
  "Продовжити з місця зупинки?\n\nПройдено {0} з {1} точок. Заллю залишок ({2} точок).\n{3}\n\n«Скасувати» = почати поле спочатку.": "Continue from where it stopped?\n\n{0} of {1} points flown. I will upload the rest ({2} points).\n{3}\n\n«Cancel» = start the field from the beginning.",
  "Запустити місію в AUTO? Апарат полетить за маршрутом.": "Start the mission in AUTO? The aircraft will fly the route.",
  "Дрон уже в повітрі. Місія почнеться з вертикального набору на задану висоту над поточною точкою, і лише тоді він піде по маршруту. Запустити?": "The drone is already in the air. The mission starts with a vertical climb to the set altitude over the current point, and only then follows the route. Start?",
  "Старт місії": "Start mission",
  "Пн": "N",
  "ПнСх": "NE",
  "Сх": "E",
  "ПдСх": "SE",
  "Пд": "S",
  "ПдЗх": "SW",
  "Зх": "W",
  "ПнЗх": "NW",
});

// Messages with numbers inside: t() tries these after the exact table. [RegExp, EN].
window.FMP_TR_RE = [
  [/^Поле завелике: (\d+) га \(межа (\d+) га\)\. Схоже, контур намальовано на віддаленій карті — наблизь карту до поля й намалюй контур ще раз\.$/,
    "The field is too large: $1 ha (limit $2 ha). The contour was probably drawn on a zoomed-out map — zoom in to the field and draw it again."],
  [/^Фото-імпорт недоступний на цьому пристрої \(потрібен сервер з OpenCV\/tesseract\): ([\s\S]*)$/,
    "Photo import is not available on this device (it needs a server with OpenCV/tesseract): $1"],
  [/^Невідомий формат: ([\s\S]*)$/, "Unknown format: $1"],
  [/^Невідома дія: ([\s\S]*)$/, "Unknown action: $1"],
  [/^(Увімкнення|Вимкнення) моторів не підтверджено: ([\s\S]*)$/,
    function (m, a, why) { return (a === "Увімкнення" ? "Arming" : "Disarming") + " not confirmed: " + why; }],
];
