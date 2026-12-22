/*
 * Animated Appliance Card – animowana karta AGD (pralki, suszarki, zmywarki, lodówki, piekarniki, piece gazowe, drukarki) dla Home Assistant
 * https://github.com/Webdroonix/ha-animated-appliance-card  (MIT)
 *
 * Rysunki są generowane w przeglądarce (SVG + SMIL): typ urządzenia (od przodu / od góry EU / od góry US),
 * styl (kolory i układ typowe dla marek – bez logo) i etap (pranie, para, płukanie, wirowanie, suszenie...).
 * Obrazek zmienia się tylko przy zmianie etapu, więc animacja nie zaczyna się od nowa przy każdej aktualizacji.
 */
const ALC_VERSION = "3.7.0";

/* ============================== TEKSTY ============================== */
const ALC_T = {
  pl: {
    washer: "Pralka", dryer: "Suszarka",
    off: "Wyłączona", idle: "Gotowa", fill: "Nabiera wody", wash: "Pierze", prewash: "Pranie wstępne", soak: "Namacza",
    heat: "Grzeje wodę", steam: "Para", rinse: "Płucze", drain: "Odpompowuje", spin: "Wiruje",
    dry: "Suszy", cool: "Chłodzi", anticrease: "Antygniecenie", done: "Gotowe ✓", pause: "Pauza", door: "Drzwi otwarte",
    error: "Błąd", unavailable: "Niedostępna",
    d_fill: "WODA", d_wash: "PRANIE", d_prewash: "WSTĘPNE", d_soak: "NAMACZ.", d_heat: "GRZANIE", d_steam: "PARA",
    d_rinse: "PŁUKANIE", d_drain: "POMPA", d_spin: "WIROWANIE", d_dry: "SUSZENIE", d_cool: "CHŁODZ.",
    d_anticrease: "ANTYGNIEC.", d_done: "KONIEC", d_done_dryer: "SUCHE", d_pause: "PAUZA", d_door: "OTWARTA", d_error: "BŁĄD",
    s_wash: "Pranie", s_rinse: "Płukanie", s_spin: "Wirowanie", s_dry: "Suszenie", s_cool: "Chłodzenie", s_anticrease: "Antygniecenie",
    end_at: "koniec ok.", rpm: "obr.", cold: "zimna", take_out: "Wyjmij pranie 👕", idle_hint: "Wybierz program i naciśnij Start",
    off_hint: "Urządzenie jest wyłączone", program: "Program", steam_on: "z parą", cycle: "Cykl",
    dishwasher: "Zmywarka", fridge: "Lodówka", oven: "Piekarnik", freezer: "Zamrażarka",
    preheat: "Nagrzewa się", cook: "Piecze", oven_cool: "Studzi się", clean: "Czyszczenie", cooling: "Chłodzi", boost: "Ekspres ❄",
    eco: "Tryb eko 🌿", alarm: "Alarm!", fridge_door: "Drzwi otwarte!", dish_dry: "Suszy", dish_done: "Czyste ✨", dish_wash: "Myje", dish_prewash: "Mycie wstępne", s_dish_wash: "Mycie", d_dish_wash: "MYCIE", d_dish_prewash: "WSTĘPNE", take_out_dish: "Naczynia czyste – można wyjmować ✨",
    food_ready: "Gotowe – smacznego! 🍽", open_for: "otwarte od", upper: "Góra", lower: "Dół",
    d_preheat: "NAGRZEW.", d_cook: "PIECZENIE", d_oven_cool: "STUDZENIE", d_clean: "PIROLIZA", d_dish_done: "CZYSTE",
    s_dish_dry: "Suszenie", s_preheat: "Nagrzewanie", s_cook: "Pieczenie",
    m_conventional: "Góra-dół", m_fan: "Termoobieg", m_grill: "Grill", m_steam: "Para", m_clean: "Czyszczenie", m_warm: "Podgrzewanie",
    m_defrost: "Rozmrażanie", m_bottom: "Grzałka dolna", m_top: "Grzałka górna",
    boiler: "Piec gazowy", ch: "Grzeje dom", dhw: "Grzeje wodę", frost: "Ochrona przed mrozem", b_idle: "Czuwa", b_off: "Wyłączony",
    clean_room_q: "Posprzątać: {room}?",
    heat_pump: "Pompa ciepła", ac: "Klimatyzacja", vacuum: "Robot sprzątający", defrost: "Odszranianie", d_defrost: "ODSZR.",
    ac_cool: "Chłodzi", ac_heat: "Grzeje", ac_dry: "Osusza", ac_fan: "Wentyluje", ac_idle: "Trzyma temperaturę",
    cleaning: "Sprząta", returning: "Wraca do bazy", docked: "W bazie", charging: "Ładuje się", v_idle: "Czeka",
    fan_l: "nawiew", swing_on: "klapka w ruchu", outdoor: "na zewnątrz", compressor: "sprężarka", battery: "bateria", mop: "mopuje", cleaned: "posprzątane", v_hint: "Gotowa do sprzątania",
    d_ch: "CO", d_dhw: "CWU", d_frost: "MRÓZ", modulation: "moc", supply: "zasilanie", hot_water: "woda", pump_on: "pompa pracuje",
    printer: "Drukarka", printing: "Drukuje", scanning: "Skanuje", copying: "Kopiuje", warmup: "Przygotowuje się", sleep: "Uśpiona",
    jam: "Zacięcie papieru", no_paper: "Brak papieru", no_ink: "Brak atramentu", no_toner: "Brak tonera", cover: "Otwarta pokrywa",
    d_p_idle: "GOTOWA", d_printing: "DRUK", d_scanning: "SKAN", d_copying: "KOPIA", d_warmup: "CZEKAJ", d_jam: "ZACIĘCIE",
    d_no_paper: "PAPIER", d_no_ink: "ATRAMENT", d_no_toner: "TONER", d_cover: "POKRYWA",
    p_hint: "Gotowa do drukowania", hint_paper: "Włóż papier do podajnika 📄", hint_jam: "Wyjmij zacięty papier", hint_ink: "Dolej atramentu 🖋",
    hint_toner: "Wymień toner", hint_low_ink: "Kończy się atrament – warto kupić zapas", hint_low_toner: "Kończy się toner – warto kupić zapas",
    hint_cover: "Zamknij pokrywę", hint_sleep: "Obudzi się sama, gdy coś wyślesz do druku",
    pages: "stron", low_ink: "mało atramentu", low_toner: "mało tonera", low_paper: "mało papieru", output_full: "pełna taca wyjściowa", maint: "potrzebna konserwacja",
  },
  en: {
    washer: "Washer", dryer: "Dryer",
    off: "Off", idle: "Ready", fill: "Filling", wash: "Washing", prewash: "Pre-wash", soak: "Soaking",
    heat: "Heating", steam: "Steam", rinse: "Rinsing", drain: "Draining", spin: "Spinning",
    dry: "Drying", cool: "Cooling", anticrease: "Anti-crease", done: "Done ✓", pause: "Paused", door: "Door open",
    error: "Error", unavailable: "Unavailable",
    d_fill: "FILL", d_wash: "WASH", d_prewash: "PREWASH", d_soak: "SOAK", d_heat: "HEAT", d_steam: "STEAM",
    d_rinse: "RINSE", d_drain: "DRAIN", d_spin: "SPIN", d_dry: "DRYING", d_cool: "COOL",
    d_anticrease: "ANTICREASE", d_done: "END", d_done_dryer: "DRY", d_pause: "PAUSE", d_door: "OPEN", d_error: "ERROR",
    s_wash: "Wash", s_rinse: "Rinse", s_spin: "Spin", s_dry: "Dry", s_cool: "Cool down", s_anticrease: "Anti-crease",
    end_at: "ends ~", rpm: "rpm", cold: "cold", take_out: "Take the laundry out 👕", idle_hint: "Pick a program and press Start",
    off_hint: "The appliance is off", program: "Program", steam_on: "with steam", cycle: "Cycle",
    dishwasher: "Dishwasher", fridge: "Fridge", oven: "Oven", freezer: "Freezer",
    preheat: "Preheating", cook: "Cooking", oven_cool: "Cooling down", clean: "Self-clean", cooling: "Cooling", boost: "Express ❄",
    eco: "Eco mode 🌿", alarm: "Alarm!", fridge_door: "Door open!", dish_dry: "Drying", dish_done: "Clean ✨", dish_wash: "Washing", dish_prewash: "Pre-wash", s_dish_wash: "Wash", d_dish_wash: "WASH", d_dish_prewash: "PREWASH", take_out_dish: "Dishes are clean ✨",
    food_ready: "Ready – enjoy! 🍽", open_for: "open for", upper: "Upper", lower: "Lower",
    d_preheat: "PREHEAT", d_cook: "COOKING", d_oven_cool: "COOLING", d_clean: "PYRO", d_dish_done: "CLEAN",
    s_dish_dry: "Dry", s_preheat: "Preheat", s_cook: "Cook",
    m_conventional: "Top & bottom", m_fan: "Fan oven", m_grill: "Grill", m_steam: "Steam", m_clean: "Self-clean", m_warm: "Keep warm",
    m_defrost: "Defrost", m_bottom: "Bottom heat", m_top: "Top heat",
    boiler: "Boiler", ch: "Heating", dhw: "Hot water", frost: "Frost protection", b_idle: "Standby", b_off: "Off",
    clean_room_q: "Clean {room}?",
    heat_pump: "Heat pump", ac: "Air conditioner", vacuum: "Robot vacuum", defrost: "Defrosting", d_defrost: "DEFROST",
    ac_cool: "Cooling", ac_heat: "Heating", ac_dry: "Drying", ac_fan: "Fan", ac_idle: "Holding temperature",
    cleaning: "Cleaning", returning: "Returning to dock", docked: "Docked", charging: "Charging", v_idle: "Idle",
    fan_l: "fan", swing_on: "swing", outdoor: "outside", compressor: "compressor", battery: "battery", mop: "mopping", cleaned: "cleaned", v_hint: "Ready to clean",
    d_ch: "HEAT", d_dhw: "DHW", d_frost: "FROST", modulation: "power", supply: "flow", hot_water: "water", pump_on: "pump running",
    printer: "Printer", printing: "Printing", scanning: "Scanning", copying: "Copying", warmup: "Warming up", sleep: "Sleeping",
    jam: "Paper jam", no_paper: "Out of paper", no_ink: "Out of ink", no_toner: "Out of toner", cover: "Cover open",
    d_p_idle: "READY", d_printing: "PRINT", d_scanning: "SCAN", d_copying: "COPY", d_warmup: "WAIT", d_jam: "JAM",
    d_no_paper: "PAPER", d_no_ink: "INK", d_no_toner: "TONER", d_cover: "COVER",
    p_hint: "Ready to print", hint_paper: "Load paper into the tray 📄", hint_jam: "Remove the jammed paper", hint_ink: "Refill the ink 🖋",
    hint_toner: "Replace the toner", hint_low_ink: "Ink is running low – time to stock up", hint_low_toner: "Toner is running low – time to stock up",
    hint_cover: "Close the cover", hint_sleep: "Wakes up by itself when you print",
    pages: "pages", low_ink: "low ink", low_toner: "low toner", low_paper: "low paper", output_full: "output tray full", maint: "maintenance due",
  },
  de: {
    washer: "Waschmaschine", dryer: "Trockner",
    off: "Aus", idle: "Bereit", fill: "Wasserzulauf", wash: "Wäscht", prewash: "Vorwäsche", soak: "Einweichen",
    heat: "Heizt", steam: "Dampf", rinse: "Spült", drain: "Pumpt ab", spin: "Schleudert",
    dry: "Trocknet", cool: "Kühlt ab", anticrease: "Knitterschutz", done: "Fertig ✓", pause: "Pause", door: "Tür offen",
    error: "Fehler", unavailable: "Nicht verfügbar",
    d_fill: "WASSER", d_wash: "WASCHEN", d_prewash: "VORWÄSCHE", d_soak: "EINWEICH.", d_heat: "HEIZEN", d_steam: "DAMPF",
    d_rinse: "SPÜLEN", d_drain: "ABPUMPEN", d_spin: "SCHLEUDERN", d_dry: "TROCKNEN", d_cool: "KÜHLEN",
    d_anticrease: "KNITTERS.", d_done: "ENDE", d_done_dryer: "TROCKEN", d_pause: "PAUSE", d_door: "OFFEN", d_error: "FEHLER",
    s_wash: "Waschen", s_rinse: "Spülen", s_spin: "Schleudern", s_dry: "Trocknen", s_cool: "Abkühlen", s_anticrease: "Knitterschutz",
    end_at: "Ende ca.", rpm: "U/min", cold: "kalt", take_out: "Wäsche herausnehmen 👕", idle_hint: "Programm wählen und Start drücken",
    off_hint: "Gerät ist ausgeschaltet", program: "Programm", steam_on: "mit Dampf", cycle: "Zyklus",
    boiler: "Heizkessel", ch: "Heizt", dhw: "Warmwasser", frost: "Frostschutz", b_idle: "Bereitschaft", b_off: "Aus",
    clean_room_q: "{room} reinigen?",
    heat_pump: "Wärmepumpe", ac: "Klimaanlage", vacuum: "Saugroboter", defrost: "Abtauen", d_defrost: "ABTAUEN",
    ac_cool: "Kühlt", ac_heat: "Heizt", ac_dry: "Entfeuchtet", ac_fan: "Lüftet", ac_idle: "Hält Temperatur",
    cleaning: "Reinigt", returning: "Fährt zur Station", docked: "In der Station", charging: "Lädt", v_idle: "Bereit",
    fan_l: "Lüfter", swing_on: "Swing", outdoor: "außen", compressor: "Verdichter", battery: "Akku", mop: "wischt", cleaned: "gereinigt", v_hint: "Bereit zum Reinigen",
    d_ch: "HEIZEN", d_dhw: "WW", d_frost: "FROST", modulation: "Leistung", supply: "Vorlauf", hot_water: "Wasser", pump_on: "Pumpe läuft",
    printer: "Drucker", printing: "Druckt", scanning: "Scannt", copying: "Kopiert", warmup: "Wärmt auf", sleep: "Ruhemodus",
    jam: "Papierstau", no_paper: "Kein Papier", no_ink: "Keine Tinte", no_toner: "Kein Toner", cover: "Abdeckung offen",
    d_p_idle: "BEREIT", d_printing: "DRUCK", d_scanning: "SCAN", d_copying: "KOPIE", d_warmup: "WARTEN", d_jam: "STAU",
    d_no_paper: "PAPIER", d_no_ink: "TINTE", d_no_toner: "TONER", d_cover: "OFFEN",
    p_hint: "Bereit zum Drucken", hint_paper: "Papier einlegen 📄", hint_jam: "Gestautes Papier entfernen", hint_ink: "Tinte nachfüllen 🖋",
    hint_toner: "Toner wechseln", hint_low_ink: "Tinte wird knapp", hint_low_toner: "Toner wird knapp",
    hint_cover: "Abdeckung schließen", hint_sleep: "Wacht beim Drucken von selbst auf",
    pages: "Seiten", low_ink: "wenig Tinte", low_toner: "wenig Toner", low_paper: "wenig Papier", output_full: "Ausgabefach voll", maint: "Wartung fällig",
  },
};

const ALC_ACCENT = {
  off: "#78909c", idle: "#81c784", fill: "#4fc3f7", wash: "#4fc3f7", prewash: "#4fc3f7", soak: "#4dd0e1", heat: "#ff8a65",
  steam: "#e0e0e0", rinse: "#80deea", drain: "#64b5f6", spin: "#b388ff", dry: "#ffb74d", cool: "#90caf9",
  anticrease: "#90caf9", done: "#81c784", pause: "#ffb300", door: "#90a4ae", error: "#e57373", unavailable: "#78909c",
  preheat: "#ffab40", cook: "#ff7043", oven_cool: "#90a4ae", clean: "#ff6d00", cooling: "#4fc3f7", boost: "#40c4ff", eco: "#81c784",
  alarm: "#e57373", fridge_door: "#ff7043", ch: "#ff7043", dhw: "#ffab40", frost: "#81d4fa", defrost: "#b3e5fc",
  ac_cool: "#4fc3f7", ac_heat: "#ff8a65", ac_dry: "#80deea", ac_fan: "#b0bec5", ac_idle: "#81c784",
  cleaning: "#4fc3f7", returning: "#ffb74d", docked: "#81c784", charging: "#81c784",
  printing: "#64b5f6", scanning: "#80deea", copying: "#b388ff", warmup: "#ffb74d", sleep: "#90a4ae", jam: "#e57373", no_paper: "#ffb300",
  no_ink: "#ff7043", cover: "#ffb300",
};

/* ============================== STYLE (kolory/układ typowe dla marek, bez logo) ============================== */
const _W = { body: "#f5f7fa", body2: "#cfd8dc", panel: "#e3e8ec", line: "#b0bec5", ring: "#b0bec5", ring2: "#eceff1",
  glass1: "#37474f", glass2: "#11181c", disp: "#1c262b", dial: "#b0bec5", dialEdge: "#90a4ae", dialCenter: null,
  dialPos: "right", feet: "#90a4ae", handle: "#90a4ae", chrome: false, strip: null, door: "round" };
const ALC_STYLES = {
  classic: { ..._W },
  white: { ..._W },
  black: { ..._W, body: "#3b4045", body2: "#1d2125", panel: "#2c3135", line: "#555c63", ring: "#1b1e21", ring2: "#4a5056",
    glass1: "#2b3238", glass2: "#08090b", disp: "#0b0d0f", dial: "#5f676f", dialEdge: "#8a939b", dialPos: "left", feet: "#222", handle: "#555" },
  silver: { ..._W, body: "#e3e7ea", body2: "#9aa4ab", panel: "#cfd5d9", line: "#9aa4ab", ring: "#8f989f", ring2: "#d6dbde", dialPos: "left", chrome: true },
  graphite: { ..._W, body: "#5b6167", body2: "#33383c", panel: "#4a5055", line: "#6f777e", ring: "#2a2e31", ring2: "#70787f",
    glass1: "#2d3439", glass2: "#0a0c0e", disp: "#0b0d0f", dial: "#8d969d", dialEdge: "#aab2b8", dialPos: "left", feet: "#2a2e31", handle: "#777" },
  electrolux: { ..._W, panel: "#f1f3f5", strip: "#9aa3aa", ring: "#3d4247", ring2: "#c7ccd0", glass1: "#3a434a", glass2: "#0d1013",
    dial: "#dfe3e6", dialEdge: "#8d959c", dialCenter: "#3d4247", dialPos: "left", disp: "#0d0f11" },
  aeg: { ..._W, panel: "#eef0f2", strip: "#b9c0c5", ring: "#c4cacf", ring2: "#2f3438", glass1: "#323a40", glass2: "#0a0c0e",
    dial: "#e4e7ea", dialEdge: "#7f878e", dialCenter: "#c4cacf", dialPos: "left", chrome: true, disp: "#0a0a0a" },
  bosch: { ..._W, ring: "#dfe3e6", ring2: "#f7f8f9", glass1: "#46596a", glass2: "#16202a", dial: "#e9ecee", dialEdge: "#9aa3aa",
    dialCenter: "#c9ced2", dialPos: "left", chrome: true, disp: "#151a1f" },
  siemens: { ..._W, ring: "#5f666c", ring2: "#c9ced2", glass1: "#3a434a", glass2: "#0b0d10", dial: "#d4d9dc", dialEdge: "#6f777e",
    dialCenter: "#5f666c", dialPos: "left", disp: "#0b0d10", strip: "#5f666c" },
  samsung: { ..._W, ring: "#2b2f33", ring2: "#9aa2a8", glass1: "#2f363c", glass2: "#06080a", dial: "#cfd4d8", dialEdge: "#80888f",
    dialCenter: "#2b2f33", dialPos: "left", disp: "#0b0d10" },
  samsung_black: { ...{}, ...null },
  lg: { ..._W, ring: "#1e2124", ring2: "#b4bbc1", glass1: "#262c31", glass2: "#050607", dial: "#d6dadd", dialEdge: "#7d858c",
    dialCenter: "#1e2124", dialPos: "left", disp: "#08090b" },
  lg_black: null,
  miele: { ..._W, body: "#f4f2ed", body2: "#d3d0c8", panel: "#ebe8e1", strip: "#b8bcc0", ring: "#c6cbce", ring2: "#eef0f1",
    glass1: "#3c464e", glass2: "#0e1215", dial: "#d9dde0", dialEdge: "#9aa2a8", dialCenter: "#eef0f1", dialPos: "left", chrome: true, disp: "#101315" },
  whirlpool: { ..._W, ring: "#aeb6bc", ring2: "#e6e9eb", dial: "#cfd5d9", dialEdge: "#8a939a", dialPos: "left", chrome: true },
  beko: { ..._W, ring: "#6c747a", ring2: "#d8dcdf", dial: "#d1d6da", dialEdge: "#7b838a", dialCenter: "#6c747a", dialPos: "left", disp: "#0f1418" },
  hisense: { ..._W, ring: "#25282b", ring2: "#a9b0b6", glass1: "#2c3338", glass2: "#07090a", dial: "#d3d8db", dialEdge: "#7a8289",
    dialCenter: "#25282b", dialPos: "left", disp: "#0a0c0e" },
  gorenje: { ..._W, ring: "#4b5157", ring2: "#c3c9cd", dial: "#d0d5d9", dialEdge: "#7f878e", dialCenter: "#4b5157", dialPos: "right" },
  haier: { ..._W, body: "#6a7076", body2: "#41464b", panel: "#585e63", line: "#7b8389", ring: "#2a2e31", ring2: "#8d959c",
    glass1: "#2a3136", glass2: "#07090a", disp: "#090b0c", dial: "#9aa2a8", dialEdge: "#bfc6cb", dialPos: "right", feet: "#2a2e31", handle: "#888" },
  candy: { ..._W, ring: "#c9d1d6", ring2: "#f3f5f6", dial: "#e2e6e9", dialEdge: "#90a4ae", dialPos: "left", disp: "#13202b" },
  indesit: { ..._W, ring: "#b8c0c5", ring2: "#eef1f2", dialPos: "right" },
  amica: { ..._W, ring: "#3a3f44", ring2: "#c0c6cb", dialPos: "left", dialCenter: "#3a3f44" },
  maytag: { ..._W, panel: "#2d3236", line: "#4a5055", dial: "#c3c9ce", dialEdge: "#e3e7ea", disp: "#0b0d0f", dialPos: "both" },
  whirlpool_us: { ..._W, panel: "#e9ecee", dial: "#c9cfd3", dialEdge: "#8a939a", dialPos: "both" },
  ge: { ..._W, body: "#7a8187", body2: "#4c5257", panel: "#3c4247", line: "#5b6267", ring: "#3a3f44", ring2: "#9aa2a8",
    dial: "#b8c0c5", dialEdge: "#dde2e5", disp: "#0b0d0f", dialPos: "both", feet: "#333", handle: "#999" },
};
ALC_STYLES.viessmann = { ..._W, strip: "#3a3f44", disp: "#0b0d0f", dial: "#cfd4d8", dialEdge: "#7d858c" };
ALC_STYLES.vaillant = { ..._W, strip: "#e6eaec", ring: "#00917e", disp: "#0f1a17", dialEdge: "#00917e" };
ALC_STYLES.buderus = { ..._W, strip: "#2f3e4c", disp: "#0b1015", dialEdge: "#9aa3aa" };
ALC_STYLES.junkers = { ..._W, strip: "#d9dee2", ring: "#5f666c", disp: "#121619" };
ALC_STYLES.daikin = { ..._W, strip: "#00a0e4", disp: "#0b0d0f" };
ALC_STYLES.mitsubishi = { ..._W, strip: "#c9ced2", disp: "#0b0d0f" };
ALC_STYLES.panasonic = { ..._W, strip: "#1b5aa6", disp: "#0b0d0f" };
ALC_STYLES.nibe = { ..._W, strip: "#c8102e", disp: "#0b0d0f" };
ALC_STYLES.gree = { ..._W, strip: "#9aa3aa" };
ALC_STYLES.roborock = { ..._W, body: "#f2f4f6", body2: "#c9d0d5", ring: "#37474f" };
ALC_STYLES.dreame = { ..._W, body: "#3b4045", body2: "#1d2125", panel: "#4a5056", line: "#7b838a", ring: "#9aa2a8", dial: "#5f676f" };
ALC_STYLES.samsung_black = { ...ALC_STYLES.black, ring: "#15181a", ring2: "#7c858c", dialCenter: "#15181a" };
ALC_STYLES.lg_black = { ...ALC_STYLES.black, body: "#2f3337", ring: "#0f1113", ring2: "#9aa2a8", dialCenter: "#0f1113" };
ALC_STYLES.brother = { ...ALC_STYLES.black, body: "#34393e", body2: "#1b1f22", panel: "#2b3034", strip: "#23272b" };
ALC_STYLES.epson = { ...ALC_STYLES.black, body: "#2c3034", body2: "#141618", panel: "#3a3f44", strip: "#1d2023" };
ALC_STYLES.hp = { ..._W, body: "#f4f6f7", body2: "#cfd6da", panel: "#e7ebed", strip: "#dfe4e7", disp: "#11181c" };
ALC_STYLES.canon = { ...ALC_STYLES.black, body: "#26292c", body2: "#0e1011", panel: "#33373b", strip: "#1a1c1e", chrome: true };
const ALC_DEFAULT_MODEL = { maytag: "top_us", whirlpool_us: "top_us", ge: "top_us" };

