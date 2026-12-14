C.unit({
 id: "u18", lvl: "A2", free: 1, title: "Casa dolce casa", ar: "السكن: الجيران وصاحب البيت والمشاكل",
 intro: "حاجة اتكسرت، الجيران دوشة، المية السخنة قاطعة، أو بتدوّر على أوضة. الكلام ده بيوفّر عليك خناقات وفلوس.",
 pills: [
  { t: "Si è rotto / Non funziona", b: "{{Si è rotto il riscaldamento}} = التدفئة باظت. {{non funziona}} = مش شغال. و{{è guasto}} = عطلان (رسمي شوية)." },
  { t: "Potrebbe…? = ممكن حضرتك…؟", b: "أدب زيادة مع صاحب البيت: {{Potrebbe mandare un tecnico?}} (ممكن تبعت فني؟). {{potrebbe}} أرق بكتير من {{può}}." }
 ],
 items: [...C.add([
  { id: "u18.rotto", it: "Si è rotto il riscaldamento", ar: "التدفئة باظت", g: "prob", ex: "[Si è rotto il riscaldamento] e fuori ci sono due gradi!", exAr: "التدفئة باظت وبرة درجتين!" },
  { id: "u18.acquacalda", it: "Non c'è acqua calda", ar: "مفيش مية سخنة", g: "prob", ex: "Da stamattina [non c'è acqua calda].", exAr: "من الصبح مفيش مية سخنة." },
  { id: "u18.perdita", it: "C'è una perdita d'acqua", ar: "فيه تسريب مية", g: "prob", ex: "[C'è una perdita d'acqua] sotto il lavandino.", exAr: "فيه تسريب مية تحت الحوض." },
  { id: "u18.muffa", it: "C'è la muffa sul muro", ar: "فيه عفن على الحيطة", g: "prob", ex: "In bagno [c'è la muffa sul muro], serve arieggiare.", exAr: "في الحمام فيه عفن على الحيطة، لازم تهوية.", note: "مشكلة مشهورة في بيوت شمال إيطاليا الرطبة. {{arieggiare}} = يهوّي." },
  { id: "u18.lampadina", it: "Si è bruciata la lampadina", ar: "اللمبة اتحرقت", g: "prob", ex: "[Si è bruciata la lampadina] in cucina.", exAr: "لمبة المطبخ اتحرقت." },
  { id: "u18.saltata", it: "È saltata la corrente", ar: "النور قطع (السكينة نزلت)", g: "prob", ex: "Forno e lavatrice insieme: [è saltata la corrente]!", exAr: "الفرن والغسالة مع بعض: النور قطع!" },
  { id: "u18.tecnico", it: "Potrebbe mandare un tecnico?", ar: "ممكن تبعت فني؟", g: "landlord", ex: "La caldaia non parte. [Potrebbe mandare un tecnico]?", exAr: "السخان مش بيشتغل. ممكن تبعت فني?" },
  { id: "u18.padrone", it: "il padrone di casa", ar: "صاحب البيت", g: "landlord", ex: "Devo chiamare [il padrone di casa] per la caldaia.", exAr: "لازم أكلم صاحب البيت عشان السخان." },
  { id: "u18.contratto", it: "il contratto d'affitto", ar: "عقد الإيجار", g: "landlord", ex: "Hai letto bene [il contratto d'affitto]?", exAr: "قريت عقد الإيجار كويس?" },
  { id: "u18.registrato", it: "Il contratto è registrato?", ar: "العقد متسجّل؟", g: "landlord", ex: "Prima di pagare chiedi: [il contratto è registrato]?", exAr: "قبل ما تدفع اسأل: العقد متسجّل?", note: "مهم جدًا في إيطاليا: العقد لازم يتسجّل في {{Agenzia delle Entrate}}، وإلا تبقى من غير حماية." },
  { id: "u18.disdetta", it: "dare la disdetta", ar: "يدّي إخطار بالسيب", g: "landlord", ex: "Devi [dare la disdetta] con tre mesi di anticipo.", exAr: "لازم تدّي إخطار بالسيب قبلها بتلات شهور." },
  { id: "u18.coinquilino", it: "il coinquilino", ar: "اللي ساكن معاك", g: "mates", ex: "Il mio [coinquilino] non lava mai i piatti.", exAr: "اللي ساكن معايا عمره ما بيغسل المواعين." },
  { id: "u18.turni", it: "Facciamo i turni per le pulizie", ar: "نعمل دور للتنضيف", g: "mates", ex: "[Facciamo i turni per le pulizie]: questa settimana tocca a te.", exAr: "نعمل دور للتنضيف: الأسبوع ده دورك." },
  { id: "u18.spazzatura", it: "Butti la spazzatura?", ar: "ترمي الزبالة؟", g: "mates", ex: "Esci? [Butti la spazzatura]?", exAr: "خارج؟ ترمي الزبالة?" },
  { id: "u18.differenziata", it: "la raccolta differenziata", ar: "فرز الزبالة", g: "mates", ex: "Qui si fa [la raccolta differenziata]: plastica, carta, vetro, umido.", exAr: "هنا بيفرزوا الزبالة: بلاستيك، ورق، زجاج، عضوي.", note: "في لِكّو كل نوع ليه يوم معيّن. لو غلطت، مش هياخدوا الكيس!" },
  { id: "u18.rumore", it: "I vicini fanno un casino", ar: "الجيران عاملين دوشة رهيبة", g: "neigh", ex: "Sono le due e [i vicini fanno un casino].", exAr: "الساعة اتنين والجيران عاملين دوشة رهيبة.", note: "{{casino}} في الكلام = دوشة / لخبطة (مش كازينو!). {{che casino!}} = إيه الهرجلة دي!" },
  { id: "u18.abbassare", it: "Potresti abbassare la musica?", ar: "ممكن توطي المزيكا؟", g: "neigh", ex: "Scusa, [potresti abbassare la musica]? Domani ho un esame.", exAr: "معلش، ممكن توطي المزيكا؟ بكرة عندي امتحان." },
  { id: "u18.condominio", it: "il condominio", ar: "العمارة (السكان واتحادها)", g: "neigh", ex: "Le regole del [condominio] vietano le feste dopo le 23.", exAr: "قواعد العمارة بتمنع الحفلات بعد ١١." },
  { id: "u18.citofono", it: "il citofono", ar: "الإنتركم", g: "neigh", ex: "Suona al [citofono], terzo piano.", exAr: "اضرب الإنتركم، الدور التالت." },
  { id: "u18.chiavi", it: "Sono rimasto chiuso fuori", ar: "اتقفل عليّا برة (والمفتاح جوه)", g: "prob", ex: "Aiuto! [Sono rimasto chiuso fuori] senza chiavi.", exAr: "الحقني! اتقفل الباب عليّا برة من غير مفاتيح." },
  { id: "u18.cercostanza", it: "Cerco una stanza in affitto", ar: "بدوّر على أوضة للإيجار", g: "search", ex: "[Cerco una stanza in affitto] vicino al Politecnico.", exAr: "بدوّر على أوضة للإيجار جنب البوليتكنيكو." },
  { id: "u18.singola", it: "una stanza singola / doppia", ar: "أوضة لواحد / لاتنين", g: "search", ex: "Preferisco [una stanza singola], anche se costa di più.", exAr: "بفضّل أوضة لواحد، حتى لو أغلى." },
  { id: "u18.arredato", it: "arredato", ar: "مفروش", g: "search", ex: "L'appartamento è [arredato]?", exAr: "الشقة مفروشة?" },
  { id: "u18.visitare", it: "Posso venire a vederla?", ar: "ممكن آجي أشوفها؟", g: "search", ex: "La stanza è ancora libera? [Posso venire a vederla]?", exAr: "الأوضة لسه فاضية؟ ممكن آجي أشوفها?" },
  { id: "u18.trasloco", it: "il trasloco", ar: "النقل (عزّال)", g: "search", ex: "Sabato faccio [il trasloco], mi aiuti?", exAr: "السبت هعزّل، تساعدني?" },
  { id: "u18.lavatrice", it: "fare una lavatrice", ar: "يشغّل غسالة", g: "mates", ex: "Stasera devo [fare una lavatrice], non ho più calzini.", exAr: "النهارده لازم أشغّل غسالة، ما بقاش عندي شرابات." },
  { id: "u18.stendere", it: "stendere i panni", ar: "ينشر الغسيل", g: "mates", ex: "Con questa umidità è inutile [stendere i panni] fuori.", exAr: "مع الرطوبة دي مفيش فايدة تنشر الغسيل برة." }
 ], { node: "u18" })]
});
