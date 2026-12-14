C.unit({
 id: "u4", lvl: "A1", title: "Un caffè, per favore", ar: "في البار: قهوة، أكل، وقواعد مقدسة", gram: "g4",
 intro: "البار في إيطاليا مش «بار» زي ما فاكر: ده الكافيه اللي الناس بتشرب فيه الإسبريسو واقفين في ٣٠ ثانية. وفيه قواعد لو كسرتها هيبصولك.",
 items: [...C.add([
  { id: "u4.caffe", it: "un caffè", ar: "قهوة (إسبريسو)", g: "drink", ex: "Buongiorno, [un caffè] per favore.", exAr: "صباح الخير، إسبريسو لو سمحت.", note: "في إيطاليا {{caffè}} = إسبريسو أوتوماتيك. محدش بيقول «espresso»." },
  { id: "u4.cappuccino", it: "un cappuccino", ar: "كابتشينو", g: "drink", ex: "[Un cappuccino] e un cornetto, grazie.", exAr: "كابتشينو وكرواسون، شكرًا.", note: "الكابتشينو للفطار بس! بعد ١١ الصبح أو بعد الأكل = فضيحة." },
  { id: "u4.macchiato", it: "un macchiato", ar: "إسبريسو بنقطة لبن", g: "drink", ex: "Per me [un macchiato], per favore.", exAr: "ليّا ماكياتو لو سمحت.", note: "{{macchiato}} = «متبقّع» بشوية لبن." },
  { id: "u4.cornetto", it: "cornetto", art: "il", ar: "كرواسون", ex: "[Il cornetto] alla crema è finito.", exAr: "الكرواسون بالكريمة خلص.", note: "في ميلانو بيسموه {{brioche}}. نفس الحاجة، والشمال والجنوب بيتخانقوا عليها." },
  { id: "u4.acqua", it: "acqua naturale / frizzante", ar: "مية عادية / فوّارة", ex: "Un'[acqua] frizzante, per favore.", exAr: "مية فوارة لو سمحت.", note: "{{acqua}} بتبدأ بحرف متحرك ← {{l'acqua}}." },
  { id: "u4.bicchiere", it: "bicchiere", art: "il", pl: "bicchieri", ar: "كوباية", ex: "Posso avere un [bicchiere] d'acqua?", exAr: "ممكن كوباية مية؟" },
  { id: "u4.vorrei", it: "Vorrei...", ar: "عايز... (بأدب)", g: "order", ex: "[Vorrei] un caffè, per favore.", exAr: "عايز قهوة لو سمحت.", note: "{{vorrei}} أدب من {{voglio}}. اطلب بيها في أي مكان." },
  { id: "u4.perme", it: "Per me...", ar: "ليّا... / أنا هاخد...", g: "order", ex: "[Per me] un cappuccino, e per lei?", exAr: "ليّا كابتشينو، وليها؟" },
  { id: "u4.prendo", it: "Prendo...", ar: "هاخد...", g: "order", ex: "[Prendo] un panino al prosciutto.", exAr: "هاخد ساندوتش بروشوتو." },
  { id: "u4.quante", it: "Quant'è?", ar: "كام الحساب؟", g: "pay", ex: "[Quant'è]? — Un euro e venti.", exAr: "الحساب كام؟ — يورو وعشرين.", note: "اختصار {{Quanto è?}}" },
  { id: "u4.carta", it: "Posso pagare con la carta?", ar: "ممكن أدفع بالكارت؟", g: "pay", ex: "[Posso pagare con la carta]? — Sì, certo.", exAr: "ممكن أدفع بالكارت؟ — أيوه طبعًا." },
  { id: "u4.conto", it: "Il conto, per favore", ar: "الحساب لو سمحت", g: "pay", ex: "Scusi, [il conto], per favore!", exAr: "لو سمحت، الحساب!", note: "في المطعم لازم تطلب الحساب. الجرسون مش هيجيبه لوحده عشان ده قلة ذوق إنه يستعجلك." },
  { id: "u4.scontrino", it: "scontrino", art: "lo", ar: "إيصال", ex: "Prima paghi alla cassa, poi dai [lo scontrino] al barista.", exAr: "الأول تدفع في الكاشير، وبعدين تدي الإيصال للباريستا.", artWhy: "بيبدأ بـ s + حرف ساكن ← lo" },
  { id: "u4.albanco", it: "al banco / al tavolo", ar: "واقف على البار / قاعد على ترابيزة", ex: "Il caffè [al banco] costa meno.", exAr: "القهوة واقف على البار أرخص.", note: "القعدة على ترابيزة ممكن تخلي نفس القهوة بالضعف، خصوصًا في الأماكن السياحية." },
  { id: "u4.ecco", it: "Ecco a lei", ar: "اتفضل حضرتك", ex: "Il suo caffè. [Ecco a lei].", exAr: "قهوتك. اتفضل." },
  { id: "u4.resto", it: "Tenga il resto", ar: "خلّي الباقي", ex: "Grazie, [tenga il resto].", exAr: "شكرًا، خلّي الباقي." },
  { id: "u4.buono", it: "Che buono!", ar: "إيه الحلاوة دي! (طعم)", g: "react2", ex: "Questo tiramisù... [che buono]!", exAr: "التيراميسو ده... إيه الحلاوة دي!" },
  { id: "u4.aperitivo", it: "aperitivo", art: "l'", ar: "أبيريتيفو (مشروب + تسالي قبل العشا)", ex: "Venerdì facciamo [l'aperitivo] sui Navigli?", exAr: "الجمعة نعمل أبيريتيفو على النافيلي؟", note: "عادة ميلانيزية مقدسة من ٦ لـ٩ بالليل. بتطلب مشروب وبيجيلك أكل معاه." },
  { id: "u4.spritz", it: "spritz", art: "lo", ar: "سبريتز (مشروب البرتقالي الشهير)", ex: "Due [spritz], per favore!", exAr: "اتنين سبريتز لو سمحت!", note: "فيه منه من غير كحول: اطلب {{analcolico}}." },
  { id: "u4.romana", it: "Facciamo alla romana", ar: "كل واحد يدفع نصيبه", ex: "Il conto? [Facciamo alla romana].", exAr: "الحساب؟ كل واحد يدفع اللي عليه.", sit: "الحساب جه ومحدش عازم حد" },
  { id: "u4.pranzo", it: "pranzo / cena", ar: "غدا / عشا", ex: "A che ora è la [cena]? — Alle otto.", exAr: "العشا الساعة كام؟ — تمانية.", note: "الإيطاليين بيتغدوا ١-٢ وبيتعشوا ٨-٩. ووجبة الصبح {{colazione}}." },
  { id: "u4.piatto", it: "piatto", art: "il", pl: "piatti", ar: "طبق", ex: "[Il piatto] del giorno è la lasagna.", exAr: "طبق اليوم لازانيا." },
  { id: "u4.ilprimo", it: "il primo / il secondo", ar: "الطبق الأول (مكرونة) / التاني (لحمة/سمك)", ex: "Come [primo] prendo la carbonara.", exAr: "كأول طبق هاخد كاربونارا." }
 ], { node: "u4", kind: "w" }), "nb.hovoglia", "nb.haifame", "nb.solounpo", "nb.antipasto", "nb.offroio", "nb.ancorapasta"],
 pills: [
  { at: 6, t: "عندي ولا عايز؟", b: "{{avere}} = يملك: {{ho}} عندي، {{hai}} عندك، {{ha}} عنده. وكتير بتستخدم للإحساس: {{Hai fame?}} انت جعان؟ ({{fame}} = جوع)، {{Ho sete}} عطشان. و{{vorrei}} = «كنت عايز» المؤدبة، احفظها زي ما هي." },
  { at: 15, t: "un ولا una؟", b: "أداة النكرة: {{un caffè}} (مذكر)، {{una birra}} (مؤنث)، {{uno spritz}} (مذكر بـ s+ساكن أو z)، {{un'acqua}} (مؤنث بحرف متحرك). نفس منطق {{il/lo/la/l'}} اللي في G2." }
 ],
 story: {
  title: "Il cappuccino delle cinque",
  lines: [
   ["Sono le cinque del pomeriggio. Karim e Giulia entrano in un bar.", "الساعة خمسة العصر. كريم وجوليا بيدخلوا كافيه."],
   ["«Per me un caffè al banco», dice Giulia.", "«ليّا قهوة واقفة على البار»، جوليا بتقول."],
   ["«E per me un cappuccino e una pizza, per favore!»", "«وليّا كابتشينو وبيتزا لو سمحت!»"],
   ["Il barista si ferma. Tutto il bar si ferma. Un signore lascia cadere il giornale.", "الباريستا بيقف. الكافيه كله بيقف. راجل بيوقّع الجرنال من إيده."],
   ["«Un cappuccino... alle cinque? Con la pizza?»", "«كابتشينو… الساعة خمسة؟ مع بيتزا؟»"],
   ["Giulia ride: «Karim, il cappuccino è solo per la colazione!»", "جوليا بتضحك: «يا كريم، الكابتشينو للفطار بس!»"],
   ["«Perché?» «Perché il latte dopo pranzo è pesante. È la regola.»", "«ليه؟» «عشان اللبن بعد الغدا تقيل. دي القاعدة.»"],
   ["«E chi l'ha deciso?» «Boh. Mia nonna, credo.»", "«ومين اللي قرر كده؟» «معرفش. جدتي على ما أظن.»"],
   ["Il barista sorride: «Va bene, ragazzo. Un macchiato, allora?»", "الباريستا بيبتسم: «ماشي يا ابني. ماكياتو بقى؟»"],
   ["Karim beve il macchiato in tre secondi, in piedi, come un vero milanese.", "كريم بيشرب الماكياتو في تلات ثواني، واقف، زي ميلانيزي أصلي."],
   ["«Quant'è?» «Due euro e quaranta.» «Offro io!» dice Karim.", "«الحساب كام؟» «اتنين يورو وأربعين.» «أنا اللي هعزم!» كريم بيقول."],
   ["Giulia lo guarda: «Mica male, egiziano. Stai imparando.»", "جوليا بتبصله: «مش وحش يا مصري. انت بتتعلم.»"]
  ],
  qs: [
   { q: "A che ora entrano nel bar?", o: ["Alle cinque del pomeriggio", "Alle otto di mattina", "A mezzogiorno", "Alle undici"], a: 0 },
   { q: "Cosa ordina Giulia?", o: ["Un caffè al banco", "Un cappuccino", "Uno spritz", "Una pizza"], a: 0 },
   { q: "ليه الكافيه كله «وقف»؟", o: ["كريم طلب كابتشينو مع بيتزا الساعة خمسة", "كريم وقّع الكوباية", "جوليا زعقت", "الباريستا اتأخر"], a: 0 },
   { q: "مين دفع الحساب؟", o: ["كريم", "جوليا", "الراجل اللي بيقرا الجرنال", "كل واحد دفع اللي عليه"], a: 0 },
   { q: "«Mica male» جوليا قصدها إيه؟", o: ["مش وحش خالص", "وحش جدًا", "مش فاهمة", "خلّي بالك"], a: 0 }
  ]
 },
 culture: {
  title: "مين اخترع ماكينة الإسبريسو؟",
  body: [
   "أول براءة اختراع لماكينة قهوة بالبخار سجّلها **أنجيلو موريوندو** في **تورينو سنة 1884**، بس كانت ماكينة كبيرة لعرض في معرض ومتعملتش للبيع.",
   "في **ميلانو** سنة **1901**، **لويجي بيتزيرا** عمل ماكينة تعمل كوباية واحدة بسرعة — ومن هنا جت كلمة {{espresso}}: قهوة «سريعة» ومعمولة مخصوص ليك. وبعدها شركة **لا بافوني** بدأت تبيعها.",
   "الكريمة الدهبية اللي على وش الإسبريسو ({{la crema}}) جت مع **أكيلي جاجيا** وماكينته اللي بالذراع في الأربعينات. النهارده كتير من الإيطاليين بيشربوا كذا قهوة في اليوم، واقفين على البار، وفي أقل من دقيقة."
  ],
  lines: [["Il caffè al banco costa meno.", "القهوة واقف أرخص."], ["Il cappuccino si beve solo a colazione.", "الكابتشينو بيتشرب في الفطار بس."]],
  qs: [
   { q: "كلمة espresso معناها إيه أصلًا؟", o: ["قهوة سريعة ومعمولة مخصوص ليك", "قهوة تقيلة", "قهوة بلبن", "قهوة إيطالية"], a: 0 },
   { q: "أول ماكينة كوباية-واحدة السريعة اتعملت فين؟", o: ["ميلانو 1901", "روما 1950", "نابولي 1800", "فلورنسا 1884"], a: 0 }
  ]
 }
});