/* ============================== POMOCNICZE SVG ============================== */
const CLOTH = [["#ef5350", "M-12 2 q10 -14 22 -4 q8 8 -4 16 q-12 6 -18 -12z"], ["#ffee58", "M-10 -6 q14 -8 22 4 q4 12 -8 14 q-16 2 -14 -18z"],
  ["#66bb6a", "M-12 -4 q16 -4 22 6 q4 10 -12 10 q-14 -2 -10 -16z"], ["#ab47bc", "M-10 -6 q10 -10 20 -2 q6 8 -6 14 q-12 4 -14 -12z"],
  ["#42a5f5", "M-11 -3 q12 -9 21 1 q5 9 -9 12 q-13 2 -12 -13z"]];
const SPL = ".45 0 .55 1";
const f1 = (x) => (Math.round(x * 10) / 10).toString();
const f2 = (x) => x.toFixed(2);
const sm = (f) => f * f * (3 - 2 * f);

/** Profil ruchu: odcinki [czas s, prędkość start, prędkość koniec] (obr/s, znak = kierunek) → kąty co 0.1 s. */
function profile(segs, step = 0.1) {
  const ang = [0], vel = [0];
  let a = 0, T = 0;
  for (const [d, v0, v1] of segs) {
    T += d;
    const n = Math.max(1, Math.round(d / step));
    for (let i = 0; i < n; i++) {
      const va = v0 + (v1 - v0) * sm(i / n), vb = v0 + (v1 - v0) * sm((i + 1) / n);
      a += ((va + vb) / 2) * step * 360;
      ang.push(a); vel.push(vb);
    }
  }
  return { ang, vel, T };
}
const rotA = (ang, T, cx, cy, extra = 'repeatCount="indefinite"') =>
  `<animateTransform attributeName="transform" type="rotate" values="${ang.map((a) => `${f1(a)} ${cx} ${cy}`).join(";")}" dur="${f2(T)}s" calcMode="linear" ${extra}/>`;
const opaA = (vals, kts, T, extra = 'repeatCount="indefinite"') =>
  `<animate attributeName="opacity" values="${vals.join(";")}" keyTimes="${kts.map((k) => k.toFixed(4)).join(";")}" dur="${f2(T)}s" ${extra}/>`;

