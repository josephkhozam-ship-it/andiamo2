/* 1) Architecture bridge: hook Italian words onto the English/technical words Joseph already uses every day */
(function () {
  const BR = {
    "u6.facciata": "زي الإنجليزي {{façade}} بالظبط، الاتنين جايين من الإيطالي {{faccia}} = وش. الواجهة هي «وش» المبنى.",
    "u6.pilastro": "زي {{pilaster}} في الإنجليزي. وخلي بالك: العمود المستدير الكلاسيكي اسمه {{colonna}}.",
    "u6.trave": "من نفس أصل {{trabeation}} / {{trabeated}} في تاريخ العمارة (نظام العمود والكمرة).",
    "u6.soffitto": "زي {{soffit}} في الإنجليزي (بطنية البروز/السقف من تحت). الإنجليزي خدها من الإيطالي.",
    "u6.copertura": "من {{coprire}} = يغطي، زي {{cover}}. في الإيطالي التقني ده «السقف كنظام» (roof covering).",
    "u6.calcestruzzo": "{{cemento armato}} أو {{calcestruzzo armato}} = Reinforced Concrete. {{armato}} = متسلّح، زي {{armor}}.",
    "u6.isolamento": "زي {{insulation}} بالظبط ({{isola}} = جزيرة: بتعزل الحاجة زي الجزيرة).",
    "u6.cantiere": "الموقع (site). وفي العامية المصري «كانتين» الموقع قريبة منها في الإحساس.",
    "u6.pianta": "{{pianta}} = Plan (المسقط)، وكمان = نبات! {{in pianta}} = في المسقط.",
    "u6.sezione": "= Section. و{{prospetto}} = Elevation، {{assonometria}} = Axonometric، {{dettaglio}} = Detail.",
    "u6.prospetto": "= Elevation (الواجهة في الرسم). من {{prospettiva}}.",
    "u6.plastico": "= Physical model (ماكيت). من {{plastic}} بمعنى «قابل للتشكيل»، مش البلاستيك.",
    "u6.progetto": "= Project / Design. {{progettare}} = يصمم، {{progettista}} = المصمم المسؤول.",
    "u6.mattone": "= Brick. {{mattone}} كمان في العامية = حاجة تقيلة ومملة ({{questo libro è un mattone}}).",
    "u6.grondaia": "= Gutter (الميزاب/الجتر). و{{pluviale}} = Downpipe.",
    "u6.fondazioni": "= Foundations. {{fondare}} = يأسس، زي {{found}}.",
    "u6.pietra": "= Stone. ومنها {{Pietro}} (بطرس = الصخرة).",
    "u6.vetro": "= Glass. {{vetrata}} = حيطة إزاز / Glazing، {{vetrina}} = فاترينة (ومنها جت الكلمة في المصري!)."
  };
  Object.entries(BR).forEach(([id, t]) => { if (C.items[id]) C.items[id].br = t; });
  /* Egyptian Arabic words that came from Italian — instant hooks */
  if (C.items["u6.balcone"]) C.items["u6.balcone"].br = "في المصري «بلكونة» جاية من الإيطالي {{balcone}} بالظبط.";
})();

