// Progreso Hipertrofia: today's tasks of the 6-week vacation plan (pesas, Nike Run Club, natación), with ticks per person.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o, hidden: undefined })),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

// The plan, as in the artifact: starts Monday Dec 21 2026, 6 weeks.
const LOC = "es-MX", START = dayAt(2026, 12, 21), WEEKS = 6, LAST = START + WEEKS * 7 - 1;
const PEOPLE = [{ name: "Thony", swim: true, c: { light: "#0A6CDB", dark: "#4DA3FF" } }, { name: "Valeria", swim: false, c: { light: "#D70F45", dark: "#FF5C80" } }];
const LIFT = { 1: "Pecho", 2: "Espalda", 4: "Pierna anterior", 5: "Pierna posterior" };
const RUN = { 1: "Carrera suave", 2: "Velocidad", 3: "Carrera suave", 6: "Carrera larga", 0: "Velocidad" };
const SWIM = ["12 × 25 m", "12 × 25 m", "10 × 50 m", "8 × 50 m", "3 × 200 m", "Prueba 500 m"];
const KINDS = [["lift", "Pesas", "barbell"], ["run", "Carrera", "person-simple-run"], ["swim", "Natación", "waves"]];
const weekIdx = day => Math.min(WEEKS - 1, Math.max(0, Math.floor((day - START) / 7)));
function tasks(p, day) {
  const dow = partsOf(day).weekday, w = weekIdx(day), out = [];
  if (LIFT[dow]) out.push({ k: "lift", icon: "barbell", title: LIFT[dow], meta: "Pesas" });
  if (RUN[dow]) out.push({ k: "run", icon: "person-simple-run", title: RUN[dow], meta: "Carrera NRC" });
  if (p.swim && dow === 3) out.push({ k: "swim", icon: "waves", title: "Natación principal", meta: SWIM[w] });
  if (p.swim && dow === 4) out.push({ k: "swim", icon: "waves", title: "Natación suave", meta: "Técnica" });
  if (!out.length) out.push({ k: "rest", icon: "bed", title: "Descanso", meta: "Estira" });
  return out;
}
const keyOf = (who, day) => who + "|" + day;
const doneOf = (s, who, day) => s.log[keyOf(who, day)] || [];
const weekLine = day => day < START ? "Empieza " + sayDay(START, LOC, { day: "numeric", month: "short" }) : day > LAST ? "Plan terminado" : "Semana " + (weekIdx(day) + 1) + " de " + WEEKS;
const whenOf = (d, today) => d === today ? "Hoy" : d === today + 1 ? "Mañana" : sayDay(d, LOC, { weekday: "short", day: "numeric" });
function info(ctx) {
  const today = dayOf(ctx.now, ctx.timeZone), who = ctx.state.who ?? 0, p = PEOPLE[who], list = tasks(p, today), done = doneOf(ctx.state, who, today);
  const left = list.filter(x => !done.includes(x.k)), n = list.length - left.length;
  return { today, who, p, list, done, left, n, all: !left.length };
}
const dayShare = (s, who, p, day) => { const l = tasks(p, day), d = doneOf(s, who, day); return l.filter(x => d.includes(x.k)).length / l.length; };

