C.unit({
 id: "u9", lvl: "A1", title: "Una giornata qualunque", ar: "يومك من الصحيان للنوم + كل قد إيه بتعمل الحاجة", gram: "g9",
 intro: "الروتين اليومي، والأفعال اللي بترجع على نفسك ({{mi sveglio}} = بصحى). ومعاها كلمات «كل قد إيه»: دايمًا، ساعات، عمري ما.",
 items: [...C.add([
  { id: "u9.svegliarsi", it: "mi sveglio", ar: "بصحى (من النوم)", g: "rout", ex: "Di solito [mi sveglio] alle sette.", exAr: "عادةً بصحى الساعة سبعة.", note: "من {{svegliarsi}}. ولحد تاني: {{Svegliati!}} = اصحى!" },
  { id: "u9.alzarsi", it: "mi alzo", ar: "بقوم من السرير", g: "rout", ex: "Mi sveglio alle sette ma [mi alzo] alle sette e mezza.", exAr: "بصحى سبعة بس بقوم من السرير سبعة ونص.", note: "{{svegliarsi}} = تفتح عينك. {{alzarsi}} = تقوم فعلًا. الفرق ده هو حياتك كلها." },
  { id: "u9.doccia", it: "mi faccio la doccia", ar: "باخد دش", g: "rout", ex: "La mattina [mi faccio la doccia] veloce.", exAr: "الصبح باخد دش سريع." },
  { id: "u9.vestirsi", it: "mi vesto", ar: "بلبس", g: "rout", ex: "[Mi vesto] in cinque minuti.", exAr: "بلبس في خمس دقايق." },
  { id: "u9.colazione", it: "faccio colazione", ar: "بفطر", g: "rout", ex: "[Faccio colazione] al bar: cappuccino e brioche.", exAr: "بفطر في الكافيه: كابتشينو وكرواسون." },
  { id: "u9.uscire", it: "esco di casa", ar: "بخرج من البيت", g: "rout", ex: "[Esco di casa] alle otto meno un quarto.", exAr: "بخرج من البيت الساعة تمانية إلا ربع.", note: "{{uscire}} شاذ: {{esco, esci, esce, usciamo, uscite, escono}}." },
  { id: "u9.prendotreno", it: "prendo il treno", ar: "بركب القطر", g: "rout", ex: "[Prendo il treno] delle otto e dieci.", exAr: "بركب قطر تمانية وعشرة.", note: "المواصلات في الإيطالي «بتاخدها»: {{prendere il treno / l'autobus / la metro}}." },
  { id: "u9.pranzare", it: "pranzo", ar: "بتغدى", g: "rout", ex: "[Pranzo] in mensa con Giulia.", exAr: "بتغدى في الكافيتريا مع جوليا." },
  { id: "u9.tornare", it: "torno a casa", ar: "برجع البيت", g: "rout", ex: "[Torno a casa] verso le sette.", exAr: "برجع البيت حوالي سبعة." },
  { id: "u9.cenare", it: "ceno", ar: "بتعشى", g: "rout", ex: "In Italia si [cena] alle otto e mezza.", exAr: "في إيطاليا بيتعشوا تمانية ونص." },
  { id: "u9.letto", it: "vado a letto", ar: "بروح أنام", g: "rout", ex: "Durante la sessione [vado a letto] alle tre.", exAr: "في فترة الامتحانات بنام الساعة تلاتة." },
  { id: "u9.addormentarsi", it: "mi addormento", ar: "بنام (بيغلبني النوم)", g: "rout", ex: "[Mi addormento] sempre sul divano.", exAr: "دايمًا بنام على الكنبة.", note: "{{andare a letto}} = تروح السرير. {{addormentarsi}} = النوم يغلبك." },
  { id: "u9.dentirsi", it: "mi lavo i denti", ar: "بغسل سناني", g: "rout", ex: "[Mi lavo i denti] e vado a letto.", exAr: "بغسل سناني وبروح أنام.", note: "«سناني» = {{i denti}} مش {{i miei denti}}: مع الأفعال دي الإيطالي مابيستخدمش «بتاعي» للجسم." },
  { id: "u9.disolito", it: "di solito", ar: "عادةً", g: "freq", ex: "[Di solito] studio in biblioteca.", exAr: "عادةً بذاكر في المكتبة." },
  { id: "u9.sempre", it: "sempre", ar: "دايمًا", g: "freq", ex: "Il treno è [sempre] in ritardo.", exAr: "القطر دايمًا متأخر." },
  { id: "u9.spesso", it: "spesso", ar: "كتير / غالبًا", g: "freq", ex: "Vado [spesso] a Milano per lavoro.", exAr: "بروح ميلانو كتير عشان الشغل." },
  { id: "u9.avolte", it: "a volte", ar: "ساعات", g: "freq", ex: "[A volte] salto la colazione.", exAr: "ساعات بنط الفطار." },
  { id: "u9.mai", it: "non... mai", ar: "عمري ما / أبدًا", g: "freq", ex: "Non bevo [mai] il cappuccino dopo pranzo.", exAr: "عمري ما بشرب كابتشينو بعد الغدا.", note: "{{mai}} محتاجة {{non}} قبل الفعل: {{non... mai}}. نفي مزدوج عادي في الإيطالي." },
  { id: "u9.ognigiorno", it: "ogni giorno", ar: "كل يوم", g: "freq", ex: "Studio italiano [ogni giorno], almeno un po'.", exAr: "بذاكر إيطالي كل يوم، على الأقل شوية." },
  { id: "u9.prima", it: "prima... poi... alla fine", ar: "الأول... بعدين... في الآخر", g: "seq", ex: "[Prima] mi lavo, poi mi vesto, alla fine esco.", exAr: "الأول بستحمى، بعدين بلبس، وفي الآخر بخرج." },
  { id: "u9.dopo", it: "dopo / prima di", ar: "بعد / قبل", g: "seq", ex: "Bevo un caffè [prima di] uscire.", exAr: "بشرب قهوة قبل ما أخرج.", note: "{{prima di}} + فعل مصدر: {{prima di dormire}} = قبل ما أنام." },
  { id: "u9.mattina", it: "la mattina / il pomeriggio / la sera", ar: "الصبح / بعد الضهر / بالليل", g: "seq", ex: "[La mattina] sono un disastro.", exAr: "الصبح أنا كارثة." },
  { id: "u9.presto", it: "presto / tardi", ar: "بدري / متأخر", g: "seq", ex: "È [tardi], dobbiamo sbrigarci!", exAr: "الوقت اتأخر، لازم نستعجل!", note: "{{presto}} كمان = قريب: {{A presto!}} = أشوفك قريب." },
  { id: "u9.finesettimana", it: "il fine settimana / il weekend", ar: "الويك إند", ex: "Nel [fine settimana] vado in montagna.", exAr: "في الويك إند بروح الجبل." },
  { id: "u9.spesa", it: "faccio la spesa", ar: "بشتري طلبات البيت", ex: "Il sabato mattina [faccio la spesa].", exAr: "السبت الصبح بشتري الطلبات." },
  { id: "u9.bucato", it: "faccio il bucato", ar: "بغسل الهدوم", ex: "[Faccio il bucato] solo la domenica, come dice la signora Pina.", exAr: "بغسل الهدوم يوم الحد بس، زي ما مدام بينا بتقول." },
  { id: "u9.pausa", it: "faccio una pausa", ar: "باخد بريك", ex: "Dopo due ore [faccio una pausa].", exAr: "بعد ساعتين باخد بريك." },
  { id: "u9.ritardo2", it: "Sono in ritardo!", ar: "أنا متأخر!", ex: "Oddio, [sono in ritardo]! Il treno parte!", exAr: "يا نهار! أنا متأخر! القطر هيقوم!" }
 ], { node: "u9", kind: "w" }), "nb.svegliati", "nb.mivesto", "nb.dicorsa", "nb.sbrigarci", "nb.pigrone", "nb.raggiungimi", "nb.corri"],
 pills: [
  { t: "mi / ti / si", b: "الأفعال اللي بترجع على نفسك ليها ضمير قبلها: {{mi sveglio}} (أنا)، {{ti svegli}} (انت)، {{si sveglia}} (هو/هي)، {{ci svegliamo}}، {{vi svegliate}}، {{si svegliano}}. القاعدة كاملة في G9." },
  { t: "عادةً = المضارع", b: "الروتين بيتقال بالمضارع العادي: {{Di solito prendo il treno}}. ومع {{il lunedì / la sera}} بالأداة = «كل اتنين / كل ليلة»." }
 ],
 story: {
  title: "Lunedì",
  lines: [
   ["Lunedì. La sveglia suona alle sette. Karim la spegne.", "يوم الاتنين. المنبه بيرن الساعة سبعة. كريم بيقفله."],
   ["Alle sette e quaranta si sveglia di nuovo. «Oddio, sono in ritardo!»", "الساعة سبعة وأربعين بيصحى تاني. «يا نهار، أنا متأخر!»"],
   ["Si veste di corsa, senza doccia, senza colazione.", "بيلبس جري، من غير دش، ومن غير فطار."],
   ["In cucina c'è Davide, calmo, con la moka. Come ogni giorno.", "في المطبخ دافيدي، هادي، ومعاه الموكا. زي كل يوم."],
   ["«Caffè?» «Non ho tempo! Il treno parte alle otto!»", "«قهوة؟» «ماعنديش وقت! القطر هيقوم تمانية!»"],
   ["Davide sorride: «Karim... oggi è festa. Il Politecnico è chiuso.»", "دافيدي بيبتسم: «يا كريم… النهارده أجازة. البوليتكنيكو قافل.»"],
   ["Karim si siede. Respira. Guarda il telefono: nessuna lezione.", "كريم بيقعد. بياخد نفسه. بيبص على التليفون: مفيش محاضرات."],
   ["«Allora... prima un caffè. Poi una doccia. Poi... di nuovo a letto.»", "«يبقى… الأول قهوة. بعدين دش. وبعدين… نرجع السرير.»"],
   ["Alle dieci Giulia scrive: «Facciamo due passi sul lago?»", "الساعة عشرة جوليا بتبعت: «نتمشى شوية على البحيرة؟»"],
   ["Karim risponde dal letto: «Ci sto. Ma non prima delle undici.»", "كريم بيرد من السرير: «موافق. بس مش قبل حداشر.»"]
  ],
  qs: [
   { q: "A che ora suona la sveglia?", o: ["Alle sette", "Alle otto", "Alle sette e quaranta", "Alle dieci"], a: 0 },
   { q: "Perché il Politecnico è chiuso?", o: ["Perché è festa", "Perché c'è sciopero", "Perché piove", "Perché è domenica"], a: 0 },
   { q: "Che cosa fa Davide ogni mattina?", o: ["Prepara il caffè con la moka", "Canta in macchina", "Corre al lago", "Va in palestra"], a: 0 },
   { q: "جوليا اقترحت إيه؟", o: ["يتمشوا شوية على البحيرة", "يذاكروا في المكتبة", "يروحوا ميلانو", "يفطروا في الكافيه"], a: 0 },
   { q: "كريم وافق بشرط إيه؟", o: ["مش قبل الساعة ١١", "يجيبوا قهوة", "ماركو مايجيش", "يرجعوا بدري"], a: 0 }
  ]
 },
 culture: {
  title: "الموكا: الاختراع اللي في كل بيت إيطالي",
  body: [
   "الكنكة الإيطالية الألومنيوم اللي ليها ٨ أضلاع اسمها {{moka}}، واخترعها **ألفونسو بياليتي** سنة **1933** في شمال إيطاليا. اسمها جاي من مدينة **المخا** في اليمن، اللي كانت ميناء القهوة الأشهر في العالم.",
   "الفكرة بسيطة: المية بتسخن تحت، والبخار بيزقها لفوق عبر البن. وبسببها الإسبريسو دخل كل بيت، مش البار بس. والراجل المرسوم على العلبة بشنبه ده {{l'omino coi baffi}} (الراجل أبو شنب)، وبقى من أشهر اللوجوهات في إيطاليا.",
   "قاعدة إيطالية مهمة: **ماتغسلش الموكا بالصابون!** بيتغسل بالمية بس، عشان طبقة القهوة بتدّيها طعمها."
  ],
  lines: [["Ogni mattina Davide prepara il caffè con la moka.", "كل يوم الصبح دافيدي بيعمل القهوة بالموكا."], ["La moka non si lava con il sapone!", "الموكا ماتتغسلش بالصابون!"]],
  qs: [
   { q: "اسم الموكا جاي منين؟", o: ["مدينة المخا في اليمن", "اسم مخترعها", "كلمة لاتيني معناها قهوة", "مدينة في إيطاليا"], a: 0 },
   { q: "الموكا اتخترعت سنة كام؟", o: ["1933", "1884", "1960", "1901"], a: 0 }
  ]
 }
});