/* 2) Real missions in Lecco: say it to a real person, then tick it */
window.ANDIAMO_MISSIONS = [
  { id: "m1", after: "u4", t: "في البار: اطلب قهوة واقف على البار، مش على ترابيزة.", say: ["Un caffè al banco, per favore.", "Quant'è?"], ids: ["u4.albanco", "u4.quante"] },
  { id: "m2", after: "u4", t: "اطلب macchiato وادفع بالكارت.", say: ["Un macchiato, per favore.", "Posso pagare con la carta?"], ids: ["u4.macchiato", "u4.carta"] },
  { id: "m3", after: "u5", t: "في محطة لِكّو: اسأل القطر الجاي لميلانو من أنهي رصيف.", say: ["Scusi, il prossimo treno per Milano da che binario parte?"], ids: ["u5.binario", "u5.partenza"] },
  { id: "m4", after: "u3", t: "قول لحد إيطالي إنك مصري وبتدرس عمارة — من غير ما تتحوّل للإنجليزي.", say: ["Sono egiziano, studio architettura al Politecnico."], ids: ["u1.egiziano"] },
  { id: "m5", after: "u10", t: "في السوبرماركت: اسأل عن مكان حاجة بدل ما تدوّر لوحدك.", say: ["Scusi, dove trovo il riso?"], ids: ["u10.dove"] },
  { id: "m6", after: "u10", t: "في محل الجبنة/اللحمة: اطلب بالوزن.", say: ["Mi dà un etto di prosciutto, per favore?", "Basta così, grazie."], ids: ["u10.etto", "u10.midia", "u10.altro"] },
  { id: "m7", after: "u3", t: "لو حد اتكلم بسرعة: اطلب منه يبطّأ أو يعيد — بالإيطالي.", say: ["Scusi, può ripetere più piano?"], ids: ["u3.piupiano"] },
  { id: "m8", after: "u11", t: "لما حد يسألك «Come stai?» رد رد حقيقي مش «bene»: قول حالتك بجد.", say: ["Mah, ho dormito malissimo.", "Sono un po' sotto pressione per la consegna."], ids: ["u11.dormitomale", "u11.sottopressione"] },
  { id: "m9", after: "u12", t: "اعزم حد على أكلة مصري، واسأله أو جاوبه «Cosa porto?».", say: ["Sabato vi preparo un piatto egiziano!", "Cosa porto?"], ids: ["u12.cucinaegiziana", "u12.portare"] },
  { id: "m10", after: "u13", t: "ابعت رسالة صوتية أو مكتوبة بالإيطالي لصاحبك إنك متأخر.", say: ["Scusa, sono in ritardo di dieci minuti. Sto arrivando!"], ids: ["u13.inritardo", "u13.starrivando"] },
  { id: "m11", after: "u13", t: "في الأتوبيس: اسأل السواق أو حد واقف الأتوبيس بيعدّي كل قد إيه.", say: ["Scusi, ogni quanto passa il 3?"], ids: ["u13.passa"] },
  { id: "m12", after: "u14", t: "في أي محل: اسأل فيه خصم للطلبة.", say: ["C'è uno sconto per studenti?"], ids: ["u14.sconto"] },
  { id: "m13", after: "u14", t: "اشتكي من الأسعار مع إيطالي وقارن الشمال بالجنوب. (هيبقى مبسوط إنك بتشتكي زيه.)", say: ["Perché qui è tutto così caro?", "Rispetto al Sud costa il doppio!"], ids: ["u14.perchecaro", "u14.rispettosud"] },
  { id: "m14", after: "u15", t: "في الصيدلية: اسأل على حاجة للصداع من غير روشتة.", say: ["Buongiorno, c'è qualcosa senza ricetta per il mal di testa?"], ids: ["u15.senzaricetta", "u11.maltesta"] },
  { id: "m15", after: "u16", t: "اعزم زميل تخرجوا: استخدم «Ti va di…?».", say: ["Ti va di prendere un aperitivo dopo lezione?"], ids: ["u16.tiva"] },
  { id: "m16", after: "u16", t: "حد يقولك «In bocca al lupo» قبل امتحان — رد صح.", say: ["Crepi!"], ids: ["i1.inbocca"] },
  { id: "m17", after: "u18", t: "اكتب رسالة لصاحب البيت أو المسؤول عن السكن عن مشكلة (حتى صغيرة).", say: ["Buongiorno, non c'è acqua calda da stamattina. Potrebbe mandare un tecnico?"], ids: ["u18.acquacalda", "u18.tecnico"] },
  { id: "m18", after: "u19", t: "في الـrevisione أو في نقاش: اعترض بأدب بـ«Sì, però…».", say: ["Hai ragione, però…", "Cosa intende esattamente?"], ids: ["u19.siperò", "u19.chiarire"] },
  { id: "m19", after: "u20", t: "في شؤون الطلبة: اسأل عن مواعيد الشباك بالإيطالي.", say: ["Scusi, quali sono gli orari di apertura dello sportello?"], ids: ["u20.orari"] },
  { id: "m20", after: "u20", t: "ابعت إيميل قصير بالإيطالي لبروفيسور (حتى سؤال بسيط) بالبداية والنهاية الصح.", say: ["Gentile professore,", "le scrivo per un chiarimento sulla consegna.", "Cordiali saluti"], ids: ["u20.chiarimento", "u20.gentile", "u17.cordiali"] },
  { id: "m21", after: "u17", t: "لما تتصل وما تسمعش: قول الجملة دي بدل ما تقفل.", say: ["Un attimo, che non ti sento!"], ids: ["u17.attimo"] },
  { id: "m22", after: "u11", t: "قول لحد إن البيت واحشك. جملة حقيقية بتفتح كلام حقيقي.", say: ["A volte mi manca casa."], ids: ["u11.mancacasa"] }
];
