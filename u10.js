C.unit({
 id: "u10", lvl: "A1", title: "Spesa e città", ar: "السوبرماركت، الكميات، الأسعار والاتجاهات", gram: "g10",
 intro: "تشتري بالـ{{etto}} زي الإيطاليين، وتسأل على الطريق، وتفهم «على الشمال بعد الإشارة». آخر وحدة في A1 قبل المراجعة الكبيرة.",
 items: [...C.add([
  { id: "u10.supermercato", it: "supermercato", art: "il", ar: "سوبرماركت", g: "shop", ex: "Il [supermercato] chiude alle nove.", exAr: "السوبرماركت بيقفل الساعة تسعة." },
  { id: "u10.carrello", it: "carrello", art: "il", ar: "عربية التسوق", g: "shop", ex: "Il [carrello] vuole un euro.", exAr: "عربية التسوق عايزة يورو.", note: "في إيطاليا العربية بتفتح بيورو معدن، وبيرجعلك لما ترجّعها." },
  { id: "u10.cassa", it: "cassa", art: "la", ar: "الكاشير", g: "shop", ex: "C'è una fila lunghissima alla [cassa].", exAr: "فيه طابور طويل جدًا عند الكاشير." },
  { id: "u10.sacchetto", it: "sacchetto", art: "il", ar: "كيس", g: "shop", ex: "Vuole un [sacchetto]? — No, ho la borsa.", exAr: "عايز كيس؟ — لأ، معايا شنطة.", note: "الأكياس بتتدفع (بسنتات). لو مش عايز: {{No grazie, non serve}}." },
  { id: "u10.etto", it: "un etto", ar: "١٠٠ جرام", g: "qty", ex: "Vorrei [un etto] di prosciutto crudo.", exAr: "عايز ١٠٠ جرام بروشوتو.", note: "الإيطاليين بيشتروا الجبنة واللحوم الباردة بالـ{{etto}}: {{due etti}} = ٢٠٠ جرام. محدش بيقول ٢٠٠ grammi." },
  { id: "u10.chilo", it: "un chilo / mezzo chilo", ar: "كيلو / نص كيلو", g: "qty", ex: "[Mezzo chilo] di pomodori, per favore.", exAr: "نص كيلو طماطم، لو سمحت." },
  { id: "u10.bottiglia", it: "una bottiglia di", ar: "إزازة", g: "qty", ex: "Prendo [una bottiglia di] olio d'oliva.", exAr: "هاخد إزازة زيت زيتون." },
  { id: "u10.pacco", it: "un pacco di", ar: "باكو / كيس", g: "qty", ex: "Due [pacchi di] pasta, sono in offerta.", exAr: "باكتين مكرونة، عليهم عرض." },
  { id: "u10.scatola", it: "una scatola di", ar: "علبة", g: "qty", ex: "Una [scatola di] tonno.", exAr: "علبة تونة." },
  { id: "u10.unpodi", it: "un po' di", ar: "شوية", g: "qty", ex: "Metti [un po' di] sale.", exAr: "حط شوية ملح." },
  { id: "u10.prezzo", it: "prezzo", art: "il", ar: "سعر", g: "price", ex: "Il [prezzo] è al chilo, non al pezzo.", exAr: "السعر بالكيلو، مش بالحتة." },
  { id: "u10.offerta", it: "in offerta / in sconto", ar: "عليه عرض / خصم", g: "price", ex: "Il caffè è [in offerta]: tre per due!", exAr: "القهوة عليها عرض: تلاتة بسعر اتنين!" },
  { id: "u10.costatroppo", it: "Costa troppo", ar: "غالي قوي", g: "price", ex: "Venti euro? [Costa troppo]!", exAr: "عشرين يورو؟ غالي قوي!" },
  { id: "u10.economico", it: "economico / caro", ar: "رخيص / غالي", g: "price", ex: "Il mercato è più [economico] del supermercato.", exAr: "السوق أرخص من السوبرماركت." },
  { id: "u10.contanti", it: "in contanti / con il bancomat", ar: "كاش / بكارت البنك", g: "pay", ex: "Pago [in contanti], il bancomat non funziona.", exAr: "هدفع كاش، الكارت مش شغال.", note: "{{bancomat}} = كارت الديبت وكمان ماكينة ATM." },
  { id: "u10.midia", it: "Mi dà...?", ar: "ممكن تديني...؟", g: "ask", ex: "[Mi dà] due etti di parmigiano?", exAr: "ممكن تديني ٢٠٠ جرام بارميجانو؟", note: "طريقة الطلب عند البياع: {{Mi dà...?}} أو {{Vorrei...}}." },
  { id: "u10.altro", it: "Altro? — Basta così", ar: "حاجة تانية؟ — كده كفاية", g: "ask", ex: "[Altro]? — No, basta così, grazie.", exAr: "حاجة تانية؟ — لأ، كده كفاية، شكرًا.", note: "البياع هيسألك {{Altro?}} بعد كل حاجة. الرد: {{Basta così}}." },
  { id: "u10.celha", it: "Ce l'ha senza glutine?", ar: "عندك منه من غير جلوتين؟", g: "ask", ex: "Questo pane [ce l'ha] integrale?", exAr: "العيش ده عندك منه أسمر؟", note: "{{ce l'ha}} = عندك منه (لحضرتك). نفس {{ce l'ho}} اللي اتعلمتها." },
  { id: "u10.scaduto", it: "scaduto", ar: "منتهي الصلاحية", ex: "Attenzione, questo yogurt è [scaduto]!", exAr: "خلي بالك، الزبادي ده منتهي!" },
  { id: "u10.fresco", it: "fresco", ar: "طازة / ساقع شوية", ex: "Il pesce è [fresco] di oggi.", exAr: "السمك طازة من النهارده.", note: "{{fresco}} كمان = جو لطيف بارد: {{fa fresco}}." },
  { id: "u10.panetteria", it: "panetteria / farmacia / edicola", ar: "فرن / صيدلية / كشك جرايد", g: "place", ex: "La [farmacia] è aperta anche la domenica.", exAr: "الصيدلية فاتحة كمان يوم الحد." },
  { id: "u10.mercato", it: "mercato", art: "il", ar: "سوق", g: "place", ex: "Il sabato c'è il [mercato] in piazza.", exAr: "يوم السبت فيه سوق في الميدان." },
  { id: "u10.destra", it: "a destra / a sinistra", ar: "على اليمين / على الشمال", g: "dir", ex: "Al semaforo giri [a destra].", exAr: "عند الإشارة لف يمين." },
  { id: "u10.dritto", it: "sempre dritto", ar: "على طول دوغري", g: "dir", ex: "Vada [sempre dritto] per duecento metri.", exAr: "امشي على طول ٢٠٠ متر.", note: "{{Vada}} = امشي (لحضرتك). والناس هتقولك كده كتير." },
  { id: "u10.angolo", it: "all'angolo", ar: "على الناصية", g: "dir", ex: "Il bar è [all'angolo] con via Roma.", exAr: "الكافيه على ناصية شارع روما." },
  { id: "u10.difronte", it: "di fronte a / accanto a", ar: "قدام / جنب", g: "dir", ex: "La farmacia è [di fronte alla] stazione.", exAr: "الصيدلية قدام المحطة." },
  { id: "u10.vicino", it: "vicino / lontano", ar: "قريب / بعيد", g: "dir", ex: "È [lontano] a piedi? — No, dieci minuti.", exAr: "بعيد مشي؟ — لأ، عشر دقايق." },
  { id: "u10.dove", it: "Scusi, per andare a...?", ar: "لو سمحت، أروح ... إزاي؟", g: "dir", ex: "[Scusi, per andare] al Duomo?", exAr: "لو سمحت، أروح الدومو إزاي؟", note: "أسهل وأطبع جملة تسأل بيها على الطريق." },
  { id: "u10.semaforo", it: "semaforo", art: "il", ar: "إشارة مرور", g: "dir", ex: "Al secondo [semaforo] giri a sinistra.", exAr: "عند تاني إشارة لف شمال." },
  { id: "u10.piazza", it: "piazza", art: "la", ar: "ميدان", g: "place", ex: "Ci vediamo in [piazza] alle sei.", exAr: "نتقابل في الميدان الساعة ستة." }
 ], { node: "u10", kind: "w" }), "nb.tantagente", "nb.attimo", "nb.puoiaiutarmi", "nb.alverde", "nb.occhiodellatesta", "nb.ancorapasta"],
 pills: [
  { t: "di بعد الكمية", b: "أي كمية بعدها {{di}}: {{un etto di prosciutto}}، {{una bottiglia d'acqua}} (قبل حرف متحرك {{d'}})، {{un po' di pazienza}}." },
  { t: "Vada / Giri", b: "الناس في الشارع هتديك اتجاهات بصيغة «حضرتك»: {{Vada dritto, giri a destra, prenda la prima a sinistra}} = امشي على طول، لف يمين، خد أول شمال. احفظها كجمل." }
 ],
 story: {
  title: "Due etti di troppo",
  lines: [
   ["Sabato mattina. Karim vuole cucinare per Giulia e Davide. Primo problema: il mercato.", "السبت الصبح. كريم عايز يطبخ لجوليا ودافيدي. أول مشكلة: السوق."],
   ["«Buongiorno! Vorrei del formaggio.» «Quale? Quanto?»", "«صباح الخير! عايز جبنة.» «أنهي؟ قد إيه؟»"],
   ["Karim indica a caso: «Quello. Duecento grammi.»", "كريم بيشاور على أي حاجة: «دي. ميتين جرام.»"],
   ["La signora sorride: «Due etti, allora. Altro?»", "الست بتبتسم: «يعني اتنين إتّو. حاجة تانية؟»"],
   ["«Mezzo chilo di pomodori, un po' di basilico e... ce l'ha la mozzarella di bufala?»", "«نص كيلو طماطم، شوية ريحان و… عندك موتزاريلا جاموسي؟»"],
   ["«Certo. Fresca di stamattina.» «Basta così, grazie.»", "«طبعًا. طازة من الصبح.» «كده كفاية، شكرًا.»"],
   ["«Sono ventidue euro e cinquanta.» Karim guarda il portafoglio. Costa un occhio della testa.", "«اتنين وعشرين يورو وخمسين.» كريم بيبص في المحفظة. غالي نار."],
   ["Poi deve trovare la casa di Giulia. «Scusi, per andare in via Cavour?»", "بعدين لازم يلاقي بيت جوليا. «لو سمحت، أروح شارع كافور إزاي؟»"],
   ["«Vada sempre dritto, al semaforo giri a sinistra, poi è la seconda a destra.»", "«امشي على طول، عند الإشارة لف شمال، وبعدين تاني شارع يمين.»"],
   ["Karim gira a destra, poi a sinistra, poi... è di nuovo al mercato.", "كريم بيلف يمين، وبعدين شمال، وبعدين… رجع السوق تاني."],
   ["La signora del formaggio lo saluta: «Altro?»", "ست الجبنة بتسلّم عليه: «حاجة تانية؟»"]
  ],
  qs: [
   { q: "Quanto formaggio compra Karim?", o: ["Due etti", "Un chilo", "Mezzo chilo", "Un etto"], a: 0 },
   { q: "Quanto spende Karim al mercato?", o: ["Ventidue euro e cinquanta", "Dodici euro e cinquanta", "Venti euro", "Due euro e venti"], a: 0 },
   { q: "Com'è la mozzarella?", o: ["Fresca di stamattina", "Scaduta", "In offerta", "Senza lattosio"], a: 0 },
   { q: "الاتجاهات الصح لبيت جوليا كانت إيه؟", o: ["دوغري، شمال عند الإشارة، تاني شارع يمين", "يمين وبعدين شمال", "دوغري بس", "تاني إشارة يمين"], a: 0 },
   { q: "كريم وصل فين في الآخر؟", o: ["رجع السوق تاني", "بيت جوليا", "المحطة", "البوليتكنيكو"], a: 0 }
  ]
 },
 culture: {
  title: "من الليرة لليورو: ١٩٣٦٫٢٧",
  body: [
   "قبل اليورو، العملة الإيطالية كانت **الليرة** ({{la lira}}). واليورو دخل الجيوب في **أول يناير 2002**، وسعر التحويل اتثبّت على **1936.27 ليرة لليورو**.",
   "كبار السن لحد النهارده ساعات بيحسبوا بالليرة في دماغهم: «القهوة كانت بـ١٠٠٠ ليرة!». وكتير من الإيطاليين حاسين إن الأسعار «اتضاعفت» مع اليورو، وده موضوع خناقات عائلية مشهور.",
   "وكلمة {{etto}} جاية من {{ettogrammo}} = ١٠٠ جرام. هي وحدة مش رسمية في أوروبا بس الإيطاليين مش بيتنازلوا عنها في محلات الجبنة واللحوم."
  ],
  lines: [["L'euro è arrivato in Italia nel 2002.", "اليورو وصل إيطاليا سنة ٢٠٠٢."], ["Un caffè costava mille lire.", "القهوة كانت بألف ليرة."]],
  qs: [
   { q: "اليورو الورقي والمعدني دخل إيطاليا إمتى؟", o: ["أول يناير 2002", "1999", "1861", "2010"], a: 0 },
   { q: "un etto = كام جرام؟", o: ["١٠٠", "١٠", "١٠٠٠", "٥٠٠"], a: 0 }
  ]
 }
});
