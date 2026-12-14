C.unit({
 id: "u17", lvl: "A2", free: 1, title: "Ti scrivo dopo", ar: "رسايل وتليفون: واتساب الإيطاليين",
 intro: "الإيطاليين بيكتبوا رسايل مختصرة جدًا وفيها اختصارات. هنا هتفهم الرسايل اللي بتجيلك وتكتب زيهم.",
 pills: [
  { t: "اختصارات الرسايل", b: "{{cmq}} = {{comunque}} (على العموم)، {{nn}} = {{non}}، {{xké}} = {{perché}}، {{tvb}} = {{ti voglio bene}}، {{dv}} = {{dove}}، {{qlc}} = {{qualcosa}}. علامة {{x}} = {{per}} لإنها شكل الضرب." },
  { t: "Ti richiamo = هكلمك تاني", b: "الـ{{ri-}} = تاني: {{richiamare}} (يتصل تاني)، {{riscrivere}} (يكتب تاني)، {{rifare}} (يعيد)." }
 ],
 items: [...C.add([
  { id: "u17.tiscrivo", it: "Ti scrivo dopo", ar: "هكتبلك بعدين", g: "msg", ex: "Sono in riunione, [ti scrivo dopo].", exAr: "أنا في اجتماع، هكتبلك بعدين." },
  { id: "u17.richiamo", it: "Ti richiamo più tardi", ar: "هكلمك تاني كمان شوية", g: "call", ex: "Adesso non posso parlare, [ti richiamo più tardi].", exAr: "مش هقدر أتكلم دلوقتي، هكلمك تاني كمان شوية." },
  { id: "u17.squillo", it: "Fammi uno squillo", ar: "ادّيني رنة", g: "call", ex: "Quando arrivi [fammi uno squillo].", exAr: "لما توصل ادّيني رنة." },
  { id: "u17.nonprende", it: "Qui non prende", ar: "مفيش شبكة هنا", g: "call", ex: "Ti sento male, [qui non prende].", exAr: "مش سامعك كويس، مفيش شبكة هنا." },
  { id: "u17.batteria", it: "Ho il telefono scarico", ar: "تليفوني فاصل شحن", g: "call", ex: "Scusa se non ho risposto, [avevo il telefono scarico].", exAr: "معلش ما رديتش، تليفوني كان فاصل شحن." },
  { id: "u17.caricare", it: "Posso caricare il telefono?", ar: "ممكن أشحن تليفوني؟", g: "call", ex: "Scusi, [posso caricare il telefono] qui?", exAr: "لو سمحت، ممكن أشحن تليفوني هنا?" },
  { id: "u17.vocale", it: "Ti mando un vocale", ar: "هبعتلك فويس", g: "msg", ex: "È lungo da scrivere, [ti mando un vocale].", exAr: "كتابته طويلة، هبعتلك فويس.", note: "الإيطاليين بيحبوا الفويسات الطويلة جدًا." },
  { id: "u17.visualizzato", it: "Mi ha lasciato su visualizzato", ar: "شاف الرسالة وما ردش", g: "msg", ex: "Le ho scritto ieri e [mi ha lasciato su visualizzato].", exAr: "كتبتلها امبارح وشافت الرسالة وما ردتش." },
  { id: "u17.rispondi", it: "Perché non rispondi?", ar: "مش بترد ليه؟", g: "msg", ex: "Ti ho chiamato tre volte! [Perché non rispondi]?", exAr: "كلمتك تلات مرات! مش بترد ليه?" },
  { id: "u17.gruppo", it: "Scrivo nel gruppo", ar: "هكتب في الجروب", g: "msg", ex: "Per la consegna [scrivo nel gruppo] del corso.", exAr: "بخصوص التسليم هكتب في جروب المادة." },
  { id: "u17.cmq", it: "cmq (comunque)", ar: "على العموم / المهم", g: "abbr", ex: "Nn so se vengo, [cmq] ti faccio sapere.", exAr: "مش عارف هاجي ولا لأ، على العموم هقولك.", alt: ["comunque", "cmq"] },
  { id: "u17.xke", it: "xké (perché)", ar: "ليه / عشان", g: "abbr", ex: "[xké] nn rispondi??", exAr: "مش بترد ليه؟؟", alt: ["perché", "xké", "perche"] },
  { id: "u17.tvb", it: "tvb (ti voglio bene)", ar: "بحبك (للأهل والصحاب)", g: "abbr", ex: "Buonanotte mamma, [tvb]!", exAr: "تصبحي على خير يا ماما، بحبك!", note: "{{ti voglio bene}} للأهل والصحاب. {{ti amo}} للحبيب بس." },
  { id: "u17.faccioSapere", it: "Ti faccio sapere", ar: "هبلّغك / هقولك", g: "msg", ex: "Non so ancora, [ti faccio sapere] stasera.", exAr: "لسه مش عارف، هقولك النهارده بالليل." },
  { id: "u17.fammisapere", it: "Fammi sapere!", ar: "بلّغني! / قولّي!", g: "msg", ex: "Se vieni [fammi sapere]!", exAr: "لو جاي قولّي!" },
  { id: "u17.aggiorni", it: "Mi tieni aggiornato?", ar: "تبلّغني بالجديد؟", g: "msg", ex: "Vai dal medico? [Mi tieni aggiornato]?", exAr: "رايح للدكتور؟ تبلّغني بالجديد?" },
  { id: "u17.chiamatapersa", it: "Ho visto la tua chiamata persa", ar: "شفت المكالمة الفايتة بتاعتك", g: "call", ex: "[Ho visto la tua chiamata persa], dimmi tutto.", exAr: "شفت مكالمتك الفايتة، قول." },
  { id: "u17.pronto", it: "Pronto? Chi parla?", ar: "ألو؟ مين معايا؟", g: "call", ex: "[Pronto? Chi parla]?", exAr: "ألو؟ مين معايا?" },
  { id: "u17.sbagliato", it: "Ha sbagliato numero", ar: "النمرة غلط", g: "call", ex: "Mi dispiace, [ha sbagliato numero].", exAr: "آسف، النمرة غلط." },
  { id: "u17.attimo", it: "Un attimo, che non ti sento", ar: "ثانية، مش سامعك", g: "call", ex: "[Un attimo, che non ti sento], esco fuori.", exAr: "ثانية، مش سامعك، هطلع برة." },
  { id: "u17.mail", it: "Le ho mandato una mail", ar: "بعتّ لحضرتك إيميل", g: "msg", ex: "Professore, [le ho mandato una mail] ieri.", exAr: "يا دكتور، بعتّ لحضرتك إيميل امبارح.", note: "{{Le}} بحرف كبير = لحضرتك (رسمي)." },
  { id: "u17.allegato", it: "in allegato", ar: "مرفق", g: "msg", ex: "[In allegato] trova il mio portfolio.", exAr: "مرفق البورتفوليو بتاعي.", note: "جملة أساسية في إيميلات التدريب والشغل." },
  { id: "u17.cordiali", it: "Cordiali saluti", ar: "مع خالص التحية", g: "msg", ex: "Resto a disposizione. [Cordiali saluti], Karim", exAr: "تحت أمرك. مع خالص التحية، كريم" },
  { id: "u17.disposizione", it: "Resto a disposizione", ar: "تحت أمرك لأي استفسار", g: "msg", ex: "Per qualsiasi domanda [resto a disposizione].", exAr: "لأي سؤال أنا تحت أمرك." },
  { id: "u17.ciaociao", it: "Dai, ci sentiamo!", ar: "يلا، نتكلم بعدين!", g: "call", ex: "Devo andare. [Dai, ci sentiamo]!", exAr: "لازم أمشي. يلا، نتكلم بعدين!" }
 ], { node: "u17" })]
});
