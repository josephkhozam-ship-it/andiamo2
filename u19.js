C.unit({
 id: "u19", lvl: "A2", free: 1, title: "Secondo me…", ar: "الرأي والنقاش: توافق وتعترض وتقنع",
 intro: "في المراجعات (revisione) وفي القعدات، لازم تعرف تقول رأيك وتعترض بأدب وتدافع عن فكرتك. ده كلام الاستوديو والكافيه.",
 pills: [
  { t: "Secondo me / Per me / Penso che", b: "{{Secondo me è troppo caro}}. {{Per me va bene}}. مع {{penso che}} الإيطالي الصح بيحتاج صيغة خاصة ({{penso che sia}})، بس في الكلام اليومي كتير بيقولوا {{penso che è}}. احفظ الصح: {{Penso che sia una buona idea}}." },
  { t: "Sì, però… = آه، بس…", b: "أذكى طريقة تعترض: توافق الأول. {{Hai ragione, però…}} (عندك حق، بس…)، {{Sì, ma…}}، {{D'accordo, tuttavia…}} (رسمي)." }
 ],
 items: [...C.add([
  { id: "u19.secondome", it: "Secondo me…", ar: "في رأيي…", g: "op", ex: "[Secondo me] il progetto è troppo complicato.", exAr: "في رأيي المشروع معقّد زيادة." },
  { id: "u19.pensosia", it: "Penso che sia una buona idea", ar: "أعتقد إنها فكرة كويسة", g: "op", ex: "[Penso che sia una buona idea] partire presto.", exAr: "أعتقد إنها فكرة كويسة إننا نمشي بدري." },
  { id: "u19.haragione", it: "Hai ragione", ar: "عندك حق", g: "agree", ex: "[Hai ragione], non ci avevo pensato.", exAr: "عندك حق، ما كنتش فكرت فيها." },
  { id: "u19.torto", it: "Hai torto", ar: "انت غلطان", g: "dis", ex: "Mi dispiace, ma su questo [hai torto].", exAr: "آسف، بس في دي انت غلطان." },
  { id: "u19.daccordo", it: "Sono d'accordo con te", ar: "أنا متفق معاك", g: "agree", ex: "[Sono d'accordo con te] al cento per cento.", exAr: "أنا متفق معاك مية في المية." },
  { id: "u19.nondaccordo", it: "Non sono del tutto d'accordo", ar: "مش متفق معاك تمامًا", g: "dis", ex: "[Non sono del tutto d'accordo]: la facciata è troppo chiusa.", exAr: "مش متفق معاك تمامًا: الواجهة مقفولة زيادة." },
  { id: "u19.siperò", it: "Sì, però…", ar: "آه، بس…", g: "dis", ex: "[Sì, però] il budget non basta.", exAr: "آه، بس الميزانية مش كفاية." },
  { id: "u19.dipende", it: "Dipende", ar: "على حسب", g: "op", ex: "È meglio il legno o l'acciaio? — [Dipende].", exAr: "الخشب أحسن ولا الحديد؟ — على حسب." },
  { id: "u19.dalpunto", it: "dal mio punto di vista", ar: "من وجهة نظري", g: "op", ex: "[Dal mio punto di vista] la luce naturale è la priorità.", exAr: "من وجهة نظري الإضاءة الطبيعية هي الأولوية." },
  { id: "u19.esagerare", it: "Non esageriamo!", ar: "ما نبالغش!", g: "dis", ex: "Il progetto peggiore della storia? [Non esageriamo]!", exAr: "أسوأ مشروع في التاريخ؟ ما نبالغش!" },
  { id: "u19.ilpunto", it: "Il punto è che…", ar: "المشكلة إن… / الفكرة إن…", g: "argue", ex: "[Il punto è che] non abbiamo tempo.", exAr: "المشكلة إن معندناش وقت." },
  { id: "u19.inoltre", it: "Inoltre…", ar: "وكمان… / بالإضافة لكده", g: "argue", ex: "È economico. [Inoltre] è sostenibile.", exAr: "رخيص. وكمان مستدام." },
  { id: "u19.invece", it: "invece", ar: "لكن بالعكس / بدل كده", g: "argue", ex: "Io preferisco il cemento, Marco [invece] vuole il legno.", exAr: "أنا بفضّل الخرسانة، ماركو بالعكس عايز الخشب." },
  { id: "u19.infatti", it: "Infatti!", ar: "بالظبط! / فعلًا!", g: "agree", ex: "Questo corridoio è troppo buio. — [Infatti]!", exAr: "الممر ده ضلمة زيادة. — بالظبط!", note: "خلي بالك: {{infatti}} = «فعلًا / بالظبط»، مش «في الحقيقة» (ده {{in realtà}})." },
  { id: "u19.inrealta", it: "In realtà…", ar: "في الحقيقة…", g: "argue", ex: "Sembra semplice, ma [in realtà] è molto complesso.", exAr: "شكله بسيط، بس في الحقيقة معقّد جدًا." },
  { id: "u19.esempio", it: "Per esempio…", ar: "مثلًا…", g: "argue", ex: "Ci sono alternative. [Per esempio], il bambù.", exAr: "فيه بدائل. مثلًا، البامبو." },
  { id: "u19.convinto", it: "Non sono convinto", ar: "مش مقتنع", g: "dis", ex: "La tua soluzione è originale, ma [non sono convinto].", exAr: "الحل بتاعك مبتكر، بس أنا مش مقتنع." },
  { id: "u19.convincere", it: "Mi hai convinto", ar: "أقنعتني", g: "agree", ex: "Va bene, [mi hai convinto]: proviamo.", exAr: "ماشي، أقنعتني: نجرّب." },
  { id: "u19.chiaramente", it: "È ovvio che…", ar: "واضح إن…", g: "argue", ex: "[È ovvio che] serve più spazio verde.", exAr: "واضح إننا محتاجين مساحة خضرا أكتر." },
  { id: "u19.nonvero", it: "Non è vero!", ar: "مش صحيح!", g: "dis", ex: "Gli architetti non dormono mai. — [Non è vero]! …Forse.", exAr: "المعماريين عمرهم ما بيناموا. — مش صحيح! …يمكن." },
  { id: "u19.forse", it: "Forse hai ragione tu", ar: "يمكن انت اللي عندك حق", g: "agree", ex: "Ci ho pensato: [forse hai ragione tu].", exAr: "فكرت فيها: يمكن انت اللي عندك حق." },
  { id: "u19.rifletterci", it: "Fammi pensare", ar: "سيبني أفكر", g: "op", ex: "Bella domanda… [fammi pensare].", exAr: "سؤال حلو… سيبني أفكر." },
  { id: "u19.ricapitolando", it: "Ricapitolando…", ar: "باختصار… / نلخّص", g: "argue", ex: "[Ricapitolando]: più luce, meno costi, stessi tempi.", exAr: "نلخّص: نور أكتر، تكلفة أقل، نفس المواعيد." },
  { id: "u19.prospettiva", it: "Da un lato… dall'altro…", ar: "من ناحية… ومن ناحية تانية…", g: "argue", ex: "[Da un lato] è bello, [dall'altro] costa troppo.", exAr: "من ناحية حلو، ومن ناحية تانية غالي زيادة." },
  { id: "u19.chiarire", it: "Cosa intendi?", ar: "تقصد إيه؟", g: "op", ex: "«Più dinamico»? [Cosa intendi] esattamente?", exAr: "«ديناميكي أكتر»؟ تقصد إيه بالظبط?", note: "أشهر سؤال تسأله للبروفيسور في الـ{{revisione}} لما يقول تعليق غامض." },
  { id: "u19.buonpunto", it: "Ottima osservazione", ar: "ملاحظة ممتازة", g: "agree", ex: "[Ottima osservazione], la aggiungo alla tavola.", exAr: "ملاحظة ممتازة، هضيفها على اللوحة." }
 ], { node: "u19" })],
 story: {
  title: "La revisione",
  lines: [
   ["Il professore guarda la tavola di Karim per un minuto intero. Silenzio.", "البروفيسور بيبص على لوحة كريم دقيقة كاملة. سكوت."],
   ["«Secondo me la facciata è troppo chiusa. Manca luce.»", "«في رأيي الواجهة مقفولة زيادة. ناقصة نور.»"],
   ["Karim respira: «Hai… cioè, ha ragione, però il sole qui è molto forte a ovest.»", "كريم أخد نفس: «عندك… قصدي عند حضرتك حق، بس الشمس هنا قوية جدًا من الغرب.»"],
   ["«Mm. Cosa proponi, invece?»", "«امم. تقترح إيه بدل كده؟»"],
   ["«Da un lato voglio proteggere gli interni, dall'altro voglio una vista sul lago. Per esempio, una pelle di listelli in legno.»", "«من ناحية عايز أحمي الداخل، ومن ناحية تانية عايز فيو على البحيرة. مثلًا، جلد من شرايح خشب.»"],
   ["«Non sono convinto… ma è un'ottima osservazione sul sole.»", "«مش مقتنع… بس دي ملاحظة ممتازة عن الشمس.»"],
   ["Karim mostra uno studio solare sul laptop. Il professore annuisce: «Va bene, mi hai convinto. Sviluppala.»", "كريم وراه دراسة شمسية على اللابتوب. البروفيسور هز راسه: «ماشي، أقنعتني. طوّرها.»"],
   ["Fuori dall'aula Giulia lo abbraccia: «Hai convinto Rossi?! Non ci posso credere!»", "برة المدرج جوليا حضنته: «أقنعت روسي؟! مش مصدقة!»"]
  ],
  qs: [
   { q: "البروفيسور كان شايف إيه المشكلة؟", o: ["الواجهة مقفولة وناقصة نور", "المبنى عالي زيادة", "الخشب غالي", "مفيش فيو"], a: 0 },
   { q: "إيه اللي أقنع البروفيسور في الآخر؟", o: ["دراسة شمسية على اللابتوب", "جوليا", "رسمة باليد", "الميزانية"], a: 0 },
   { q: "«Cosa proponi, invece?» يعني:", o: ["تقترح إيه بدل كده؟", "إنت موافق؟", "ليه عملت كده؟", "خلصت إمتى؟"], a: 0 }
  ]
 }
});
