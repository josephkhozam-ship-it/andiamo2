C.unit({
 id: "u15", lvl: "A2", free: 1, title: "Dal medico", ar: "الدكتور والصيدلية والصحة النفسية",
 intro: "الكلام اللي محتاجه لما تتعب: تحجز ميعاد، توصف اللي عندك، تتكلم مع الصيدلي، وتطلب دعم نفسي من الجامعة لو احتجت. الكلام ده المفروض يكون جاهز في دماغك قبل ما تحتاجه.",
 pills: [
  { t: "Mi fa male… / Mi fanno male…", b: "{{Mi fa male la schiena}} (ضهري بيوجعني). حاجة واحدة {{fa}}، أكتر {{fanno}}: {{mi fanno male i piedi}}. وبطريقة تانية: {{ho mal di}} + المكان: {{ho mal di gola}}." },
  { t: "Da quando? = من إمتى؟", b: "{{Da tre giorni}} = من ٣ أيام. الدكتور هيسألك دايمًا: {{Da quanto tempo?}} والإيطالي بيستخدم المضارع: {{ho la febbre da ieri}} = عندي سخونية من امبارح." }
 ],
 items: [...C.add([
  { id: "u15.appuntamento", it: "Vorrei prendere un appuntamento", ar: "عايز آخد ميعاد", g: "doc", ex: "Buongiorno, [vorrei prendere un appuntamento] con il medico.", exAr: "صباح الخير، عايز آخد ميعاد مع الدكتور." },
  { id: "u15.medicobase", it: "il medico di base", ar: "دكتور العيلة / الممارس العام", g: "doc", ex: "Prima devi andare dal [medico di base].", exAr: "الأول لازم تروح لدكتور العيلة.", note: "في إيطاليا كل واحد مسجّل عند {{medico di base}}، وهو اللي بيحوّلك للأخصائي." },
  { id: "u15.prontosoccorso", it: "il pronto soccorso", ar: "الطوارئ", g: "doc", ex: "Si è fatto male, portiamolo al [pronto soccorso].", exAr: "اتعوّر، يلا نوديه الطوارئ.", note: "رقم الطوارئ في أوروبا كلها {{112}}." },
  { id: "u15.nonsentobene", it: "Non mi sento bene", ar: "مش حاسس إني كويس", g: "symp", ex: "[Non mi sento bene], torno a casa.", exAr: "مش حاسس إني كويس، هروّح." },
  { id: "u15.febbre", it: "Ho la febbre", ar: "عندي سخونية", g: "symp", ex: "[Ho la febbre] da ieri sera.", exAr: "عندي سخونية من امبارح بالليل." },
  { id: "u15.malgola", it: "Ho mal di gola", ar: "زوري بيوجعني", g: "symp", ex: "[Ho mal di gola] e un po' di tosse.", exAr: "زوري بيوجعني وعندي كحة خفيفة." },
  { id: "u15.raffreddore", it: "Ho il raffreddore", ar: "عندي برد", g: "symp", ex: "[Ho il raffreddore], non ti avvicinare.", exAr: "عندي برد، ما تقربش." },
  { id: "u15.schiena", it: "Mi fa male la schiena", ar: "ضهري بيوجعني", g: "symp", ex: "Troppe ore al computer: [mi fa male la schiena].", exAr: "ساعات كتير على الكمبيوتر: ضهري بيوجعني." },
  { id: "u15.dolore", it: "Ho un dolore qui", ar: "عندي وجع هنا", g: "symp", ex: "Dottore, [ho un dolore qui], sotto le costole.", exAr: "يا دكتور، عندي وجع هنا، تحت الضلوع." },
  { id: "u15.giramento", it: "Mi gira la testa", ar: "دايخ", g: "symp", ex: "Mi devo sedere, [mi gira la testa].", exAr: "لازم أقعد، أنا دايخ." },
  { id: "u15.allergico", it: "Sono allergico a…", ar: "عندي حساسية من…", g: "doc", ex: "[Sono allergico alla] penicillina.", exAr: "عندي حساسية من البنسلين." },
  { id: "u15.ricetta", it: "Mi serve la ricetta", ar: "محتاج روشتة", g: "pharm", ex: "Per questo antibiotico [mi serve la ricetta].", exAr: "للمضاد الحيوي ده محتاج روشتة." },
  { id: "u15.senzaricetta", it: "senza ricetta", ar: "من غير روشتة", g: "pharm", ex: "C'è qualcosa [senza ricetta] per il mal di testa?", exAr: "فيه حاجة من غير روشتة للصداع?" },
  { id: "u15.farmacia", it: "la farmacia di turno", ar: "الصيدلية النبطشية", g: "pharm", ex: "È domenica: cerca [la farmacia di turno].", exAr: "النهارده حد: دوّر على الصيدلية النبطشية.", note: "الصيدليات بتتناوب، والليستة بتبقى متعلّقة على باب أي صيدلية." },
  { id: "u15.volteagiorno", it: "Tre volte al giorno, dopo i pasti", ar: "تلات مرات في اليوم، بعد الأكل", g: "pharm", ex: "Prenda queste pastiglie [tre volte al giorno, dopo i pasti].", exAr: "خد البرشام ده تلات مرات في اليوم، بعد الأكل." },
  { id: "u15.tesserasanitaria", it: "la tessera sanitaria", ar: "كارت التأمين الصحي", g: "doc", ex: "Ha [la tessera sanitaria]?", exAr: "معاك كارت التأمين الصحي?" },
  { id: "u15.certificato", it: "il certificato medico", ar: "الشهادة الطبية", g: "doc", ex: "Per giustificare l'assenza serve [il certificato medico].", exAr: "عشان تبرر الغياب محتاج شهادة طبية." },
  { id: "u15.visita", it: "fare una visita di controllo", ar: "يعمل كشف متابعة", g: "doc", ex: "Torni tra un mese per [fare una visita di controllo].", exAr: "ارجع بعد شهر عشان تعمل كشف متابعة." },
  { id: "u15.analisi", it: "le analisi del sangue", ar: "تحليل الدم", g: "doc", ex: "Domani mattina faccio [le analisi del sangue], a digiuno.", exAr: "بكرة الصبح هعمل تحليل دم، صايم." },
  { id: "u15.supporto", it: "il servizio di supporto psicologico", ar: "خدمة الدعم النفسي", g: "mind", ex: "L'università offre [il servizio di supporto psicologico] gratis.", exAr: "الجامعة بتقدّم خدمة الدعم النفسي ببلاش." },
  { id: "u15.parlarecon", it: "Vorrei parlare con qualcuno", ar: "عايز أتكلم مع حد", g: "mind", ex: "Ultimamente sto male. [Vorrei parlare con qualcuno].", exAr: "الفترة دي مش كويس. عايز أتكلم مع حد." },
  { id: "u15.giuperiodo", it: "Mi sento un po' giù ultimamente", ar: "حاسس إني مضايق الفترة دي", g: "mind", ex: "[Mi sento un po' giù ultimamente], vorrei un colloquio.", exAr: "حاسس إني مضايق الفترة دي، عايز جلسة." },
  { id: "u15.colloquio", it: "prenotare un colloquio", ar: "يحجز جلسة / مقابلة", g: "mind", ex: "Come posso [prenotare un colloquio] con lo psicologo?", exAr: "إزاي أحجز جلسة مع الأخصائي النفسي?", note: "{{colloquio}} = جلسة كلام، وكمان إنترفيو شغل ({{colloquio di lavoro}})." },
  { id: "u15.riservato", it: "È tutto riservato", ar: "كل حاجة سرية", g: "mind", ex: "Tranquillo, [è tutto riservato].", exAr: "اطمن، كل حاجة سرية." },
  { id: "u15.dormomale", it: "Non riesco a dormire", ar: "مش عارف أنام", g: "mind", ex: "Da settimane [non riesco a dormire] bene.", exAr: "بقالي أسابيع مش عارف أنام كويس." },
  { id: "u15.guarisci", it: "Guarisci presto!", ar: "ألف سلامة!", g: "doc", ex: "Mi dispiace che stai male. [Guarisci presto]!", exAr: "آسف إنك تعبان. ألف سلامة!" },
  { id: "u15.riguardati", it: "Riguardati!", ar: "خد بالك من نفسك!", g: "doc", ex: "Fa freddo, [riguardati]!", exAr: "الجو برد، خد بالك من نفسك!" },
  { id: "u15.assicurazione", it: "l'assicurazione sanitaria", ar: "التأمين الصحي", g: "doc", ex: "Gli studenti stranieri devono avere [l'assicurazione sanitaria].", exAr: "الطلبة الأجانب لازم يبقى معاهم تأمين صحي." }
 ], { node: "u15" })],
 story: {
  title: "Una settimana storta",
  lines: [
   ["Lunedì Karim si sveglia con mal di gola. Martedì ha la febbre.", "يوم الاتنين كريم صحي وزوره بيوجعه. التلات بقى عنده سخونية."],
   ["In farmacia chiede: «C'è qualcosa senza ricetta?»", "في الصيدلية سأل: «فيه حاجة من غير روشتة؟»"],
   ["La farmacista: «Prenda questo, tre volte al giorno, dopo i pasti. E si riguardi!»", "الصيدلانية: «خد ده، تلات مرات في اليوم، بعد الأكل. وخد بالك من نفسك!»"],
   ["Il corpo guarisce in pochi giorni. Ma Karim continua a sentirsi giù.", "الجسم خف في كام يوم. بس كريم فضل حاسس إنه مضايق."],
   ["Non riesce a dormire, pensa sempre alla tesi e alla famiglia lontana.", "مش عارف ينام، وعلى طول بيفكر في الرسالة وفي أهله البعيدين."],
   ["Giulia gli dice: «Il Poli ha un servizio di supporto psicologico. È gratis ed è tutto riservato.»", "جوليا قالتله: «البولي فيه خدمة دعم نفسي. ببلاش وكل حاجة سرية.»"],
   ["Karim scrive una mail: «Vorrei prenotare un colloquio.»", "كريم كتب إيميل: «عايز أحجز جلسة.»"],
   ["Dopo il primo incontro esce più leggero. «Dovevo farlo prima», pensa.", "بعد أول مقابلة خرج أخف. «كان لازم أعملها من بدري»، قال في سرّه."]
  ],
  qs: [
   { q: "الصيدلانية قالت ياخد الدوا إزاي؟", o: ["تلات مرات في اليوم بعد الأكل", "مرة واحدة الصبح", "قبل النوم بس", "كل ساعة"], a: 0 },
   { q: "إيه اللي فضل مضايق كريم بعد ما خف؟", o: ["الرسالة وبُعد أهله", "زوره", "الإيجار", "الجيران"], a: 0 },
   { q: "«è tutto riservato» يعني:", o: ["كل حاجة سرية", "كله محجوز", "كله مجاني", "كله مقفول"], a: 0 }
  ]
 }
});
