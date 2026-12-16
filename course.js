/* Course registry. Content files call C.add / C.unit / C.gram / C.pack. */
window.C = {
  items: {}, nodes: {}, order: [], grammar: [], packs: [], sets: [], phrs: [], verbs: {}, gens: {},
  add(arr, extra) {
    for (const o of arr) {
      Object.assign(o, extra || {});
      if (o.ex) {
        const m = o.ex.match(/\[([^\]]+)\]/);
        o.full = o.ex.replace(/[\[\]]/g, "");
        if (m) { o.ans = m[1]; o.blank = o.ex.replace(/\[[^\]]+\]/, "___"); }
      }
      if (this.items[o.id]) console.warn("dup item", o.id);
      this.items[o.id] = o;
    }
    return arr.map(o => o.id);
  },
  unit(u) { u.kind = u.kind || "unit"; this.nodes[u.id] = u; },
  gram(g) { g.kind = "gram"; this.nodes[g.id] = g; this.grammar.push(g.id); },
  pack(p) { p.kind = "pack"; this.nodes[p.id] = p; this.packs.push(p.id); },
  set(p) { p.kind = "set"; this.nodes[p.id] = p; this.sets.push(p.id); },
  phr(p) { p.kind = "phr"; this.nodes[p.id] = p; this.phrs.push(p.id); }
};

/* The full road to B1. Units not yet written show as "قريبًا". */
C.roadmap = [
  { lvl: "A1", ar: "البداية: تتعامل في الشارع", nodes: [
    "u1", "u2", "u3", "u4", "u5", "r1",
    "u6",
    "u7",
    "u8",
    "u9",
    "u10",
    "r2" ] },
  { lvl: "A2", ar: "كلام كل يوم: زي ما الناس بتتكلم بجد", nodes: [
    "u11", "u12", "u13", "u14", "u15", "u16", "u17", "u18", "u19", "u20",
    { id: "r3", title: "Ripasso 3", ar: "مراجعة شاملة ٣" } ] },
  { lvl: "B1", ar: "تفهم وتتناقش", nodes: [
    { id: "u21", title: "C'era una volta", ar: "الحكي بالماضي المستمر" },
    { id: "u22", title: "Progetti futuri", ar: "الخطط والتوقعات" },
    { id: "u23", title: "Se fossi…", ar: "الأمنيات والافتراضات" },
    { id: "u24", title: "Penso che…", ar: "الرأي والنقاش" },
    { id: "u25", title: "Milano industriale", ar: "الثورة الصناعية وميلانو" },
    { id: "u26", title: "Roma antica", ar: "روما القديمة" },
    { id: "u27", title: "Il design italiano", ar: "التصميم الإيطالي" },
    { id: "u28", title: "Cinema", ar: "السينما الإيطالية" },
    { id: "u29", title: "Leggere il giornale", ar: "قراية الأخبار" },
    { id: "r4", title: "Esame finale B1", ar: "الامتحان النهائي" } ] }
];

C.grammarMap = [
  "g1", "g2", "g3", "g4", "g5",
  "g6",
  "g7",
  "g8",
  "g9",
  "g10",
  { id: "g11", title: "Pronomi diretti", ar: "lo, la, li, le" },
  { id: "g12", title: "Pronomi indiretti", ar: "mi, ti, gli, le" },
  { id: "g13", title: "Ci e ne", ar: "سر ci وne" },
  { id: "g14", title: "Imperfetto", ar: "الماضي المستمر" },
  { id: "g15", title: "Futuro", ar: "المستقبل والتخمين" },
  { id: "g16", title: "Condizionale", ar: "vorrei, potrei…" },
  { id: "g17", title: "Imperativo", ar: "الأمر" },
  { id: "g18", title: "Congiuntivo", ar: "penso che sia…" },
  { id: "g19", title: "Periodo ipotetico", ar: "لو… كان…" }
];