function tumble(dur, n, path, spin = true) {
  let o = "";
  for (let i = 0; i < n; i++) {
    const [c, d] = CLOTH[i % CLOTH.length], b = f2((i * dur) / n);
    const r = spin ? `<animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="${dur}s" begin="-${b}s" repeatCount="indefinite"/>` : "";
    o += `<g><animateMotion path="${path}" dur="${dur}s" begin="-${b}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="${SPL}"/><g transform="scale(.9)"><path d="${d}" fill="${c}">${r}</path></g></g>`;
  }
  return o;
}
const PILE_POS = [[80, 184, 10], [102, 190, -20], [124, 182, 30], [92, 172, 0], [114, 172, 60]];
const pile = (pos = PILE_POS, sc = 1) => CLOTH.map(([c, d], i) => `<g transform="translate(${pos[i][0]} ${pos[i][1]}) rotate(${pos[i][2]}) scale(${sc})"><path d="${d}" fill="${c}"/></g>`).join("");
function water(fill, level, slosh, dur, x0 = 20, w = 180) {
  let p = `M${x0} ${level}`;
  for (let x = 0; x < w; x += 30) p += " q15 -8 30 0";
  return `<path fill="${fill}" d="${p} v90 h-${Math.ceil(w / 30) * 30}z"><animateTransform attributeName="transform" type="translate" values="0 0;-${slosh} 3;0 0" dur="${dur}s" repeatCount="indefinite"/></path>`;
}
function bubbles(n, col = "#e1f5fe", y0 = 200, y1 = 125, x0 = 66, xw = 70) {
  let o = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i * 37) % xw), r = 2 + (i % 3), d = 1.8 + (i % 4) * 0.5, b = f2(i * 0.45);
    o += `<circle cx="${x}" cy="${y0}" r="${r}" fill="${col}" opacity="0"><animate attributeName="cy" values="${y0};${y1}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`;
  }
  return o;
}
function steamPuffs(pts, col = "#fff", maxO = 0.45) {
  return pts.map(([x, y0, y1, d, b, r0, r1]) =>
    `<circle cx="${x}" cy="${y0}" r="${r0}" fill="${col}" opacity="0"><animate attributeName="cy" values="${y0};${y1}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="r" values="${r0};${r1}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;${maxO};0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`).join("");
}
const foam = (y = 157, xs = [[62, 5], [74, 7], [88, 5], [102, 8], [116, 6], [130, 7], [142, 5]]) =>
  xs.map(([x, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"><animate attributeName="r" values="${r};${r + 2};${r}" dur="${f2(1.2 + i * 0.3)}s" repeatCount="indefinite"/></circle>`).join("");
const stream = (xs, y0 = 100, len = 60, w = 3) => xs.map(([x, b]) =>
  `<path d="M${x} ${y0} v10" stroke="#b3e5fc" stroke-width="${w}" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;0 ${len}" dur="0.9s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;.9;0" dur="0.9s" begin="${b}s" repeatCount="indefinite"/></path>`).join("");
const shakeVals = (vels, amp) => vels.map((v, i) => `${f2((Math.abs(v) > 0.1 ? amp : 0) * (i % 2 ? 1 : -1))} 0`).join(";");

const DEFS = `<filter id="nat" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6"/><feOffset dy="3"/><feComponentTransfer><feFuncA type="linear" slope=".32"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="hot" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#ff9800" stop-opacity=".45"/><stop offset="1" stop-color="#ff5722" stop-opacity="0"/></radialGradient>
<radialGradient id="cold" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#4fc3f7" stop-opacity=".35"/><stop offset="1" stop-color="#4fc3f7" stop-opacity="0"/></radialGradient>
<linearGradient id="foamW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3f7" stop-opacity=".75"/><stop offset="1" stop-color="#0277bd" stop-opacity=".8"/></linearGradient>
<linearGradient id="clearW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3e5fc" stop-opacity=".6"/><stop offset="1" stop-color="#4fc3f7" stop-opacity=".55"/></linearGradient>`;

/* ============================== ZAWARTOŚĆ BĘBNA – OKNO OKRĄGŁE (od przodu) ============================== */
const CW = "M100 188 A40 40 0 0 1 62 136 Q70 128 78 140 L98 186";
const CCW = "M100 188 A40 40 0 0 0 138 136 Q130 128 122 140 L102 186";
function lifters(anim, color = "#546e7a") {
  return `<g>${anim}<circle cx="100" cy="150" r="49" fill="none" stroke="#263238" stroke-width="2" stroke-dasharray="3 5" opacity=".6"/>` +
    [0, 120, 240].map((a) => `<path d="M96 101 h8 l-2 10 h-4z" fill="${color}" transform="rotate(${a} 100 150)"/>`).join("") + "</g>";
}
/** Pranie/płukanie: obroty w lewo, przerwa, w prawo. Zwraca {inner, shake}. */
function rockDrum({ v = 0.75, run = 9, pause = 3, waterSvg = "", extra = "", amp = 0.35, color = "#546e7a", cw = CW, ccw = CCW }) {
  const r = 0.8, segs = [[r, 0, v], [run, v, v], [r, v, 0], [pause, 0, 0], [r, 0, -v], [run, -v, -v], [r, -v, 0], [pause, 0, 0]];
  const { ang, vel, T } = profile(segs);
  const t1 = (2 * r + run) / T, t2 = t1 + pause / T, t3 = t2 + (2 * r + run) / T, e = 0.01;
  const vcw = opaA([1, 1, 0, 0, 1], [0, t1 - e, t1, 1 - e, 1], T);
  const vccw = opaA([0, 0, 1, 1, 0, 0], [0, t2 - e, t2, t3 - e, t3, 1], T);
  const vpile = opaA([0, 0, 1, 1, 0, 0, 1, 1], [0, t1 - e, t1, t2 - e, t2, t3 - e, t3, 1], T);
  const inner = lifters(rotA(ang, T, 100, 150), color) + `<g opacity="0">${vcw}${tumble(1.5, 5, cw)}</g>` +
    `<g opacity="0">${vccw}${tumble(1.5, 5, ccw)}</g><g opacity="0">${vpile}${pile()}</g>` + waterSvg + extra;
  const shake = amp ? `<animateTransform attributeName="transform" type="translate" values="${shakeVals(vel, amp)}" dur="${f2(T)}s" repeatCount="indefinite"/>` : "";
  return { inner, shake };
}
function spinDrum(vmax) {
  const segs = [[3, 0, 0.6], [3, 0.6, 1], [1.5, 1, 1], [4, 1, vmax * 0.6], [3, vmax * 0.6, vmax]];
  const { ang, vel, T } = profile(segs);
  const A = ang[ang.length - 1] % 360, ts = 3 / T;
  const ramp = rotA(ang, T, 100, 150, 'fill="freeze" id="rozruch"');
  const full = `<animateTransform attributeName="transform" type="rotate" from="${f1(A)} 100 150" to="${f1(A + 360)} 100 150" dur="${(1 / vmax).toFixed(3)}s" begin="rozruch.end" repeatCount="indefinite"/>`;
  const tum = `<g>${opaA([1, 1, 0], [0, ts, Math.min(1, ts + 0.05)], T, 'fill="freeze"')}${tumble(1.6, 5, CW)}</g>`;
  const ring = CLOTH.map(([c, d], i) => `<path d="${d}" fill="${c}" transform="rotate(${i * 72} 100 150) translate(100 108)"/>`).join("");
  const ringG = `<g opacity="0">${opaA([0, 0, 1, 1], [0, ts, Math.min(1, ts + 0.05), 1], T, 'fill="freeze"')}<g>${ramp}${full}${ring}<circle cx="100" cy="150" r="49" fill="none" stroke="#263238" stroke-width="2" stroke-dasharray="3 5" opacity=".6"/></g></g>`;
  const wat = `<path fill="url(#clearW)" d="M20 172 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z"><animateTransform attributeName="transform" type="translate" values="0 0;0 52" dur="6s" fill="freeze"/></path>`;
  const kts = [], ops = [];
  for (let i = 0; i < vel.length; i += 5) { kts.push(i / (vel.length - 1)); ops.push(f2(Math.min(1, Math.abs(vel[i]) / vmax) * 0.35)); }
  kts.push(1); ops.push("0.35");
  const blur = `<circle cx="100" cy="150" r="40" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="40 30" opacity="0"><animate attributeName="opacity" values="${ops.join(";")}" keyTimes="${kts.map((k) => k.toFixed(4)).join(";")}" dur="${f2(T)}s" fill="freeze"/><animateTransform attributeName="transform" type="rotate" from="0 100 150" to="360 100 150" dur="0.3s" repeatCount="indefinite"/></circle>`;
  const amp = (v) => 0.2 + 1.4 * Math.min(1, Math.abs(v) / 4);
  const sh = vel.map((v, i) => `${f2(amp(v) * (i % 2 ? 1 : -1))} ${f2(0.3 * amp(v) * (i % 4 < 2 ? 1 : -1))}`).join(";");
  const a = amp(vmax);
  const shake = `<animateTransform attributeName="transform" type="translate" values="${sh}" dur="${f2(T)}s" fill="freeze" id="trzes"/>` +
    `<animateTransform attributeName="transform" type="translate" values="0 0;${f2(a)} ${f2(a * 0.3)};-${f2(a)} -${f2(a * 0.3)};0 0" dur="0.12s" begin="trzes.end" repeatCount="indefinite"/>`;
  return { inner: wat + tum + ringG + blur + '<circle cx="100" cy="150" r="10" fill="#37474f"/>', shake };
}
function dryDrum({ heat = true, steam = false, v = 0.8 }) {
  const segs = [[0.8, 0, v], [20, v, v], [0.8, v, 0], [1.5, 0, 0], [0.8, 0, -v], [6, -v, -v], [0.8, -v, 0], [1.5, 0, 0]];
  const { ang, T } = profile(segs);
  const t1 = 21.6 / T, t2 = t1 + 1.5 / T, t3 = t2 + 7.6 / T, e = 0.01;
  const glow = heat ? `<circle cx="100" cy="150" r="52" fill="url(#hot)"><animate attributeName="opacity" values=".6;1;.6" dur="3s" repeatCount="indefinite"/></circle>`
    : `<circle cx="100" cy="150" r="52" fill="url(#cold)"/>`;
  const puffs = steamPuffs([[78, 175, 110, 2.6, 0, 4, 11], [100, 175, 110, 3, 0.9, 4, 11], [122, 175, 110, 2.4, 1.6, 4, 11], [90, 175, 110, 2.8, 2.1, 4, 11]], "#fff", steam ? 0.6 : heat ? 0.35 : 0.15);
  return glow + lifters(rotA(ang, T, 100, 150), "#6d4c41") +
    `<g opacity="0">${opaA([1, 1, 0, 0, 1], [0, t1 - e, t1, 1 - e, 1], T)}${tumble(1.5, 5, CW)}</g>` +
    `<g opacity="0">${opaA([0, 0, 1, 1, 0, 0], [0, t2 - e, t2, t3 - e, t3, 1], T)}${tumble(1.5, 5, CCW)}</g>` +
    `<g opacity="0">${opaA([0, 0, 1, 1, 0, 0, 1, 1], [0, t1 - e, t1, t2 - e, t2, t3 - e, t3, 1], T)}${pile()}</g>` + puffs +
    (heat ? "" : `<text x="100" y="135" text-anchor="middle" font-size="16" fill="#90caf9" opacity=".8">❄</text>`);
}
const check = `<circle cx="100" cy="140" r="18" fill="#66bb6a"><animate attributeName="r" values="0;20;18" dur=".6s" fill="freeze"/></circle><path d="M91 140 l6 6 l12 -13" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const pauseIco = `<g><animate attributeName="opacity" values=".9;.35;.9" dur="1.6s" repeatCount="indefinite"/><circle cx="100" cy="138" r="17" fill="#ffb300"/><rect x="93" y="129" width="5" height="18" rx="1.5" fill="#fff"/><rect x="102" y="129" width="5" height="18" rx="1.5" fill="#fff"/></g>`;
const errIco = `<circle cx="100" cy="140" r="18" fill="#e57373"><animate attributeName="opacity" values="1;.4;1" dur="1s" repeatCount="indefinite"/></circle><rect x="97.5" y="128" width="5" height="15" rx="2" fill="#fff"/><circle cx="100" cy="149" r="3" fill="#fff"/>`;

/** Zawartość okrągłego okna dla etapu. */
function portholeContent(stage, dev, o) {
  const steamExtra = o.steam ? steamPuffs([[80, 170, 115, 2.4, 0, 3, 9], [112, 172, 112, 2.8, 1, 3, 10]], "#fff", 0.4) : "";
  switch (stage) {
    case "fill": {
      const rise = `<path fill="url(#clearW)" d="M20 200 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z"><animate attributeName="d" dur="6s" repeatCount="indefinite" values="M20 200 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z;M20 168 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z;M20 200 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z"/></path>`;
      const { ang, T } = profile([[1.5, 0, 0.3], [1.5, 0.3, 0], [1.5, 0, -0.3], [1.5, -0.3, 0]]);
      return { inner: lifters(rotA(ang, T, 100, 150)) + pile() + rise + stream([[92, 0], [100, 0.25], [108, 0.5], [96, 0.6], [104, 0.1]], 100, 70, 4), shake: "" };
    }
    case "wash": case "prewash":
      return rockDrum({ waterSvg: water("url(#foamW)", 158, 30, 1.4), extra: foam() + bubbles(8) + steamExtra });
    case "soak":
      return rockDrum({ v: 0.4, run: 3, pause: 10, waterSvg: water("url(#foamW)", 150, 20, 2.4), extra: bubbles(4), amp: 0.15 });
    case "heat": {
      const r = rockDrum({ v: 0.6, waterSvg: water("url(#foamW)", 158, 25, 1.6), extra: foam() + bubbles(10, "#fff3e0") });
      r.inner += `<rect x="55" y="196" width="90" height="4" rx="2" fill="#ff5722"><animate attributeName="opacity" values=".5;1;.5" dur="1.4s" repeatCount="indefinite"/></rect>` +
        [70, 100, 130].map((x, i) => `<path d="M${x} 190 q-4 -6 0 -12 q4 -6 0 -12" stroke="#ffab91" stroke-width="2" fill="none" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="1.8s" begin="${i * 0.5}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 6;0 -10" dur="1.8s" begin="${i * 0.5}s" repeatCount="indefinite"/></path>`).join("");
      return r;
    }
    case "steam":
      return rockDrum({ v: 0.45, run: 6, pause: 2, waterSvg: "", amp: 0.2,
        extra: steamPuffs([[70, 185, 105, 2.2, 0, 5, 14], [90, 190, 100, 2.6, 0.5, 5, 15], [110, 188, 104, 2.4, 1.0, 5, 14], [130, 186, 108, 2.0, 1.4, 5, 13], [100, 192, 110, 2.8, 1.8, 6, 16]], "#fff", 0.7) });
    case "rinse":
      return rockDrum({ v: 0.85, waterSvg: water("url(#clearW)", 165, 30, 1.8), extra: stream([[88, 0], [100, 0.3], [112, 0.6]]) + bubbles(4, "#e0f7fa") });
    case "drain": {
      const { ang, T } = profile([[4, 0, 0.4], [4, 0.4, 0]]);
      return { inner: lifters(rotA(ang, T, 100, 150)) + pile() + `<path fill="url(#clearW)" d="M20 160 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z"><animateTransform attributeName="transform" type="translate" values="0 0;0 48" dur="7s" repeatCount="indefinite"/></path>` +
        `<path d="M100 196 v8" stroke="#4fc3f7" stroke-width="3" stroke-linecap="round"><animate attributeName="opacity" values="1;.3;1" dur=".6s" repeatCount="indefinite"/></path>`, shake: "" };
    }
    case "spin": return spinDrum(o.vmax || 2.7);
    case "dry": return { inner: dryDrum({ heat: true }), shake: "" };
    case "cool": return { inner: dryDrum({ heat: false }), shake: "" };
    case "anticrease": {
      const turn = `<animateTransform attributeName="transform" type="rotate" values="0 100 150;0 100 150;90 100 150;90 100 150" keyTimes="0;.7;.85;1" dur="8s" repeatCount="indefinite"/>`;
      return { inner: lifters(turn, "#5d6d7e") + pile() + (dev === "dryer" ? `<text x="100" y="135" text-anchor="middle" font-size="18" fill="#90caf9" opacity=".8">❄</text>` : ""), shake: "" };
    }
    case "done": return { inner: pile() + check, shake: "" };
    case "pause": return { inner: (dev === "washer" ? '<path fill="url(#clearW)" d="M20 170 h180 v80 h-180z"/>' : "") + pile() + pauseIco, shake: "" };
    case "error": return { inner: pile() + errIco, shake: "" };
    case "door": case "idle": return { inner: pile(), shake: "" };
    default: return { inner: "", shake: "" }; // off / unavailable
  }
}

/* ============================== KORPUSY ============================== */
function dispText(x, y, label, accent, maxW = 58) {
  if (!label) return "";
  const fs = label.length > 6 ? Math.min(10, maxW / (label.length * 0.66)) : 10;
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="${f1(fs)}" font-weight="700" letter-spacing="${label.length > 6 ? ".2" : "1"}" fill="${accent}">${label}</text>`;
}
function dial(cx, cy, r, s) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.dial}" stroke="${s.dialEdge}" stroke-width="2"/>` +
    (s.dialCenter ? `<circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="${s.dialCenter}"/>` : "") +
    `<path d="M${cx} ${cy - r + 2} v${r * 0.45}" stroke="${s.dialCenter ? s.dial : s.dialEdge}" stroke-width="2" stroke-linecap="round"/>` +
    (s.chrome ? `<circle cx="${cx - r * 0.3}" cy="${cy - r * 0.35}" r="${r * 0.25}" fill="#fff" opacity=".35"/>` : "");
}
function grads(s) {
  return `<linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.body}"/><stop offset="1" stop-color="${s.body2}"/></linearGradient>` +
    `<radialGradient id="glass" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="${s.glass1}"/><stop offset="1" stop-color="${s.glass2}"/></radialGradient>` +
    `<linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s.ring2}"/><stop offset=".5" stop-color="${s.ring}"/><stop offset="1" stop-color="${s.ring2}"/></linearGradient>`;
}
const wrapSvg = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250" width="200" height="250" shape-rendering="geometricPrecision"><defs>${DEFS}${defs}</defs><g filter="url(#nat)">${body}</g></svg>`;

/** Pralka / suszarka ładowana od przodu (EU) – też suszarka „us” (szersza, panel z tyłu). */
function frontLoader(s, dev, stage, label, accent, content, us = false) {
  const led = stage !== "off" && stage !== "unavailable";
  let panel;
  if (us) {
    panel = `<rect x="12" y="14" width="176" height="40" rx="10" fill="${s.panel}"/><rect x="12" y="46" width="176" height="8" fill="${s.panel}"/>` +
      dial(36, 34, 12, s) + dial(164, 34, 12, s) + `<rect x="66" y="25" width="68" height="18" rx="4" fill="${s.disp}"/>` + dispText(100, 38, label, accent);
  } else {
    const dl = s.dialPos === "left";
    const dx = dl ? 40 : 150, disx = dl ? 74 : 66, tx = dl ? 107 : 99;
    panel = `<rect x="15" y="22" width="170" height="44" rx="18" fill="${s.panel}"/><rect x="15" y="52" width="170" height="14" fill="${s.panel}"/>` +
      (s.strip ? `<rect x="15" y="62" width="170" height="3" fill="${s.strip}"/>` : "") +
      `<line x1="15" y1="66" x2="185" y2="66" stroke="${s.line}" stroke-width="1.5"/>` +
      (dev === "dryer" ? `<rect x="${dl ? 150 : 24}" y="32" width="${dl ? 26 : 34}" height="22" rx="4" fill="${s.body}" stroke="${s.line}"/><rect x="${dl ? 156 : 31}" y="40" width="${dl ? 14 : 20}" height="3" rx="1.5" fill="${s.line}"/>`
        : `<rect x="${dl ? 150 : 28}" y="34" width="${dl ? 26 : 30}" height="20" rx="5" fill="${s.body2}" opacity=".6"/>`) +
      dial(dx, 44, 10, s) + `<rect x="${disx}" y="35" width="66" height="18" rx="4" fill="${s.disp}"/>` + dispText(tx, 48, label, accent) +
      (led ? `<circle cx="${dl ? 64 : 172}" cy="44" r="3.5" fill="${accent}"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" repeatCount="indefinite"/></circle>` : "");
  }
  const top = us ? 54 : 22;
  const ringW = dev === "dryer" && !us ? 5 : 8;
  let door = `<circle cx="100" cy="150" r="${us ? 70 : 66}" fill="url(#ringG)"/><circle cx="100" cy="150" r="${(us ? 70 : 66) - ringW}" fill="${s.ring2}"/>` +
    `<circle cx="100" cy="150" r="52" fill="url(#glass)"/><g clip-path="url(#drum)">${content.inner}</g>` +
    `<path d="M70 118 q20 -16 46 -8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".25"/>` +
    (led ? `<circle cx="100" cy="150" r="62" fill="none" stroke="${accent}" stroke-width="3" opacity=".7"><animate attributeName="opacity" values=".85;.25;.85" dur="2s" repeatCount="indefinite"/></circle>` : "") +
    `<rect x="${us ? 164 : 160}" y="140" width="8" height="22" rx="3" fill="${s.handle}"/>`;
  if (stage === "door") {
    door = `<circle cx="100" cy="150" r="58" fill="${s.ring2}" opacity=".5"/><circle cx="100" cy="150" r="52" fill="url(#glass)"/><g clip-path="url(#drum)">${content.inner}</g>` +
      `<g transform="translate(34 150) scale(.42 1) translate(-34 -150)"><circle cx="100" cy="150" r="64" fill="url(#ringG)" stroke="${s.line}" stroke-width="3"/><circle cx="100" cy="150" r="50" fill="${s.glass1}" opacity=".6"/></g>`;
  }
  const body = `<g>${content.shake}<rect x="${us ? 10 : 15}" y="${top}" width="${us ? 180 : 170}" height="${242 - top}" rx="${us ? 12 : 18}" fill="url(#body)"/>${panel}${door}` +
    `<rect x="30" y="232" width="18" height="8" rx="2" fill="${s.feet}"/><rect x="152" y="232" width="18" height="8" rx="2" fill="${s.feet}"/></g>`;
  return wrapSvg(grads(s) + `<clipPath id="drum"><circle cx="100" cy="150" r="50"/></clipPath>`, (content.top || "") + body);
}

/* ---------- ładowana od góry: przekrój z widocznym wnętrzem ---------- */
/** Zawartość przekroju: pionowa oś (US, mieszadło/talerz) albo pozioma oś (EU). Okno: x,y,w,h. */
function topContent(stage, kind, W, o) {
  const { x, y, w, h } = W, cx = x + w / 2, floor = y + h - 6;
  const vert = kind === "us";
  // ścianka bębna: wzór perforacji przesuwany = obrót
  const patW = vert ? 14 : 10, patH = vert ? 10 : 14;
  let move = "", shake = "", pieces = "", wat = "", extra = "";
  const lvl = { fill: null, wash: 0.45, prewash: 0.45, soak: 0.35, heat: 0.45, steam: 0.9, rinse: 0.5, drain: null, spin: null }[stage];
  const wl = (f) => y + h * f;
  const surf = (fill, level, dur = 1.6) => {
    let p = `M${x - 20} ${level}`;
    for (let i = 0; i < w + 40; i += 20) p += " q10 -4 20 0";
    return `<path d="${p} V${y + h + 10} H${x - 20}z" fill="${fill}"><animateTransform attributeName="transform" type="translate" values="0 0;-20 1;0 0" dur="${dur}s" repeatCount="indefinite"/></path>`;
  };
  const axis = vert ? "x" : "y";
  const patMove = (dist, T, extraAttr = 'repeatCount="indefinite"') =>
    `<animateTransform attributeName="patternTransform" type="translate" values="${dist.map((d) => (vert ? `${f1(d)} 0` : `0 ${f1(d)}`)).join(";")}" dur="${f2(T)}s" calcMode="linear" ${extraAttr}/>`;
  const k = vert ? 0.12 : 0.09; // stopnie → px
  let patAnim = "";
  const rockSegs = (v, run, pause) => [[0.6, 0, v], [run, v, v], [0.6, v, 0], [pause, 0, 0], [0.6, 0, -v], [run, -v, -v], [0.6, -v, 0], [pause, 0, 0]];
  const clothes = (mode, T = 2.4) => {
    // ubrania: US – krążą poziomo wokół mieszadła; EU – podnoszone i spadające
    return CLOTH.map(([c, d], i) => {
      const yy = y + h * (0.55 + (i % 3) * 0.12), b = f2(i * 0.5);
      let path, kp = "";
      if (vert) path = `M${cx - w * 0.36} ${yy} Q${cx} ${yy + 10} ${cx + w * 0.36} ${yy} Q${cx} ${yy - 10} ${cx - w * 0.36} ${yy}`;
      else { const xx = x + 14 + ((i * 17) % (w - 28)); path = `M${xx} ${floor - 8} L${xx + 4} ${y + h * 0.3} L${xx - 2} ${floor - 8}`; }
      if (mode === "rock" && vert) kp = ' keyPoints="0;.5;0" keyTimes="0;.5;1" calcMode="linear"';
      return `<g><animateMotion path="${path}" dur="${T}s" begin="-${b}s" repeatCount="indefinite"${kp}/><g transform="scale(.7)"><path d="${d}" fill="${c}"><animateTransform attributeName="transform" type="rotate" from="0" to="${i % 2 ? 360 : -360}" dur="${f2(T * 1.3)}s" repeatCount="indefinite"/></path></g></g>`;
    }).join("");
  };
  const restPile = () => CLOTH.map(([c, d], i) => `<g transform="translate(${x + 18 + i * (w - 36) / 4} ${floor - 6 - (i % 2) * 6}) rotate(${i * 40}) scale(.7)"><path d="${d}" fill="${c}"/></g>`).join("");
  if (["wash", "prewash", "rinse", "heat", "soak", "steam"].includes(stage)) {
    const v = stage === "soak" ? 0.4 : stage === "steam" ? 0.4 : 0.8;
    const { ang, vel, T } = profile(rockSegs(v, stage === "soak" ? 3 : 7, stage === "soak" ? 8 : 2));
    patAnim = patMove(ang.map((a) => a * k), T);
    shake = `<animateTransform attributeName="transform" type="translate" values="${shakeVals(vel, 0.3)}" dur="${f2(T)}s" repeatCount="indefinite"/>`;
    pieces = vert ? clothes("rock", 2.2) : clothes("tumble", 1.8);
    if (lvl && stage !== "steam") wat = surf(stage === "rinse" ? "url(#clearW)" : "url(#foamW)", wl(1 - lvl));
    if (stage === "wash" || stage === "prewash" || stage === "heat") extra += bubbles(6, "#e1f5fe", floor, wl(1 - lvl) + 4, x + 10, w - 20);
    if (stage === "heat") extra += `<rect x="${x + 10}" y="${floor + 1}" width="${w - 20}" height="3" rx="1.5" fill="#ff5722"><animate attributeName="opacity" values=".5;1;.5" dur="1.4s" repeatCount="indefinite"/></rect>`;
    if (stage === "rinse") extra += stream([[cx - 10, 0], [cx, 0.3], [cx + 10, 0.6]], y - 4, h * 0.45);
    if (stage === "steam" || o.steam) extra += steamPuffs([[cx - 25, floor, y + 10, 2.4, 0, 5, 13], [cx, floor, y + 8, 2.8, 0.7, 5, 14], [cx + 25, floor, y + 12, 2.2, 1.3, 5, 12]], "#fff", stage === "steam" ? 0.7 : 0.35);
  } else if (stage === "spin") {
    const vmax = o.vmax || 2.7;
    const segs = [[3, 0, 0.6], [3, 0.6, 1], [1.5, 1, 1], [4, 1, vmax * 0.6], [3, vmax * 0.6, vmax]];
    const { ang, vel, T } = profile(segs);
    const end = ang[ang.length - 1] * k, per = vert ? patW : patH;
    patAnim = patMove(ang.map((a) => a * k), T, 'fill="freeze" id="rozruch"') +
      `<animateTransform attributeName="patternTransform" type="translate" from="${vert ? `${f1(end)} 0` : `0 ${f1(end)}`}" to="${vert ? `${f1(end + per * 4)} 0` : `0 ${f1(end + per * 4)}`}" dur="${f2(4 * per / (vmax * 360 * k))}s" begin="rozruch.end" repeatCount="indefinite"/>`;
    // ubrania dociśnięte do ścianek
    if (vert) {
      pieces = CLOTH.map(([c, d], i) => {
        const yy = y + h * (0.3 + i * 0.12);
        const path = `M${x + 6} ${yy} L${x + w - 6} ${yy} L${x + 6} ${yy}`;
        return `<g><animateMotion path="${path}" dur="1.6s" begin="${-i * 0.3}s" repeatDur="3s" fill="freeze"/>` +
          `<animateMotion path="${path}" dur="${f2(1 / vmax)}s" begin="${f2(8 - i * 0.05)}s" repeatCount="indefinite"/><g transform="scale(.6)"><path d="${d}" fill="${c}"/></g></g>`;
      }).join("");
    } else {
      pieces = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#cl)" opacity=".9"/>`;
    }
    wat = `<g>${surf("url(#clearW)", wl(0.55))}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${f1(h * 0.5)}" dur="6s" fill="freeze"/></g>`;
    const amp = (v) => 0.2 + 1.3 * Math.min(1, Math.abs(v) / 4), a = amp(vmax);
    shake = `<animateTransform attributeName="transform" type="translate" values="${vel.map((v, i) => `${f2(amp(v) * (i % 2 ? 1 : -1))} ${f2(0.3 * amp(v) * (i % 4 < 2 ? 1 : -1))}`).join(";")}" dur="${f2(T)}s" fill="freeze" id="trzes"/>` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;${f2(a)} ${f2(a * 0.3)};-${f2(a)} -${f2(a * 0.3)};0 0" dur="0.12s" begin="trzes.end" repeatCount="indefinite"/>`;
  } else if (stage === "fill") {
    pieces = restPile();
    wat = `<g>${surf("url(#clearW)", floor)}<animateTransform attributeName="transform" type="translate" values="0 0;0 -${f1(h * 0.45)};0 0" dur="6s" repeatCount="indefinite"/></g>`;
    extra = stream([[cx - 8, 0], [cx, 0.25], [cx + 8, 0.5]], y - 4, h * 0.6, 4);
  } else if (stage === "drain") {
    pieces = restPile();
    wat = `<g>${surf("url(#clearW)", wl(0.5))}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${f1(h * 0.5)}" dur="7s" repeatCount="indefinite"/></g>`;
  } else if (stage === "done") { pieces = restPile(); extra = check.replace(/cx="100" cy="140"/, `cx="${cx}" cy="${y + h * 0.4}"`).replace("M91 140", `M${cx - 9} ${y + h * 0.4}`); }
  else if (stage === "pause") { pieces = restPile(); wat = surf("url(#clearW)", wl(0.6), 4); extra = pauseIco.replace(/cx="100" cy="138"/, `cx="${cx}" cy="${y + h * 0.4}"`).replace(/x="93" y="129"/, `x="${cx - 7}" y="${y + h * 0.4 - 9}"`).replace(/x="102" y="129"/, `x="${cx + 2}" y="${y + h * 0.4 - 9}"`); }
  else if (stage === "error") { pieces = restPile(); extra = `<circle cx="${cx}" cy="${y + h * 0.4}" r="16" fill="#e57373"><animate attributeName="opacity" values="1;.4;1" dur="1s" repeatCount="indefinite"/></circle><text x="${cx}" y="${y + h * 0.4 + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">!</text>`; }
  else if (stage !== "off" && stage !== "unavailable") pieces = restPile();

  // mieszadło (US) – obrót pokazany zmianą szerokości łopatek
  let agit = "";
  if (vert) {
    const turning = ["wash", "prewash", "rinse", "heat", "soak", "steam"].includes(stage);
    const fins = `<g transform="translate(${cx} 0)"><g>${turning ? `<animateTransform attributeName="transform" type="scale" values="1 1;-1 1;1 1" dur="1.1s" repeatCount="indefinite"/>` : ""}` +
      `<g transform="translate(${-cx} 0)">` + [0.35, 0.55, 0.75].map((f) => `<path d="M${cx} ${y + h * f} l14 6 v4 l-14 -5z" fill="#cfd8dc"/>`).join("") + `</g></g></g>`;
    agit = o.impeller ? `<ellipse cx="${cx}" cy="${floor}" rx="${w * 0.32}" ry="5" fill="#b0bec5"/><ellipse cx="${cx}" cy="${floor - 2}" rx="${w * 0.12}" ry="3" fill="#eceff1"/>`
      : `<rect x="${cx - 5}" y="${y + h * 0.22}" width="10" height="${h * 0.78 - 6}" rx="4" fill="#eceff1"/>${fins}<rect x="${cx - 9}" y="${y + h * 0.18}" width="18" height="8" rx="4" fill="#cfd8dc"/>`;
  }
  const pattern = `<pattern id="perf" width="${patW}" height="${patH}" patternUnits="userSpaceOnUse">${patAnim}<rect width="${patW}" height="${patH}" fill="#3a464d"/>` +
    (vert ? `<rect x="0" y="0" width="1.5" height="${patH}" fill="#56646c"/><circle cx="7" cy="5" r="1.2" fill="#1d2529"/>` : `<rect x="0" y="0" width="${patW}" height="2" fill="#5c6a72"/><circle cx="5" cy="8" r="1.2" fill="#1d2529"/>`) + `</pattern>` +
    (vert ? "" : `<pattern id="cl" width="${w}" height="56" patternUnits="userSpaceOnUse">${patAnim.replace(' id="rozruch"', "").replace(/begin="rozruch.end"/, 'begin="8.6s"')}` +
      CLOTH.map(([c], i) => `<rect x="${4 + i * (w / 5)}" y="${(i * 11) % 40}" width="${w / 5 - 6}" height="12" rx="5" fill="${c}"/>`).join("") + `</pattern>`);
  const inner = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#perf)"/>` +
    `<linearGradient id="shade" x1="0" y1="0" x2="${vert ? 1 : 0}" y2="${vert ? 0 : 1}"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#shade)"/>` + pieces + wat + agit + extra;
  return { inner, shake, defs: pattern };
}

function topLoader(s, kind, stage, label, accent, content) {
  const led = stage !== "off" && stage !== "unavailable";
  let body;
  if (kind === "us") {
    const W = { x: 34, y: 104, w: 132, h: 118 };
    const c = content(W);
    body = `<g>${c.shake}` +
      `<rect x="14" y="16" width="172" height="42" rx="10" fill="${s.panel}"/><rect x="14" y="48" width="172" height="10" fill="${s.panel}"/>` +
      dial(36, 37, 12, s) + dial(164, 37, 12, s) + `<rect x="66" y="28" width="68" height="18" rx="4" fill="${s.disp}"/>` + dispText(100, 41, label, accent) +
      (led ? `<circle cx="140" cy="37" r="3" fill="${accent}"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" repeatCount="indefinite"/></circle>` : "") +
      `<path d="M22 60 L178 60 L186 84 L14 84z" fill="${s.body}" stroke="${s.line}"/>` +
      (stage === "door" ? `<path d="M28 62 L172 62 L166 20 L34 20z" fill="${s.glass1}" opacity=".55" stroke="${s.line}"/>` : `<path d="M50 64 L150 64 L156 80 L44 80z" fill="${s.glass1}" opacity=".75"/><path d="M60 69 L100 69" stroke="#fff" stroke-width="2" opacity=".3"/>`) +
      `<rect x="14" y="84" width="172" height="158" rx="6" fill="url(#body)"/>` +
      `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="${s.ring}"/>` +
      `<g clip-path="url(#win)">${c.inner}</g><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="7" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>` +
      (led ? `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="none" stroke="${accent}" stroke-width="2.5" opacity=".7"><animate attributeName="opacity" values=".85;.25;.85" dur="2s" repeatCount="indefinite"/></rect>` : "") +
      `<rect x="26" y="232" width="18" height="8" rx="2" fill="${s.feet}"/><rect x="156" y="232" width="18" height="8" rx="2" fill="${s.feet}"/></g>`;
    return wrapSvg(grads(s) + c.defs + `<clipPath id="win"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="7"/></clipPath>`, body);
  }
  // EU: wąska (40 cm), pokrywa na górze, panel na górnej krawędzi
  const W = { x: 62, y: 96, w: 76, h: 124 };
  const c = content(W);
  body = `<g>${c.shake}` +
    (stage === "door" ? `<path d="M50 34 L150 34 L142 6 L58 6z" fill="${s.panel}" stroke="${s.line}"/>` : `<path d="M50 34 L150 34 L144 22 L56 22z" fill="${s.panel}" stroke="${s.line}"/><rect x="88" y="25" width="24" height="4" rx="2" fill="${s.line}"/>`) +
    `<rect x="46" y="34" width="108" height="208" rx="10" fill="url(#body)"/>` +
    `<rect x="46" y="34" width="108" height="40" rx="10" fill="${s.panel}"/><rect x="46" y="64" width="108" height="10" fill="${s.panel}"/>` +
    `<line x1="46" y1="74" x2="154" y2="74" stroke="${s.line}" stroke-width="1.5"/>` +
    dial(134, 54, 10, s) + `<rect x="56" y="46" width="62" height="17" rx="4" fill="${s.disp}"/>` + dispText(87, 58, label, accent, 54) +
    `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="${s.ring}"/>` +
    `<g clip-path="url(#win)">${c.inner}</g><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="7" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>` +
    (led ? `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="none" stroke="${accent}" stroke-width="2.5" opacity=".7"><animate attributeName="opacity" values=".85;.25;.85" dur="2s" repeatCount="indefinite"/></rect>` : "") +
    `<rect x="56" y="232" width="16" height="8" rx="2" fill="${s.feet}"/><rect x="128" y="232" width="16" height="8" rx="2" fill="${s.feet}"/></g>`;
  return wrapSvg(grads(s) + c.defs + `<clipPath id="win"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="7"/></clipPath>`, body);
}

/** Główna funkcja rysująca. */
function alcDraw({ dev, model, style, stage, label, accent, vmax, steam, impeller, heatTop = true, extra = {} }) {
  const s = style;
  if (dev === "dishwasher") return dishwasherSvg(s, model, stage, label, accent);
  if (dev === "fridge") return fridgeSvg(s, model, stage, label, accent, extra);
  if (dev === "heat_pump") return heatPumpSvg(s, model, stage, label, accent, extra);
  if (dev === "ac") return acSvg(s, model, stage, label, accent, extra);
  if (dev === "vacuum") return vacuumSvg(s, model, stage, label, accent, extra);
  if (dev === "boiler") return boilerSvg(s, model, stage, label, accent, extra);
  if (dev === "printer") return printerSvg(s, model, stage, label, accent, extra);
  if (dev === "oven") return ovenSvg(s, model, stage === "oven_cool" ? "cool" : stage, label, accent, extra);
  if (dev === "washer" && (model === "top_us" || model === "top_eu")) {
    const kind = model === "top_us" ? "us" : "eu";
    return topLoader(s, kind, stage, label, accent, (W) => topContent(stage, kind, W, { vmax, steam, impeller }));
  }
  const content = portholeContent(stage, dev, { vmax, steam });
  if (dev === "dryer" && ["dry", "steam"].includes(stage) && heatTop) {
    content.top = [80, 100, 120].map((x, i) => `<path d="M${x} 18 q-6 -8 0 -16 q6 -8 0 -16" stroke="#ff8a65" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2s" begin="${i * 0.6}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 16;0 2" dur="2s" begin="${i * 0.6}s" repeatCount="indefinite"/></path>`).join("");
  }
  if (dev === "dryer" && stage === "steam") content.inner = dryDrum({ heat: true, steam: true, v: 0.5 });
  return frontLoader(s, dev, stage, label, accent, content, model === "us" || model === "front_us");
}

/* ============================== ZMYWARKA ============================== */
function dishInterior(W, stage, o) {
  const { x, y, w, h } = W, cx = x + w / 2;
  const up = y + h * 0.36, lo = y + h * 0.80, armLo = y + h * 0.9, armUp = y + h * 0.5;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#steel)"/>`;
  // szuflady i naczynia
  s += `<path d="M${x + 4} ${up} H${x + w - 4}" stroke="#90a4ae" stroke-width="2"/><path d="M${x + 4} ${lo} H${x + w - 4}" stroke="#90a4ae" stroke-width="2"/>`;
  for (let i = 0; i < 5; i++) { const gx = x + 10 + i * (w - 20) / 5; s += `<path d="M${gx} ${up} l3 -18 h10 l3 18z" fill="#b3e5fc" fill-opacity=".35" stroke="#e1f5fe" stroke-width="1.2"/>`; }
  for (let i = 0; i < 7; i++) { const px = x + 12 + i * (w - 40) / 7; s += `<ellipse cx="${px}" cy="${lo - 17}" rx="4.5" ry="17" fill="#eceff1" stroke="#b0bec5"/>`; }
  s += `<rect x="${x + w - 24}" y="${lo - 22}" width="16" height="22" rx="2" fill="none" stroke="#90a4ae" stroke-width="1.5"/>` +
    [0, 1, 2].map((i) => `<path d="M${x + w - 20 + i * 4} ${lo - 30} v26" stroke="#cfd8dc" stroke-width="1.6"/>`).join("");
  const arm = (cy, len, dur, on) => {
    const n = 12, a = [];
    for (let i = 0; i <= n; i++) a.push((i / n) * Math.PI * 2);
    const v = (fn) => a.map(fn).map(f1).join(";");
    const anim = on ? `<animate attributeName="x1" values="${v((t) => cx + len * Math.cos(t))}" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="x2" values="${v((t) => cx - len * Math.cos(t))}" dur="${dur}s" repeatCount="indefinite"/>` +
      `<animate attributeName="y1" values="${v((t) => cy + 4 * Math.sin(t))}" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="y2" values="${v((t) => cy - 4 * Math.sin(t))}" dur="${dur}s" repeatCount="indefinite"/>` : "";
    return `<line x1="${cx + len}" y1="${cy}" x2="${cx - len}" y2="${cy}" stroke="#cfd8dc" stroke-width="4" stroke-linecap="round">${anim}</line><circle cx="${cx}" cy="${cy}" r="3.5" fill="#90a4ae"/>`;
  };
  const jets = (cy, top, col, n = 7) => Array.from({ length: n }, (_, i) => {
    const jx = x + 12 + i * (w - 24) / (n - 1), b = f2((i * 0.13) % 0.5);
    return `<path d="M${jx} ${cy} L${jx + (i % 2 ? 4 : -4)} ${top}" stroke="${col}" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round" opacity=".85"><animate attributeName="stroke-dashoffset" values="0;-18" dur=".35s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;.4;.9" dur="${f2(0.6 + (i % 3) * 0.2)}s" repeatCount="indefinite"/></path>`;
  }).join("");
  const spraying = ["wash", "prewash", "heat", "rinse", "soak"].includes(stage);
  if (spraying) {
    const col = stage === "rinse" ? "#e1f5fe" : "#4fc3f7";
    s += jets(armLo - 2, lo - 30, col) + jets(armUp - 2, up - 24, col, 6);
    s += `<rect x="${x}" y="${y + h - 6}" width="${w}" height="6" fill="url(#foamW)"/>`;
    if (stage !== "rinse") s += bubbles(5, "#fff", y + h - 4, armLo - 14, x + 8, w - 16);
  }
  s += arm(armLo, w * 0.36, 1.1, spraying) + arm(armUp, w * 0.3, 0.9, spraying);
  if (stage === "heat") s += `<rect x="${x + 8}" y="${y + h - 3}" width="${w - 16}" height="3" rx="1.5" fill="#ff5722"><animate attributeName="opacity" values=".5;1;.5" dur="1.4s" repeatCount="indefinite"/></rect>`;
  if (stage === "dry") {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffb74d" opacity=".08"/>` +
      steamPuffs([[cx - 30, lo, y + 6, 3.2, 0, 4, 12], [cx, lo, y + 4, 3.6, 1.1, 4, 13], [cx + 30, lo, y + 8, 3, 2, 4, 12]], "#fff", 0.45) +
      Array.from({ length: 6 }, (_, i) => { const dx = x + 8 + i * (w - 16) / 5, b = f2(i * 0.7); return `<ellipse cx="${dx}" cy="${y + 6}" rx="1.6" ry="2.4" fill="#e1f5fe" opacity="0"><animate attributeName="cy" values="${y + 6};${y + h - 4}" dur="3.5s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.8;.8;0" dur="3.5s" begin="${b}s" repeatCount="indefinite"/></ellipse>`; }).join("");
  }
  if (stage === "done") s += Array.from({ length: 6 }, (_, i) => { const sx = x + 14 + ((i * 29) % (w - 28)), sy = y + 14 + ((i * 41) % (h - 40)); return `<path d="M${sx} ${sy - 5} L${sx + 1.3} ${sy - 1.3} L${sx + 5} ${sy} L${sx + 1.3} ${sy + 1.3} L${sx} ${sy + 5} L${sx - 1.3} ${sy + 1.3} L${sx - 5} ${sy} L${sx - 1.3} ${sy - 1.3}z" fill="#fff"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin="${f2(i * 0.27)}s" repeatCount="indefinite"/></path>`; }).join("") +
    `<g transform="translate(${cx - 100} ${y + h * 0.42 - 140})">${check}</g>`;
  if (stage === "pause") s += `<g transform="translate(${cx - 100} ${y + h * 0.45 - 138})">${pauseIco}</g>`;
  if (stage === "error") s += `<g transform="translate(${cx - 100} ${y + h * 0.45 - 140})">${errIco}</g>`;
  return s;
}
function dishwasherSvg(s, model, stage, label, accent) {
  const led = !["off", "unavailable"].includes(stage), builtin = model === "builtin";
  const W = { x: 34, y: builtin ? 58 : 70, w: 132, h: builtin ? 150 : 146 };
  const shake = ["wash", "prewash", "heat", "rinse"].includes(stage) ? `<animateTransform attributeName="transform" type="translate" values="0 0;.25 0;-.25 0;0 0" dur=".2s" repeatCount="indefinite"/>` : "";
  let b = `<g>${shake}<rect x="18" y="22" width="164" height="${builtin ? 210 : 220}" rx="${builtin ? 6 : 14}" fill="url(#body)"/>`;
  if (builtin) b += `<rect x="18" y="22" width="164" height="12" rx="4" fill="${s.panel}"/><rect x="74" y="24" width="52" height="8" rx="2" fill="${s.disp}"/>` + (label ? `<text x="100" y="31" text-anchor="middle" font-family="Arial" font-size="6.5" font-weight="700" fill="${accent}">${label}</text>` : "") +
    `<rect x="60" y="40" width="80" height="6" rx="3" fill="${s.handle}"/>`;
  else b += `<rect x="18" y="22" width="164" height="34" rx="14" fill="${s.panel}"/><rect x="18" y="44" width="164" height="12" fill="${s.panel}"/>` +
    `<rect x="66" y="30" width="68" height="18" rx="4" fill="${s.disp}"/>` + dispText(100, 43, label, accent) +
    [30, 42, 150, 162].map((bx) => `<circle cx="${bx}" cy="39" r="4" fill="${s.line}"/>`).join("") +
    `<rect x="60" y="60" width="80" height="5" rx="2.5" fill="${s.handle}"/>`;
  if (stage === "door") {
    b += `<rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="8" fill="#37474f"/><g clip-path="url(#win)">${dishInterior(W, "idle", {})}<rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" fill="#fff8e1" opacity=".15"/></g>` +
      `<path d="M18 ${W.y + W.h + 4} L182 ${W.y + W.h + 4} L196 248 L4 248z" fill="url(#body)" stroke="${s.line}"/>`;
  } else {
    b += `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="${s.ring}"/><g clip-path="url(#win)">${dishInterior(W, stage === "unavailable" ? "off" : stage, {})}</g>` +
      `<rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="8" fill="url(#glassSheen)"/>` +
      (led ? `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="none" stroke="${accent}" stroke-width="2.5" opacity=".7"><animate attributeName="opacity" values=".85;.25;.85" dur="2s" repeatCount="indefinite"/></rect>` : "");
  }
  b += builtin ? `<rect x="18" y="226" width="164" height="8" fill="${s.body2}"/>` : `<rect x="30" y="236" width="18" height="6" rx="2" fill="${s.feet}"/><rect x="152" y="236" width="18" height="6" rx="2" fill="${s.feet}"/>`;
  b += "</g>";
  if (builtin && led && stage !== "door") b += `<ellipse cx="100" cy="244" rx="${stage === "done" ? 30 : 10}" ry="3" fill="${stage === "done" ? "#66bb6a" : "#ff1744"}" opacity=".85"><animate attributeName="opacity" values=".9;.4;.9" dur="2s" repeatCount="indefinite"/></ellipse>`;
  return wrapSvg(grads(s) + APP_DEFS + `<clipPath id="win"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="8"/></clipPath>`, b);
}

/* ============================== LODÓWKA ============================== */
function fridgeInterior(x, y, w, h, type, lightOn = true) {
  const bg = type === "freezer" ? "url(#frz)" : "url(#frg)";
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>`;
  const n = type === "freezer" ? 2 : 3;
  for (let i = 1; i <= n; i++) s += `<rect x="${x + 2}" y="${y + (h * i) / (n + 1)}" width="${w - 4}" height="2.5" fill="#cfe8f5" opacity=".8"/>`;
  const sh = (i) => y + (h * i) / (n + 1);
  if (type === "freezer") {
    s += `<rect x="${x + 8}" y="${sh(1) - 16}" width="${w * 0.35}" height="16" rx="2" fill="#90caf9"/><rect x="${x + w * 0.5}" y="${sh(1) - 12}" width="${w * 0.4}" height="12" rx="2" fill="#e1f5fe"/>` +
      `<rect x="${x + 10}" y="${sh(2) - 14}" width="${w * 0.4}" height="14" rx="2" fill="#bbdefb"/><rect x="${x + w * 0.55}" y="${sh(2) - 10}" width="${w * 0.32}" height="10" rx="2" fill="#80deea"/>` +
      `<rect x="${x + 6}" y="${y + h - 16}" width="${w - 12}" height="12" rx="2" fill="#e3f2fd" opacity=".9"/>`;
  } else {
    s += `<rect x="${x + 8}" y="${sh(1) - 22}" width="7" height="22" rx="2" fill="#81c784"/><rect x="${x + 18}" y="${sh(1) - 18}" width="7" height="18" rx="2" fill="#ffb74d"/><rect x="${x + w - 26}" y="${sh(1) - 14}" width="16" height="14" rx="3" fill="#fff59d"/>` +
      `<circle cx="${x + 14}" cy="${sh(2) - 6}" r="6" fill="#e53935"/><circle cx="${x + 26}" cy="${sh(2) - 6}" r="6" fill="#7cb342"/><path d="M${x + w - 30} ${sh(2)} l14 -12 l6 12z" fill="#ffca28"/>` +
      `<rect x="${x + w / 2 - 6}" y="${sh(3) - 20}" width="12" height="20" rx="2" fill="#eceff1"/><rect x="${x + w / 2 - 6}" y="${sh(3) - 24}" width="12" height="5" fill="#42a5f5"/>` +
      `<rect x="${x + 6}" y="${y + h - 16}" width="${w - 12}" height="13" rx="3" fill="#a5d6a7" opacity=".7"/>`;
  }
  if (lightOn) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#fl)"/>`;
  // zimne powietrze wypływa
  s += steamPuffs([[x + w * 0.3, y + h - 6, y + h + 14, 2.6, 0, 4, 12], [x + w * 0.7, y + h - 4, y + h + 16, 3, 1.2, 4, 12]], "#e3f2fd", 0.5);
  return s;
}
function fridgeSvg(s, model, stage, label, accent, o) {
  const doors = { bottom_freezer: [[46, 8, 108, 140, "fridge", "l"], [46, 150, 108, 92, "freezer", "l"]],
    top_freezer: [[46, 8, 108, 70, "freezer", "l"], [46, 80, 108, 162, "fridge", "l"]],
    side_by_side: [[24, 8, 75, 234, "freezer", "r"], [101, 8, 75, 234, "fridge", "l"]],
    french: [[30, 8, 69, 142, "fridge", "r"], [101, 8, 69, 142, "fridge", "l"], [30, 152, 140, 90, "freezer", "t"]],
    single: [[46, 8, 108, 234, "fridge", "l"]] }[model] || [[46, 8, 108, 140, "fridge", "l"], [46, 150, 108, 92, "freezer", "l"]];
  const bx = Math.min(...doors.map((d) => d[0])) - 2, bw = Math.max(...doors.map((d) => d[0] + d[2])) - bx + 2;
  let b = `<rect x="${bx}" y="6" width="${bw}" height="238" rx="12" fill="${s.body2}"/>`;
  let mainDone = false;
  for (const [x, y, w, h, type, hs] of doors) {
    const open = (type === "fridge" && o.doorFridge) || (type === "freezer" && o.doorFreezer);
    if (open) {
      b += fridgeInterior(x + 2, y + 2, w - 4, h - 4, type);
      const hx = hs === "l" ? x + w : x;
      const dir = hs === "l" ? 1 : -1;
      if (hs === "t") b += `<path d="M${x} ${y + h} L${x + w} ${y + h} L${x + w + 8} ${y + h + 4} L${x - 8} ${y + h + 4}z" fill="url(#body)"/>`;
      else b += `<path d="M${hx} ${y} L${hx + dir * 22} ${y + 8} L${hx + dir * 22} ${y + h - 8} L${hx} ${y + h}z" fill="url(#body)" stroke="${s.line}"/>` +
        [0.25, 0.5, 0.75].map((f) => `<path d="M${hx + dir * 4} ${y + h * f} l${dir * 15} 3" stroke="#90a4ae" stroke-width="3"/>`).join("");
      b += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="#ff7043" stroke-width="2"><animate attributeName="opacity" values="1;.2;1" dur="1s" repeatCount="indefinite"/></rect>`;
    } else {
      b += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#body)" stroke="${s.line}" stroke-width=".8"/>`;
      // uchwyt
      if (hs === "l") b += `<rect x="${x + 6}" y="${y + (type === "freezer" && model === "bottom_freezer" ? 10 : h * 0.3)}" width="5" height="${type === "freezer" && model === "bottom_freezer" ? h * 0.5 : h * 0.4}" rx="2.5" fill="${s.handle}"/>`;
      else if (hs === "r") b += `<rect x="${x + w - 11}" y="${y + h * 0.3}" width="5" height="${h * 0.4}" rx="2.5" fill="${s.handle}"/>`;
      else b += `<rect x="${x + w * 0.3}" y="${y + 8}" width="${w * 0.4}" height="5" rx="2.5" fill="${s.handle}"/>`;
      // odblask przesuwający się po drzwiach
      b += `<clipPath id="dc${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#dc${x}${y})"><path d="M${x - 40} ${y} l20 0 l-40 ${h} l-20 0z" fill="#fff" opacity=".18"><animateTransform attributeName="transform" type="translate" values="0 0;${w + 90} 0;${w + 90} 0" keyTimes="0;.35;1" dur="7s" repeatCount="indefinite"/></path></g>`;
      if (type === "freezer") b += [0, 1, 2].map((i) => `<path d="M${x + w * (0.35 + i * 0.2)} ${y + h * 0.55} m-3 0 h6 m-3 -3 v6 m-2 -4 l4 4 m0 -4 l-4 4" stroke="#b3e5fc" stroke-width="1"><animate attributeName="opacity" values="0;.9;0" dur="2.4s" begin="${i * 0.8}s" repeatCount="indefinite"/></path>`).join("");
    }
    if (type === "fridge" && !mainDone) {
      mainDone = true;
      const dx = hs === "r" ? x + 8 : x + w - 44, dy = y + 22;
      if (!open) {
        b += `<rect x="${dx}" y="${dy}" width="36" height="34" rx="5" fill="${s.disp}"/>` +
          `<text x="${dx + 18}" y="${o.tFreezer !== null && o.tFreezer !== undefined ? dy + 14 : dy + 21}" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="${accent}">${o.tFridge ?? "--"}°</text>` +
          (o.tFreezer !== null && o.tFreezer !== undefined ? `<text x="${dx + 18}" y="${dy + 28}" text-anchor="middle" font-family="Arial" font-size="9" font-weight="700" fill="#90caf9">${o.tFreezer}°</text>` : "");
        if (stage === "boost") b += `<text x="${dx + 18}" y="${dy - 4}" text-anchor="middle" font-size="12" fill="#4fc3f7">❄<animateTransform attributeName="transform" type="rotate" from="0 ${dx + 18} ${dy - 8}" to="360 ${dx + 18} ${dy - 8}" dur="3s" repeatCount="indefinite"/></text>`;
        if (stage === "eco") b += `<text x="${dx + 18}" y="${dy - 4}" text-anchor="middle" font-size="11" fill="#81c784">🌿</text>`;
        if (stage === "alarm") b += `<text x="${dx + 18}" y="${dy - 3}" text-anchor="middle" font-size="12" font-weight="700" fill="#e57373">!<animate attributeName="opacity" values="1;.2;1" dur=".8s" repeatCount="indefinite"/></text>`;
      }
    }
  }
  if (stage === "boost") b = `<rect x="${bx - 4}" y="2" width="${bw + 8}" height="246" rx="15" fill="none" stroke="#4fc3f7" stroke-width="3"><animate attributeName="opacity" values=".8;.2;.8" dur="1.6s" repeatCount="indefinite"/></rect>` + b +
    Array.from({ length: 5 }, (_, i) => `<text x="${bx + 10 + i * bw / 5}" y="0" font-size="9" fill="#b3e5fc" opacity="0">❄<animateTransform attributeName="transform" type="translate" values="0 0;${(i % 2 ? 6 : -6)} 60" dur="${f2(3 + i * 0.4)}s" begin="${f2(i * 0.6)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="${f2(3 + i * 0.4)}s" begin="${f2(i * 0.6)}s" repeatCount="indefinite"/></text>`).join("");
  if (stage === "alarm") b = `<rect x="${bx - 4}" y="2" width="${bw + 8}" height="246" rx="15" fill="none" stroke="#e57373" stroke-width="3"><animate attributeName="opacity" values="1;.2;1" dur=".8s" repeatCount="indefinite"/></rect>` + b;
  if (stage === "off" || stage === "unavailable") b += `<rect x="${bx}" y="6" width="${bw}" height="238" rx="12" fill="#000" opacity=".25"/>`;
  return wrapSvg(grads(s) + APP_DEFS, b);
}

/* ============================== PIEKARNIK ============================== */
function ovenCavity(x, y, w, h, c) {
  // c: {stage, mode, lamp, browning}
  const cx = x + w / 2, cy = y + h / 2;
  const hot = ["preheat", "cook", "clean"].includes(c.stage);
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#cav)"/>`;
  if (c.lamp || hot || c.stage === "door") s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffcc80" opacity="${c.lamp || c.stage === "door" ? 0.28 : 0.12}"/>`;
  if (hot) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ovenGlow)"><animate attributeName="opacity" values="${c.stage === "preheat" ? ".2;.9;.2" : ".6;1;.6"}" dur="${c.stage === "preheat" ? 2 : 3}s" repeatCount="indefinite"/></rect>`;
  const zig = (yy) => { let p = `M${x + 8} ${yy}`; for (let i = x + 8; i < x + w - 8; i += 10) p += ` l5 3 l5 -3`; return p; };
  const elCol = (on) => (on ? "#ff3d00" : "#5d4037");
  const topOn = hot && ["conventional", "grill", "top", "clean", "warm"].includes(c.mode), botOn = hot && ["conventional", "bottom", "clean", "steam", "warm"].includes(c.mode);
  s += `<path d="${zig(y + 6)}" stroke="${elCol(topOn)}" stroke-width="${c.mode === "grill" && hot ? 3 : 2}" fill="none">${topOn ? `<animate attributeName="opacity" values="1;.6;1" dur="1.2s" repeatCount="indefinite"/>` : ""}</path>`;
  if (h > 60) s += `<path d="${zig(y + h - 6)}" stroke="${elCol(botOn)}" stroke-width="2" fill="none">${botOn ? `<animate attributeName="opacity" values="1;.6;1" dur="1.4s" repeatCount="indefinite"/>` : ""}</path>`;
  // wiatrak (termoobieg)
  if (h > 50) {
    const fanOn = hot && ["fan", "steam", "defrost", "clean"].includes(c.mode);
    s += `<circle cx="${cx}" cy="${cy - h * 0.08}" r="${Math.min(16, h * 0.18)}" fill="#3e2723" opacity=".6"/>` +
      (fanOn ? `<circle cx="${cx}" cy="${cy - h * 0.08}" r="${Math.min(19, h * 0.21)}" fill="none" stroke="#ff3d00" stroke-width="2"><animate attributeName="opacity" values="1;.5;1" dur="1.3s" repeatCount="indefinite"/></circle>` : "") +
      `<g>${fanOn ? `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy - h * 0.08}" to="360 ${cx} ${cy - h * 0.08}" dur=".5s" repeatCount="indefinite"/>` : ""}` +
      [0, 90, 180, 270].map((a) => `<path d="M${cx} ${cy - h * 0.08} q4 -6 0 -${Math.min(13, h * 0.15)} q-4 6 0 ${Math.min(13, h * 0.15)}" fill="#8d6e63" transform="rotate(${a} ${cx} ${cy - h * 0.08})"/>`).join("") + `</g>`;
  }
  // blacha + ciasto
  if (c.stage !== "clean") {
    const ty = y + h * 0.78;
    s += `<rect x="${x + 10}" y="${ty}" width="${w - 20}" height="3" rx="1" fill="#90a4ae"/>`;
    const cw2 = Math.min(56, w * 0.45);
    const raw = "#f3dfb0", baked = "#c98a3d";
    const fill = c.stage === "done" || c.stage === "cool" ? baked : c.stage === "cook" ? raw : raw;
    s += `<path d="M${cx - cw2 / 2} ${ty} q0 -${h * 0.2} ${cw2 / 2} -${h * 0.22} q${cw2 / 2} 0 ${cw2 / 2} ${h * 0.22}z" fill="${fill}">` +
      (c.stage === "cook" ? `<animate attributeName="fill" values="${raw};${baked}" dur="90s" fill="freeze"/><animateTransform attributeName="transform" type="scale" values="1 .85;1 1" dur="40s" fill="freeze" additive="sum"/>` : "") + `</path>`;
  }
  if (hot) s += [0.3, 0.5, 0.7].map((f, i) => `<path d="M${x + w * f} ${y + h * 0.7} q-3 -5 0 -10 q3 -5 0 -10" stroke="#ffccbc" stroke-width="1.5" fill="none" opacity="0"><animate attributeName="opacity" values="0;.7;0" dur="2s" begin="${i * 0.6}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 4;0 -12" dur="2s" begin="${i * 0.6}s" repeatCount="indefinite"/></path>`).join("");
  if (c.mode === "steam" && hot) s += steamPuffs([[cx - 20, y + h * 0.7, y + 8, 2.6, 0, 4, 11], [cx + 18, y + h * 0.7, y + 10, 2.9, 1, 4, 12]], "#fff", 0.55);
  if (c.stage === "clean") s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ff6d00" opacity=".35"><animate attributeName="opacity" values=".2;.55;.2" dur="2.4s" repeatCount="indefinite"/></rect>`;
  if (c.stage === "done") s += `<g transform="translate(${cx - 100} ${y + h * 0.35 - 140}) scale(1)">${check}</g>`;
  if (c.stage === "pause") s += `<g transform="translate(${cx - 100} ${y + h * 0.4 - 138})">${pauseIco}</g>`;
  if (c.stage === "error") s += `<g transform="translate(${cx - 100} ${y + h * 0.4 - 140})">${errIco}</g>`;
  return s;
}
function ovenSvg(s, model, stage, label, accent, o) {
  const led = !["off", "unavailable"].includes(stage) || (o.lower && !["off", "idle", "unavailable"].includes(o.lower.stage));
  const W = { x: 34, y: 94, w: 132, h: 118 };
  let b = `<rect x="14" y="26" width="172" height="206" rx="10" fill="url(#body)"/>` +
    `<rect x="14" y="26" width="172" height="40" rx="10" fill="${s.panel}"/><rect x="14" y="56" width="172" height="10" fill="${s.panel}"/>` +
    dial(36, 46, 11, s) + dial(164, 46, 11, s) + `<rect x="64" y="36" width="72" height="20" rx="4" fill="${s.disp}"/>` + dispText(100, 50, label, accent, 64) +
    `<rect x="24" y="72" width="152" height="7" rx="3.5" fill="${s.handle}"/>`;
  if (stage === "door" && !o.dual) {
    b += `<rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="6" fill="#3e2723"/><g clip-path="url(#win)">${ovenCavity(W.x, W.y, W.w, W.h, { stage: "door", mode: o.mode, lamp: true })}</g>` +
      `<path d="M14 ${W.y + W.h + 6} L186 ${W.y + W.h + 6} L198 248 L2 248z" fill="url(#body)" stroke="${s.line}"/>`;
  } else {
    b += `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="9" fill="${s.ring}"/><g clip-path="url(#win)">`;
    if (o.dual) {
      const hh = W.h / 2 - 2;
      b += ovenCavity(W.x, W.y, W.w, hh, { stage: o.upper.stage, mode: o.upper.mode, lamp: o.lamp }) +
        `<rect x="${W.x}" y="${W.y + hh}" width="${W.w}" height="4" fill="#9e9e9e"/>` +
        ovenCavity(W.x, W.y + hh + 4, W.w, hh, { stage: o.lower.stage, mode: o.lower.mode, lamp: o.lamp });
    } else b += ovenCavity(W.x, W.y, W.w, W.h, { stage: stage === "unavailable" ? "off" : stage, mode: o.mode, lamp: o.lamp });
    b += `</g><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="6" fill="url(#glassSheen)"/>` +
      (led ? `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="9" fill="none" stroke="${accent}" stroke-width="2" opacity=".6"><animate attributeName="opacity" values=".8;.25;.8" dur="2s" repeatCount="indefinite"/></rect>` : "");
  }
  b += `<rect x="14" y="222" width="172" height="10" rx="3" fill="${s.body2}"/>`;
  return wrapSvg(grads(s) + APP_DEFS + `<clipPath id="win"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="6"/></clipPath>`, b);
}

