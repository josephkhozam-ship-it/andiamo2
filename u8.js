C.unit({
 id: "u8", lvl: "A1", title: "Al Poli", ar: "الجامعة: محاضرات، امتحانات، ورسالة", gram: "g8",
 intro: "لغة البوليتكنيكو اليومية: الامتحانات الشفوي، الـ«٣٠ مع مرتبة الشرف»، والسيستم اللي محدش فاهمه. وحوار الطلبة اللي في كراستك جزء من الوحدة.",
 items: [...C.add([
  { id: "u8.lezione", it: "lezione", art: "la", pl: "lezioni", ar: "محاضرة / درس", g: "uni", ex: "La [lezione] inizia alle nove e un quarto.", exAr: "المحاضرة بتبدأ تسعة وربع." },
  { id: "u8.aula", it: "aula", art: "l'", pl: "aule", ar: "قاعة / مدرّج", g: "uni", ex: "In che [aula] è l'esame?", exAr: "الامتحان في أنهي قاعة؟" },
  { id: "u8.corso", it: "corso", art: "il", pl: "corsi", ar: "مادة / كورس / دفعة", g: "uni", ex: "Il [corso] di Tecnologia è il più difficile.", exAr: "مادة التكنولوجيا أصعب مادة.", note: "{{corso}} = مادة، و{{compagno di corso}} = زميل في الدفعة. و{{metà corso}} = نص الدفعة." },
  { id: "u8.esame", it: "esame", art: "l'", pl: "esami", ar: "امتحان", g: "exam", ex: "Ho tre [esami] in due settimane.", exAr: "عندي تلات امتحانات في أسبوعين." },
  { id: "u8.orale", it: "l'orale / lo scritto", ar: "الشفوي / التحريري", g: "exam", ex: "[L'orale] è il giorno dopo lo scritto.", exAr: "الشفوي تاني يوم التحريري.", note: "في إيطاليا الشفوي مهم جدًا، وفيه مواد كلها شفوي." },
  { id: "u8.appello", it: "appello", art: "l'", ar: "دور الامتحان (موعد)", g: "exam", ex: "Se non passo, provo all'[appello] di luglio.", exAr: "لو ماعدّيتش، هجرّب في دور يوليو.", note: "كل مادة ليها كذا {{appello}} في السنة، وتقدر تختار تدخل أنهي واحد." },
  { id: "u8.sessione", it: "sessione d'esami", art: "la", ar: "فترة الامتحانات", g: "exam", ex: "Durante la [sessione] non esco mai.", exAr: "في فترة الامتحانات مابخرجش خالص." },
  { id: "u8.passare", it: "passare / superare un esame", ar: "يعدّي امتحان", g: "exam", ex: "Ho [superato] l'esame di Strutture!", exAr: "عدّيت امتحان الإنشاءات!", note: "{{passare}} أعمّ، {{superare}} أرسمي شوية." },
  { id: "u8.bocciare", it: "essere bocciato", ar: "يسقط (في امتحان)", g: "exam", ex: "Marco è stato [bocciato] di nuovo.", exAr: "ماركو سقط تاني.", note: "الطلبة بيقولوا كمان {{mi hanno segato}} (عامية)." },
  { id: "u8.voto", it: "voto", art: "il", pl: "voti", ar: "درجة", g: "exam", ex: "Che [voto] hai preso? — Ventotto.", exAr: "خدت كام؟ — تمانية وعشرين." },
  { id: "u8.lode", it: "trenta e lode", ar: "٣٠ مع مرتبة الشرف (الدرجة النهائية)", g: "exam", ex: "Ha preso [trenta e lode] all'orale!", exAr: "خد ٣٠ مع مرتبة الشرف في الشفوي!", note: "الدرجات من ٣٠، والنجاح من ١٨. {{lode}} = تقدير زيادة عن الـ٣٠." },
  { id: "u8.ricevimento", it: "ricevimento", art: "il", ar: "ساعات مكتب البروفيسور", g: "uni", ex: "Il [ricevimento] del professore è il martedì.", exAr: "ساعات مكتب البروفيسور يوم التلات." },
  { id: "u8.revisione", it: "revisione", art: "la", ar: "مراجعة المشروع (ديسك كريتيك)", g: "uni", ex: "Domani ho la [revisione] del progetto.", exAr: "بكرة عندي مراجعة المشروع." },
  { id: "u8.consegna", it: "consegna", art: "la", ar: "تسليم", g: "uni", ex: "La [consegna] è venerdì a mezzanotte.", exAr: "التسليم الجمعة الساعة ١٢ بالليل." },
  { id: "u8.tesi", it: "tesi", art: "la", pl: "tesi", ar: "رسالة / مشروع تخرج", g: "uni", ex: "Sto cercando un argomento per la [tesi].", exAr: "بدوّر على موضوع للرسالة.", note: "مابتتغيرش في الجمع: {{le tesi}}." },
  { id: "u8.relatore", it: "relatore", art: "il", ar: "المشرف على الرسالة", g: "uni", ex: "Il mio [relatore] risponde alle email dopo tre settimane.", exAr: "المشرف بتاعي بيرد على الإيميلات بعد تلات أسابيع." },
  { id: "u8.laurearsi", it: "laurearsi", ar: "يتخرّج", g: "uni", ex: "Mi [laureo] a dicembre, speriamo!", exAr: "هتخرج في ديسمبر، يا رب!", note: "{{la laurea magistrale}} = الماجستير. {{laureato}} = خريج." },
  { id: "u8.crediti", it: "crediti (CFU)", art: "i", ar: "ساعات معتمدة", g: "uni", ex: "Questo esame vale otto [crediti].", exAr: "المادة دي بتمانية كريدت." },
  { id: "u8.iscriversi", it: "iscriversi all'esame", ar: "يسجّل في الامتحان", g: "exam", ex: "Ricordati di [iscriverti all'esame] entro lunedì!", exAr: "افتكر تسجّل في الامتحان قبل الاتنين!", note: "لو ماسجلتش أونلاين، مش هتدخل. الغلطة الكلاسيكية." },
  { id: "u8.segreteria", it: "segreteria", art: "la", ar: "شؤون الطلبة", g: "uni", ex: "La [segreteria] è aperta solo la mattina.", exAr: "شؤون الطلبة فاتحة الصبح بس." },
  { id: "u8.mensa", it: "mensa", art: "la", ar: "كافيتريا الجامعة (الأكل)", g: "uni", ex: "Pranziamo in [mensa]? Costa poco.", exAr: "نتغدى في الكافيتريا؟ رخيصة." },
  { id: "u8.biblioteca", it: "biblioteca", art: "la", ar: "مكتبة", g: "uni", ex: "Studio in [biblioteca] fino alle otto.", exAr: "بذاكر في المكتبة لحد تمانية.", note: "فخ: {{libreria}} = محل كتب أو مكتبة رفوف، مش library!" },
  { id: "u8.slide", it: "le slide del corso", ar: "سلايدات المادة", g: "uni", ex: "Il prof carica [le slide] su WeBeep.", exAr: "البروفيسور بيرفع السلايدات على WeBeep.", note: "الإيطاليين بيقولوا {{le slide}} من غير s في الجمع." },
  { id: "u8.ripassare", it: "ripassare", ar: "يراجع (مذاكرة)", g: "study", ex: "Stasera devo [ripassare] tutto il programma.", exAr: "النهارده بالليل لازم أراجع المنهج كله." },
  { id: "u8.studiaremem", it: "studiare a memoria", ar: "يحفظ صم", g: "study", ex: "Non [studiare a memoria], cerca di capire.", exAr: "ماتحفظش صم، حاول تفهم." },
  { id: "u8.inritardoconsegna", it: "Sono indietro con...", ar: "أنا متأخر في...", g: "study", ex: "[Sono indietro con] il progetto di due settimane.", exAr: "أنا متأخر في المشروع أسبوعين." },
  { id: "u8.chiedere", it: "Posso fare una domanda?", ar: "ممكن أسأل سؤال؟", ex: "Professore, [posso fare una domanda]?", exAr: "يا بروفيسور، ممكن أسأل سؤال؟", note: "سؤال = {{domanda}}. و«طلب رسمي» برضه {{domanda}}: {{fare domanda di stage}} = يقدّم على تدريب." },
  { id: "u8.stage", it: "fare domanda per uno stage", ar: "يقدّم على تدريب (انترنشيب)", ex: "Ho [fatto domanda per uno stage] a Copenaghen.", exAr: "قدّمت على انترنشيب في كوبنهاجن.", note: "{{stage}} أو {{tirocinio}} = تدريب. اتنطق «سْتاج» زي الفرنساوي." }
 ], { node: "u8", kind: "w" }), "nb.cheha", "nb.miperso", "nb.appunti", "nb.qualiappunti", "nb.macche", "nb.seifuori", "nb.bocciato", "nb.inbocca", "nb.crepi", "nb.sei_mito"],
 pills: [
  { t: "في + المكان", b: "{{in aula}}، {{in biblioteca}}، {{in mensa}}: أماكن كتير بتاخد {{in}} من غير أداة. بس {{all'università}}، {{al Politecnico}} بتاخد {{a}} + أداة. الصورة الكاملة في G8 (الحروف)." },
  { t: "ho preso = خدت", b: "{{Che voto hai preso?}} = خدت كام؟ ده الماضي ({{passato prossimo}}): {{ho}} + الفعل متحوّل. احفظ دلوقتي {{ho preso, ho fatto, ho superato}} وهتفهم القاعدة في G10." }
 ],
 story: {
  title: "L'orale",
  lines: [
   ["Martedì, ore nove. Davanti all'aula 3.1 ci sono quaranta studenti pallidi.", "التلات، الساعة تسعة. قدام قاعة ٣٫١ فيه أربعين طالب وشّهم أصفر."],
   ["Karim ripassa le slide sul telefono. Giulia ripassa a voce alta.", "كريم بيراجع السلايدات على التليفون. جوليا بتراجع بصوت عالي."],
   ["Marco arriva con un cornetto: «Tranquilli, il prof è buono all'orale.»", "ماركو جاي ومعاه كرواسون: «اهدوا، البروفيسور طيب في الشفوي.»"],
   ["Una ragazza esce dall'aula. Piange. «Diciotto.»", "بنت خارجة من القاعة. بتعيط. «تمنتاشر.»"],
   ["Marco smette di mangiare il cornetto.", "ماركو بيبطّل ياكل الكرواسون."],
   ["«Karim Hassan!» Il professore lo guarda: «Mi parli delle fondazioni su pali.»", "«كريم حسن!» البروفيسور بيبصله: «كلمني عن الأساسات على خوازيق.»"],
   ["Karim respira. Pensa in arabo, traduce in inglese e parla in italiano.", "كريم بياخد نفسه. بيفكر بالعربي، بيترجم للإنجليزي وبيتكلم إيطالي."],
   ["Dopo venti minuti il professore scrive qualcosa sul libretto.", "بعد عشرين دقيقة البروفيسور بيكتب حاجة في الكارنيه."],
   ["«Ventisette. Il suo italiano migliora, complimenti.»", "«سبعة وعشرين. الإيطالي بتاعك بيتحسن، مبروك.»"],
   ["Fuori Giulia lo abbraccia. Marco è già dentro... e non esce più.", "برّه جوليا بتحضنه. ماركو دخل خلاص… ومابيخرجش."],
   ["Dopo un'ora Marco esce sorridendo: «Trenta e lode!» Nessuno ci può credere.", "بعد ساعة ماركو خارج مبتسم: «تلاتين مع مرتبة الشرف!» محدش مصدّق."]
  ],
  qs: [
   { q: "Quanti studenti ci sono davanti all'aula?", o: ["Quaranta", "Quattordici", "Quattro", "Cento"], a: 0 },
   { q: "Di che cosa parla Karim all'orale?", o: ["Delle fondazioni su pali", "Della facciata", "Del Bosco Verticale", "Dei mattoni"], a: 0 },
   { q: "Che voto prende Karim?", o: ["Ventisette", "Diciotto", "Trenta e lode", "Ventuno"], a: 0 },
   { q: "البنت اللي خرجت بتعيط خدت كام؟", o: ["١٨ (أقل درجة نجاح)", "صفر", "٣٠", "٢٧"], a: 0 },
   { q: "إيه المفاجأة في الآخر؟", o: ["ماركو خد ٣٠ مع مرتبة الشرف", "كريم سقط", "البروفيسور مشي", "جوليا اتأخرت"], a: 0 }
  ]
 },
 culture: {
  title: "البوليتكنيكو: ١٦٠ سنة ومعماريين خدوا بريتزكر",
  body: [
   "**Politecnico di Milano** اتأسس سنة **1863** على إيد **فرانشيسكو بريوسكي**، بعد الوحدة الإيطالية بسنتين، عشان إيطاليا الجديدة كانت محتاجة مهندسين لسكك الحديد والمصانع.",
   "من خريجينه معماريين خدوا **جايزة بريتزكر** (نوبل العمارة): **ألدو روسي** (1990) و**رينزو بيانو** (1998). وكمان **جيو بونتي** صاحب برج بيريللي اتخرج منه.",
   "وفرع **لِكّو** ({{Polo territoriale di Lecco}}) جزء من البوليتكنيكو، وكتير من المواد هناك بتتدرس بالإنجليزي، وعشان كده فيه طلبة من كل حتة في العالم — زي كريم."
  ],
  lines: [["Il Politecnico di Milano è stato fondato nel 1863.", "البوليتكنيكو في ميلانو اتأسس سنة ١٨٦٣."], ["Renzo Piano si è laureato al Politecnico.", "رينزو بيانو اتخرج من البوليتكنيكو."]],
  qs: [
   { q: "البوليتكنيكو اتأسس سنة كام؟", o: ["1863", "1961", "1901", "1813"], a: 0 },
   { q: "مين من خريجين البوليتكنيكو خد بريتزكر؟", o: ["رينزو بيانو", "زها حديد", "نورمان فوستر", "بيارك إنجلز"], a: 0 }
  ]
 }
});