widget = {
  layout: 2,
  initialState: { who: 0, log: {} },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    tick(ctx, a) {
      const today = dayOf(ctx.now, ctx.timeZone), who = ctx.state.who ?? 0, key = keyOf(who, today), d = ctx.state.log[key] || [];
      ctx.state.log[key] = d.includes(a.k) ? d.filter(k => k !== a.k) : [...d, a.k];
      for (const k of Object.keys(ctx.state.log)) if (+k.split("|")[1] < today - 60) delete ctx.state.log[k];
    },
    who(ctx) { ctx.state.who = ((ctx.state.who ?? 0) + 1) % PEOPLE.length; },
  },
  leftOut: { small: ["who"] },
  render(ctx) {
    const f = ctx.family, I = info(ctx), S = system({ accent: I.p.c });
    const { t, second, quiet, hero, pair, root: base } = S, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
    const root = { ...base, align: "leading", spacing: 0 }, other = PEOPLE[(I.who + 1) % PEOPLE.length].name;
    const value = I.all ? "Listo" : I.n + " de " + I.list.length;
    const ring = (on, name, font = 20, o = {}) => Icon(on ? "check-circle" : "circle", { style: on ? "fill" : "regular", label: (on ? "Hecho, " : "Pendiente, ") + name, font, color: on ? I.p.c : S.gray, ...o });
    const swap = o => quiet(other, "who", {}, { icon: "arrows-left-right", font: 13, width: 104, ...o });
    if (f === "small") {
      const next = I.left[0], key = { height: 40, spacing: 8, padding: { leading: 12, trailing: 8 }, background: S.well, cornerRadius: 16, maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } };
      const last = I.list.find(x => x.k === I.done.at(-1)) || I.list[0];
      return VStack(root, hero(I.p.name + " · hoy", value, 28), second(weekLine(I.today), 13, { padding: { top: 4 } }), Spacer({ minLength: 8 }),
        next ? Button({ action: "tick", args: { k: next.k } }, HStack(key, ring(false, next.title, 17), t(next.title, 13, "semibold", { lineLimit: 2, ...LEFT })))
          : Button({ action: "tick", args: { k: last.k } }, HStack(key, Icon("arrow-bend-up-left", { font: 17, color: S.ink }), t("Deshacer", 15, "semibold", LEFT))));
    }
    // the rows: today's tasks first (open, then done), then the next days
    const items = [];
    for (const x of I.list) items.push({ ...x, d: I.today, on: I.done.includes(x.k) });
    for (let d = I.today + 1; d <= I.today + 6; d++) for (const x of tasks(I.p, d)) items.push({ ...x, d, on: false });
    const dense = f === "medium", one = f === "large", TOPH = 116, hh = dense ? 32 : 40;   // one: rows of 1 line in large
    const avail = ctx.height - 32 - (dense || f === "extraWide" ? 4 : 8) - hh - (dense || f === "extraWide" ? 0 : f === "large" ? TOPH + 16 : TOPH + 16 + 84 + 16);
    const nRows = dense ? 2 : one ? Math.floor(avail / 34) : f === "extraLarge" ? 5 : Math.floor(avail / 52), rowH = Math.floor(avail / nRows), fs = one ? 15 : rowH < 52 ? 13 : 15;
    const short = x => x.d === I.today ? x.meta : whenOf(x.d, I.today), look = x => x.on || x.d !== I.today ? { color: x.on ? S.muted : S.ink } : {};
    const row = x => {
      const words = one ? HStack({ spacing: 8, maxWidth: "infinity" }, t(x.title, 15, "semibold", { ...LEFT, ...look(x) }), second(short(x), 15, { fixedSize: true }))
        : pair(x.title, dense ? short(x) : whenOf(x.d, I.today) + " · " + x.meta, fs, look(x));
      const body = HStack({ spacing: 12, height: rowH, maxWidth: "infinity" }, x.d === I.today ? ring(x.on, x.title, fs === 13 ? 17 : 20, { width: 24 }) : Icon(x.icon, { font: 17, color: S.muted, label: x.title, width: 24 }), words);
      return x.d === I.today ? Button({ action: "tick", args: { k: x.k } }, body) : body;
    };
    const list = head => List({ id: "plan", spacing: 0 }, Header({ height: hh }, t(head, dense ? 15 : 17, "semibold", { minScale: 0.8, ...LEFT, padding: { bottom: hh - 32 } })), items.map(row));
    if (f === "medium") return HStack({ ...root, padding: { top: 0, horizontal: 4, bottom: 4 }, align: "top", spacing: 16 }, VStack({ align: "leading", spacing: 0, width: 124, maxHeight: "infinity", padding: { top: 4 } },
        hero(I.p.name, value, 28), second(weekLine(I.today), 15, { lineLimit: 2, padding: { top: 4 } }), Spacer({ minLength: 0 }), swap({ margin: { leading: -4 } })),
      list("Hoy"));
    // large and up: hero + the 42 days of the plan
    const grid = Dots({ data: Array.from({ length: WEEKS * 7 }, (_, i) => START + i > I.today ? 0 : dayShare(ctx.state, I.who, I.p, START + i)), columns: 7, gap: 0.3, color: I.p.c,
      today: I.today >= START && I.today <= LAST ? I.today - START : undefined, width: 126, height: 108, label: "Días del plan completados", privacy: true });
    const top = HStack({ align: "top", spacing: 16, height: TOPH }, VStack({ align: "leading", spacing: 0, maxWidth: "infinity", maxHeight: "infinity", frameAlign: "topLeading" },
        hero(I.p.name + " · hoy", value, 28), second(weekLine(I.today), 15, { padding: { top: 4 } }), Spacer({ minLength: 8 }), swap({ margin: { leading: -4 } })), grid);
    const head = "Entrenos";
    if (f === "large") return VStack({ ...root, spacing: 16 }, top, list(head));
    // extra large: the week by kind
    const ws = I.today < START ? START : I.today > LAST ? I.today - (partsOf(I.today).weekday + 6) % 7 : START + weekIdx(I.today) * 7;
    const tally = KINDS.map(([k, name, icon]) => { let plan = 0, got = 0; for (let d = ws; d < ws + 7; d++) { const l = tasks(I.p, d); if (l.some(x => x.k === k)) { plan++; if (d <= I.today && doneOf(ctx.state, I.who, d).includes(k)) got++; } } return { k, name, icon, plan, got }; });
    const bar = x => HStack({ spacing: 12, height: 28, hidden: !x.plan }, Icon(x.icon, { font: 17, color: I.p.c, width: 24 }), t(x.name, 15, "semibold", { width: 84, frameAlign: "leading" }),
      ZStack({ align: "leading", maxWidth: "infinity", height: 10 }, Capsule({ fill: { color: S.ink, opacity: 0.15 }, height: 10 }),
        Capsule({ fill: I.p.c, height: 10, width: Math.max(10, (ctx.width - 260) * (x.plan ? x.got / x.plan : 0)), hidden: !x.got })),
      second(x.got + " de " + x.plan, 15, { width: 56, textAlign: "trailing", frameAlign: "trailing", monospacedDigit: true }));
    const week = VStack({ align: "leading", spacing: 0, height: 84 }, tally.map(bar));
    const xl = VStack({ ...root, spacing: 16 }, top, week, list(head));
    if (f === "extraWide") return HStack({ ...root, padding: { top: 0, horizontal: 4, bottom: 4 }, align: "top", spacing: 32 }, VStack({ align: "leading", spacing: 0, ...FULL, padding: { top: 4 } }, top, Spacer({ minLength: 16, maxHeight: 16 }), week, Spacer({ minLength: 0 })), VStack({ ...FULL }, list(head)));
    return xl;
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const I = info(ctx); return Gauge({ value: I.n, max: I.list.length, valueLabel: I.n + "/" + I.list.length, label: "Hoy", style: "circularCapacity" }); },
    rectangular: ctx => { const I = info(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text("Entreno · " + I.p.name, { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(I.all ? "Todo hecho hoy" : I.left[0].title, { font: 15, lineLimit: 1, minScale: 0.6 }),
      Progress({ value: I.n, total: I.list.length })); },
    inline: ctx => { const I = info(ctx); return Text(I.all ? "Entreno: todo hecho" : "Entreno: " + I.n + " de " + I.list.length); },
  },
};