/* ============================== PIEC GAZOWY (kocioł wiszący) ============================== */
// o: { mod (0..1), pump, flow:{ch,dhw}, temp, tank }
function pipeFlow(x, y0, y1, col, on, up, speed = 1) {
  const len = y1 - y0;
  let p = `<rect x="${x - 3.5}" y="${y0}" width="7" height="${len}" rx="2" fill="${col}"/>` +
    `<rect x="${x - 5}" y="${y0 + len * 0.45}" width="10" height="6" rx="1.5" fill="#b0bec5"/>`;
  if (on) p += `<path d="M${x} ${y0 + 2} V${y1 - 2}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 6" opacity=".75"><animate attributeName="stroke-dashoffset" values="${up ? "0;18" : "18;0"}" dur="${f2(0.9 / speed)}s" repeatCount="indefinite"/></path>`;
  return p;
}
function boilerSvg(s, model, stage, label, accent, o) {
  const burn = ["ch", "dhw"].includes(stage);
  const mod = burn ? Math.max(0.3, Math.min(1, o.mod ?? 0.6)) : 0;
  const tank = model === "system";
  const bx = tank ? 30 : 45, bw = 110;
  const wx = bx + 25, wy = 48, ww = 60, wh = 80;
  let b = "";
  // komin
  b += `<rect x="${bx + 43}" y="0" width="24" height="16" rx="3" fill="#b0bec5"/><rect x="${bx + 40}" y="12" width="30" height="5" rx="2" fill="#90a4ae"/>`;
  if (burn) b += steamPuffs([[bx + 55, 2, -26, 2.6, 0, 3, 9], [bx + 51, 2, -24, 3, 1.1, 3, 8], [bx + 59, 2, -28, 2.8, 1.9, 2, 9]], "#eceff1", 0.5);
  // obudowa
  b += `<rect x="${bx}" y="16" width="${bw}" height="176" rx="12" fill="url(#body)" stroke="${s.line}" stroke-width=".8"/>`;
  b += `<path d="M${bx} 150 h${bw} v30 a12 12 0 0 1 -12 12 h-${bw - 24} a12 12 0 0 1 -12 -12z" fill="${s.strip || s.panel}"/>`;
  b += `<rect x="${bx + 27}" y="157" width="56" height="22" rx="4" fill="${s.disp}"/>` + dispText(bx + 55, 172, label, accent, 50);
  b += [0, 1, 2].map((i) => `<circle cx="${bx + 14 + i * 0}" cy="${160 + i * 8}" r="2" fill="${s.dialEdge}"/>`).join("") +
    `<circle cx="${bx + 96}" cy="168" r="6" fill="${s.dial}" stroke="${s.dialEdge}" stroke-width="1.5"/>`;
  // okno komory spalania
  b += `<rect x="${wx - 4}" y="${wy - 4}" width="${ww + 8}" height="${wh + 8}" rx="10" fill="${s.ring}"/>`;
  b += `<g clip-path="url(#win)"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#cav)"/>`;
  // wymiennik ciepła (spirala)
  for (let i = 0; i < 4; i++) b += `<path d="M${wx + 6} ${wy + 12 + i * 12} h${ww - 12}" stroke="${burn ? "#ff8a65" : "#6d4c41"}" stroke-width="5" stroke-linecap="round" opacity="${burn ? 0.9 : 0.7}">${burn ? `<animate attributeName="stroke" values="#ff8a65;#ffab40;#ff8a65" dur="${f2(2 + i * 0.3)}s" repeatCount="indefinite"/>` : ""}</path>`;
  if (burn) b += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#ovenGlow)" opacity="${f2(0.4 + mod * 0.6)}"><animate attributeName="opacity" values="${f2(0.3 + mod * 0.5)};${f2(0.5 + mod * 0.5)};${f2(0.3 + mod * 0.5)}" dur="1.8s" repeatCount="indefinite"/></rect>`;
  // palnik + płomienie
  const by = wy + wh - 14;
  b += `<rect x="${wx + 6}" y="${by}" width="${ww - 12}" height="7" rx="3.5" fill="#78909c"/>`;
  if (burn) {
    const fh = 8 + mod * 22;
    for (let i = 0; i < 7; i++) {
      const fx = wx + 10 + i * ((ww - 20) / 6), d = f2(0.35 + (i % 3) * 0.12);
      b += `<g transform="translate(${f1(fx)} ${by})"><path d="M-4 0 Q-5 -${f1(fh * 0.5)} 0 -${f1(fh)} Q5 -${f1(fh * 0.5)} 4 0z" fill="url(#flame)"><animateTransform attributeName="transform" type="scale" values="1 1;.85 ${f2(0.75 + (i % 2) * 0.1)};1.05 1.08;1 1" dur="${d}s" repeatCount="indefinite"/></path>` +
        `<path d="M-2 0 Q-2.5 -${f1(fh * 0.3)} 0 -${f1(fh * 0.55)} Q2.5 -${f1(fh * 0.3)} 2 0z" fill="#80d8ff" opacity=".9"><animateTransform attributeName="transform" type="scale" values="1 1;.9 .8;1 1" dur="${d}s" repeatCount="indefinite"/></path></g>`;
    }
  } else if (stage !== "off") {
    b += `<circle cx="${wx + ww / 2}" cy="${by - 2}" r="1.6" fill="#40c4ff" opacity=".7"><animate attributeName="opacity" values=".7;.2;.7" dur="3s" repeatCount="indefinite"/></circle>`;
  }
  if (stage === "frost") b += `<text x="${wx + ww / 2}" y="${wy + wh / 2 + 6}" text-anchor="middle" font-size="22" fill="#81d4fa">❄<animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/></text>`;
  if (stage === "error") b += `<g transform="translate(${wx + ww / 2 - 100} ${wy + wh / 2 - 140})">${errIco}</g>`;
  b += `</g><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="6" fill="url(#glassSheen)"/>`;
  // pompa obiegowa
  const px = bx + bw - 16, py = 136;
  b += `<circle cx="${px}" cy="${py}" r="9" fill="#37474f" stroke="${s.line}"/><g>${o.pump ? `<animateTransform attributeName="transform" type="rotate" from="0 ${px} ${py}" to="360 ${px} ${py}" dur=".6s" repeatCount="indefinite"/>` : ""}` +
    [0, 120, 240].map((a) => `<path d="M${px} ${py} q3 -3 0 -7" stroke="${o.pump ? "#4fc3f7" : "#90a4ae"}" stroke-width="2.4" fill="none" stroke-linecap="round" transform="rotate(${a} ${px} ${py})"/>`).join("") + `</g>`;
  // rury pod kotłem: CO zasilanie, CWU, gaz, zimna woda, CO powrót
  const ch = o.flow.ch, dhw = o.flow.dhw, heat = stage === "ch";
  const xs = [bx + 17, bx + 36, bx + 55, bx + 74, bx + 93];
  b += pipeFlow(xs[0], 192, 248, "#e57373", ch, false, 0.6 + mod) + pipeFlow(xs[1], 192, 248, "#ffab91", dhw, false, 1.3) +
    pipeFlow(xs[2], 192, 248, "#fdd835", burn, true, 0.5 + mod) + pipeFlow(xs[3], 192, 248, "#64b5f6", dhw, true, 1.3) +
    pipeFlow(xs[4], 192, 248, "#90caf9", ch, true, 0.6 + mod);
  // kaloryfer (prawa strona) – grzeje przy CO
  const rx = tank ? 150 : 162, ry = 60;
  if (!tank) {
    b += `<rect x="${rx}" y="${ry}" width="34" height="5" rx="2" fill="${s.line}"/>`;
    for (let i = 0; i < 5; i++) b += `<rect x="${rx + 1 + i * 6.6}" y="${ry + 4}" width="5.4" height="50" rx="2.7" fill="${heat ? "#ef9a9a" : "#eceff1"}" stroke="${s.line}" stroke-width=".6">${heat ? `<animate attributeName="fill" values="#eceff1;#ef9a9a;#e57373;#ef9a9a" dur="6s" repeatCount="indefinite"/>` : ""}</rect>`;
    if (heat) b += [0, 1, 2].map((i) => `<path d="M${rx + 7 + i * 10} ${ry - 4} q-4 -6 0 -12 q4 -6 0 -12" stroke="#ff8a65" stroke-width="2" fill="none" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2.2s" begin="${f2(i * 0.7)}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 6;0 -6" dur="2.2s" begin="${f2(i * 0.7)}s" repeatCount="indefinite"/></path>`).join("");
  } else {
    // zasobnik CWU obok kotła
    const tx = 150, tw = 44;
    b += `<rect x="${tx}" y="70" width="${tw}" height="150" rx="16" fill="url(#body)" stroke="${s.line}" stroke-width=".8"/>`;
    const lvl = Math.max(0.1, Math.min(1, ((o.tank ?? 45) - 15) / 45));
    b += `<clipPath id="tankc"><rect x="${tx + 6}" y="80" width="${tw - 12}" height="130" rx="10"/></clipPath><g clip-path="url(#tankc)"><rect x="${tx + 6}" y="80" width="${tw - 12}" height="130" fill="#64b5f6"/>` +
      `<rect x="${tx + 6}" y="80" width="${tw - 12}" height="${f1(130 * lvl)}" fill="#ef5350" opacity=".85">${dhw ? `<animate attributeName="height" values="${f1(130 * lvl)};${f1(130 * Math.min(1, lvl + 0.15))};${f1(130 * lvl)}" dur="5s" repeatCount="indefinite"/>` : ""}</rect></g>` +
      (o.tank != null ? `<text x="${tx + tw / 2}" y="66" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#ef9a9a">${Math.round(o.tank)}°</text>` : "");
  }
  // kran (lewa strona) – leci ciepła woda przy CWU
  if (!tank) {
    const kx = 8, ky = 96;
    b += `<path d="M${kx} ${ky} h22 q6 0 6 6 v6" stroke="#b0bec5" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="${kx + 10}" y="${ky - 8}" width="8" height="6" rx="2" fill="${dhw ? "#ef5350" : "#90a4ae"}"/>`;
    if (dhw) b += stream([[kx + 28, 0], [kx + 28, 0.3], [kx + 28, 0.6]], ky + 10, 46, 3) + steamPuffs([[kx + 26, ky + 40, ky + 10, 2.4, 0, 2, 7], [kx + 30, ky + 44, ky + 14, 2.8, 1.2, 2, 6]], "#fff", 0.4);
  }
  if (stage === "off") b += `<rect x="${bx}" y="16" width="${bw}" height="176" rx="12" fill="#000" opacity=".25"/>`;
  if (stage === "error") b = `<rect x="${bx - 4}" y="12" width="${bw + 8}" height="184" rx="15" fill="none" stroke="#e57373" stroke-width="3"><animate attributeName="opacity" values="1;.2;1" dur=".8s" repeatCount="indefinite"/></rect>` + b;
  return wrapSvg(grads(s) + APP_DEFS + `<clipPath id="win"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="6"/></clipPath>` +
    `<linearGradient id="flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2979ff"/><stop offset=".35" stop-color="#40c4ff"/><stop offset=".7" stop-color="#ffab40"/><stop offset="1" stop-color="#ff6d00" stop-opacity=".6"/></linearGradient>`, b);
}

