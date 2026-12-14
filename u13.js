C.unit({
 id: "u13", lvl: "A2", free: 1, title: "Scusa il ritardo!", ar: "الشارع والمواصلات والتأخير",
 intro: "زحمة، أتوبيس فاتك، قطر اتلغى، وصاحبك مستنيك. الكلام ده هتحتاجه كل أسبوع تقريبًا.",
 pills: [
  { t: "Non sono riuscito a… = ما عرفتش / ما لحقتش", b: "{{riuscire a}} = ينجح إنه يعمل حاجة. {{Non sono riuscito ad arrivare in tempo}} = ما لحقتش أوصل في معادي. وفي المضارع: {{non riesco a dormire}} = مش عارف أنام." },
  { t: "Sto arrivando = أنا جاي في السكة", b: "{{stare}} + {{-ando/-endo}} = بيحصل دلوقتي: {{sto arrivando}}، {{sto uscendo}}، {{sto mangiando}}. أشهر رسالة واتساب في إيطاليا." }
 ],
 items: [...C.add([
  { id: "u13.traffico", it: "C'era un traffico pazzesco", ar: "الزحمة كانت فظيعة", g: "late", ex: "[C'era un traffico pazzesco] sulla statale.", exAr: "الزحمة كانت فظيعة على الطريق السريع." },
  { id: "u13.nonriuscito", it: "Non sono riuscito ad arrivare in tempo", ar: "ما لحقتش أوصل في معادي", g: "late", ex: "Scusa, [non sono riuscito ad arrivare in tempo].", exAr: "معلش، ما لحقتش أوصل في معادي." },
  { id: "u13.persoautobus", it: "Ho perso l'autobus", ar: "الأتوبيس فاتني", g: "late", ex: "[Ho perso l'autobus] per trenta secondi!", exAr: "الأتوبيس فاتني بتلاتين ثانية!", note: "{{perdere}} = يضيّع / يفوّته. {{ho perso il treno}}، وكمان {{ho perso le chiavi}} = ضيّعت المفاتيح." },
  { id: "u13.starrivando", it: "Sto arrivando!", ar: "أنا جاي في السكة!", g: "late", ex: "[Sto arrivando]! Cinque minuti.", exAr: "أنا جاي في السكة! خمس دقايق." },
  { id: "u13.cinqueminuti", it: "Sono lì tra cinque minuti", ar: "هكون عندك كمان خمس دقايق", g: "late", ex: "Tranquillo, [sono lì tra cinque minuti].", exAr: "اهدى، هكون عندك كمان خمس دقايق.", note: "{{tra}} مع الوقت = «كمان / بعد»: {{tra un'ora}} = كمان ساعة." },
  { id: "u13.inritardo", it: "Sono in ritardo di dieci minuti", ar: "متأخر عشر دقايق", g: "late", ex: "Avvisa il prof: [sono in ritardo di dieci minuti].", exAr: "قول للبروفيسور: أنا متأخر عشر دقايق." },
  { id: "u13.aspettami", it: "Aspettami!", ar: "استناني!", g: "late", ex: "[Aspettami]! Arrivo di corsa.", exAr: "استناني! جاي جري." },
  { id: "u13.ingorgo", it: "Siamo bloccati nel traffico", ar: "احنا واقفين في الزحمة", g: "late", ex: "[Siamo bloccati nel traffico] da mezz'ora.", exAr: "احنا واقفين في الزحمة من نص ساعة." },
  { id: "u13.fermata", it: "la fermata", ar: "المحطة (أتوبيس)", g: "bus", ex: "Scendo alla prossima [fermata].", exAr: "هنزل المحطة الجاية.", note: "{{fermata}} للأتوبيس والمترو، {{stazione}} للقطر." },
  { id: "u13.scendo", it: "Scendo qui, grazie", ar: "هنزل هنا، شكرًا", g: "bus", ex: "[Scendo qui, grazie]!", exAr: "هنزل هنا، شكرًا!" },
  { id: "u13.passa", it: "Ogni quanto passa?", ar: "بيعدّي كل قد إيه؟", g: "bus", ex: "Il 3 per il Politecnico, [ogni quanto passa]?", exAr: "أتوبيس ٣ للبوليتكنيكو، بيعدّي كل قد إيه؟" },
  { id: "u13.convalidare", it: "convalidare il biglietto", ar: "يختم التذكرة", g: "bus", ex: "Ricordati di [convalidare il biglietto], sennò è multa.", exAr: "افتكر تختم التذكرة، وإلا غرامة." },
  { id: "u13.multa", it: "Ho preso una multa", ar: "خدت مخالفة", g: "bus", ex: "[Ho preso una multa] di 50 euro sul treno.", exAr: "خدت مخالفة ٥٠ يورو في القطر." },
  { id: "u13.controllore", it: "il controllore", ar: "الكمساري (اللي بيشيك على التذاكر)", g: "bus", ex: "È salito [il controllore] e io non avevo il biglietto.", exAr: "الكمساري طلع وأنا ما كانش معايا تذكرة." },
  { id: "u13.abbonamento", it: "l'abbonamento mensile", ar: "الاشتراك الشهري", g: "bus", ex: "Con [l'abbonamento mensile] risparmio un sacco.", exAr: "بالاشتراك الشهري بوفّر كتير." },
  { id: "u13.pieno", it: "Era pieno come un uovo", ar: "كان مليان على الآخر", g: "bus", ex: "Il treno delle otto [era pieno come un uovo].", exAr: "قطر تمانية كان مليان على الآخر.", note: "حرفيًا «مليان زي البيضة». كلام شارع جدًا." },
  { id: "u13.sciopero", it: "C'è sciopero dei mezzi", ar: "فيه إضراب مواصلات", g: "bus", ex: "Venerdì [c'è sciopero dei mezzi], vado a piedi.", exAr: "الجمعة فيه إضراب مواصلات، هروح مشي.", note: "{{i mezzi}} = المواصلات العامة (اختصار {{mezzi pubblici}})." },
  { id: "u13.apiedi", it: "a piedi / in bici", ar: "مشي / بالعجلة", g: "move", ex: "Vado all'università [a piedi], sono dieci minuti.", exAr: "بروح الجامعة مشي، عشر دقايق." },
  { id: "u13.passaggio", it: "Mi dai un passaggio?", ar: "توصّلني في سكتك؟", g: "move", ex: "Vai verso il centro? [Mi dai un passaggio]?", exAr: "رايح ناحية وسط البلد؟ توصّلني?" },
  { id: "u13.sbagliato", it: "Ho sbagliato strada", ar: "غلطت في السكة", g: "move", ex: "Scusa, [ho sbagliato strada], arrivo.", exAr: "معلش، غلطت في السكة، جاي." },
  { id: "u13.mipersi", it: "Mi sono perso", ar: "تُهت", g: "move", ex: "Il centro di Milano è un labirinto: [mi sono perso].", exAr: "وسط ميلانو متاهة: تُهت." },
  { id: "u13.girare", it: "Gira a sinistra al semaforo", ar: "لف شمال عند الإشارة", g: "move", ex: "[Gira a sinistra al semaforo], poi sempre dritto.", exAr: "لف شمال عند الإشارة، وبعدين على طول." },
  { id: "u13.strisce", it: "le strisce pedonali", ar: "مكان عبور المشاة (الزيبرا)", g: "move", ex: "Attraversa sulle [strisce pedonali]!", exAr: "اعدي من عند الزيبرا!", note: "في إيطاليا العربيات بتقف فعلًا للمشاة على الزيبرا. اتعوّد." },
  { id: "u13.parcheggio", it: "Non trovo parcheggio", ar: "مش لاقي ركنة", g: "move", ex: "Giro da venti minuti e [non trovo parcheggio].", exAr: "بلف من عشرين دقيقة ومش لاقي ركنة." },
  { id: "u13.puntuale", it: "Sei sempre puntuale", ar: "انت دايمًا في معادك", g: "late", ex: "Bravo, [sei sempre puntuale]!", exAr: "برافو، انت دايمًا في معادك!" },
  { id: "u13.allultimo", it: "all'ultimo momento", ar: "في آخر لحظة", g: "late", ex: "Ha cancellato tutto [all'ultimo momento].", exAr: "لغى كل حاجة في آخر لحظة." },
  { id: "u13.rimandare", it: "Possiamo rimandare?", ar: "ممكن نأجّل؟", g: "late", ex: "Oggi non ce la faccio. [Possiamo rimandare] a domani?", exAr: "النهارده مش هلحق. ممكن نأجّل لبكرة?" },
  { id: "u13.vediamoci", it: "Vediamoci davanti alla stazione", ar: "نتقابل قدام المحطة", g: "move", ex: "[Vediamoci davanti alla stazione] alle sette.", exAr: "نتقابل قدام المحطة الساعة سبعة." }
 ], { node: "u13" })],
 story: {
  title: "Il messaggio delle 18:58",
  lines: [
   ["Giulia, ore 18:45: «Dove sei? Siamo tutti davanti al cinema.»", "جوليا، الساعة ٦:٤٥: «انت فين؟ احنا كلنا قدام السينما.»"],
   ["Karim, ore 18:46: «Sto arrivando!» (Karim è ancora a casa.)", "كريم، ٦:٤٦: «أنا جاي في السكة!» (كريم لسه في البيت.)"],
   ["Karim, ore 18:52: «Ho perso l'autobus per trenta secondi.»", "كريم، ٦:٥٢: «الأتوبيس فاتني بتلاتين ثانية.»"],
   ["Karim, ore 18:58: «Il prossimo è pieno come un uovo. E c'è un traffico pazzesco.»", "كريم، ٦:٥٨: «اللي بعده مليان على الآخر. وفيه زحمة فظيعة.»"],
   ["Giulia: «Il film comincia alle sette. Dai!»", "جوليا: «الفيلم بيبدأ سبعة. يلا بقى!»"],
   ["Karim scende una fermata prima e corre. Ovviamente sbaglia strada.", "كريم نزل قبل المحطة بمحطة وجري. وطبعًا غلط في السكة."],
   ["Ore 19:20: «Scusa il ritardo! Mi sono perso.»", "٧:٢٠: «آسف على التأخير! تُهت.»"],
   ["Giulia ride: «Tranquillo. Anche il film è in ritardo: problemi tecnici!»", "جوليا بتضحك: «اهدى. الفيلم كمان متأخر: مشاكل فنية!»"]
  ],
  qs: [
   { q: "لما كريم كتب «Sto arrivando» كان فين؟", o: ["لسه في البيت", "في الأتوبيس", "قدام السينما", "في المحطة"], a: 0 },
   { q: "«pieno come un uovo» يعني:", o: ["مليان على الآخر", "فاضي", "متأخر", "مكسور"], a: 0 },
   { q: "إيه المفاجأة في الآخر؟", o: ["الفيلم نفسه اتأخر", "جوليا مشيت", "السينما كانت مقفولة", "كريم وصل بدري"], a: 0 }
  ]
 }
});
