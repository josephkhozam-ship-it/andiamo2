C.unit({
 id: "u2", lvl: "A1", title: "Che giorno è?", ar: "الأرقام، الأيام، الشهور والساعة", gram: "g2",
 intro: "بعد الوحدة دي هيتفتحلك تمرين أرقام وساعة وأيام **مالوش آخر**: كل مرة رقم جديد، بالسمع وبالكتابة.",
 gens: ["num_w", "num_r", "num_l", "time", "days"],
 items: [...C.add([
  { id: "u2.uno", it: "uno, due, tre", ar: "١، ٢، ٣", ex: "[Uno, due, tre]... via!", exAr: "واحد، اتنين، تلاتة... انطلق!", g: "n" },
  { id: "u2.dieci", it: "dieci", ar: "١٠", g: "n", ex: "Il treno parte tra [dieci] minuti.", exAr: "القطر هيقوم كمان عشر دقايق." },
  { id: "u2.undici", it: "undici, dodici, tredici", ar: "١١، ١٢، ١٣", g: "n", ex: "Abito al numero [tredici].", exAr: "ساكن في رقم ١٣.", note: "من ١١ لـ١٦ بتنتهي بـ{{-dici}}: {{undici, dodici, tredici, quattordici, quindici, sedici}}. من ١٧: {{diciassette, diciotto, diciannove}} (العشرة الأول)." },
  { id: "u2.venti", it: "venti", ar: "٢٠", g: "n", ex: "Ho [venti] euro.", exAr: "معايا عشرين يورو." },
  { id: "u2.ventuno", it: "ventuno, ventotto", ar: "٢١، ٢٨", g: "n", ex: "Ho [ventotto] anni.", exAr: "عندي ٢٨ سنة.", note: "مع {{uno}} و{{otto}} العشرات بتشيل آخر حرف: {{venti + uno = ventuno}}، {{trenta + otto = trentotto}}." },
  { id: "u2.ventitre", it: "ventitré", ar: "٢٣", g: "n", ex: "Il binario [ventitré] non esiste!", exAr: "رصيف ٢٣ مش موجود!", note: "أي رقم بينتهي بـ{{tre}} بياخد علامة: {{trentatré, quarantatré}}." },
  { id: "u2.cento", it: "cento", ar: "١٠٠", g: "n", ex: "Costa [cento] euro? Un occhio della testa!", exAr: "بـ١٠٠ يورو؟ غالي نار!" },
  { id: "u2.mille", it: "mille / duemila", ar: "١٠٠٠ / ٢٠٠٠", g: "n", ex: "L'affitto è [mille] euro al mese.", exAr: "الإيجار ألف يورو في الشهر.", note: "{{mille}} للألف الواحد بس، بعد كده {{mila}}: {{duemila, tremila}}." },
  { id: "u2.lunedi", it: "lunedì", ar: "الاتنين", g: "d", ex: "[Lunedì] ho lezione alle otto.", exAr: "يوم الاتنين عندي محاضرة الساعة تمانية.", note: "الأيام من الاتنين للجمعة بتنتهي بـ{{-dì}} (من {{dies}} = يوم باللاتيني)، وكلها بحرف صغير." },
  { id: "u2.martedi", it: "martedì", ar: "التلات", g: "d", ex: "Ci vediamo [martedì]?", exAr: "نتقابل التلات؟", note: "من {{Marte}} (المريخ)." },
  { id: "u2.mercoledi", it: "mercoledì", ar: "الأربع", g: "d", ex: "[Mercoledì] il museo è gratis.", exAr: "يوم الأربع المتحف ببلاش.", note: "من {{Mercurio}} (عطارد)." },
  { id: "u2.giovedi", it: "giovedì", ar: "الخميس", g: "d", ex: "[Giovedì] c'è la consegna del progetto.", exAr: "الخميس تسليم المشروع.", note: "من {{Giove}} (المشتري)." },
  { id: "u2.venerdi", it: "venerdì", ar: "الجمعة", g: "d", ex: "[Venerdì] sera aperitivo!", exAr: "الجمعة بالليل أبيريتيفو!", note: "من {{Venere}} (الزهرة)." },
  { id: "u2.sabato", it: "sabato", ar: "السبت", g: "d", ex: "Mi tocca lavorare anche [sabato].", exAr: "مضطر أشتغل السبت كمان.", note: "من «السبت» العبري {{shabbat}} — نفس أصل الكلمة العربية!" },
  { id: "u2.domenica", it: "domenica", ar: "الحد", g: "d", ex: "La [domenica] i negozi sono chiusi.", exAr: "يوم الحد المحلات قافلة.", note: "من {{Dominus}} = يوم الرب." },
  { id: "u2.gennaio", it: "gennaio", ar: "يناير", g: "m", ex: "A [gennaio] fa freddissimo.", exAr: "في يناير الدنيا ساقعة جدًا." },
  { id: "u2.marzo", it: "marzo", ar: "مارس", g: "m", ex: "Il semestre inizia a [marzo].", exAr: "الترم بيبدأ في مارس." },
  { id: "u2.maggio", it: "maggio", ar: "مايو", g: "m", ex: "Il primo [maggio] è festa.", exAr: "أول مايو أجازة." },
  { id: "u2.luglio", it: "luglio", ar: "يوليو", g: "m", ex: "A [luglio] ci sono gli esami.", exAr: "في يوليو فيه امتحانات." },
  { id: "u2.agosto", it: "agosto", ar: "أغسطس", g: "m", ex: "Ad [agosto] Milano è vuota.", exAr: "في أغسطس ميلانو بتبقى فاضية." },
  { id: "u2.settembre", it: "settembre, ottobre, novembre, dicembre", ar: "سبتمبر، أكتوبر، نوفمبر، ديسمبر", g: "m", ex: "Sono nato a [novembre].", exAr: "أنا مولود في نوفمبر.", note: "{{settembre}} من {{sette}} (٧)، {{ottobre}} من {{otto}} (٨)… عشان السنة الرومانية القديمة كانت بتبدأ في مارس!" },
  { id: "u2.oggi", it: "oggi", ar: "النهارده", g: "t", ex: "Che giorno è [oggi]?", exAr: "النهارده إيه؟" },
  { id: "u2.domani", it: "domani", ar: "بكرة", g: "t", ex: "L'esame è [domani]!", exAr: "الامتحان بكرة!" },
  { id: "u2.ieri", it: "ieri", ar: "امبارح", g: "t", ex: "Ho aperto il libro [ieri] sera.", exAr: "فتحت الكتاب امبارح بالليل." },
  { id: "u2.settimana", it: "settimana", art: "la", ar: "أسبوع", g: "t", ex: "Ci vediamo la prossima [settimana].", exAr: "نتقابل الأسبوع الجاي." },
  { id: "u2.anno", it: "anno", art: "l'", ar: "سنة", g: "t", ex: "L'[anno] scorso ero al Cairo.", exAr: "السنة اللي فاتت كنت في القاهرة.", artWhy: "بيبدأ بحرف متحرك ← l'" },
  { id: "u2.mese", it: "mese", art: "il", ar: "شهر", g: "t", ex: "Pago l'affitto ogni [mese].", exAr: "بدفع الإيجار كل شهر." },
  { id: "u2.cheore", it: "Che ore sono?", ar: "الساعة كام؟", g: "q", ex: "Scusi, [che ore sono]?", exAr: "لو سمحت، الساعة كام؟", note: "ممكن كمان {{Che ora è?}}" },
  { id: "u2.sonole", it: "Sono le tre", ar: "الساعة تلاتة", ex: "[Sono le] tre e mezza.", exAr: "الساعة تلاتة ونص.", note: "{{Sono le}} + الرقم، ما عدا: {{È l'una}} (١)، {{È mezzogiorno}} (١٢ الضهر)، {{È mezzanotte}} (١٢ بالليل)." },
  { id: "u2.emezza", it: "e mezza / e un quarto / meno un quarto", ar: "ونص / وربع / إلا ربع", ex: "Sono le otto [e mezza].", exAr: "الساعة تمانية ونص." },
  { id: "u2.quantianni", it: "Quanti anni hai?", ar: "عندك كام سنة؟", g: "q", ex: "[Quanti anni hai]? — Ventotto.", exAr: "عندك كام سنة؟ — تمانية وعشرين.", note: "السن في الإيطالي بـ«عندي» مش «أنا»: {{Ho 28 anni}}. أوعى تقول sono 28!" },
  { id: "u2.quantocosta", it: "Quanto costa?", ar: "بكام؟", g: "q", ex: "[Quanto costa] il biglietto per Milano?", exAr: "التذكرة لميلانو بكام؟" },
  { id: "u2.inritardo", it: "in ritardo / in anticipo", ar: "متأخر / بدري", ex: "Il treno è [in ritardo], come sempre.", exAr: "القطر متأخر، زي كل مرة." }
 ], { node: "u2", kind: "w" }), "nb.saranno", "nb.scusaritardo"],
 pills: [
  { at: 4, t: "كام سنة؟", b: "الإيطالي بيقول «عندي ٢٨ سنة» {{Ho 28 anni}} زي العربي بالظبط. وفيه حاجات تانية كتير بتتقال بـ{{avere}} (يملك): {{ho fame}} أنا جعان، {{ho sonno}} عايز أنام، {{ho freddo}} بردان. هتاخدهم كلهم في G4." },
  { at: 20, t: "قبل الأيام", b: "«يوم الاتنين» بس = {{lunedì}}. «كل اتنين» = {{il lunedì}} (بالأداة). {{Il sabato dormo}} = كل سبت بنام. حاجة صغيرة بس الإيطاليين بيستخدموها على طول." }
 ],
 story: {
  title: "La signora Pina e l'affitto",
  lines: [
   ["Karim bussa alla porta. Una signora di settant'anni apre.", "كريم بيخبط على الباب. ست عندها سبعين سنة بتفتح."],
   ["«Buonasera, sono Karim, lo studente egiziano.»", "«مساء الخير، أنا كريم، الطالب المصري.»"],
   ["«Ah, l'architetto! Io sono la signora Pina. Entra, entra!»", "«آه، المعماري! أنا مدام بينا. ادخل، ادخل!»"],
   ["«Allora: l'affitto è quattrocentocinquanta euro al mese.»", "«بص بقى: الإيجار ٤٥٠ يورو في الشهر.»"],
   ["«Si paga il primo giorno del mese. Mai in ritardo, mi raccomando!»", "«بيتدفع أول يوم في الشهر. أوعى تتأخر أبدًا!»"],
   ["«Certo. Oggi è martedì tre ottobre, giusto?»", "«طبعًا. النهارده التلات ٣ أكتوبر، صح؟»"],
   ["«Giusto. E la lavatrice si usa solo il sabato. E la domenica silenzio.»", "«صح. والغسالة بتشتغل السبت بس. ويوم الحد سكوت.»"],
   ["«E... il wi-fi?» «Il che?»", "«و... الواي فاي؟» «الـ إيه؟»"],
   ["Karim guarda il telefono: zero tacche.", "كريم بيبص على التليفون: صفر شَرطة."],
   ["«Che ore sono?» chiede la signora. «Sono le sette.»", "«الساعة كام؟» الست بتسأل. «سبعة.»"],
   ["«Perfetto, è ora di cena! Hai fame?»", "«تمام، جه وقت العشا! انت جعان؟»"],
   ["Karim non ha wi-fi, ma ha una nonna italiana. Meno male.", "كريم ملوش واي فاي، بس بقى ليه جدة إيطالية. الحمد لله."]
  ],
  qs: [
   { q: "Quanto costa l'affitto?", o: ["450 euro al mese", "540 euro al mese", "400 euro al mese", "1450 euro al mese"], a: 0, why: "quattrocentocinquanta = 400 + 50" },
   { q: "Quando si usa la lavatrice?", o: ["Solo il sabato", "La domenica", "Ogni giorno", "Il lunedì"], a: 0 },
   { q: "مدام بينا عندها كام سنة تقريبًا؟", o: ["٧٠", "١٧", "٧", "٤٥"], a: 0 },
   { q: "الإيجار بيتدفع إمتى؟", o: ["أول يوم في الشهر", "آخر الشهر", "كل سبت", "كل أسبوع"], a: 0 },
   { q: "Che giorno è oggi nella storia?", o: ["Martedì tre ottobre", "Sabato tre ottobre", "Martedì tredici ottobre", "Domenica sette ottobre"], a: 0 }
  ]
 },
 culture: {
  title: "يوليو بتاع يوليوس، وأغسطس بتاع أغسطس",
  body: [
   "الشهور الإيطالية جاية من التقويم الروماني. {{luglio}} اسمه على اسم **يوليوس قيصر**، و{{agosto}} على اسم الإمبراطور **أغسطس**.",
   "يوم **15 أغسطس** في إيطاليا اسمه {{Ferragosto}}، من اللاتيني {{Feriae Augusti}} («أجازات أغسطس»)، واللي أغسطس نفسه عملها من حوالي ٢٠٠٠ سنة كفترة راحة بعد الحصاد. النهارده المدن الكبيرة زي ميلانو بتفضى تقريبًا، والمحلات بتقفل بيافطة {{Chiuso per ferie}} («قافل للأجازة»)، والكل على البحر أو الجبل.",
   "وعشان كده لو جيت ميلانو في أغسطس هتلاقيها مدينة أشباح. ولو عايز تخلّص ورق في مكتب حكومي في أغسطس… {{Pazienza!}}"
  ],
  lines: [["Ad agosto i negozi sono chiusi per ferie.", "في أغسطس المحلات قافلة للأجازة."], ["Il quindici agosto è Ferragosto.", "١٥ أغسطس هو عيد فيراجوستو."]],
  qs: [
   { q: "شهر luglio اسمه على اسم مين؟", o: ["يوليوس قيصر", "الإمبراطور أغسطس", "نيرون", "إله الشمس"], a: 0 },
   { q: "Ferragosto بيكون إمتى؟", o: ["١٥ أغسطس", "١ مايو", "٢٥ ديسمبر", "١ أغسطس"], a: 0 }
  ]
 }
});