/* ============================== POMPA CIEPŁA (jednostka zewnętrzna + moduł wewnętrzny) ============================== */
// o: { speed 0..1, flow:{ch,dhw}, tank, out }
function heatPumpSvg(s, model, stage, label, accent, o) {
  const run = ["ch", "dhw", "cool", "defrost"].includes(stage);
  const sp = run && stage !== "defrost" ? Math.max(0.25, Math.min(1, o.speed ?? 0.6)) : 0;
  const fx = 66, fy = 66, fr = 40;
  let b = "";
  // jednostka zewnętrzna
  b += `<rect x="8" y="14" width="184" height="106" rx="10" fill="url(#body)" stroke="${s.line}" stroke-width=".8"/>`;
  b += `<rect x="14" y="120" width="14" height="8" rx="2" fill="${s.feet}"/><rect x="172" y="120" width="14" height="8" rx="2" fill="${s.feet}"/>`;
  // lamele po prawej
  b += `<rect x="122" y="24" width="62" height="86" rx="5" fill="${s.panel}"/>` +
    Array.from({ length: 9 }, (_, i) => `<path d="M126 ${30 + i * 9.4} h54" stroke="${s.line}" stroke-width="2.4" stroke-linecap="round"/>`).join("");
  if (s.strip) b += `<rect x="122" y="104" width="62" height="5" rx="2" fill="${s.strip}"/>`;
  // wentylator
  b += `<circle cx="${fx}" cy="${fy}" r="${fr + 4}" fill="${s.ring}"/><circle cx="${fx}" cy="${fy}" r="${fr}" fill="#263238"/>`;
  b += `<g>${sp ? `<animateTransform attributeName="transform" type="rotate" from="0 ${fx} ${fy}" to="360 ${fx} ${fy}" dur="${f2(1.5 - sp * 1.2)}s" repeatCount="indefinite"/>` : ""}` +
    [0, 120, 240].map((a) => `<path d="M${fx} ${fy} C${fx + 8} ${fy - 10} ${fx + 6} ${fy - 30} ${fx - 4} ${fy - 36} C${fx - 12} ${fy - 24} ${fx - 10} ${fy - 8} ${fx} ${fy}z" fill="#78909c" transform="rotate(${a} ${fx} ${fy})"/>`).join("") +
    `<circle cx="${fx}" cy="${fy}" r="6" fill="#90a4ae"/></g>`;
  b += [14, 26, 38].map((r) => `<circle cx="${fx}" cy="${fy}" r="${r}" fill="none" stroke="${s.line}" stroke-width="1" opacity=".55"/>`).join("") +
    `<path d="M${fx - fr} ${fy} h${fr * 2} M${fx} ${fy - fr} v${fr * 2}" stroke="${s.line}" stroke-width="1" opacity=".55"/>`;
  // powietrze wydmuchiwane (grzanie → zimne, chłodzenie → ciepłe)
  if (sp) {
    const col = stage === "cool" ? "#ffab91" : "#81d4fa";
    b += [0, 1, 2, 3].map((i) => `<path d="M${fx - 20} ${fy - 24 + i * 16} q-8 -4 -16 0 q-8 4 -16 0" stroke="${col}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="10 0;-30 0" dur="${f2(1.9 - sp)}s" begin="${f2(i * 0.35)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="${f2(1.9 - sp)}s" begin="${f2(i * 0.35)}s" repeatCount="indefinite"/></path>`).join("");
  }
  // odszranianie: szron, para, kapanie
  if (stage === "defrost") {
    b += `<rect x="122" y="24" width="62" height="86" rx="5" fill="#e1f5fe" opacity=".55"><animate attributeName="opacity" values=".7;.15;.7" dur="4s" repeatCount="indefinite"/></rect>` +
      [[134, 40], [158, 58], [146, 82], [172, 36], [170, 92]].map(([x, y], i) => `<text x="${x}" y="${y}" font-size="11" fill="#b3e5fc">❄<animate attributeName="opacity" values="1;.2;1" dur="${f2(2 + i * 0.4)}s" repeatCount="indefinite"/></text>`).join("") +
      steamPuffs([[140, 24, -6, 2.6, 0, 3, 9], [162, 24, -8, 3, 1, 3, 10], [150, 24, -4, 2.8, 1.8, 2, 8]], "#fff", 0.5) +
      stream([[136, 0], [156, 0.5], [176, 0.25]], 112, 10, 2);
  }
  if (o.out != null) b += `<text x="150" y="137" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#90a4ae">🌤 ${o.out}°</text>`;
  // rury do domu
  b += pipeFlow(86, 128, 160, stage === "cool" ? "#64b5f6" : "#e57373", run, true, 0.6 + sp) + pipeFlow(110, 128, 160, stage === "cool" ? "#e57373" : "#64b5f6", run, false, 0.6 + sp);
  // moduł wewnętrzny z zasobnikiem
  b += `<rect x="58" y="158" width="84" height="88" rx="12" fill="url(#body)" stroke="${s.line}" stroke-width=".8"/>`;
  b += `<rect x="74" y="166" width="52" height="18" rx="4" fill="${s.disp}"/>` + dispText(100, 179, label, accent, 46);
  const lvl = Math.max(0.1, Math.min(1, ((o.tank ?? 45) - 15) / 45));
  b += `<clipPath id="tankc"><rect x="70" y="190" width="60" height="48" rx="8"/></clipPath><g clip-path="url(#tankc)"><rect x="70" y="190" width="60" height="48" fill="#64b5f6"/>` +
    `<rect x="70" y="190" width="60" height="${f1(48 * lvl)}" fill="#ef5350" opacity=".85">${o.flow.dhw ? `<animate attributeName="height" values="${f1(48 * lvl)};${f1(48 * Math.min(1, lvl + 0.2))};${f1(48 * lvl)}" dur="5s" repeatCount="indefinite"/>` : ""}</rect></g>` +
    (o.tank != null ? `<text x="100" y="219" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#fff">${Math.round(o.tank)}°</text>` : "");
  // kaloryfer / ogrzewanie podłogowe
  const heat = stage === "ch", cool = stage === "cool";
  for (let i = 0; i < 5; i++) b += `<rect x="${155 + i * 7}" y="168" width="5.6" height="46" rx="2.8" fill="${heat ? "#ef9a9a" : cool ? "#bbdefb" : "#eceff1"}" stroke="${s.line}" stroke-width=".6">${heat ? `<animate attributeName="fill" values="#eceff1;#ef9a9a;#e57373;#ef9a9a" dur="6s" repeatCount="indefinite"/>` : ""}</rect>`;
  if (heat || cool) b += [0, 1, 2].map((i) => `<path d="M${160 + i * 11} 162 q-4 -6 0 -12 q4 -6 0 -12" stroke="${heat ? "#ff8a65" : "#81d4fa"}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2.2s" begin="${f2(i * 0.7)}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 6;0 -6" dur="2.2s" begin="${f2(i * 0.7)}s" repeatCount="indefinite"/></path>`).join("");
  // kran
  b += `<path d="M8 176 h22 q6 0 6 6 v6" stroke="#b0bec5" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="18" y="168" width="8" height="6" rx="2" fill="${o.flow.dhw ? "#ef5350" : "#90a4ae"}"/>`;
  if (o.flow.dhw) b += stream([[36, 0], [36, 0.3], [36, 0.6]], 190, 40, 3);
  if (stage === "error") b = `<rect x="4" y="10" width="192" height="114" rx="13" fill="none" stroke="#e57373" stroke-width="3"><animate attributeName="opacity" values="1;.2;1" dur=".8s" repeatCount="indefinite"/></rect>` + b + `<g transform="translate(-34 -74)">${errIco}</g>`;
  if (stage === "off") b += `<rect x="8" y="14" width="184" height="106" rx="10" fill="#000" opacity=".25"/><rect x="58" y="158" width="84" height="88" rx="12" fill="#000" opacity=".25"/>`;
  return wrapSvg(grads(s) + APP_DEFS, b);
}

/* ============================== KLIMATYZACJA (split ścienny) ============================== */
// o: { fan 0..1, swing, cur, target }
function acSvg(s, model, stage, label, accent, o) {
  const on = !["off", "unavailable"].includes(stage);
  const col = { ac_cool: "#81d4fa", ac_heat: "#ffab91", ac_dry: "#b3e5fc", ac_fan: "#cfd8dc", ac_idle: "#cfd8dc" }[stage] || "#cfd8dc";
  const fan = Math.max(0.2, Math.min(1, o.fan ?? 0.5));
  let b = "";
  // jednostka ścienna
  b += `<rect x="8" y="26" width="184" height="64" rx="20" fill="url(#body)" stroke="${s.line}" stroke-width=".8"/>`;
  b += `<path d="M14 40 q86 -14 172 0" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`;
  if (s.strip) b += `<rect x="20" y="64" width="160" height="2" rx="1" fill="${s.strip}"/>`;
  b += `<rect x="18" y="72" width="164" height="12" rx="6" fill="#263238"/>`;
  // wyświetlacz
  b += on ? `<text x="160" y="56" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="${accent}">${label}</text>` : "";
  b += `<circle cx="40" cy="52" r="2.5" fill="${on ? accent : "#90a4ae"}">${on ? `<animate attributeName="opacity" values="1;.4;1" dur="3s" repeatCount="indefinite"/>` : ""}</circle>`;
  const ico = { ac_cool: "❄", ac_heat: "☀", ac_dry: "💧", ac_fan: "≋" }[stage];
  if (ico) b += `<text x="54" y="56" font-size="11" fill="${col}">${ico}</text>`;
  // klapka (opuszcza się w dół; przy „swing” faluje)
  const fl = (h) => `M20 84 H180 L${f1(178 - h * 0.15)} ${f1(84 + h)} H${f1(22 + h * 0.15)} Z`;
  b += `<path d="${fl(on ? 10 : 1)}" fill="${s.body2}" stroke="${s.line}" stroke-width=".6">` +
    (on && o.swing ? `<animate attributeName="d" values="${fl(4)};${fl(15)};${fl(4)}" dur="6s" repeatCount="indefinite"/>` : "") + `</path>`;
  // nadmuch
  if (on && stage !== "ac_idle_off") {
    const n = stage === "ac_idle" ? 3 : 6, dur = f2(2.6 - fan * 1.4);
    for (let i = 0; i < n; i++) {
      const x = 34 + i * (132 / (n - 1)), dx = (x - 100) * 0.35;
      b += `<path d="M${f1(x)} 100 q6 12 0 24 q-6 12 0 24" stroke="${col}" stroke-width="${stage === "ac_idle" ? 1.6 : 2.6}" fill="none" stroke-linecap="round" opacity="0">` +
        `<animateTransform attributeName="transform" type="translate" values="0 -6;${f1(dx)} 60" dur="${dur}s" begin="${f2(i * 0.27)}s" repeatCount="indefinite"/>` +
        `<animate attributeName="opacity" values="0;.85;0" dur="${dur}s" begin="${f2(i * 0.27)}s" repeatCount="indefinite"/></path>`;
    }
    if (stage === "ac_dry") b += stream([[70, 0], [100, 0.4], [130, 0.8]], 100, 90, 3);
    if (stage === "ac_cool") b += [0, 1, 2].map((i) => `<text x="${60 + i * 40}" y="100" font-size="10" fill="#e1f5fe" opacity="0">❄<animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 8 : -8} 80" dur="3s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="3s" begin="${i}s" repeatCount="indefinite"/></text>`).join("");
  }
  // termometr pokojowy
  if (o.cur != null) {
    const t = o.target ?? o.cur, diff = Math.max(-1, Math.min(1, (o.cur - t) / 5));
    const r = 30, cx = 100, cy = 204, c = 2 * Math.PI * r;
    b += `<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="${s.panel}" opacity=".9"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.line}" stroke-width="5" opacity=".5"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${on ? col : "#90a4ae"}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${f1(c * (0.35 + 0.3 * (1 - Math.abs(diff))))} ${f1(c)}" transform="rotate(-90 ${cx} ${cy})"/>` +
      `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="Arial" font-size="17" font-weight="700" fill="${s.disp}">${Math.round(o.cur * 10) / 10}°</text>`;
  }
  if (stage === "error") b += `<g transform="translate(0 -88)">${errIco}</g>`;
  if (stage === "off") b += `<rect x="8" y="26" width="184" height="64" rx="20" fill="#000" opacity=".2"/>`;
  return wrapSvg(grads(s) + APP_DEFS, b);
}

