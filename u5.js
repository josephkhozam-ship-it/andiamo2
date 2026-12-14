C.unit({
 id: "u5", lvl: "A1", title: "In stazione", ar: "القطر وإعلانات المحطة (من كراستك)", gram: "g5",
 intro: "كل إعلانات المحطة اللي كتبتها في كراستك هنا. بعد الوحدة دي هتفهم الست اللي في الميكروفون في محطة لِكّو وهي بتقولك إن القطر اتلغى.",
 items: [...C.add([
  { id: "u5.treno", it: "treno", art: "il", pl: "treni", ar: "قطر", g: "tr", ex: "[Il treno] per Milano è in ritardo.", exAr: "القطر بتاع ميلانو متأخر." },
  { id: "u5.binario", it: "binario", art: "il", pl: "binari", ar: "رصيف (في المحطة)", g: "tr", ex: "Il treno parte dal [binario] quattro.", exAr: "القطر هيقوم من رصيف ٤." },
  { id: "u5.biglietto", it: "biglietto", art: "il", pl: "biglietti", ar: "تذكرة", g: "tr", ex: "Un [biglietto] per Milano, per favore.", exAr: "تذكرة لميلانو لو سمحت." },
  { id: "u5.andataritorno", it: "andata e ritorno", ar: "رايح جاي", ex: "Un biglietto di [andata e ritorno] per Como.", exAr: "تذكرة رايح جاي لكومو.", note: "رايح بس = {{solo andata}}." },
  { id: "u5.partenza", it: "partenza / arrivo", ar: "قيام / وصول", ex: "Guarda il tabellone delle [partenze].", exAr: "بص على لوحة القيام.", note: "على اللوحات: {{Partenze}} = القطارات اللي هتقوم، {{Arrivi}} = اللي جاية." },
  { id: "u5.fermata", it: "fermata", art: "la", pl: "fermate", ar: "محطة توقف (أتوبيس/قطر)", ex: "Scendo alla prossima [fermata].", exAr: "هنزل المحطة الجاية." },
  { id: "u5.carrozza", it: "carrozza", art: "la", pl: "carrozze", ar: "عربية القطر", ex: "Il treno è composto da sei [carrozze].", exAr: "القطر مكوّن من ست عربيات." },
  { id: "u5.cambiare", it: "cambiare treno", ar: "يغيّر القطر", ex: "Per Bergamo devi [cambiare treno] a Carnate.", exAr: "عشان برجامو لازم تغيّر القطر في كارناتي." },
  { id: "u5.sciopero", it: "sciopero", art: "lo", ar: "إضراب", g: "cause", ex: "Domani c'è [lo sciopero] dei treni. Che palle!", exAr: "بكرة فيه إضراب قطارات. يا ساتر!", artWhy: "بيبدأ بـ s + حرف ساكن ← lo", note: "الإضرابات في إيطاليا بتتعلن قبلها بأيام، وغالبًا يوم جمعة أو اتنين. يوه." },
  { id: "u5.guasto", it: "a causa di un guasto tecnico", ar: "بسبب عطل فني", g: "cause", ex: "Il treno è in ritardo [a causa di un guasto tecnico].", exAr: "القطر متأخر بسبب عطل فني." },
  { id: "u5.causasciopero", it: "a causa dello sciopero", ar: "بسبب الإضراب", g: "cause", ex: "Il treno è soppresso [a causa dello sciopero].", exAr: "القطر ملغي بسبب الإضراب." },
  { id: "u5.maltempo", it: "per maltempo", ar: "بسبب الجو الوحش", g: "cause", ex: "La linea è interrotta [per maltempo].", exAr: "الخط مقطوع بسبب الجو الوحش." },
  { id: "u5.precedente", it: "per il ritardo di un treno precedente", ar: "بسبب تأخير قطر قبله", g: "cause", ex: "Ritardo di 10 minuti [per il ritardo di un treno precedente].", exAr: "تأخير ١٠ دقايق بسبب تأخير قطر قبله." },
  { id: "u5.soppresso", it: "Il treno è soppresso", alt: ["Il treno è stato cancellato"], ar: "القطر ملغي", g: "ann", ex: "Attenzione: [il treno è soppresso].", exAr: "تنبيه: القطر ملغي.", note: "{{soppresso}} = {{cancellato}}. أول ما تسمعها: {{Ci mancava solo questa!}}" },
  { id: "u5.limitato", it: "È limitato a Monza", ar: "هيقف لحد مونزا بس", g: "ann", ex: "Il treno per Milano [è limitato a] Monza.", exAr: "القطر بتاع ميلانو هيقف لحد مونزا بس." },
  { id: "u5.origine", it: "Ha origine da...", ar: "هيبدأ من (محطة غير المعتادة)", g: "ann", ex: "Oggi il treno [ha origine da] Calolziocorte.", exAr: "النهارده القطر هيبدأ من كالولتسيوكورتي." },
  { id: "u5.sostitutivo", it: "È attivo un servizio sostitutivo con autobus", ar: "فيه أتوبيسات بديلة", g: "ann", ex: "[È attivo un servizio sostitutivo] con autobus.", exAr: "فيه خدمة بديلة بالأتوبيسات." },
  { id: "u5.disagio", it: "Ci scusiamo per il disagio", ar: "نعتذر عن الإزعاج", g: "ann", ex: "[Ci scusiamo per il disagio].", exAr: "نعتذر عن الإزعاج.", note: "آخر جملة في أي إعلان سيئ. هتسمعها كتير جدًا." },
  { id: "u5.proveniente", it: "Il treno proveniente da Milano", ar: "القطر الجاي من ميلانو", g: "ann", ex: "Il treno [proveniente da] Milano arriva al binario tre.", exAr: "القطر الجاي من ميلانو داخل على رصيف ٣." },
  { id: "u5.lineagialla", it: "Allontanarsi dalla linea gialla", ar: "ابعدوا عن الخط الأصفر", g: "ann", ex: "In arrivo al binario due. [Allontanarsi dalla linea gialla].", exAr: "قطر داخل على رصيف ٢. ابعدوا عن الخط الأصفر." },
  { id: "u5.anziche", it: "Partirà dal binario 4 anziché dal binario 2", ar: "هيقوم من رصيف ٤ بدل رصيف ٢", g: "ann", ex: "Il treno partirà dal binario 4 [anziché] dal binario 2.", exAr: "القطر هيقوم من رصيف ٤ بدل رصيف ٢.", note: "{{anziché}} = بدل. أخطر كلمة في المحطة: لو مسمعتهاش هتركب القطر الغلط." },
  { id: "u5.fermatutte", it: "Ferma in tutte le stazioni", ar: "بيقف في كل المحطات", g: "ann", ex: "Questo treno [ferma in tutte le stazioni].", exAr: "القطر ده بيقف في كل المحطات." },
  { id: "u5.fermaa", it: "Ferma a: Calolziocorte, Airuno...", ar: "بيقف في: ...", g: "ann", ex: "[Ferma a]: Calolziocorte, Airuno, Carnate, Monza.", exAr: "بيقف في: كالولتسيوكورتي، إيرونو، كارناتي، مونزا." },
  { id: "u5.ritardoprevisto", it: "Viaggia con un ritardo previsto di 15 minuti", ar: "متأخر حوالي ١٥ دقيقة (متوقع)", g: "ann", ex: "Il treno [viaggia con un ritardo previsto di] 15 minuti.", exAr: "القطر ماشي بتأخير متوقع ١٥ دقيقة." },
  { id: "u5.variare", it: "Il ritardo potrebbe variare", ar: "التأخير ممكن يتغير", g: "ann", ex: "[Il ritardo potrebbe variare].", exAr: "التأخير ممكن يتغير.", note: "ترجمتها الحقيقية: ممكن يزيد. دايمًا بيزيد." },
  { id: "u5.quantificabile", it: "Ritardo non ancora quantificabile", ar: "التأخير لسه مش معروف قد إيه", g: "ann", ex: "Il treno 2547: [ritardo non ancora quantificabile].", exAr: "قطر ٢٥٤٧: التأخير لسه مش معروف قد إيه.", note: "أسوأ جملة ممكن تسمعها. معناها: روّح." },
  { id: "u5.signoriviaggiatori", it: "Si avvisano i signori viaggiatori che...", ar: "نحيط السادة المسافرين علمًا بأن...", g: "ann", ex: "[Si avvisano i signori viaggiatori] che il treno è soppresso.", exAr: "نحيط السادة المسافرين علمًا بأن القطر ملغي.", note: "وفيه {{Si informano}} نفس المعنى. أول الإعلان: ركّز!" },
  { id: "u5.incustoditi", it: "Non lasciare i bagagli incustoditi", ar: "ماتسيبوش الشنط من غير رقابة", g: "ann", ex: "Si invitano i viaggiatori a [non lasciare i bagagli incustoditi].", exAr: "نرجو من المسافرين عدم ترك الشنط من غير رقابة." },
  { id: "u5.vietato", it: "È vietato fumare a bordo", ar: "ممنوع التدخين جوه", g: "ann", ex: "[È vietato] fumare a bordo del treno.", exAr: "ممنوع التدخين جوه القطر." },
  { id: "u5.chiusura", it: "Chiusura porte", ar: "الأبواب بتتقفل", g: "ann", ex: "Attenzione: [chiusura porte].", exAr: "انتباه: الأبواب بتتقفل." },
  { id: "u5.discesa", it: "Discesa a destra nel senso di marcia", ar: "النزول من اليمين في اتجاه السير", g: "ann", ex: "Prossima fermata: Monza. [Discesa a destra] nel senso di marcia.", exAr: "المحطة الجاية: مونزا. النزول من اليمين في اتجاه السير." }
 ], { node: "u5", kind: "w" }), "nb.cimancava", "nb.chicivuoifare", "nb.orario"],
 pills: [
  { at: 9, t: "a causa di / per", b: "عشان تقول «بسبب»: {{a causa di}} + الحاجة، أو {{per}} على طول: {{per maltempo}}. ولما تيجي قبل {{lo}} تتدمج: {{di + lo = dello}} ← {{a causa dello sciopero}}. احفظ الجملة كاملة دلوقتي." },
  { at: 20, t: "partirà = هيقوم", b: "الإعلانات بتستخدم المستقبل: {{partirà}} هيقوم، {{arriverà}} هيوصل. علامة المستقبل: آخر الفعل {{-rà}}. نفس اللي في {{Andrà tutto bene}}!" }
 ],
 story: {
  title: "Sciopero!",
  lines: [
   ["Venerdì mattina. Karim ha l'esame a Milano alle dieci.", "الجمعة الصبح. كريم عنده امتحان في ميلانو الساعة عشرة."],
   ["Alla stazione di Lecco c'è tanta gente. Troppa gente.", "في محطة لِكّو فيه ناس كتير. كتير قوي."],
   ["Una voce dice: «Si avvisano i signori viaggiatori che il treno per Milano è soppresso a causa dello sciopero.»", "صوت بيقول: «نحيط السادة المسافرين علمًا بأن قطر ميلانو ملغي بسبب الإضراب.»"],
   ["«Ci mancava solo questa!» dice Karim.", "«هو ده اللي كان ناقص!» كريم بيقول."],
   ["Un signore anziano scuote la testa: «Che ci vuoi fare? È venerdì.»", "راجل كبير بيهز راسه: «هتعمل إيه بقى؟ النهارده الجمعة.»"],
   ["La voce continua: «È attivo un servizio sostitutivo con autobus.»", "الصوت بيكمّل: «فيه خدمة بديلة بالأتوبيسات.»"],
   ["Karim corre fuori. Cento persone corrono con lui.", "كريم بيجري برّه. مية واحد بيجروا معاه."],
   ["Sull'autobus non c'è posto. Karim è in piedi, con la faccia nello zaino di un tedesco.", "في الأتوبيس مفيش مكان. كريم واقف، ووشّه في شنطة ضهر واحد ألماني."],
   ["Il telefono vibra. È Giulia: «Dove sei? L'esame inizia tra mezz'ora!»", "التليفون بيرن. دي جوليا: «انت فين؟ الامتحان هيبدأ كمان نص ساعة!»"],
   ["«Sono sull'autobus... ritardo non ancora quantificabile.»", "«أنا في الأتوبيس… التأخير لسه مش معروف قد إيه.»"],
   ["Giulia ride: «Bravo! Parli già come Trenord!»", "جوليا بتضحك: «برافو! بقيت بتتكلم زي ترينورد!»"],
   ["Karim arriva alle dieci e due minuti. Il professore? In ritardo anche lui: c'è lo sciopero.", "كريم بيوصل الساعة عشرة ودقيقتين. البروفيسور؟ متأخر هو كمان: فيه إضراب."]
  ],
  qs: [
   { q: "Perché il treno è soppresso?", o: ["A causa dello sciopero", "Per maltempo", "A causa di un guasto tecnico", "Per il ritardo di un treno precedente"], a: 0 },
   { q: "Come va a Milano Karim?", o: ["Con l'autobus sostitutivo", "A piedi", "In macchina con Giulia", "Con un altro treno"], a: 0 },
   { q: "A che ora arriva Karim?", o: ["Alle dieci e due minuti", "Alle nove e mezza", "Alle undici", "A mezzogiorno"], a: 0 },
   { q: "الراجل الكبير قال «Che ci vuoi fare?» يعني إيه؟", o: ["هتعمل إيه بقى (أمر واقع)", "عايز تعمل إيه النهارده؟", "إيه اللي حصل؟", "ماتقلقش"], a: 0 },
   { q: "ليه كريم لحق الامتحان في الآخر؟", o: ["البروفيسور كمان اتأخر بسبب الإضراب", "القطر رجع اشتغل", "جوليا وصّلته بالعربية", "الامتحان اتأجل لبكرة"], a: 0 }
  ]
 },
 culture: {
  title: "أول سكة حديد في إيطاليا… وإضرابات «بمواعيد»",
  body: [
   "أول خط سكة حديد في إيطاليا اتفتح سنة **1839** بين **نابولي وبورتيتشي**، في مملكة الصقليتين، وكان طوله حوالي ٧ كيلو بس. يعني القطر في إيطاليا أقدم من إيطاليا نفسها!",
   "النهارده فيه **Frecciarossa** («السهم الأحمر») اللي بيروح من ميلانو لروما في حوالي ٣ ساعات، وفيه **Trenord** للقطارات الإقليمية في لومبارديا (زي قطر لِكّو–ميلانو).",
   "والإضراب ({{sciopero}}) في إيطاليا ليه قواعد: لازم يتعلن قبلها، وفي القطارات الإقليمية فيه **«ساعات مضمونة»** ({{fasce di garanzia}}) في أيام الشغل، عادة **من ٦ لـ٩ الصبح ومن ٦ لـ٩ بالليل**، عشان اللي رايح شغله يلحق. يعني لو فيه إضراب: اطلع بدري!"
  ],
  lines: [["Domani c'è sciopero: parti presto!", "بكرة فيه إضراب: اطلع بدري!"], ["Il Frecciarossa va da Milano a Roma in circa tre ore.", "الفريتشاروسا بيروح من ميلانو لروما في حوالي ٣ ساعات."]],
  qs: [
   { q: "أول سكة حديد في إيطاليا كانت فين؟", o: ["نابولي–بورتيتشي", "ميلانو–مونزا", "روما–فلورنسا", "تورينو–جنوة"], a: 0 },
   { q: "fasce di garanzia يعني إيه؟", o: ["ساعات مضمونة فيها قطارات وقت الإضراب", "تذاكر مخفّضة", "عربيات درجة أولى", "غرامة على التأخير"], a: 0 }
  ]
 }
});
