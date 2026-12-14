C.unit({
 id: "u20", lvl: "A2", free: 1, title: "Segreteria e scadenze", ar: "الجامعة والورق: مواعيد، إيميلات، طوابير",
 intro: "مكتب شؤون الطلبة، تسجيل امتحانات، شهادات، ومواعيد نهائية. كلام يوفّر عليك يوم كامل في الطابور.",
 pills: [
  { t: "Entro = في موعد أقصاه", b: "{{entro venerdì}} = قبل الجمعة بالكتير. {{La scadenza è il 15}} = آخر ميعاد ١٥. {{È scaduto}} = الميعاد فات." },
  { t: "Dovrei… = المفروض إني…", b: "{{Dovrei consegnare entro lunedì}} = المفروض أسلّم قبل الاتنين. {{dovrei}} أرق وأقل حسم من {{devo}}." }
 ],
 items: [...C.add([
  { id: "u20.segreteria", it: "la segreteria studenti", ar: "شؤون الطلبة", g: "office", ex: "Per il certificato devi andare in [segreteria studenti].", exAr: "عشان الشهادة لازم تروح شؤون الطلبة." },
  { id: "u20.orari", it: "Quali sono gli orari di apertura?", ar: "مواعيد الفتح إيه؟", g: "office", ex: "Scusi, [quali sono gli orari di apertura] dello sportello?", exAr: "لو سمحت، مواعيد فتح الشباك إيه?" },
  { id: "u20.sportello", it: "lo sportello", ar: "الشباك (في مصلحة)", g: "office", ex: "Vai allo [sportello] numero 3.", exAr: "روح الشباك رقم ٣." },
  { id: "u20.numerino", it: "prendere il numerino", ar: "ياخد رقم (الطابور)", g: "office", ex: "Prima devi [prendere il numerino] alla macchinetta.", exAr: "الأول لازم تاخد رقم من المكنة." },
  { id: "u20.fila", it: "fare la fila", ar: "يقف في الطابور", g: "office", ex: "Ho dovuto [fare la fila] per un'ora!", exAr: "اضطريت أقف في الطابور ساعة!" },
  { id: "u20.modulo", it: "compilare il modulo", ar: "يملا الاستمارة", g: "office", ex: "Deve [compilare il modulo] e firmare qui.", exAr: "لازم تملا الاستمارة وتمضي هنا." },
  { id: "u20.firma", it: "Dove devo firmare?", ar: "أمضي فين؟", g: "office", ex: "Ho finito. [Dove devo firmare]?", exAr: "خلصت. أمضي فين?" },
  { id: "u20.documento", it: "un documento d'identità", ar: "إثبات شخصية", g: "office", ex: "Serve [un documento d'identità] valido.", exAr: "محتاج إثبات شخصية ساري." },
  { id: "u20.fotocopia", it: "una fotocopia", ar: "صورة (زيروكس)", g: "office", ex: "Porti anche [una fotocopia] del passaporto.", exAr: "هات كمان صورة من الباسبور." },
  { id: "u20.scadenza", it: "la scadenza", ar: "آخر ميعاد (ديدلاين)", g: "time", ex: "[La scadenza] per l'iscrizione è il 15.", exAr: "آخر ميعاد للتسجيل ١٥." },
  { id: "u20.entro", it: "entro venerdì", ar: "قبل الجمعة بالكتير", g: "time", ex: "Bisogna consegnare la tavola [entro venerdì].", exAr: "لازم نسلّم اللوحة قبل الجمعة بالكتير." },
  { id: "u20.proroga", it: "una proroga", ar: "مدّ الميعاد", g: "time", ex: "Possiamo chiedere [una proroga] di una settimana?", exAr: "ممكن نطلب مدّ الميعاد أسبوع?" },
  { id: "u20.iscriversi", it: "iscriversi all'appello", ar: "يسجّل في دور الامتحان", g: "exam", ex: "Ricordati di [iscriverti all'appello] di febbraio.", exAr: "افتكر تسجّل في دور امتحان فبراير.", note: "{{appello}} = دور امتحان (فيه كذا دور في السنة)." },
  { id: "u20.crediti", it: "i crediti (CFU)", ar: "الساعات المعتمدة", g: "exam", ex: "Questo corso vale otto [crediti].", exAr: "المادة دي بتمانية ساعات معتمدة." },
  { id: "u20.voto", it: "Che voto hai preso?", ar: "خدت كام؟", g: "exam", ex: "[Che voto hai preso] in Tecnologia?", exAr: "خدت كام في التكنولوجيا?", note: "الدرجات من ٣٠. {{30 e lode}} = ٣٠ بامتياز." },
  { id: "u20.rifiutare", it: "rifiutare il voto", ar: "يرفض الدرجة (ويعيد)", g: "exam", ex: "Ho preso 20: penso di [rifiutare il voto].", exAr: "خدت ٢٠: بفكر أرفض الدرجة وأعيد.", note: "حاجة غريبة في إيطاليا: تقدر ترفض الدرجة وتمتحن تاني في دور تاني." },
  { id: "u20.orale", it: "l'esame orale / scritto", ar: "الامتحان الشفوي / التحريري", g: "exam", ex: "Prima c'è [lo scritto], poi l'orale.", exAr: "الأول التحريري، وبعدين الشفوي." },
  { id: "u20.relatore", it: "il relatore della tesi", ar: "المشرف على الرسالة", g: "exam", ex: "Ho appuntamento con [il relatore della tesi] giovedì.", exAr: "عندي ميعاد مع المشرف على الرسالة الخميس." },
  { id: "u20.ricevimento", it: "l'orario di ricevimento", ar: "الساعات المكتبية (للدكتور)", g: "exam", ex: "Il professore ha [l'orario di ricevimento] il martedì.", exAr: "البروفيسور عنده ساعات مكتبية يوم التلات." },
  { id: "u20.laurea", it: "la laurea magistrale", ar: "الماجستير", g: "exam", ex: "Finisco [la laurea magistrale] a luglio.", exAr: "هخلص الماجستير في يوليو.", note: "{{laurea triennale}} = بكالوريوس (٣ سنين)، {{magistrale}} = ماجستير. {{laurearsi}} = يتخرّج." },
  { id: "u20.borsa", it: "la borsa di studio", ar: "المنحة", g: "office", ex: "Ho fatto domanda per [la borsa di studio].", exAr: "قدّمت على المنحة." },
  { id: "u20.domanda", it: "fare domanda", ar: "يقدّم (طلب)", g: "office", ex: "Per lo stage devi [fare domanda] online.", exAr: "عشان التدريب لازم تقدّم أونلاين." },
  { id: "u20.tirocinio", it: "il tirocinio curricolare", ar: "التدريب الإجباري (من المنهج)", g: "office", ex: "[Il tirocinio curricolare] vale dodici crediti.", exAr: "التدريب الإجباري بـ١٢ ساعة معتمدة." },
  { id: "u20.portale", it: "Sul portale non funziona niente", ar: "مفيش حاجة شغالة على البوابة", g: "office", ex: "[Sul portale non funziona niente], come al solito.", exAr: "مفيش حاجة شغالة على البوابة، زي العادة." },
  { id: "u20.chiarimento", it: "Le scrivo per un chiarimento", ar: "بكتب لحضرتك عشان أستفسر", g: "time", ex: "Gentile professore, [le scrivo per un chiarimento] sulla consegna.", exAr: "دكتور فلان المحترم، بكتب لحضرتك عشان أستفسر عن التسليم." },
  { id: "u20.gentile", it: "Gentile professoressa…", ar: "الأستاذة الفاضلة… (بداية إيميل)", g: "time", ex: "[Gentile professoressa] Bianchi, …", exAr: "الأستاذة الفاضلة بيانكي، …" },
  { id: "u20.ufficio", it: "Non è di mia competenza", ar: "مش من اختصاصي", g: "office", ex: "Mi dispiace, [non è di mia competenza]: provi allo sportello 5.", exAr: "آسف، ده مش من اختصاصي: جرّب شباك ٥.", note: "أشهر جملة في المصالح الإيطالية. اتعوّد عليها." }
 ], { node: "u20" })]
});