/* ============================== ROBOT SPRZĄTAJĄCY (widok z góry) ============================== */
// o: { battery, mop }
function vacuumSvg(s, model, stage, label, accent, o) {
  const bat = Math.max(0, Math.min(100, o.battery ?? 80));
  let b = "";
  // pokój
  b += `<rect x="6" y="8" width="188" height="194" rx="14" fill="${s.panel}" opacity=".55" stroke="${s.line}" stroke-dasharray="4 4"/>`;
  b += `<rect x="128" y="22" width="52" height="34" rx="6" fill="${s.line}" opacity=".35"/><rect x="20" y="150" width="40" height="38" rx="19" fill="${s.line}" opacity=".3"/>`;
  // stacja dokująca
  b += `<rect x="72" y="208" width="56" height="36" rx="8" fill="url(#body)" stroke="${s.line}"/><rect x="82" y="214" width="36" height="5" rx="2.5" fill="${["docked", "charging"].includes(stage) ? "#81c784" : "#90a4ae"}">${stage === "charging" ? `<animate attributeName="opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/>` : ""}</rect>`;
  if (model === "station") b += `<rect x="64" y="226" width="72" height="20" rx="6" fill="${s.body2}"/>`;
  const robot = (extra = "") => `<g>${extra}<circle r="24" fill="url(#body)" stroke="${s.line}" stroke-width="1"/><circle r="17" fill="${s.body2}" opacity=".6"/>` +
    `<circle cy="-11" r="5.5" fill="${s.ring}"/><circle cy="-11" r="2.2" fill="${accent}"/>` +
    `<rect x="-16" y="16" width="32" height="5" rx="2.5" fill="${s.dial}" opacity=".7"/>` +
    (stage === "cleaning" ? [-1, 1].map((d) => `<g transform="translate(${d * 15} -17)"><g><animateTransform attributeName="transform" type="rotate" from="0" to="${d * 360}" dur=".4s" repeatCount="indefinite"/>${[0, 120, 240].map((a) => `<path d="M0 0 l0 -9" stroke="#90a4ae" stroke-width="1.4" transform="rotate(${a})"/>`).join("")}</g></g>`).join("") : "") + `</g>`;
  if (stage === "cleaning") {
    // ścieżka „zygzakiem” z mopem lub bez
    const path = "M40 40 H160 V70 H40 V100 H160 V130 H40 V160 H160 V130 H40 V100 H160 V70 H40 Z";
    b += `<path d="${path}" stroke="${o.mop ? "#81d4fa" : accent}" stroke-width="${o.mop ? 14 : 3}" fill="none" stroke-linejoin="round" opacity="${o.mop ? 0.28 : 0.35}" stroke-dasharray="900" stroke-dashoffset="900"><animate attributeName="stroke-dashoffset" values="900;0" dur="24s" repeatCount="indefinite"/></path>`;
    b += [[60, 120], [150, 90], [95, 150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${s.line}"><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;${f2(0.3 + i * 0.2)};${f2(0.32 + i * 0.2)};1" dur="24s" repeatCount="indefinite"/></circle>`).join("");
    b += `<g>${robot()}<animateMotion path="${path}" dur="24s" repeatCount="indefinite" rotate="auto"/></g>`;
  } else if (stage === "returning") {
    b += `<path d="M150 80 Q120 160 100 196" stroke="${accent}" stroke-width="2" stroke-dasharray="4 5" fill="none" opacity=".6"/>`;
    b += `<g>${robot()}<animateMotion path="M150 80 Q120 160 100 186" dur="6s" repeatCount="indefinite" rotate="auto"/></g>`;
  } else if (["docked", "charging", "idle", "off"].includes(stage)) {
    b += `<g transform="translate(100 188) rotate(180)">${robot()}</g>`;
    if (stage === "charging") b += `<text x="100" y="192" text-anchor="middle" font-size="12" fill="#81c784">⚡<animate attributeName="opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/></text>`;
  } else {
    b += `<g transform="translate(110 110) rotate(30)">${robot()}</g>`;
    if (stage === "error") b += `<g transform="translate(10 -64)">${errIco}</g>`;
    if (stage === "pause") b += `<g transform="translate(10 -62)">${pauseIco}</g>`;
  }
  // bateria
  b += `<rect x="150" y="214" width="34" height="16" rx="3" fill="none" stroke="${s.line}" stroke-width="1.5"/><rect x="184" y="219" width="3" height="6" rx="1" fill="${s.line}"/>` +
    `<rect x="152" y="216" width="${f1(30 * bat / 100)}" height="12" rx="2" fill="${bat > 30 ? "#81c784" : bat > 15 ? "#ffb74d" : "#e57373"}"/>` +
    `<text x="167" y="242" text-anchor="middle" font-family="Arial" font-size="9" font-weight="700" fill="${s.line}">${Math.round(bat)}%</text>`;
  return wrapSvg(grads(s) + APP_DEFS, b);
}
/* ============================== DRUKARKA (urządzenie wielofunkcyjne: drukarka + skaner) ============================== */
// model: inktank (zbiorniki z przodu), inkjet (wkłady), laser (toner)
// o: { ink:[k,c,m,y] 0..1 | null, lowInk, noInk }
const INK_COL = ["#263238", "#00acc1", "#d81b60", "#fdd835"];
function printerSvg(s, model, stage, label, accent, o) {
  const laser = model === "laser", tanks = model === "inktank";
  const run = ["printing", "copying"].includes(stage), scan = ["scanning", "copying"].includes(stage);
  const bad = ["jam", "no_paper", "no_ink", "cover", "error"].includes(stage);
  const blink = (d = "1s") => `<animate attributeName="opacity" values="1;.25;1" dur="${d}" repeatCount="indefinite"/>`;
  let b = "";
  // ---- skaner / pokrywa ----
  if (stage === "cover") {
    b += `<path d="M44 58 H156 L178 86 H22Z" fill="#607d8b"/><path d="M50 61 H150 L168 83 H32Z" fill="#b0bec5"/><path d="M50 61 H150 L168 83 H32Z" fill="url(#glassSheen)"/>` +
      `<path d="M44 58 H156 L162 24 H38Z" fill="${s.panel}" stroke="${s.line}" stroke-width=".8"/><path d="M50 54 H150 L154 30 H46Z" fill="#eceff1" opacity=".9"/>` +
      `<path d="M44 58 H156" stroke="#ffb300" stroke-width="2.5">${blink()}</path>`;
  } else {
    b += `<path d="M44 58 H156 L178 86 H22Z" fill="${s.panel}" stroke="${s.line}" stroke-width=".8"/><path d="M52 62 H148 L166 82 H34Z" fill="none" stroke="${s.line}" stroke-opacity=".6"/>` +
      `<rect x="86" y="58" width="28" height="3" rx="1.5" fill="${s.line}" opacity=".7"/>`;
    if (scan) b += `<clipPath id="lid"><path d="M44 58 H156 L178 86 H22Z"/></clipPath><g clip-path="url(#lid)">` +
      `<rect x="18" y="78" width="164" height="13" fill="#80deea" opacity=".28"><animate attributeName="y" values="78;52;78" dur="3s" calcMode="spline" keySplines="${SPL};${SPL}" repeatCount="indefinite"/></rect>` +
      `<rect x="18" y="83" width="164" height="3" fill="#e0f7fa" opacity=".95"><animate attributeName="y" values="83;57;83" dur="3s" calcMode="spline" keySplines="${SPL};${SPL}" repeatCount="indefinite"/></rect></g>` +
      `<path d="M22 86 H178" stroke="#e0f7fa" stroke-width="2"><animate attributeName="opacity" values=".15;.9;.15" dur="1.5s" repeatCount="indefinite"/></path>`;
  }
  // ---- korpus ----
  b += `<path d="M22 86 H178 V183 a7 7 0 0 1 -7 7 H29 a7 7 0 0 1 -7 -7Z" fill="url(#body)" stroke="${s.line}" stroke-width=".8"/>` +
    `<rect x="22.4" y="86.4" width="155.2" height="21" fill="${s.strip || s.panel}"/><path d="M22 107.5 H178" stroke="${s.line}" stroke-width=".8"/>`;
  // panel: wyświetlacz, przyciski, zasilanie
  b += `<rect x="30" y="90" width="54" height="14" rx="2.5" fill="${s.disp}"/>` + dispText(57, 100.5, label, accent, 48) +
    [92, 102, 112, 122].map((x) => `<rect x="${x}" y="94" width="7" height="6" rx="1.6" fill="${s.dial}" stroke="${s.dialEdge}" stroke-width=".6"/>`).join("") +
    `<circle cx="166" cy="97" r="5" fill="${s.dial}" stroke="${s.dialEdge}" stroke-width=".8"/><path d="M166 94 v3 M163.6 95.4 a3.2 3.2 0 1 0 4.8 0" stroke="${s.dialEdge}" stroke-width="1" fill="none" stroke-linecap="round"/>`;
  if (stage !== "off") {
    const led = bad ? "#ff6d00" : "#66bb6a";
    const anim = bad ? blink(".7s") : stage === "sleep" ? `<animate attributeName="opacity" values=".15;.8;.15" dur="4s" repeatCount="indefinite"/>`
      : run || scan || stage === "warmup" ? blink(".9s") : "";
    b += `<circle cx="152" cy="97" r="2.2" fill="${led}">${anim}</circle>`;
  }
  // okienko z głowicą (atrament) albo utrwalacz (laser)
  if (laser) {
    b += `<rect x="32" y="112" width="92" height="12" rx="3" fill="#15191c"/><rect x="36" y="116" width="84" height="4" rx="2" fill="#3e2723"/>`;
    if (run || stage === "warmup") b += `<rect x="36" y="116" width="84" height="4" rx="2" fill="#ff9100"><animate attributeName="opacity" values=".35;1;.35" dur="${stage === "warmup" ? "2.4s" : "1.2s"}" repeatCount="indefinite"/></rect>`;
  } else {
    b += `<rect x="32" y="112" width="92" height="13" rx="3" fill="#15191c"/><path d="M35 118.5 H121" stroke="#455a64" stroke-width="1.5"/>`;
    const head = `<rect x="0" y="-5" width="16" height="10" rx="2" fill="#cfd8dc"/>` + INK_COL.map((c, i) => `<rect x="${f1(2 + i * 3.3)}" y="-3" width="2.6" height="5.5" rx=".8" fill="${c}"/>`).join("");
    const mv = run ? `<animateTransform attributeName="transform" type="translate" values="36 118.5;106 118.5;36 118.5" dur="1.1s" calcMode="spline" keySplines="${SPL};${SPL}" repeatCount="indefinite"/>`
      : stage === "warmup" ? `<animateTransform attributeName="transform" type="translate" values="106 118.5;70 118.5;106 118.5" dur="3s" calcMode="spline" keySplines="${SPL};${SPL}" repeatCount="indefinite"/>` : "";
    b += `<g transform="translate(106 118.5)">${mv}${head}</g>`;
  }
  // wylot papieru + taca
  b += `<rect x="36" y="128" width="88" height="48" rx="4" fill="#000" opacity=".2"/><rect x="40" y="129" width="80" height="4" rx="2" fill="#0b0d0f"/>`;
  // kaseta z papierem
  const cassette = stage === "no_paper" ? 4 : 0;
  b += `<g transform="translate(0 ${cassette})"><rect x="30" y="178" width="100" height="10" rx="2" fill="${s.body2}" stroke="${stage === "no_paper" ? "#ffb300" : s.line}" stroke-width="${stage === "no_paper" ? 1.6 : 0.6}">${stage === "no_paper" ? blink() : ""}</rect>` +
    `<rect x="70" y="181" width="20" height="3" rx="1.5" fill="${s.handle}"/></g>`;
  // zadrukowana kartka
  const lines = `<path d="M52 136 H98" stroke="#455a64" stroke-width="2.2"/><path d="M52 141 H108 M52 145 H96" stroke="#90a4ae" stroke-width="1.3"/>` +
    `<rect x="52" y="149" width="22" height="13" rx="1.5" fill="url(#pimg)"/><circle cx="68" cy="152.5" r="2.2" fill="#fff59d"/><path d="M52 162 l7 -6 l5 4 l4 -3 l6 5z" fill="#2e7d32" opacity=".75"/>` +
    `<path d="M78 151 H110 M78 155 H108 M78 159 H102 M50 166 H112 M50 170 H100" stroke="#90a4ae" stroke-width="1.3"/>`;
  if (run) {
    const T = 4.2, d0 = "M46 131 H114 L114 131 H46Z", d1 = "M46 131 H114 L120 173 H40Z";
    const grow = `<animate attributeName="d" values="${d0};${d1};${d1};${d1}" keyTimes="0;.72;.9;1" dur="${T}s" repeatCount="indefinite"/>`;
    // każda linijka pojawia się, gdy kartka do niej dojedzie
    const at = (y, el) => { const k = Math.min(0.7, Math.max(0.02, ((y - 131) / 42) * 0.72)).toFixed(3);
      return `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;${k};${(+k + 0.01).toFixed(3)};1" dur="${T}s" repeatCount="indefinite"/>${el}</g>`; };
    const pl = at(137, `<path d="M52 136 H98" stroke="#455a64" stroke-width="2.2"/>`) + at(142, `<path d="M52 141 H108" stroke="#90a4ae" stroke-width="1.3"/>`) +
      at(146, `<path d="M52 145 H96" stroke="#90a4ae" stroke-width="1.3"/>`) +
      at(156, `<rect x="52" y="149" width="22" height="13" rx="1.5" fill="url(#pimg)"/><circle cx="68" cy="152.5" r="2.2" fill="#fff59d"/><path d="M52 162 l7 -6 l5 4 l4 -3 l6 5z" fill="#2e7d32" opacity=".75"/><path d="M78 151 H110 M78 155 H108 M78 159 H102" stroke="#90a4ae" stroke-width="1.3"/>`) +
      at(166, `<path d="M50 166 H112" stroke="#90a4ae" stroke-width="1.3"/>`) + at(170, `<path d="M50 170 H100" stroke="#90a4ae" stroke-width="1.3"/>`);
    b += `<g><animate attributeName="opacity" values="1;1;1;0" keyTimes="0;.72;.9;1" dur="${T}s" repeatCount="indefinite"/>` +
      `<path d="${d0}" fill="#fafafa" stroke="#cfd8dc" stroke-width=".6">${grow}</path>${pl}</g>`;
  } else if (stage === "jam") {
    b += `<path d="M46 131 H114 L116 146 L108 141 L101 150 L93 142 L85 151 L77 142 L69 150 L61 141 L53 149 L44 144Z" fill="#fafafa" stroke="#e57373" stroke-width="1.2"/>` +
      `<path d="M52 136 H98 M52 140 H106" stroke="#90a4ae" stroke-width="1.3"/>` +
      `<g transform="translate(80 162) scale(.7) translate(-100 -140)">${errIco}</g>`;
  } else if (stage === "no_paper") {
    b += `<g>${blink()}<rect x="71" y="138" width="18" height="23" rx="2" fill="none" stroke="#ffb300" stroke-width="2" stroke-dasharray="3 2"/>` +
      `<path d="M75 145 h10 M75 149 h10 M75 153 h6" stroke="#ffb300" stroke-width="1.4"/></g>`;
  } else if (stage === "error") {
    b += `<g transform="translate(80 152) scale(.8) translate(-100 -140)">${errIco}</g>`;
  } else if (["idle", "sleep", "warmup", "scanning"].includes(stage)) {
    // wydrukowane kartki czekają na tacy
    b += `<path d="M44 168 H116 L119 175 H41Z" fill="#eceff1" stroke="#cfd8dc" stroke-width=".6"/><path d="M45 165.5 H115 L117.5 171 H42.5Z" fill="#fafafa" stroke="#cfd8dc" stroke-width=".6"/>`;
  }
  // zbiorniki atramentu / toner / kratka
  const lv = (i) => {
    const v = o.ink ? o.ink[i] : null;
    if (v !== null && v !== undefined) return v;
    return o.noInk ? 0.06 : o.lowInk ? 0.16 : [0.72, 0.58, 0.64, 0.5][i];
  };
  if (tanks) {
    b += `<rect x="134" y="112" width="38" height="70" rx="4" fill="${s.body2}" stroke="${o.noInk ? "#ff7043" : s.line}" stroke-width="${o.noInk ? 1.6 : 0.6}">${o.noInk ? blink(".8s") : ""}</rect>`;
    for (let i = 0; i < 4; i++) {
      const x = 138.4 + i * 8.4, h = 48 * Math.max(0, Math.min(1, lv(i)));
      b += `<circle cx="${f1(x + 3)}" cy="117" r="2.2" fill="${INK_COL[i]}" stroke="#eceff1" stroke-width=".5"/>` +
        `<rect x="${f1(x)}" y="122" width="6" height="52" rx="2" fill="#cfd8dc" opacity=".35"/>` +
        `<rect x="${f1(x + 0.5)}" y="${f1(173.5 - h)}" width="5" height="${f1(h)}" rx="1.5" fill="${INK_COL[i]}" opacity=".95"/>` +
        `<rect x="${f1(x + 1)}" y="123" width="1.2" height="50" fill="#fff" opacity=".25"/>`;
    }
    if (o.lowInk && !o.noInk) b += `<g>${blink()}<circle cx="171" cy="112" r="5.5" fill="#ffb300"/><rect x="170" y="108" width="2" height="5" rx="1" fill="#fff"/><circle cx="171" cy="115.3" r="1.1" fill="#fff"/></g>`;
  } else if (laser) {
    const t = Math.max(0, Math.min(1, lv(0)));
    b += `<rect x="134" y="112" width="38" height="70" rx="4" fill="none" stroke="${s.line}" stroke-width=".8"/>` +
      `<rect x="139" y="166" width="28" height="7" rx="3.5" fill="#cfd8dc" opacity=".35"/><rect x="139" y="166" width="${f1(28 * t)}" height="7" rx="3.5" fill="${t < 0.15 ? "#ff7043" : "#455a64"}">${o.noInk || o.lowInk ? blink() : ""}</rect>`;
  } else {
    b += [0, 1, 2, 3, 4, 5].map((i) => `<rect x="138" y="${120 + i * 9}" width="30" height="3" rx="1.5" fill="${s.line}" opacity=".6"/>`).join("");
  }
  // nóżki
  b += `<rect x="34" y="190" width="14" height="4" rx="1.5" fill="${s.feet}"/><rect x="152" y="190" width="14" height="4" rx="1.5" fill="${s.feet}"/>`;
  // uśpienie
  if (stage === "sleep") b += [0, 1, 2].map((i) => `<text x="150" y="52" font-family="Arial" font-weight="700" font-size="${10 + i * 2}" fill="#90a4ae" opacity="0">z` +
    `<animate attributeName="opacity" values="0;.9;0" dur="3.6s" begin="${f2(i * 1.2)}s" repeatCount="indefinite"/>` +
    `<animateTransform attributeName="transform" type="translate" values="0 0;14 -30" dur="3.6s" begin="${f2(i * 1.2)}s" repeatCount="indefinite"/></text>`).join("");
  if (stage === "off") b += `<path d="M22 86 H178 V183 a7 7 0 0 1 -7 7 H29 a7 7 0 0 1 -7 -7Z" fill="#000" opacity=".22"/>`;
  // drgania przy druku
  const shake = run ? `<animateTransform attributeName="transform" type="translate" values="0 0;.25 0;-.25 0;0 0" dur=".22s" repeatCount="indefinite"/>` : "";
  return wrapSvg(grads(s) + APP_DEFS +
    `<linearGradient id="pimg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4fc3f7"/><stop offset=".55" stop-color="#ba68c8"/><stop offset="1" stop-color="#ffb74d"/></linearGradient>`,
    `<g transform="translate(100 125) scale(1.2) translate(-100 -126)"><g>${shake}${b}</g></g>`);
}
const APP_DEFS = `<linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#546e7a"/><stop offset="1" stop-color="#263238"/></linearGradient>
<linearGradient id="glassSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="frg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafdff"/><stop offset="1" stop-color="#d6ecf7"/></linearGradient>
<linearGradient id="frz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f2fd"/><stop offset="1" stop-color="#b3d9f2"/></linearGradient>
<radialGradient id="fl" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff8e1" stop-opacity=".7"/><stop offset="1" stop-color="#fff8e1" stop-opacity="0"/></radialGradient>
<linearGradient id="cav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e2723"/><stop offset="1" stop-color="#1b0f0b"/></linearGradient>
<radialGradient id="ovenGlow" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#ff9100" stop-opacity=".55"/><stop offset="1" stop-color="#ff3d00" stop-opacity=".15"/></radialGradient>`;

/* ============================== ROZPOZNAWANIE STANÓW ============================== */
const _norm = (s) => String(s ?? "").trim().toLowerCase().split(".").pop().replace(/[\s\-]+/g, "_");
const _NONE = ["", "unknown", "unavailable", "none", "null", "0", "no_state", "not_available"];

/** Etap z tekstu (LG, Samsung, Home Connect, Miele, Electrolux, Haier/hOn, ConnectLife...). */
function alcPhase(raw, device, map) {
  if (raw === undefined || raw === null) return null;
  const s = String(raw);
  if (map && Object.prototype.hasOwnProperty.call(map, s)) return map[s];
  const n = _norm(s);
  if (map && Object.prototype.hasOwnProperty.call(map, n)) return map[n];
  if (_NONE.includes(n) || /^(idle|standby|off|power_off|ready|stop|stopped|initial|inactive|delayed?_?start.*|reserved|waiting.*|programmed)$/.test(n)) return null;
  if (/pause/.test(n)) return "pause";
  if (/error|fault|alarm|failure/.test(n)) return "error";
  if (/crease|wrinkl|refresh_care|keep_fresh/.test(n)) return "anticrease";
  if (/cool/.test(n)) return device === "dryer" ? "cool" : "anticrease";
  if (/finish|^end|_end$|done|complete|unload|^end_/.test(n)) return "done";
  if (/steam|dampf|vapeur|vapor|para/.test(n)) return "steam";
  if (/pre_?wash|vorw/.test(n)) return "prewash";
  if (/soak|einweich/.test(n)) return "soak";
  if (/heat|heiz/.test(n)) return device === "dryer" ? "dry" : "heat";
  if (/rins|spül/.test(n)) return "rinse";
  if (/spin|centrif|schleud/.test(n)) return "spin";
  if (/drain|pump/.test(n)) return "drain";
  if (/dry|trock/.test(n)) return "dry";
  if (/fill|water|weigh|detect|sens|load_det/.test(n)) return "fill";
  if (/wash|main|run|active|progress|cycle|on$/.test(n)) return device === "dryer" ? "dry" : "wash";
  return null;
}
function alcStatus(raw) {
  const n = _norm(raw);
  if (n === "unavailable" || n === "unknown" || n === "") return "unavailable";
  if (/^(off|power_off|disconnected|none)$/.test(n)) return "off";
  if (/pause/.test(n)) return "pause";
  if (/error|alarm|fault|failure/.test(n)) return "error";
  if (/finish|^end|done|complete/.test(n)) return "done";
  if (/^(on|running|run|active|in_progress|inprogress|busy|working)$/.test(n) || /wash|dry|rins|spin|run|progress|steam/.test(n)) return "running";
  return "idle";
}
function alcMinutes(o) {
  if (!o) return null;
  const v = o.state;
  if (_NONE.includes(_norm(v)) && v !== "0") return null;
  if (o.attributes.device_class === "timestamp" || /^\d{4}-\d\d-\d\dT/.test(v)) {
    const t = Date.parse(v);
    return isNaN(t) ? null : Math.max(0, Math.round((t - Date.now()) / 60000));
  }
  const hm = /^(\d+):(\d\d)(?::(\d\d))?$/.exec(v);
  if (hm) return +hm[1] * 60 + +hm[2];
  const num = parseFloat(v);
  if (isNaN(num)) return null;
  const u = String(o.attributes.unit_of_measurement || "min").toLowerCase();
  return u === "h" ? Math.round(num * 60) : u === "s" ? Math.round(num / 60) : u === "d" ? Math.round(num * 1440) : Math.round(num);
}
const ACTIVE = ["fill", "wash", "prewash", "soak", "heat", "steam", "rinse", "drain", "spin", "dry", "cool", "anticrease", "pause"];

/* Kolory pokoi na mapach Roborock / Xiaomi (vacuum-map-parser): kolor = PALETA[segment_id % 16] */
const ROOM_PAL = [[165, 105, 189], [240, 178, 122], [133, 193, 233], [217, 136, 128], [52, 152, 219], [205, 97, 85], [243, 156, 18], [88, 214, 141],
  [245, 176, 65], [252, 212, 81], [72, 201, 176], [84, 153, 199], [133, 193, 233], [245, 183, 177], [82, 190, 128], [72, 201, 176]];
const _fold = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/[^a-z0-9 ]+/g, " ").trim();

/* ============================== KARTA ============================== */
class AnimatedLaundryCard extends HTMLElement {
  static getStubConfig(hass) {
    const ids = Object.keys(hass?.states || {});
    const w = ids.find((e) => /^sensor\..*(washer|washing|pralk|waschm).*(status|state|run)/.test(e))
      || ids.find((e) => /^sensor\..*(washer|washing|pralk)/.test(e)) || "sensor.washer_status";
    return { entity: w, device: "washer", model: "front", style: "white" };
  }
  setConfig(config) {
    if (!config || !config.entity) throw new Error("animated-appliance-card: podaj 'entity' (stan pralki/suszarki)");
    this._config = { device: "washer", glass: true, show_steps: true, ...config };
    this._key = null;
    this._pa = null;
    if (this._root) this._root.innerHTML = "";
    this._built = false;
    if (this._hass) this._update();
  }
  set hass(h) { this._hass = h; this._update(); }
  getCardSize() { return 3; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  _t(k) {
    const lang = (this._config.language || this._hass?.locale?.language || this._hass?.language || "en").slice(0, 2);
    return (ALC_T[lang] || ALC_T.en)[k] ?? ALC_T.en[k] ?? k;
  }
  _st(id) { return id ? this._hass.states[id] : undefined; }
  _on(id) { const s = this._st(id); return !!s && ["on", "true", "1", "enabled", "yes"].includes(_norm(s.state)); }
  _style() {
    const c = this._config;
    const def = { oven: "black", fridge: "silver", printer: "black" }[c.device] || "white";
    const base = typeof c.style === "object" ? { ..._W, ...c.style } : { ..._W, ...(ALC_STYLES[String(c.style || def).toLowerCase()] || {}) };
    return { ...base, ...(c.colors || {}) };
  }
  _model() {
    const c = this._config, dev = c.device;
    const m = String(c.model || ALC_DEFAULT_MODEL[String(c.style || "").toLowerCase()] || "").toLowerCase();
    if (dev === "fridge") return ["bottom_freezer", "top_freezer", "side_by_side", "french", "single"].includes(m) ? m : "bottom_freezer";
    if (dev === "dishwasher") return m === "builtin" || m === "built_in" ? "builtin" : "freestanding";
    if (dev === "oven") return "builtin";
    if (dev === "vacuum") return m === "station" ? "station" : "dock";
    if (dev === "heat_pump" || dev === "ac") return "std";
    if (dev === "boiler") return ["system", "tank", "with_tank"].includes(m) ? "system" : "combi";
    if (dev === "printer") return ["inkjet", "laser"].includes(m) ? m : "inktank";
    return { front: "front", front_eu: "front", eu: "front", top: "top_eu", top_eu: "top_eu", top_us: "top_us", us: dev === "dryer" ? "us" : "top_us", front_us: "front_us" }[m] || "front";
  }
  _build() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    const c = this._config;
    this._root.innerHTML = `
      <style>
        :host { display:block; }
        ha-card { display:block; overflow:hidden; cursor:pointer; padding:12px 14px; height:100%; box-sizing:border-box;
          ${c.glass ? `border-radius:26px; background: linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.04) 50%, rgba(255,255,255,.09)),
            color-mix(in srgb, var(--primary-background-color, #1c1c1e) 72%, rgba(255,255,255,.22));
            backdrop-filter: blur(30px) saturate(160%); -webkit-backdrop-filter: blur(30px) saturate(160%);
            border:1px solid rgba(255,255,255,.22); box-shadow: inset 0 1px 1px rgba(255,255,255,.4), 0 10px 30px rgba(0,0,0,.28);` : ""}
          transition: transform .25s cubic-bezier(.2,.9,.3,1.4); }
        ha-card:active { transform: scale(.985); }
        .wrap { display:flex; align-items:center; gap:14px; }
        .pic { width:44%; max-width:${Number(c.image_size) || 190}px; flex:none; aspect-ratio:200/250; }
        .pic img { width:100%; height:100%; display:block; filter: drop-shadow(0 6px 10px rgba(0,0,0,.35)); }
        .info { display:flex; flex-direction:column; gap:3px; min-width:0; flex:1; }
        small { color:var(--secondary-text-color); font-size:.8em; text-transform:uppercase; letter-spacing:1px; }
        .prog { font-size:.95em; font-weight:600; color:var(--primary-text-color); }
        .prog .tag { font-size:.78em; font-weight:600; padding:1px 7px; border-radius:9px; margin-left:4px; background:rgba(255,255,255,.12); color:var(--secondary-text-color); white-space:nowrap; }
        .st { font-size:1.5em; line-height:1.15; font-weight:600; }
        .d { font-size:.88em; color:var(--secondary-text-color); line-height:1.35; }
        .d b { color:var(--primary-text-color); }
        .steps { display:flex; flex-wrap:wrap; align-items:center; column-gap:2px; row-gap:1px; }
        .steps span { white-space:nowrap; }
        .steps .ok { color:#66bb6a; } .steps .cur { font-weight:700; } .steps .todo { opacity:.6; } .steps .sep { opacity:.5; margin:0 3px; }
        .time { font-size:2em; line-height:1.1; margin-top:4px; }
        .bar { height:6px; border-radius:3px; background:rgba(127,127,127,.25); overflow:hidden; margin-top:6px; }
        .bar i { display:block; height:100%; width:0; border-radius:3px; transition: width 1s ease; }
        .hide { display:none !important; }
        .pic.map { width:52%; max-width:${Number(c.image_size) || 280}px; aspect-ratio:1/1; }
        .m3d { position:relative; width:100%; height:100%; perspective:900px; perspective-origin:50% 40%; overflow:hidden; contain:paint; isolation:isolate; border-radius:18px; -webkit-mask-image:-webkit-radial-gradient(white, black); }
        .m3d .fit { position:absolute; left:50%; top:52%; transform-style:preserve-3d; }
        .m3d .tilt { position:absolute; transform-style:preserve-3d; animation: alcSway 22s ease-in-out infinite; }
        .m3d .tilt.still { animation:none; }
        .m3d .tilt > * { position:absolute; left:0; top:0; }
        .m3d img.l { image-rendering:pixelated; pointer-events:none; }
        .m3d .shadow { border-radius:30%; background: radial-gradient(closest-side, rgba(0,0,0,.45), rgba(0,0,0,0)); transform: translateZ(-8px) scale(1.08); }
        .m3d .bot { transform-style:preserve-3d; }
        .m3d .bot i { position:absolute; inset:0; border-radius:50%; }
        .m3d .bot .lidar { inset:32%; background:#37474f; border:2px solid #cfd8dc; }
        .m3d .bot .lidar::after { content:""; position:absolute; left:45%; top:-2px; width:10%; height:50%; background:#4fc3f7; border-radius:2px; }
        .m3d .bot.run .lidar { animation: alcSpin .9s linear infinite; }
        .m3d .bot .ring { inset:-35%; border:3px solid var(--alc-acc, #4fc3f7); opacity:0; }
        .m3d .bot.run .ring { animation: alcPing 1.8s ease-out infinite; }
        .m3d .bot.err .ring { border-color:#e57373; animation: alcPing 1s ease-out infinite; }
        .pic.map.full { width:100%; max-width:none; aspect-ratio:auto; height:min(${Number(c.map_height) || 420}px, 105vw); }
        .wrap.full { flex-direction:column; align-items:stretch; }
        .m3d .room { position:absolute; transform-style:preserve-3d; pointer-events:none; }
        .m3d .glow { transition: opacity .8s ease; opacity:0; }
        .m3d .glow.on { opacity:1; }
        .m3d .glow.motion { animation: alcMot 1.4s ease-in-out infinite; }
        .m3d .lbl { position:absolute; transform-origin:50% 100%; pointer-events:auto; cursor:pointer; white-space:nowrap;
          font: 600 16px/1.15 system-ui, sans-serif; color:#fff; padding:4px 10px; border-radius:14px; text-align:center;
          background: rgba(30,34,40,.78); border:1px solid rgba(255,255,255,.25); box-shadow:0 4px 10px rgba(0,0,0,.35); }
        .m3d .lbl small { display:block; font-size:13px; font-weight:500; opacity:.85; text-transform:none; letter-spacing:0; color:#fff; }
        .m3d .lbl.lit { background: rgba(255,183,77,.92); color:#3e2723; } .m3d .lbl.lit small { color:#3e2723; }
        @keyframes alcMot { 0%,100% { opacity:.25; } 50% { opacity:.8; } }
        @keyframes alcSway { 0%,100% { transform: rotateX(56deg) rotateZ(-28deg); } 50% { transform: rotateX(52deg) rotateZ(-12deg); } }
        @keyframes alcSpin { to { transform: translateZ(var(--z)) rotate(360deg); } }
        @keyframes alcPing { 0% { transform: translateZ(1px) scale(.6); opacity:.9; } 100% { transform: translateZ(1px) scale(1.6); opacity:0; } }
        @media (max-width:520px) { .st { font-size:1.3em; } .time { font-size:1.7em; } }
      </style>
      <ha-card><div class="wrap"><div class="pic"><img alt=""><div class="m3d hide"></div></div><div class="info">
        <small class="name"></small><span class="prog"></span><span class="st"></span><span class="d steps"></span>
        <span class="d det"></span><span class="time"></span><span class="d end"></span><div class="bar"><i></i></div>
      </div></div></ha-card>`;
    const $ = (s) => this._root.querySelector(s);
    this._el = { m3d: $(".m3d"), pic: $(".pic"), img: $("img"), name: $(".name"), prog: $(".prog"), st: $(".st"), steps: $(".steps"), det: $(".det"),
      time: $(".time"), end: $(".end"), bar: $(".bar"), fill: $(".bar i"), card: $("ha-card") };
    this._el.card.addEventListener("click", () => {
      const ta = this._config.tap_action || {};
      if (ta.action === "none") return;
      if (ta.action === "navigate" && ta.navigation_path) {
        history.pushState(null, "", ta.navigation_path);
        window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
        return;
      }
      const ev = new Event("hass-more-info", { bubbles: true, composed: true });
      ev.detail = { entityId: this._config.tap_entity || this._config.entity };
      this.dispatchEvent(ev);
    });
    this._built = true;
  }
  _ovenPhase(raw) {
    const n = _norm(raw);
    if (_NONE.includes(n) || /^(ready|idle|standby|off|none|stop|stopped)$/.test(n)) return null;
    if (/pause/.test(n)) return "pause";
    if (/error|fault|alarm/.test(n)) return "error";
    if (/pre_?heat|heating_up|aufheiz/.test(n)) return "preheat";
    if (/clean|pyro|self/.test(n)) return "clean";
    if (/cool|abkühl/.test(n)) return "oven_cool";
    if (/finish|done|complete|^end/.test(n)) return "done";
    return "cook";
  }
  _ovenMode(raw) {
    const n = _norm(raw);
    if (_NONE.includes(n) || n === "others" || n === "other") return "conventional";
    if (/steam|dampf|para|vapeur/.test(n)) return "steam";
    if (/clean|pyro/.test(n)) return "clean";
    if (/defrost|rozmr|auftau/.test(n)) return "defrost";
    if (/warm|keep/.test(n)) return "warm";
    if (/broil|grill/.test(n)) return "grill";
    if (/convect|fan|hot_?air|heißluft|termo|circo|eco_?bake|air_?fry/.test(n)) return "fan";
    if (/bottom|unter|dół|dol/.test(n)) return "bottom";
    if (/^top|ober/.test(n)) return "top";
    return "conventional";
  }
  _ovenUnit(prefix) {
    const c = this._config, g = (k) => c[prefix + k];
    const main = this._st(g("entity"));
    const status = main ? alcStatus(main.state) : "unavailable";
    const job = this._st(g("phase_entity"));
    const ph = job ? this._ovenPhase(job.state) : null;
    let stage;
    if (status === "unavailable") stage = "unavailable";
    else if (status === "error" || ph === "error") stage = "error";
    else if (status === "pause" || ph === "pause") stage = "pause";
    else if (ph) stage = ph;
    else if (status === "running") stage = "cook";
    else if (status === "done") stage = "done";
    else stage = status === "off" ? "off" : "idle";
    const md = this._st(g("mode_entity"));
    return { stage, mode: this._ovenMode(md?.state), modeObj: md };
  }
  _stage() {
    const c = this._config, dev = ["dryer", "dishwasher", "fridge", "oven", "boiler", "heat_pump", "ac", "vacuum", "printer"].includes(c.device) ? c.device : "washer";
    const main = this._st(c.entity);
    const unav = !main || ["unavailable", "unknown"].includes(_norm(main.state));
    const numOf = (id) => { const v = parseFloat(this._st(id)?.state); return isNaN(v) ? null : v; };
    if (dev === "ac") {
      if (unav) return { dev, stage: "unavailable" };
      const a = main.attributes || {}, mode = _norm(main.state), act = _norm(a.hvac_action);
      let stage;
      if (mode === "off" || act === "off") stage = "off";
      else if (act === "cooling") stage = "ac_cool";
      else if (act === "heating") stage = "ac_heat";
      else if (act === "drying") stage = "ac_dry";
      else if (act === "fan") stage = "ac_fan";
      else if (act === "idle") stage = "ac_idle";
      else stage = { cool: "ac_cool", heat: "ac_heat", dry: "ac_dry", fan_only: "ac_fan" }[mode] ||
        ((a.current_temperature ?? 0) > (a.temperature ?? 99) ? "ac_cool" : "ac_heat");
      const fm = _norm(a.fan_mode);
      const fan = /turbo|high|max|strong|powerful|5/.test(fm) ? 1 : /med|mid|3/.test(fm) ? 0.6 : /low|quiet|silent|min|1|2/.test(fm) ? 0.3 : 0.55;
      const swing = !!a.swing_mode && !/^off|stop|fixed/.test(_norm(a.swing_mode));
      return { dev, stage, fan, swing, fm: a.fan_mode, cur: numOf(c.temperature_entity) ?? a.current_temperature ?? null, target: a.temperature ?? a.target_temp_high ?? null };
    }
    if (dev === "printer") {
      const g = (k) => this._pe(k), on = (k) => this._on(g(k));
      const n = _norm(main?.state), msg = this._st(g("message")), m = msg ? _norm(msg.state) : "";
      const ds = _norm(this._st(g("device_status"))?.state), t = n + " " + m;
      const lv = this._inkIds().map((id) => { const v = parseFloat(this._st(id)?.state); return isNaN(v) ? null : Math.max(0, Math.min(1, v / 100)); });
      const fl = { lowInk: on("low_ink"), noInk: on("no_ink"), lowPaper: on("low_paper"), outFull: on("output_full"), maint: on("maint") };
      let stage;
      if (unav) stage = "unavailable";
      else if (/^(off|power_off|disconnected)$/.test(n)) stage = "off";
      else if (on("jam") || /jam|zaci[eę]|stau|bourrage/.test(t)) stage = "jam";
      else if (on("cover") || /cover_?open|pokryw|otwart|abdeckung|door_?open/.test(t)) stage = "cover";
      else if (on("paper") || /no_?paper|out_?of_?paper|brak_?papier|kein_?papier|load_?paper|paper_?empty|media_?(empty|needed)|w[lł][oó][zż]_?papier/.test(t)) stage = "no_paper";
      else if (fl.noInk || /no_?ink|ink_?empty|out_?of_?ink|brak_?atram|no_?toner|toner_?empty|replace_?(ink|toner)/.test(t)) stage = "no_ink";
      else if (/^(cop(y|ying)|kopiow)/.test(m) || /^cop(y|ying)$/.test(n)) stage = "copying";
      else if (/^(scan|skan)/.test(m) || /^scan(ning)?$/.test(n)) stage = "scanning";
      else if (/^(printing|processing|busy)$/.test(n) || /^(print|druk|impress|receiv|odbier|przetw)/.test(m)) stage = "printing";
      else if (n === "warmup" || /^(warm|rozgrz|czekaj|please_?wait|clean|czyszcz|init|start|uruchom)/.test(m)) stage = "warmup";
      else if (/sleep|u[sś]pi|power_?sav|oszcz[eę]d|ruhe|veille|deep/.test(t)) stage = "sleep";
      else if (n === "stopped" || ds === "down" || /error|fault|b[lł][aą]d|fehler|service/.test(t)) stage = "error";
      else stage = "idle";
      return { dev, stage, ink: lv.some((v) => v !== null) ? lv : null, ...fl };
    }
    if (dev === "vacuum") {
      if (unav) return { dev, stage: "unavailable" };
      const n = _norm(main.state);
      const bat = numOf(c.battery_entity) ?? main.attributes?.battery_level ?? null;
      const chg = this._on(c.charging_entity) || /charg/.test(_norm(main.attributes?.status));
      let stage = /clean|mop|vacuum|spot|segment|zone|room/.test(n) ? "cleaning" : /return|go_?home|back/.test(n) ? "returning" : /pause/.test(n) ? "pause"
        : /error|stuck/.test(n) ? "error" : /dock|charg/.test(n) ? (chg || (bat !== null && bat < 100) ? "charging" : "docked") : n === "off" ? "off" : "idle";
      return { dev, stage, battery: bat, mop: this._on(c.mop_entity) };
    }
    if (dev === "heat_pump") {
      const comp = this._st(c.compressor_entity);
      const cv = comp ? parseFloat(comp.state) : NaN;
      const pw = numOf(c.power_entity);
      const running = (comp && (this._on(c.compressor_entity) || cv > 0)) || (pw !== null && pw > (c.power_idle ?? 80)) ||
        (!comp && pw === null && ["heating", "cooling"].includes(_norm(main?.attributes?.hvac_action)));
      let speed = !isNaN(cv) && cv > 1 ? cv / (c.compressor_max || 100) : pw !== null ? pw / (c.power_max || 3000) : 0.6;
      let ph = null;
      const pt = this._st(c.phase_entity);
      if (pt) {
        const n = _norm(pt.state);
        if (c.phase_map && (c.phase_map[pt.state] || c.phase_map[n])) ph = c.phase_map[pt.state] || c.phase_map[n];
        else if (/defrost|odszr|abtau|degivr/.test(n)) ph = "defrost";
        else if (/alarm|error|fault|błąd|blad|stör/.test(n)) ph = "error";
        else if (/wod|dhw|water|cwu|warmwas|tank/.test(n)) ph = "dhw";
        else if (/cool|chłodz|chlodz|kühl/.test(n)) ph = "cool";
        else if (/heat|grzej|ogrzew|heiz|^co$/.test(n)) ph = "ch";
        else if (/czuwa|idle|standby|bereit|off$/.test(n)) ph = "idle";
      }
      let stage;
      if (unav) stage = "unavailable";
      else if (_norm(main.state) === "off" && !running) stage = "off";
      else if (ph === "error" || ph === "defrost") stage = ph;
      else if (this._on(c.defrost_entity)) stage = "defrost";
      else if (ph && ph !== "idle") stage = ph;
      else if (running) stage = this._on(c.dhw_entity) ? "dhw" : (_norm(main?.attributes?.hvac_action) === "cooling" || _norm(main?.state) === "cool") ? "cool" : "ch";
      else stage = "idle";
      return { dev, stage, speed: Math.round(Math.min(1, speed) * 5) / 5, comp: isNaN(cv) ? null : cv, compUnit: comp?.attributes?.unit_of_measurement, pw };
    }
    if (dev === "boiler") {
      const num = (id) => { const v = parseFloat(this._st(id)?.state); return isNaN(v) ? null : v; };
      const modv = num(c.modulation_entity);
      const burner = this._on(c.burner_entity || c.entity) || (modv !== null && modv > 0);
      const pump = this._on(c.pump_entity);
      let ph = null;
      const pt = this._st(c.phase_entity);
      if (pt) {
        const n = _norm(pt.state);
        if (c.phase_map && (c.phase_map[pt.state] || c.phase_map[n])) ph = c.phase_map[pt.state] || c.phase_map[n];
        else if (/alarm|error|fault|błąd|blad|usterk|stör/.test(n)) ph = "error";
        else if (/wod|dhw|water|cwu|warmwas|sanit/.test(n)) ph = "dhw";
        else if (/mróz|mroz|frost/.test(n)) ph = "frost";
        else if (/dom|heat|grzej|^co$|_co_|^ch$|heiz|ogrzew/.test(n)) ph = "ch";
        else if (/czuwa|idle|standby|bereit|ready/.test(n)) ph = "idle";
      }
      let stage;
      if (!main || ["unavailable", "unknown"].includes(_norm(main.state))) stage = "unavailable";
      else if (_norm(main.state) === "off" && main.entity_id.startsWith("climate.") && !burner) stage = "off";
      else if (ph === "error") stage = "error";
      else if (ph && ph !== "idle") stage = ph;
      else if (burner) stage = this._on(c.dhw_entity) ? "dhw" : "ch";
      else stage = this._on(c.frost_entity) ? "frost" : "idle";
      if (ph === "idle" && burner) stage = this._on(c.dhw_entity) ? "dhw" : "ch";
      const mod = modv === null ? (burner ? 0.6 : 0) : Math.round(Math.min(100, modv) / 10) / 10;
      return { dev, stage, mod, pump, modv };
    }
    if (dev === "fridge") {
      const any = (v) => (Array.isArray(v) ? v : v ? [v] : []).some((id) => this._on(id) || ["open", "opened"].includes(_norm(this._st(id)?.state)));
      const doorFridge = any(c.door_entity), doorFreezer = any(c.freezer_door_entity);
      let stage = "cooling";
      if (!main || ["unavailable", "unknown"].includes(_norm(main.state))) stage = "unavailable";
      else if (doorFridge || doorFreezer) stage = "fridge_door";
      else if (any(c.alarm_entity)) stage = "alarm";
      else if (any(c.boost_entity)) stage = "boost";
      else if (any(c.eco_entity)) stage = "eco";
      return { dev, stage, doorFridge, doorFreezer };
    }
    if (dev === "oven") {
      const u = this._ovenUnit("");
      const door = this._on(c.door_entity);
      let stage = u.stage;
      if (door && !["preheat", "cook", "clean"].includes(stage)) stage = "door";
      const dual = !!(c.second_entity && (c.divider_entity ? this._on(c.divider_entity) : c.dual !== false));
      const lower = dual ? this._ovenUnit("second_") : null;
      if (dual && ["off", "idle"].includes(stage) && lower && !["off", "idle", "unavailable"].includes(lower.stage)) stage = lower.stage;
      const ls = this._st(c.lamp_entity);
      const lamp = !!ls && !["off", "none", "unavailable", "unknown", "0", "false", ""].includes(_norm(ls.state));
      return { dev, stage, upper: u, lower, dual, lamp };
    }
    const status = main ? alcStatus(main.state) : "unavailable";
    const door = this._st(c.door_entity);
    const doorOpen = door && ["on", "open", "opened", "true"].includes(_norm(door.state));
    const phaseObj = this._st(c.phase_entity);
    let ph = alcPhase(phaseObj ? phaseObj.state : main?.state, dev === "dishwasher" ? "washer" : dev, c.phase_map);
    if (dev === "dishwasher") ph = { spin: "rinse", drain: "wash", fill: "wash", steam: "wash", cool: "dry", anticrease: "done", soak: "prewash" }[ph] || ph;
    let stage;
    if (status === "unavailable") stage = "unavailable";
    else if (status === "error" || ph === "error") stage = "error";
    else if (status === "pause" || ph === "pause") stage = "pause";
    else if (status === "running") stage = ph || (dev === "dryer" ? "dry" : "wash");
    else if (status === "done" || ph === "done" || ph === "anticrease") stage = ph === "anticrease" && dev !== "dishwasher" ? "anticrease" : "done";
    else stage = status === "off" ? "off" : "idle";
    if (doorOpen && !["wash", "prewash", "soak", "heat", "steam", "rinse", "drain", "spin", "fill", "dry", "cool"].includes(stage)) stage = "door";
    if (dev === "dryer" && ["wash", "prewash", "soak", "heat", "rinse", "spin", "drain", "fill"].includes(stage)) stage = "dry";
    return { dev, stage };
  }
  /** Encja drukarki: z konfiguracji (<klucz>_entity) albo znaleziona w tym samym urządzeniu (Brother, IPP...). */
  _pe(k) {
    const c = this._config;
    return c[k + "_entity"] || (c.auto_entities !== false ? this._printerAuto()[k] : undefined);
  }
  _printerAuto() {
    const H = this._hass, dev = H.entities?.[this._config.entity]?.device_id;
    if (this._pa && this._pa.dev === dev) return this._pa.map;
    const map = {};
    if (dev) for (const e of Object.values(H.entities)) {
      if (e.device_id !== dev || e.entity_id === this._config.entity) continue;
      const id = e.entity_id, tk = e.translation_key || "", key = (tk + " " + id).toLowerCase();
      const set = (k) => { if (!map[k]) map[k] = id; };
      if (id.startsWith("binary_sensor.")) {
        if (/jam|zaciecie/.test(key)) set("jam");
        else if (/door_open|cover|pokrywa/.test(key)) set("cover");
        else if (/no_paper|input_tray_empty|media_empty|brak_papieru|taca_wejsciowa_pusta/.test(key)) set("paper");
        else if (/low_paper|niski_poziom_papieru/.test(key)) set("low_paper");
        else if (/no_ink|no_toner|brak_atramentu|brak_tonera/.test(key)) set("no_ink");
        else if (/low_ink|low_toner|niski_poziom_atramentu|niski_poziom_tonera/.test(key)) set("low_ink");
        else if (/output_full|taca_wyjsciowa_pelna/.test(key)) set("output_full");
        else if (/maint|service_requested|konserwac|serwis/.test(key)) set("maint");
      } else if (id.startsWith("sensor.")) {
        const st = H.states[id];
        if (/page_counter|total_pages/.test(key)) set("pages");
        else if (/color_pages|color_counter/.test(key)) set("color_pages");
        else if (/bw_pages|bw_counter|b_w_counter/.test(key)) set("bw_pages");
        else if (tk === "status") set("message");
        else if (tk === "device_status" || /status_urzadzenia/.test(id)) set("device_status");
        else if (st?.attributes?.unit_of_measurement === "%" && /ink|toner|atrament|tusz|marker|remaining|level|poziom/.test(key) && !/drum|beben|belt|fuser|waste|life/.test(key)) {
          if (/black|czarn|schwarz/.test(key)) set("ink_black");
          else if (/cyan|blekit|niebiesk/.test(key)) set("ink_cyan");
          else if (/magenta|purpur/.test(key)) set("ink_magenta");
          else if (/yellow|zolt|gelb/.test(key)) set("ink_yellow");
        }
      }
    }
    this._pa = { dev, map };
    return map;
  }
  _inkIds() {
    const c = this._config, ie = c.ink_entities;
    if (c.toner_entity) return [c.toner_entity];
    if (Array.isArray(ie)) return [0, 1, 2, 3].map((i) => ie[i]);
    if (ie && typeof ie === "object") return ["black", "cyan", "magenta", "yellow"].map((k) => ie[k]);
    return ["ink_black", "ink_cyan", "ink_magenta", "ink_yellow"].map((k) => this._pe(k));
  }
  _rpm() {
    const s = this._st(this._config.spin_entity);
    const v = s ? parseFloat(s.state) : NaN;
    return isNaN(v) || v <= 0 ? null : v;
  }
  _fmtT(id) {
    const st = this._st(id);
    if (!st || _NONE.includes(_norm(st.state)) && st.state !== "0") return null;
    const v = parseFloat(st.state);
    return isNaN(v) ? null : Math.round(v);
  }
  _modeName(u) {
    if (u.modeObj && !_NONE.includes(_norm(u.modeObj.state)) && !/^others?$/.test(_norm(u.modeObj.state)))
      return this._hass.formatEntityState ? this._hass.formatEntityState(u.modeObj) : u.modeObj.state;
    return "";
  }
  _update() {
    if (!this._hass || !this._config) return;
    if (!this._built) this._build();
    const c = this._config, e = this._el;
    const info = this._stage();
    const { dev, stage } = info;
    const model = this._model();
    const steamOn = this._on(c.steam_entity);
    const rpm = this._rpm() || 1000;
    const vmax = Math.max(1.2, Math.min(4.5, (rpm / 1400) * 4));
    const lblKey = stage === "unavailable" ? "off" : dev === "dishwasher" && ["done", "wash", "prewash"].includes(stage) ? "dish_" + stage : stage;
    const noLabel = ["off", "idle", "cooling", "fridge_door", "boost", "eco", "alarm", "door"].includes(lblKey) && dev !== "washer" && dev !== "dryer";
    let label = noLabel || lblKey === "off" || lblKey === "idle" ? (dev === "oven" && lblKey === "door" ? this._t("d_door") : "")
      : stage === "done" && dev === "dryer" ? this._t("d_done_dryer") : this._t("d_" + lblKey);
    const accent = c.color || ALC_ACCENT[stage] || "#4fc3f7";
    const extra = {};
    if (dev === "boiler") {
      const sup = this._fmtT(c.supply_temp_entity);
      if (!["off", "unavailable"].includes(stage)) label = sup !== null ? `${sup}°` : ["ch", "dhw", "frost"].includes(stage) ? this._t("d_" + stage) : "";
      Object.assign(extra, { mod: info.mod, pump: info.pump, flow: { ch: stage === "ch" || (info.pump && !["dhw", "off", "unavailable"].includes(stage)), dhw: stage === "dhw" },
        tank: this._fmtT(c.dhw_temp_entity) });
    }
    if (dev === "heat_pump") {
      const sup = this._fmtT(c.supply_temp_entity);
      if (!["off", "unavailable"].includes(stage)) label = sup !== null ? `${sup}°` : this._t("d_" + stage) === "d_" + stage ? "" : this._t("d_" + stage);
      Object.assign(extra, { speed: info.speed, flow: { ch: stage === "ch", dhw: stage === "dhw" }, tank: this._fmtT(c.dhw_temp_entity), out: this._fmtT(c.outdoor_temp_entity) });
    }
    if (dev === "ac") {
      label = info.target != null ? `${Math.round(info.target * 2) / 2}°` : "";
      Object.assign(extra, { fan: info.fan, swing: info.swing, cur: info.cur != null ? Math.round(info.cur * 10) / 10 : null, target: info.target });
    }
    if (dev === "vacuum") Object.assign(extra, { battery: info.battery != null ? Math.round(info.battery / 5) * 5 : null, mop: info.mop });
    if (dev === "printer") {
      label = ["off", "unavailable", "sleep"].includes(stage) ? "" : this._t("d_" + (stage === "idle" ? "p_idle" : stage === "no_ink" && model === "laser" ? "no_toner" : stage));
      Object.assign(extra, { ink: info.ink ? info.ink.map((v) => (v === null ? null : Math.round(v * 20) / 20)) : null, lowInk: info.lowInk, noInk: info.noInk || stage === "no_ink" });
    }
    if (dev === "fridge") Object.assign(extra, { doorFridge: info.doorFridge, doorFreezer: info.doorFreezer, tFridge: this._fmtT(c.fridge_temp_entity), tFreezer: this._fmtT(c.freezer_temp_entity) });
    if (dev === "oven") {
      const cv = (st) => (st === "oven_cool" ? "cool" : st === "unavailable" ? "off" : st);
      Object.assign(extra, { mode: info.upper.mode, lamp: info.lamp, dual: info.dual, upper: { stage: cv(info.upper.stage), mode: info.upper.mode },
        lower: info.lower ? { stage: cv(info.lower.stage), mode: info.lower.mode } : null });
    }
    const styleKey = JSON.stringify([c.style, c.colors, model, c.impeller]);
    const key = [dev, stage, label, stage === "spin" ? Math.round(vmax * 10) : 0, steamOn && ACTIVE.includes(stage), styleKey, JSON.stringify(extra)].join("|");
    const mapMode = dev === "vacuum" && c.map_entity && this._st(c.map_entity);
    e.pic.classList.toggle("map", !!mapMode); e.pic.classList.toggle("full", !!mapMode && c.map_layout === "full");
    this._root.querySelector(".wrap").classList.toggle("full", !!mapMode && c.map_layout === "full"); e.m3d.classList.toggle("hide", !mapMode); e.img.classList.toggle("hide", !!mapMode);
    if (mapMode) { this._map3d(stage, accent); this._key = key; }
    // obrazek generujemy TYLKO gdy zmienia się etap / wygląd – animacja nie restartuje się
    if (!mapMode && key !== this._key) {
      this._key = key;
      const svg = alcDraw({ dev, model, style: this._style(), stage: stage === "unavailable" ? "off" : stage, label, accent: ALC_ACCENT[stage] || accent,
        vmax, steam: steamOn && ["wash", "prewash", "heat"].includes(stage), impeller: !!c.impeller, extra });
      e.img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }
    e.name.textContent = c.name || this._t(dev);
    const stKey = { dishwasher: { dry: "dish_dry", done: "dish_done", wash: "dish_wash", prewash: "dish_prewash" }, oven: {}, boiler: { idle: "b_idle", off: "b_off" }, heat_pump: { idle: "b_idle", off: "b_off" }, vacuum: { idle: "v_idle" }, ac: { off: "b_off" } }[dev]?.[stage] || stage;
    e.st.textContent = this._t(dev === "printer" && stage === "no_ink" && model === "laser" ? "no_toner" : stKey);
    e.st.style.color = accent;
    e.fill.style.background = accent;
    const active = ACTIVE.includes(stage) || ["preheat", "cook", "oven_cool", "clean"].includes(stage) || (["boiler", "heat_pump", "ac", "vacuum"].includes(dev) && !["off", "unavailable"].includes(stage)) ||
      (dev === "printer" && ["printing", "scanning", "copying", "warmup"].includes(stage));
    const off = stage === "off" || stage === "unavailable";

    // program / tryb
    let prog = "";
    const tags = [];
    if (dev === "oven") {
      prog = this._modeName(info.upper) || (active ? this._t("m_" + info.upper.mode) : "");
    } else if (dev !== "fridge") {
      const pr = this._st(c.program_entity);
      if (pr && !_NONE.includes(_norm(pr.state))) {
        const raw = pr.state;
        prog = (c.program_map && (c.program_map[raw] ?? c.program_map[_norm(raw)])) ||
          (/^\d+$/.test(raw) ? (c.program_map ? `${this._t("program")} ${raw}` : "") : (this._hass.formatEntityState ? this._hass.formatEntityState(pr) : raw));
      }
      if (steamOn) tags.push("♨ " + this._t("steam_on"));
    }
    e.prog.innerHTML = prog || tags.length ? `${prog ? this._esc(prog) : ""}${tags.map((t) => `<span class="tag">${this._esc(t)}</span>`).join("")}` : "";
    e.prog.classList.toggle("hide", !(prog || tags.length) || off);

    // etapy
    let order = null;
    if (dev === "washer") order = ["wash", "rinse", "spin"];
    else if (dev === "dryer") order = stage === "cool" ? ["dry", "cool", "anticrease"] : ["dry", "anticrease"];
    else if (dev === "dishwasher") order = ["wash", "rinse", "dry"];
    const toStep = { fill: "wash", prewash: "wash", soak: "wash", heat: "wash", steam: dev === "dryer" ? "dry" : "wash", drain: "spin" };
    const cur = toStep[stage] || stage;
    const ci = order ? order.indexOf(cur) : -1;
    if (c.show_steps && order && active && ci >= 0) {
      e.steps.innerHTML = order.map((k, i) => `<span class="${i < ci ? "ok" : i === ci ? "cur" : "todo"}" ${i === ci ? `style="color:${this._esc(accent)}"` : ""}>${i < ci ? "✓" : i === ci ? "●" : "○"} ${this._t(dev === "dishwasher" && (k === "dry" || k === "wash") ? "s_dish_" + k : "s_" + k)}</span>`).join('<span class="sep">›</span>');
      e.steps.classList.remove("hide");
    } else e.steps.classList.add("hide");

    // szczegóły
    const det = [];
    let pct = null;
    if (dev === "boiler") {
      const sup = this._fmtT(c.supply_temp_entity), ww = this._fmtT(c.dhw_temp_entity);
      if (["ch", "dhw"].includes(stage) && info.modv !== null) det.push(`🔥 ${this._t("modulation")} ${Math.round(info.modv)}%`);
      if (sup !== null) det.push(`🌡 ${this._t("supply")} ${sup}°C`);
      if (ww !== null) det.push(`🚿 ${this._t("hot_water")} ${ww}°C`);
      if (info.pump && !["ch", "dhw"].includes(stage)) det.push(`🔄 ${this._t("pump_on")}`);
    } else if (dev === "heat_pump") {
      const sup = this._fmtT(c.supply_temp_entity), ww = this._fmtT(c.dhw_temp_entity), out = this._fmtT(c.outdoor_temp_entity);
      if (["ch", "dhw", "cool"].includes(stage)) {
        if (info.comp !== null && info.comp > 1) det.push(`⚙ ${this._t("compressor")} ${Math.round(info.comp)}${info.compUnit ? " " + info.compUnit : ""}`);
        if (info.pw !== null) det.push(`⚡ ${info.pw >= 1000 ? (info.pw / 1000).toFixed(1) + " kW" : Math.round(info.pw) + " W"}`);
      }
      if (out !== null) det.push(`🌤 ${this._t("outdoor")} ${out}°C`);
      if (sup !== null) det.push(`🌡 ${this._t("supply")} ${sup}°C`);
      if (ww !== null) det.push(`🚿 ${this._t("hot_water")} ${ww}°C`);
      const cop = this._st(c.cop_entity);
      if (cop && !isNaN(parseFloat(cop.state))) det.push(`COP ${parseFloat(cop.state).toFixed(1)}`);
    } else if (dev === "ac") {
      if (info.cur != null) det.push(`🌡 ${Math.round(info.cur * 10) / 10}°C${info.target != null && stage !== "off" ? ` → ${info.target}°C` : ""}`);
      if (stage !== "off" && info.fm) det.push(`💨 ${this._t("fan_l")} ${info.fm}`);
      if (stage !== "off" && info.swing) det.push(`↕ ${this._t("swing_on")}`);
      const hum = this._st(c.humidity_entity);
      if (hum && !isNaN(parseFloat(hum.state))) det.push(`💧 ${Math.round(parseFloat(hum.state))}%`);
    } else if (dev === "vacuum") {
      if (info.battery != null) det.push(`🔋 ${this._t("battery")} ${Math.round(info.battery)}%`);
      if (info.mop && stage === "cleaning") det.push(`🧽 ${this._t("mop")}`);
      const rm = this._st(c.room_entity);
      if (rm && stage === "cleaning" && !_NONE.includes(_norm(rm.state))) det.unshift(`📍 ${rm.state}`);
      const ar = this._st(c.area_entity);
      if (ar && parseFloat(ar.state) > 0) det.push(`🧹 ${this._t("cleaned")} ${Math.round(parseFloat(ar.state))} m²`);
    } else if (dev === "printer") {
      const num = (k) => { const v = parseFloat(this._st(this._pe(k))?.state); return isNaN(v) ? null : Math.round(v); };
      const pages = num("pages"), col = num("color_pages"), bw = num("bw_pages");
      if (pages !== null) det.push(`📄 ${pages} ${this._t("pages")}`);
      if (c.show_color_pages && col !== null && bw !== null) det.push(`🎨 ${col} · ⚫ ${bw}`);
      if (info.ink) det.push("🖋 " + (model === "laser" ? `toner ${Math.round((info.ink[0] ?? 0) * 100)}%`
        : ["BK", "C", "M", "Y"].map((k, i) => (info.ink[i] == null ? null : `${k} ${Math.round(info.ink[i] * 100)}%`)).filter(Boolean).join(" ")));
      if (info.lowInk && stage !== "no_ink") det.push(`⚠ ${this._t(model === "laser" ? "low_toner" : "low_ink")}`);
      if (info.lowPaper && stage !== "no_paper") det.push(`📄 ${this._t("low_paper")}`);
      if (info.outFull) det.push(`📥 ${this._t("output_full")}`);
      if (info.maint) det.push(`🔧 ${this._t("maint")}`);
    } else if (dev === "fridge") {
      const tf = this._fmtT(c.fridge_temp_entity), tz = this._fmtT(c.freezer_temp_entity);
      if (tf !== null) det.push(`${this._t("fridge")} ${tf}°C`);
      if (tz !== null) det.push(`${this._t("freezer")} ${tz}°C`);
    } else if (dev === "oven") {
      const cur = this._fmtT(c.temperature_entity), set = this._fmtT(c.setpoint_entity);
      if (active && (cur !== null || set !== null)) det.push(`🌡 ${cur ?? "–"}${set ? ` / ${set}` : ""}°C`);
      if (stage === "preheat" && cur !== null && set) pct = (100 * cur) / set;
      if (info.dual && info.lower) {
        const ls = info.lower.stage;
        if (!["off", "idle", "unavailable"].includes(ls)) {
          const lt = this._fmtT(c.second_temperature_entity), lset = this._fmtT(c.second_setpoint_entity);
          det.push(`${this._t("lower")}: ${this._t(ls)}${lt !== null ? ` ${lt}${lset ? "/" + lset : ""}°C` : ""}`);
        }
      }
    } else {
      const tp = this._st(c.temperature_entity);
      if (tp && !_NONE.includes(_norm(tp.state))) {
        const tv = parseFloat(tp.state);
        det.push("🌡 " + (isNaN(tv) ? (_norm(tp.state) === "cold" ? this._t("cold") : tp.state) : tv + "°C"));
      }
      if (this._rpm() && dev === "washer") det.push(`🌀 ${this._rpm()} ${this._t("rpm")}`);
    }
    (c.extra_entities || []).forEach((id) => { const s = this._st(id); if (s) det.push(this._hass.formatEntityState ? this._hass.formatEntityState(s) : s.state); });
    e.det.textContent = det.join(" · ");
    e.det.classList.toggle("hide", !det.length || off);

    // czas
    const mins = active ? alcMinutes(this._st(c.remaining_entity)) : null;
    if (mins !== null && mins > 0) {
      e.time.textContent = (mins >= 60 ? Math.floor(mins / 60) + " h " : "") + (mins % 60) + " min";
      const end = new Date(Date.now() + mins * 60000);
      e.end.innerHTML = `${this._t("end_at")} <b>${(() => {
        const loc = this._hass.locale || {};
        const opts = { hour: "2-digit", minute: "2-digit" };
        if (loc.time_format === "24") opts.hourCycle = "h23";
        else if (loc.time_format === "12") opts.hour12 = true;
        const lang = loc.time_format === "system" ? undefined : (loc.language || undefined);
        return end.toLocaleTimeString(lang, opts);
      })()}</b>`;
      e.time.classList.remove("hide"); e.end.classList.remove("hide");
    } else {
      e.time.classList.add("hide");
      let hint = null;
      if (dev === "fridge" && stage === "fridge_door") {
        const ids = [].concat(c.door_entity || [], c.freezer_door_entity || []);
        const since = Math.max(...ids.map((id) => { const st = this._st(id); return st && this._on(id) ? Date.parse(st.last_changed) : 0; }));
        const sec = since ? Math.round((Date.now() - since) / 1000) : 0;
        e.end.textContent = sec ? `${this._t("open_for")} ${sec >= 60 ? Math.floor(sec / 60) + " min " : ""}${sec % 60} s` : "";
        e.end.classList.toggle("hide", !sec);
        if (!this._tick) this._tick = setInterval(() => this._hass && this._update(), 1000);
      } else {
        if (this._tick) { clearInterval(this._tick); this._tick = null; }
        hint = dev === "printer" ? ({ idle: info.lowInk ? (model === "laser" ? "hint_low_toner" : "hint_low_ink") : "p_hint", no_paper: "hint_paper", jam: "hint_jam",
            no_ink: model === "laser" ? "hint_toner" : "hint_ink", cover: "hint_cover", sleep: "hint_sleep" }[stage] || (off ? "off_hint" : null))
          : stage === "done" ? (dev === "dishwasher" ? "take_out_dish" : dev === "oven" ? "food_ready" : "take_out")
          : stage === "idle" && dev === "vacuum" ? "v_hint" : stage === "idle" && !["oven", "boiler", "heat_pump", "ac"].includes(dev) ? "idle_hint" : off && dev !== "fridge" ? "off_hint" : null;
        if (hint) { e.end.textContent = this._t(hint); e.end.classList.remove("hide"); } else e.end.classList.add("hide");
      }
    }
    // postęp
    const ps = this._st(c.progress_entity);
    if (pct === null && ps) pct = parseFloat(ps.state);
    if ((pct === null || isNaN(pct)) && mins !== null && c.total_entity) {
      const tot = alcMinutes(this._st(c.total_entity));
      if (tot) pct = 100 * (1 - mins / tot);
    }
    if (dev === "vacuum" && stage !== "cleaning") pct = null;
    if (active && pct !== null && !isNaN(pct)) { e.fill.style.width = Math.max(0, Math.min(100, pct)) + "%"; e.bar.classList.remove("hide"); }
    else e.bar.classList.add("hide");
  }
  /* ---------- mapa 3D (robot sprzątający) ---------- */
  _map3d(stage, accent) {
    const c = this._config, st = this._st(c.map_entity);
    const url = st.attributes.entity_picture || `/api/image_proxy/${c.map_entity}`;
    const sig = url + "|" + st.state;
    if (sig !== this._mapSig && !this._mapBusy) {
      this._mapBusy = true;
      this._roomsCache = null;
      this._processMap(url).then((m) => { this._mapSig = sig; this._mapData = m; this._renderMap(); this._mapState(stage, accent); })
        .catch((err) => console.warn("animated-appliance-card: mapa", err)).finally(() => { this._mapBusy = false; });
    }
    this._mapState(stage, accent);
  }
  async _processMap(url) {
    const img = new Image();
    img.src = url;
    await img.decode();
    let W = img.naturalWidth, H = img.naturalHeight;
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const cx = cv.getContext("2d", { willReadFrequently: true });
    cx.drawImage(img, 0, 0);
    const d = cx.getImageData(0, 0, W, H).data;
    // ściany: kolor z konfiguracji albo najczęstszy „szary” kolor
    let wall = null;
    if (this._config.wall_color) { const h = this._config.wall_color.replace("#", ""); wall = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); }
    else {
      const hist = new Map();
      for (let i = 0; i < d.length; i += 16) if (d[i + 3] > 200) { const k = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; hist.set(k, (hist.get(k) || 0) + 1); }
      const top = [...hist.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k]) => [k >> 16, (k >> 8) & 255, k & 255]);
      wall = top.filter(([r, g, b]) => Math.max(r, g, b) - Math.min(r, g, b) < 50 && (r + g + b) / 3 < 170 && (r + g + b) > 30)[0] || top[1] || [93, 109, 126];
    }
    const isWall = (i) => d[i + 3] > 200 && Math.abs(d[i] - wall[0]) + Math.abs(d[i + 1] - wall[1]) + Math.abs(d[i + 2] - wall[2]) < 40;
    const isBot = (i) => d[i + 3] > 200 && ((d[i] > 245 && d[i + 1] > 245 && d[i + 2] > 245) || (d[i] < 10 && d[i + 1] < 10 && d[i + 2] < 10));
    let x0 = W, y0 = H, x1 = 0, y1 = 0, bx = 0, by = 0, bn = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (d[i + 3] < 30) continue;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (d[i] > 245 && d[i + 1] > 245 && d[i + 2] > 245 && d[i + 3] > 200) { bx += x; by += y; bn++; }
    }
    if (x1 <= x0) throw new Error("pusta mapa");
    const pad = 6; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1, sc = Math.min(1, 420 / Math.max(cw, ch));
    const ow = Math.round(cw * sc), oh = Math.round(ch * sc);
    const floor = cx.createImageData(cw, ch), walls = cx.createImageData(cw, ch);
    const robot = bn > 20 ? { x: bx / bn - x0, y: by / bn - y0, r: Math.sqrt(bn / Math.PI) * 1.4 } : null;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const i = ((y + y0) * W + x + x0) * 4, o = (y * cw + x) * 4;
      if (d[i + 3] < 30) continue;
      if (isWall(i)) { walls.data.set([d[i], d[i + 1], d[i + 2], 255], o); floor.data.set([d[i] * 0.8, d[i + 1] * 0.8, d[i + 2] * 0.8, 255], o); continue; }
      if (robot && isBot(i) && Math.hypot(x - robot.x, y - robot.y) < robot.r * 1.3) continue;
      floor.data.set([d[i], d[i + 1], d[i + 2], d[i + 3]], o);
    }
    // dziura po ikonce robota – wypełnij kolorem podłogi z okolicy
    if (robot) {
      let col = null;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const sx = Math.round(robot.x + dx * robot.r * 1.6), sy = Math.round(robot.y + dy * robot.r * 1.6);
        if (sx < 0 || sy < 0 || sx >= cw || sy >= ch) continue;
        const o = (sy * cw + sx) * 4;
        if (floor.data[o + 3] > 200 && !walls.data[o + 3]) { col = floor.data.slice(o, o + 4); break; }
      }
      if (col) for (let y = Math.max(0, Math.floor(robot.y - robot.r * 1.4)); y < Math.min(ch, robot.y + robot.r * 1.4); y++)
        for (let x = Math.max(0, Math.floor(robot.x - robot.r * 1.4)); x < Math.min(cw, robot.x + robot.r * 1.4); x++) {
          const o = (y * cw + x) * 4;
          if (Math.hypot(x - robot.x, y - robot.y) < robot.r * 1.35 && floor.data[o + 3] < 30) floor.data.set(col, o);
        }
    }
    // pokoje: maska + środek dla każdego koloru pokoju
    const roomsCfg = await this._roomList();
    const rooms = [];
    for (const r of roomsCfg) {
      const m = cx.createImageData(cw, ch); let n = 0, sx = 0, sy = 0;
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
        const i = ((y + y0) * W + x + x0) * 4;
        if (d[i + 3] > 200 && Math.abs(d[i] - r.rgb[0]) + Math.abs(d[i + 1] - r.rgb[1]) + Math.abs(d[i + 2] - r.rgb[2]) < 12) {
          m.data.set([255, 200, 100, 150], (y * cw + x) * 4); n++; sx += x; sy += y;
        }
      }
      if (n > 150) rooms.push({ ...r, mask: m, cx: sx / n, cy: sy / n, n });
    }
    const toUrl = (imgData) => {
      const a = document.createElement("canvas"); a.width = cw; a.height = ch; a.getContext("2d").putImageData(imgData, 0, 0);
      if (sc === 1) return a.toDataURL();
      const b2 = document.createElement("canvas"); b2.width = ow; b2.height = oh; const g = b2.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(a, 0, 0, ow, oh); return b2.toDataURL();
    };
    return { rooms: rooms.map((r) => ({ ...r, mask: toUrl(r.mask), cx: r.cx * sc, cy: r.cy * sc })), floor: toUrl(floor), walls: toUrl(walls), w: ow, h: oh, robot: robot ? { x: robot.x * sc, y: robot.y * sc, r: Math.max(7, robot.r * sc) } : null };
  }
  _renderMap() {
    const m = this._mapData, box = this._el.m3d;
    if (!m) return;
    const N = this._config.wall_height ?? 9, step = Math.max(1, Math.max(m.w, m.h) / 220);
    let h = `<div class="fit"><div class="tilt" style="width:${m.w}px;height:${m.h}px;left:${-m.w / 2}px;top:${-m.h / 2}px">` +
      `<div class="shadow" style="width:${m.w}px;height:${m.h}px"></div>` +
      [3, 2, 1].map((k) => `<img class="l" src="${m.floor}" width="${m.w}" height="${m.h}" style="transform:translateZ(${-k * step}px);filter:brightness(${0.45 + 0.1 * (3 - k)})">`).join("") +
      `<img class="l" src="${m.floor}" width="${m.w}" height="${m.h}">`;
    for (let i = 1; i <= N; i++) h += `<img class="l" src="${m.walls}" width="${m.w}" height="${m.h}" style="transform:translateZ(${f1(i * step * 0.85)}px);filter:brightness(${i === N ? 1.35 : f2(0.55 + 0.4 * i / N)})">`;
    (m.rooms || []).forEach((r, i) => {
      h += `<img class="l glow" data-room="${i}" src="${r.mask}" width="${m.w}" height="${m.h}" style="transform:translateZ(${f1(step * 0.6)}px)">`;
    });
    (m.rooms || []).forEach((r, i) => {
      h += `<div class="lbl hide" data-room="${i}" style="left:${f1(r.cx)}px;top:${f1(r.cy)}px;transform:translate(-50%,-100%) translateZ(${f1(step * 9)}px) rotateX(-56deg)"></div>`;
    });
    if (m.robot) {
      const R = Math.max(m.robot.r * 1.5, Math.max(m.w, m.h) / 24), z = (k) => f1(k * step);
      h += `<div class="bot" style="left:${f1(m.robot.x - R)}px;top:${f1(m.robot.y - R)}px;width:${f1(R * 2)}px;height:${f1(R * 2)}px">` +
        `<i class="ring"></i>` + [1, 2, 3, 4, 5].map((k) => `<i style="transform:translateZ(${z(k * 1.4)}px);background:${k === 5 ? "#fafafa" : `rgb(${150 + k * 18},${155 + k * 18},${160 + k * 18})`};${k === 5 ? "box-shadow:inset 0 0 0 2px #b0bec5" : ""}"></i>`).join("") +
        `<i class="lidar" style="--z:${z(8)}px;transform:translateZ(${z(8)}px)"></i></div>`;
    }
    h += `</div></div>`;
    box.innerHTML = h;
    box.querySelectorAll(".lbl").forEach((el) => {
      let t = null;
      const start = (ev) => { ev.stopPropagation(); el._long = false; t = setTimeout(() => { el._long = true; this._cleanRoom(this._mapData.rooms[+el.dataset.room]); }, 600); };
      const stop = () => { clearTimeout(t); };
      el.addEventListener("pointerdown", start); el.addEventListener("pointerup", stop); el.addEventListener("pointerleave", stop);
      el.addEventListener("contextmenu", (ev) => ev.preventDefault());
    });
    box.querySelectorAll(".lbl").forEach((el) => el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (el._long) { el._long = false; return; }
      const r = this._mapData.rooms[+el.dataset.room], L = r && r.lights;
      if (!L || !L.length) { if (r && r.area) this._moreInfo(r.temp || L?.[0]); return; }
      const anyOn = L.some((id) => this._st(id)?.state === "on");
      L.forEach((id) => this._hass.callService(id.split(".")[0], anyOn ? "turn_off" : "turn_on", { entity_id: id }));
    }));
    this._fitMap();
    if (!this._ro) { this._ro = new ResizeObserver(() => this._fitMap()); this._ro.observe(box); }
  }
  _fitMap() {
    const m = this._mapData, box = this._el.m3d, fit = box.querySelector(".fit");
    if (!m || !fit) return;
    const dg = Math.hypot(m.w, m.h), bw = box.clientWidth || 200, bh = box.clientHeight || 200;
    const s = Math.min(bw / (dg * 1.15), bh / (dg * 0.98));
    fit.style.transform = `scale(${f2(s)})`;
  }
  /** Przytrzymanie nazwy pokoju → robot sprząta ten pokój (Roborock: app_segment_clean). */
  _cleanRoom(r) {
    const c = this._config;
    if (!r || r.segment == null || c.room_clean === false) return;
    const msg = (this._t("clean_room_q") || "Clean {room}?").replace("{room}", r.name);
    if (!window.confirm(msg)) return;
    if (c.clean_service) {
      const [d, sv] = c.clean_service.split(".");
      this._hass.callService(d, sv, { ...(c.clean_data || {}), segment: r.segment, room: r.name });
    } else {
      this._hass.callService("vacuum", "send_command", { entity_id: c.entity, command: "app_segment_clean", params: [{ segments: [r.segment], repeat: c.clean_repeat || 1 }] });
    }
  }
  _moreInfo(id) {
    if (!id) return;
    const ev = new Event("hass-more-info", { bubbles: true, composed: true }); ev.detail = { entityId: id }; this.dispatchEvent(ev);
  }
  /** Lista pokoi: z konfiguracji albo z mapy robota (roborock.get_maps), dopasowana do obszarów HA po nazwie. */
  async _roomList() {
    const c = this._config;
    if (c.rooms === false) return [];
    if (this._roomsCache) return this._roomsCache;
    let list = [];
    const hex = (h) => [0, 2, 4].map((i) => parseInt(String(h).replace("#", "").substr(i, 2), 16));
    if (Array.isArray(c.rooms)) list = c.rooms.map((r) => ({ name: r.name, rgb: r.color ? hex(r.color) : ROOM_PAL[(r.segment ?? 0) % 16], area: r.area, lights: r.lights, temp: r.temperature, motion: r.motion }));
    else {
      try {
        const res = await this._hass.callWS({ type: "call_service", domain: "roborock", service: "get_maps", target: { entity_id: c.entity }, return_response: true });
        const maps = res?.response?.[c.entity]?.maps || [];
        const sel = this._st(c.map_select_entity)?.state;
        const mp = maps.find((x) => sel && _fold(x.name) === _fold(sel)) || maps.find((x) => x.flag === 0) || maps[0];
        list = Object.entries(mp?.rooms || {}).map(([id, name]) => ({ name, segment: +id, rgb: ROOM_PAL[+id % 16] }));
      } catch (e) { list = []; }
      if (c.rooms && typeof c.rooms === "object") list.forEach((r) => { const o = c.rooms[r.name]; if (typeof o === "string") r.area = o; else if (o) Object.assign(r, o); });
    }
    // dopasowanie do obszarów HA
    const areas = Object.values(this._hass.areas || {});
    const toks = (t) => _fold(t).split(" ").filter((w) => w.length >= 4 && !["pokoj", "room"].includes(w));
    for (const r of list) {
      if (!r.area) {
        const rt = toks(r.name);
        const a = areas.find((x) => _fold(x.name) === _fold(r.name)) || areas.find((x) => toks(x.name).some((w) => rt.some((v) => w.slice(0, 5) === v.slice(0, 5))));
        r.area = a?.area_id;
      }
      if (r.area) this._fillRoom(r);
    }
    this._roomsCache = list;
    return list;
  }
  _fillRoom(r) {
    const H = this._hass, ents = Object.values(H.entities || {});
    const inArea = ents.filter((e) => !e.hidden && !e.disabled_by && (e.area_id || H.devices?.[e.device_id]?.area_id) === r.area).map((e) => e.entity_id).filter((id) => H.states[id]);
    if (!r.lights) r.lights = inArea.filter((id) => id.startsWith("light.") || (id.startsWith("switch.") && /lamp|lampa|swiatl|light|led/.test(_fold(id + " " + (H.states[id].attributes.friendly_name || ""))) && !/reset|restart/.test(id)));
    if (!r.temp) r.temp = inArea.find((id) => H.states[id].attributes.device_class === "temperature" && id.startsWith("sensor.") && (() => { const v = parseFloat(H.states[id].state); return v > 5 && v < 35; })());
    if (!r.motion) r.motion = inArea.filter((id) => id.startsWith("binary_sensor.") && ["motion", "occupancy", "presence"].includes(H.states[id].attributes.device_class));
    r.doors = inArea.filter((id) => id.startsWith("binary_sensor.") && ["door", "window", "opening", "garage_door"].includes(H.states[id].attributes.device_class));
  }
  _mapRooms() {
    const m = this._mapData, box = this._el.m3d;
    if (!m || !m.rooms) return;
    m.rooms.forEach((r, i) => {
      const lit = (r.lights || []).some((id) => this._st(id)?.state === "on");
      const mot = (r.motion || []).some((id) => this._st(id)?.state === "on");
      const door = (r.doors || []).some((id) => this._st(id)?.state === "on");
      const t = r.temp ? parseFloat(this._st(r.temp)?.state) : NaN;
      const g = box.querySelector(`.glow[data-room="${i}"]`), l = box.querySelector(`.lbl[data-room="${i}"]`);
      if (g) { g.classList.toggle("on", lit); g.classList.toggle("motion", mot && !lit); }
      if (l && (this._config.room_labels ?? this._config.map_layout === "full") !== false) {
        const info = [isNaN(t) ? "" : `${t.toFixed(1)}°`, lit ? "💡" : "", door ? "🚪" : "", mot ? "🏃" : ""].filter(Boolean).join(" ");
        const html = `${this._esc(r.name)}${info ? `<small>${info}</small>` : ""}`;
        if (l.innerHTML !== html) l.innerHTML = html;
        l.classList.toggle("lit", lit); l.classList.remove("hide");
      }
    });
  }
  _mapState(stage, accent) {
    this._mapRooms();
    const bot = this._el.m3d.querySelector(".bot"), tilt = this._el.m3d.querySelector(".tilt");
    if (tilt) tilt.classList.toggle("still", this._config.map_rotate === false);
    if (!bot) return;
    bot.classList.toggle("run", ["cleaning", "returning"].includes(stage));
    bot.classList.toggle("err", stage === "error");
    bot.style.setProperty("--alc-acc", accent);
  }
  disconnectedCallback() {
    if (this._ro) { this._ro.disconnect(); this._ro = null; } if (this._tick) { clearInterval(this._tick); this._tick = null; } }
  _esc(s) { return String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])); }
}

if (!customElements.get("animated-appliance-card")) {
  customElements.define("animated-appliance-card", AnimatedLaundryCard);
  // stara nazwa – dalej działa
  if (!customElements.get("animated-laundry-card")) customElements.define("animated-laundry-card", class extends AnimatedLaundryCard {});
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "animated-appliance-card",
    name: "Animated Appliance Card (AGD)",
    description: "Animowane AGD: pralka, suszarka, zmywarka, lodówka, piekarnik, piec gazowy, pompa ciepła, klimatyzacja, robot sprzątający, drukarka – style marek, etapy na żywo",
    preview: true,
    documentationURL: "https://github.com/Webdroonix/ha-animated-appliance-card",
  });
  console.info(`%c ANIMATED-APPLIANCE-CARD %c v${ALC_VERSION} `, "background:#4fc3f7;color:#000;font-weight:700", "background:#333;color:#fff");
}
