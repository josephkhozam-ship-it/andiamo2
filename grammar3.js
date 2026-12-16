/* A2 grammar: pronouns, ci/ne, imperfetto, futuro, condizionale */
(function () {
  const D3 = (node, arr) => C.add(arr.map((o, i) => Object.assign({ id: node + ".d" + (i + 1), it: o.ex.replace(/[\[\]]/g, "") }, o)), { node, kind: "d" });
  const V = (key, inf, ar, tn, f) => { C.verbs[key] = { inf, ar, tn, f }; };
  /* imperfetto */
  V("essere_imp", "essere", "يكون", "الماضي المستمر (imperfetto)", ["ero", "eri", "era", "eravamo", "eravate", "erano"]);
  V("avere_imp", "avere", "عنده", "الماضي المستمر (imperfetto)", ["avevo", "avevi", "aveva", "avevamo", "avevate", "avevano"]);
  V("fare_imp", "fare", "يعمل", "الماضي المستمر (imperfetto)", ["facevo", "facevi", "faceva", "facevamo", "facevate", "facevano"]);
  V("parlare_imp", "parlare", "يتكلم", "الماضي المستمر (imperfetto)", ["parlavo", "parlavi", "parlava", "parlavamo", "parlavate", "parlavano"]);
  V("vivere_imp", "vivere", "يعيش", "الماضي المستمر (imperfetto)", ["vivevo", "vivevi", "viveva", "vivevamo", "vivevate", "vivevano"]);
  V("dormire_imp", "dormire", "ينام", "الماضي المستمر (imperfetto)", ["dormivo", "dormivi", "dormiva", "dormivamo", "dormivate", "dormivano"]);
  V("andare_imp", "andare", "يروح", "الماضي المستمر (imperfetto)", ["andavo", "andavi", "andava", "andavamo", "andavate", "andavano"]);
  V("bere_imp", "bere", "يشرب", "الماضي المستمر (imperfetto)", ["bevevo", "bevevi", "beveva", "bevevamo", "bevevate", "bevevano"]);
  /* futuro */
  V("essere_fut", "essere", "يكون", "المستقبل (futuro)", ["sarò", "sarai", "sarà", "saremo", "sarete", "saranno"]);
  V("avere_fut", "avere", "عنده", "المستقبل (futuro)", ["avrò", "avrai", "avrà", "avremo", "avrete", "avranno"]);
  V("andare_fut", "andare", "يروح", "المستقبل (futuro)", ["andrò", "andrai", "andrà", "andremo", "andrete", "andranno"]);
  V("fare_fut", "fare", "يعمل", "المستقبل (futuro)", ["farò", "farai", "farà", "faremo", "farete", "faranno"]);
  V("parlare_fut", "parlare", "يتكلم", "المستقبل (futuro)", ["parlerò", "parlerai", "parlerà", "parleremo", "parlerete", "parleranno"]);
  V("venire_fut", "venire", "ييجي", "المستقبل (futuro)", ["verrò", "verrai", "verrà", "verremo", "verrete", "verranno"]);
  V("potere_fut", "potere", "يقدر", "المستقبل (futuro)", ["potrò", "potrai", "potrà", "potremo", "potrete", "potranno"]);
  V("finire_fut", "finire", "يخلّص", "المستقبل (futuro)", ["finirò", "finirai", "finirà", "finiremo", "finirete", "finiranno"]);
  /* condizionale */
  V("volere_cond", "volere", "عايز", "الشرطي (condizionale)", ["vorrei", "vorresti", "vorrebbe", "vorremmo", "vorreste", "vorrebbero"]);
  V("potere_cond", "potere", "يقدر", "الشرطي (condizionale)", ["potrei", "potresti", "potrebbe", "potremmo", "potreste", "potrebbero"]);
  V("dovere_cond", "dovere", "المفروض", "الشرطي (condizionale)", ["dovrei", "dovresti", "dovrebbe", "dovremmo", "dovreste", "dovrebbero"]);
  V("essere_cond", "essere", "يكون", "الشرطي (condizionale)", ["sarei", "saresti", "sarebbe", "saremmo", "sareste", "sarebbero"]);
  V("andare_cond", "andare", "يروح", "الشرطي (condizionale)", ["andrei", "andresti", "andrebbe", "andremmo", "andreste", "andrebbero"]);
  V("fare_cond", "fare", "يعمل", "الشرطي (condizionale)", ["farei", "faresti", "farebbe", "faremmo", "fareste", "farebbero"]);
  V("preferire_cond", "preferire", "يفضّل", "الشرطي (condizionale)", ["preferirei", "preferiresti", "preferirebbe", "preferiremmo", "preferireste", "preferirebbero"]);
  V("parlare_cond", "parlare", "يتكلم", "الشرطي (condizionale)", ["parlerei", "parleresti", "parlerebbe", "parleremmo", "parlereste", "parlerebbero"]);

  C.gens.conj_imp = { after: "g14", label: "تصريف الـimperfetto", make() { return C.conjGen(["essere_imp", "avere_imp", "fare_imp", "parlare_imp", "vivere_imp", "dormire_imp", "andare_imp", "bere_imp"], "تصريف الـimperfetto")(); } };
  C.gens.conj_fut = { after: "g15", label: "تصريف المستقبل", make() { return C.conjGen(["essere_fut", "avere_fut", "andare_fut", "fare_fut", "parlare_fut", "venire_fut", "potere_fut", "finire_fut"], "تصريف المستقبل")(); } };
  C.gens.conj_cond = { after: "g16", label: "تصريف الـcondizionale", make() { return C.conjGen(["volere_cond", "potere_cond", "dovere_cond", "essere_cond", "andare_cond", "fare_cond", "preferire_cond", "parlare_cond"], "تصريف الـcondizionale")(); } };

  C.gram({
    id: "g11", lvl: "A2", after: "u12", title: "Lo prendo!", ar: "ضماير المفعول: lo, la, li, le", tip: "{{lo}} مذكر مفرد، {{la}} مؤنث مفرد، {{li}} مذكر جمع، {{le}} مؤنث جمع — وكلهم قبل الفعل.",
    sections: [
      { h: "الفكرة", p: ["بدل ما تكرر الحاجة، بتقول «هاخده». {{Il caffè? Lo prendo.}} = القهوة؟ هاخدها. الضمير بييجي **قبل** الفعل."],
        table: [["", "مفرد", "جمع"], ["مذكر", "{{lo}}", "{{li}}"], ["مؤنث", "{{la}}", "{{le}}"]] },
      { h: "مع الأشخاص", p: ["{{mi}} (أنا)، {{ti}} (انت)، {{ci}} (احنا)، {{vi}} (انتو): {{Mi senti?}} سامعني؟ {{Ti chiamo dopo}} هكلمك بعدين."] },
      { h: "مع المصدر", p: ["بيلزق في آخره: {{Devo comprarlo}} = لازم أشتريه. أو قبل الفعل المساعد: {{Lo devo comprare}}. الاتنين صح."] },
      { h: "lo/la قبل حرف متحرك", p: ["{{lo}} و{{la}} بيبقوا {{l'}}: {{L'ho visto}} شفته. وفي الماضي: {{l'ho vista}} (هي) — آخر الـparticipio بيتغير مع {{la/li/le}}."] }
    ],
    items: D3("g11", [
      { ex: "Il caffè? [Lo] prendo amaro.", d: ["La", "Li", "Gli"], exAr: "القهوة؟ باخدها سادة.", why: "{{il caffè}} مذكر مفرد ← {{lo}}" },
      { ex: "La pizza? [La] mangio dopo.", d: ["Lo", "Le", "Gli"], exAr: "البيتزا؟ هاكلها بعدين.", why: "{{la pizza}} مؤنث مفرد ← {{la}}" },
      { ex: "Gli spaghetti? [Li] cucino io.", d: ["Lo", "Le", "La"], exAr: "السباجيتي؟ أنا هطبخها.", why: "مذكر جمع ← {{li}}" },
      { ex: "Le chiavi? Non [le] trovo.", d: ["li", "la", "gli"], exAr: "المفاتيح؟ مش لاقيها.", why: "{{le chiavi}} مؤنث جمع ← {{le}}" },
      { ex: "Marco? [Lo] conosco bene.", d: ["Gli", "La", "Li"], exAr: "ماركو؟ أعرفه كويس.", why: "شخص مذكر مفعول ← {{lo}}" },
      { ex: "[Mi] senti?", d: ["Ti", "Lo", "Me"], exAr: "سامعني؟", why: "أنا ← {{mi}}" },
      { ex: "[Ti] chiamo stasera.", d: ["Mi", "Ci", "Te"], exAr: "هكلمك بالليل.", why: "انت ← {{ti}}" },
      { ex: "Devo [comprarlo] oggi.", d: ["lo comprare", "comprargli", "comprare lo"], exAr: "لازم أشتريه النهارده.", why: "مع المصدر بيلزق: {{comprarlo}}" },
      { ex: "Il film? [L'ho] già visto.", d: ["Lo ho", "Gli ho", "La ho"], exAr: "الفيلم؟ شفته خلاص.", why: "{{lo}} + {{ho}} ← {{l'ho}}" },
      { ex: "La mostra? L'ho [vista] ieri.", d: ["visto", "visti", "viste"], exAr: "المعرض؟ شفته امبارح.", why: "{{la}} ← الـparticipio مؤنث: {{vista}}" },
      { ex: "Le foto? Le ho [mandate] a tutti.", d: ["mandato", "mandati", "mandata"], exAr: "الصور؟ بعتّها لكل الناس.", why: "{{le}} ← {{mandate}}" },
      { ex: "[Ci] aspetti?", d: ["Vi", "Li", "Ne"], exAr: "هتستنانا؟", why: "احنا ← {{ci}}" },
      { ex: "Non [lo] so.", d: ["la", "gli", "ne"], exAr: "معرفش.", why: "{{lo}} هنا = «ده»/«الموضوع»" },
      { ex: "Il pacco? [Lo] lascio al portiere.", d: ["Gli", "Le", "La"], exAr: "الطرد؟ هسيبه مع البوّاب.", why: "{{il pacco}} ← {{lo}}" },
      { ex: "Queste scarpe? [Le] provo.", d: ["Li", "La", "Lo"], exAr: "الجزم دي؟ هقيسها.", why: "{{scarpe}} مؤنث جمع ← {{le}}" },
      { ex: "I biglietti li [ho] presi io.", d: ["hanno", "sono", "abbiamo"], exAr: "التذاكر أنا اللي خدتها.", why: "{{io}} ← {{ho}} — و{{presi}} جمع عشان {{li}}" }
    ])
  });

  C.gram({
    id: "g13", lvl: "A2", after: "u14", title: "Ce l'hai? Ne voglio due", ar: "سر ci وne", tip: "{{ne}} = «منه/منها» مع الكميات. {{ci}} = «هناك/فيه».",
    sections: [
      { h: "ne = منه / منها", p: ["مع الكميات بتقول {{ne}} بدل ما تكرر الحاجة: {{Quante mele vuoi? Ne voglio tre.}} = عايز كام تفاحة؟ عايز تلاتة **منهم**. وحتى «ولا واحد»: {{Non ne ho.}}"] },
      { h: "ci = هناك", p: ["{{Vai a Milano? Sì, ci vado domani.}} = رايح ميلانو؟ آه، رايح **هناك** بكرة. و{{c'è / ci sono}} من نفس العيلة."] },
      { h: "تعبيرات ثابتة لازم تحفظها", p: ["{{Ce l'hai?}} معاك؟ — {{Ce l'ho}} معايا. {{Ci vuole un'ora}} بياخد ساعة. {{Non ce la faccio}} مش قادر. {{Ne vale la pena}} تستاهل. {{Non ne posso più}} مش قادر أستحمل."] }
    ],
    items: D3("g13", [
      { ex: "Quanti caffè bevi? [Ne] bevo tre al giorno.", d: ["Ci", "Li", "Lo"], exAr: "بتشرب كام قهوة؟ بشرب تلاتة في اليوم.", why: "كمية ← {{ne}}" },
      { ex: "Hai fratelli? Sì, [ne] ho due.", d: ["ci", "li", "gli"], exAr: "عندك إخوات؟ آه، عندي اتنين.", why: "كمية ← {{ne}}" },
      { ex: "Soldi? Non [ne] ho.", d: ["ci", "li", "lo"], exAr: "فلوس؟ مامعيش.", why: "«ولا حاجة منها» ← {{ne}}" },
      { ex: "Vai in palestra? Sì, [ci] vado ogni giorno.", d: ["ne", "la", "lo"], exAr: "بتروح الجيم؟ آه، بروح كل يوم.", why: "مكان ← {{ci}}" },
      { ex: "Sei mai stato a Roma? No, non [ci] sono mai stato.", d: ["ne", "la", "lo"], exAr: "رحت روما قبل كده؟ لأ، عمري ما رحت.", why: "مكان ← {{ci}}" },
      { ex: "Hai l'ombrello? Sì, [ce l'ho].", d: ["l'ho", "ne ho", "ci ho"], exAr: "معاك شمسية؟ آه، معايا.", why: "{{avere}} + حاجة معاك ← {{ce l'ho}}" },
      { ex: "Il caricabatterie? Non [ce l'ho].", d: ["l'ho", "ne ho", "ce ne ho"], exAr: "الشاحن؟ مش معايا.", why: "{{ce l'ho}} في النفي: {{non ce l'ho}}" },
      { ex: "Quanto tempo ci [vuole]?", d: ["vogliono", "volete", "va"], exAr: "بياخد قد إيه؟", why: "{{ci vuole}} + مفرد" },
      { ex: "Ci [vogliono] due ore.", d: ["vuole", "vanno", "sono"], exAr: "بياخد ساعتين.", why: "{{ci vogliono}} + جمع" },
      { ex: "Non ce la [faccio] più.", d: ["fa", "faccia", "fatto"], exAr: "مش قادر خلاص.", why: "{{farcela}}: {{io ce la faccio}}" },
      { ex: "Ne [vale] la pena.", d: ["valgono", "vuole", "va"], exAr: "تستاهل.", why: "تعبير ثابت: {{ne vale la pena}}" },
      { ex: "Che ne [pensi]?", d: ["penso", "pensa", "pensano"], exAr: "إيه رأيك فيه؟", why: "{{ne}} = «فيه/عنه»" },
      { ex: "Vorrei del pane. — Quanto [ne] vuole?", d: ["ci", "lo", "la"], exAr: "عايز عيش. — عايز قد إيه؟", why: "كمية ← {{ne}}" },
      { ex: "Ho comprato delle mele, [ne] vuoi una?", d: ["ci", "le", "la"], exAr: "اشتريت تفاح، عايز واحدة؟", why: "«واحدة منهم» ← {{ne}}" },
      { ex: "Andiamo al bar? Sì, [andiamoci]!", d: ["andiamone", "andiamolo", "andiamoli"], exAr: "نروح البار؟ آه، يلا بينا!", why: "الأمر: {{ci}} بيلزق في الآخر" },
      { ex: "Non [ne] posso più!", d: ["ci", "lo", "la"], exAr: "مش قادر أستحمل!", why: "تعبير ثابت: {{non ne posso più}}" }
    ])
  });

  C.gram({
    id: "g16", lvl: "A2", after: "u15", title: "Vorrei, potrei, dovrei", ar: "الـcondizionale: الأدب والنصيحة والأمنية", gens: ["conj_cond"], tip: "النهايات: {{-ei, -esti, -ebbe, -emmo, -este, -ebbero}}. {{vorrei}} أدب، {{dovresti}} نصيحة.",
    sections: [
      { h: "ليه مهم", p: ["ده الشكل المؤدب: {{Vorrei un caffè}} أحسن بكتير من {{Voglio}}. وبيستخدم في النصيحة {{Dovresti dormire}} (المفروض تنام)، والطلب {{Potresti aiutarmi?}}، والأمنية {{Mi piacerebbe}}."] },
      { h: "النهايات", p: ["بتشيل آخر المصدر وتحط: {{-ei, -esti, -ebbe, -emmo, -este, -ebbero}}. و{{-are}} بيبقى {{-er-}}: {{parlare → parlerei}}."],
        table: [["", "parlare", "volere", "potere", "dovere"], ["{{io}}", "{{parlerei}}", "{{vorrei}}", "{{potrei}}", "{{dovrei}}"], ["{{tu}}", "{{parleresti}}", "{{vorresti}}", "{{potresti}}", "{{dovresti}}"], ["{{lui/lei}}", "{{parlerebbe}}", "{{vorrebbe}}", "{{potrebbe}}", "{{dovrebbe}}"], ["{{noi}}", "{{parleremmo}}", "{{vorremmo}}", "{{potremmo}}", "{{dovremmo}}"]] },
      { h: "فخ: mm في noi", p: ["{{noi}} بيبقى بحرفين m: {{vorremmo}}. و{{vorremo}} بحرف واحد ده **مستقبل** (هنعوز). الفرق في النطق والكتابة."] }
    ],
    items: D3("g16", [
      { ex: "[Vorrei] un cappuccino, per favore.", d: ["Vorresti", "Vorrebbero", "Vorrà"], exAr: "عايز كابتشينو لو سمحت.", why: "الأدب: {{vorrei}}" },
      { ex: "[Potresti] aiutarmi?", d: ["Potrei", "Potrebbero", "Potremo"], exAr: "ممكن تساعدني؟", why: "{{tu}} ← {{potresti}}" },
      { ex: "Dovresti [dormire] di più.", d: ["dormi", "dormiresti", "dormito"], exAr: "المفروض تنام أكتر.", why: "{{dovresti}} + مصدر" },
      { ex: "[Dovresti] andare dal medico.", d: ["Dovrei", "Dovremo", "Dovrebbe"], exAr: "المفروض تروح للدكتور.", why: "نصيحة لـ{{tu}} ← {{dovresti}}" },
      { ex: "Mi [piacerebbe] vivere a Roma.", d: ["piace", "piacerei", "piacerà"], exAr: "نفسي أعيش في روما.", why: "أمنية: {{mi piacerebbe}}" },
      { ex: "Noi [vorremmo] prenotare un tavolo.", d: ["vorremo", "vorrebbero", "vogliamo"], exAr: "كنا عايزين نحجز ترابيزة.", why: "{{noi}} ← {{vorremmo}} (mm)" },
      { ex: "Sarebbe [bello]!", d: ["bella cosa", "bellissimo è", "belli"], exAr: "هيبقى حلو!", why: "{{sarebbe bello}} = كان هيبقى حلو" },
      { ex: "Al posto tuo [andrei] subito.", d: ["andresti", "andrò", "andremmo"], exAr: "لو مكانك كنت رحت على طول.", why: "{{io}} ← {{andrei}}" },
      { ex: "Che cosa [faresti] tu?", d: ["farei", "fai", "farebbe"], exAr: "انت كنت هتعمل إيه؟", why: "{{tu}} ← {{faresti}}" },
      { ex: "[Preferirei] restare a casa.", d: ["Preferiresti", "Preferirò", "Preferirebbero"], exAr: "أفضّل أقعد في البيت.", why: "{{io}} ← {{preferirei}}" },
      { ex: "Mi [potrebbe] dare il conto?", d: ["potrei", "potremmo", "potrebbero"], exAr: "ممكن حضرتك تديني الحساب؟", why: "حضرتك ({{Lei}}) ← {{potrebbe}}" },
      { ex: "Loro [vorrebbero] venire.", d: ["vorrebbe", "vorremmo", "vorranno"], exAr: "هم كانوا عايزين ييجوا.", why: "{{loro}} ← {{vorrebbero}}" },
      { ex: "[Avrei] bisogno di una mano.", d: ["Avresti", "Avrà", "Avrebbero"], exAr: "محتاج مساعدة (بأدب).", why: "{{io}} ← {{avrei}}" },
      { ex: "Non [dovrei] mangiare così tanto.", d: ["dovresti", "dovrebbero", "dovremo"], exAr: "المفروض ماكلش كده.", why: "{{io}} ← {{dovrei}}" },
      { ex: "Potreste [parlare] più piano?", d: ["parlate", "parlereste", "parlando"], exAr: "ممكن تتكلموا أبطأ؟", why: "{{potreste}} + مصدر" },
      { ex: "Sarei [felice] di aiutarti.", d: ["felicemente", "felici", "felicità"], exAr: "يسعدني أساعدك.", why: "{{sarei}} + صفة" }
    ])
  });

  C.gram({
    id: "g12", lvl: "A2", after: "u16", title: "Gli scrivo, le dico", ar: "ضماير «له/لها»: mi, ti, gli, le", tip: "{{gli}} = ليه (أو ليهم)، {{le}} = ليها. ومع {{piacere}}: {{mi piace}} = «بيعجب ليّا».",
    sections: [
      { h: "الفكرة", p: ["لما الفعل بيتعمل **لـ**حد: {{scrivo a Marco}} ← {{gli scrivo}} (بكتبله). {{dico a Giulia}} ← {{le dico}} (بقولها)."],
        table: [["لـ", "الضمير"], ["ليّا", "{{mi}}"], ["ليك", "{{ti}}"], ["ليه", "{{gli}}"], ["ليها / لحضرتك", "{{le}} / {{Le}}"], ["لينا", "{{ci}}"], ["ليكم", "{{vi}}"], ["ليهم", "{{gli}}"]] },
      { h: "piacere بيشتغل كده", p: ["{{Mi piace}} حرفيًا «بيعجب ليّا». {{Gli piace il calcio}} (بيحب الكورة)، {{Le piacciono i gatti}} (بتحب القطط — جمع ← {{piacciono}})."] },
      { h: "فخ lo / gli", p: ["{{Lo chiamo}} (بكلمه — مفعول مباشر) لكن {{Gli telefono}} (بتصل **بيه** — {{telefonare a}}). الفعل هو اللي بيحدد."] }
    ],
    items: D3("g12", [
      { ex: "Scrivo a Marco? Sì, [gli] scrivo stasera.", d: ["lo", "le", "li"], exAr: "أكتب لماركو؟ آه، هكتبله بالليل.", why: "{{a Marco}} ← {{gli}}" },
      { ex: "Giulia? [Le] mando un messaggio.", d: ["La", "Gli", "Li"], exAr: "جوليا؟ هبعتلها رسالة.", why: "{{a Giulia}} ← {{le}}" },
      { ex: "[Mi] piace molto questa città.", d: ["Io", "Me", "Ti"], exAr: "المدينة دي عاجباني جدًا.", why: "{{piacere}}: {{mi piace}}" },
      { ex: "[Gli] piace il calcio.", d: ["Lo", "Lui", "Le"], exAr: "بيحب الكورة.", why: "«بتعجب ليه» ← {{gli}}" },
      { ex: "Le [piacciono] i gatti.", d: ["piace", "piaccio", "piacciano"], exAr: "بتحب القطط.", why: "جمع ← {{piacciono}}" },
      { ex: "[Ti] dispiace se apro?", d: ["Te", "Ci", "Tu"], exAr: "تمانع لو فتحت؟", why: "{{dispiacere}} زي {{piacere}}: {{ti dispiace}}" },
      { ex: "I miei genitori? [Gli] telefono ogni domenica.", d: ["Li", "Le", "Lo"], exAr: "أهلي؟ بكلمهم كل حد.", why: "{{telefonare a}} + هم ← {{gli}} (في الكلام اليومي)" },
      { ex: "Signora, [Le] posso offrire un caffè?", d: ["La", "Gli", "Ti"], exAr: "حضرتك، ممكن أعزمك على قهوة؟", why: "{{Lei}} (الرسمي) ← {{Le}}" },
      { ex: "Che cosa [ti] ha detto?", d: ["te", "tu", "ci"], exAr: "قالك إيه؟", why: "«لك» ← {{ti}}" },
      { ex: "[Ci] manca l'Egitto.", d: ["Noi", "Vi", "Ne"], exAr: "مصر وحشانا.", why: "{{mancare}} زي {{piacere}}: {{ci manca}}" },
      { ex: "Mi [mancano] i miei amici.", d: ["manca", "manco", "mancate"], exAr: "صحابي وحشيني.", why: "جمع ← {{mancano}}" },
      { ex: "Marco? [Lo] chiamo dopo.", d: ["Gli", "Le", "Ne"], exAr: "ماركو؟ هكلمه بعدين.", why: "{{chiamare qualcuno}} مباشر ← {{lo}}" },
      { ex: "Marco? [Gli] telefono dopo.", d: ["Lo", "La", "Ne"], exAr: "ماركو؟ هتصل بيه بعدين.", why: "{{telefonare a}} ← {{gli}}" },
      { ex: "Puoi [dirmi] l'ora?", d: ["mi dire", "dirmi lo", "dirti"], exAr: "ممكن تقولّي الساعة كام؟", why: "مع المصدر بيلزق: {{dirmi}}" },
      { ex: "[Vi] serve qualcosa?", d: ["Voi", "Ci", "Li"], exAr: "محتاجين حاجة؟", why: "«ليكم» ← {{vi}}" },
      { ex: "Non [mi] va.", d: ["io", "me", "mio"], exAr: "مش عايز / مش في المود.", why: "{{andare a qualcuno}}: {{mi va}}" }
    ])
  });

  C.gram({
    id: "g15", lvl: "A2", after: "u17", title: "Domani andrò", ar: "المستقبل (futuro): الخطط والتخمين", gens: ["conj_fut"], tip: "النهايات: {{-ò, -ai, -à, -emo, -ete, -anno}}. وبيستخدم للتخمين: {{Sarà stanco}} = تلاقيه تعبان.",
    sections: [
      { h: "الشكل", p: ["المصدر من غير آخر {{e}} + {{-ò, -ai, -à, -emo, -ete, -anno}}. و{{-are}} بيبقى {{-er-}}: {{parlare → parlerò}}."],
        table: [["", "parlare", "essere", "andare", "fare"], ["{{io}}", "{{parlerò}}", "{{sarò}}", "{{andrò}}", "{{farò}}"], ["{{tu}}", "{{parlerai}}", "{{sarai}}", "{{andrai}}", "{{farai}}"], ["{{lui/lei}}", "{{parlerà}}", "{{sarà}}", "{{andrà}}", "{{farà}}"], ["{{noi}}", "{{parleremo}}", "{{saremo}}", "{{andremo}}", "{{faremo}}"]] },
      { h: "في الكلام اليومي", p: ["الإيطاليين كتير بيقولوا المستقبل القريب بالمضارع: {{Domani vado a Milano}}. الـfuturo بيبان أكتر في الخطط البعيدة والوعود {{Te lo prometto, lo farò}}."] },
      { h: "التخمين — ده المهم", p: ["{{Dove sarà Marco?}} = يا ترى ماركو فين؟ {{Saranno le otto}} = تقريبًا الساعة تمانية. {{Avrà vent'anni}} = تقريبًا عنده عشرين سنة."] }
    ],
    items: D3("g15", [
      { ex: "L'anno prossimo [andrò] in Spagna.", d: ["andrei", "andai", "andremo"], exAr: "السنة الجاية هروح إسبانيا.", why: "{{io}} ← {{andrò}}" },
      { ex: "Quando [finirai] la tesi?", d: ["finirei", "finirà", "finiremo"], exAr: "هتخلّص الرسالة إمتى؟", why: "{{tu}} ← {{finirai}}" },
      { ex: "Domani [sarà] una lunga giornata.", d: ["sarebbe", "era", "sarò"], exAr: "بكرة هيبقى يوم طويل.", why: "{{essere}} ← {{sarà}}" },
      { ex: "Ti [chiamerò] appena arrivo.", d: ["chiamarò", "chiamerei", "chiameranno"], exAr: "هكلمك أول ما أوصل.", why: "{{-are}} ← {{-er-}}: {{chiamerò}}" },
      { ex: "Noi [faremo] una festa.", d: ["faremmo", "fanno", "farete"], exAr: "هنعمل حفلة.", why: "{{noi}} ← {{faremo}} (m واحدة)" },
      { ex: "Che ore sono? Mah, [saranno] le otto.", d: ["sarebbero", "erano", "saremo"], exAr: "الساعة كام؟ تقريبًا تمانية.", why: "تخمين ← {{saranno}}" },
      { ex: "Dov'è Marco? [Sarà] in ritardo come sempre.", d: ["Era", "Sarebbe", "Sarò"], exAr: "ماركو فين؟ تلاقيه متأخر زي كل مرة.", why: "تخمين ← {{sarà}}" },
      { ex: "Quanti anni ha? [Avrà] trent'anni.", d: ["Aveva", "Avrebbe", "Avrò"], exAr: "عنده كام سنة؟ يمكن تلاتين.", why: "تخمين ← {{avrà}}" },
      { ex: "Ve lo prometto, [verrò].", d: ["verrei", "venirò", "verrà"], exAr: "بوعدكم، هاجي.", why: "{{venire}} ← {{verrò}}" },
      { ex: "Se piove, [resteremo] a casa.", d: ["resteremmo", "restavamo", "resterete"], exAr: "لو المطر نزل هنقعد في البيت.", why: "{{noi}} ← {{resteremo}}" },
      { ex: "Loro [arriveranno] domani.", d: ["arriverebbero", "arriverà", "arrivavano"], exAr: "هم هيوصلوا بكرة.", why: "{{loro}} ← {{-anno}}" },
      { ex: "Non [potrò] venire sabato.", d: ["potrei", "potrà", "potremo"], exAr: "مش هقدر آجي يوم السبت.", why: "{{potere}} ← {{potrò}}" },
      { ex: "Vedrai che [andrà] tutto bene.", d: ["andrebbe", "andava", "andrò"], exAr: "هتشوف إن كله هيبقى تمام.", why: "{{andare}} ← {{andrà}}" },
      { ex: "Quando [avrai] tempo, chiamami.", d: ["avresti", "avrei", "avrà"], exAr: "لما يبقى عندك وقت كلمني.", why: "{{avere}} ← {{avrai}}" },
      { ex: "[Pagherò] io stavolta.", d: ["Pagarò", "Pagherei", "Pagheranno"], exAr: "أنا اللي هدفع المرة دي.", why: "{{pagare}} ← {{pagherò}} (بتزيد {{h}})" },
      { ex: "A che ora [comincerà] il film?", d: ["cominciarà", "comincerebbe", "cominceranno"], exAr: "الفيلم هيبدأ الساعة كام؟", why: "{{cominciare}} ← {{comincerà}}" }
    ])
  });

  C.gram({
    id: "g14", lvl: "A2", after: "u19", title: "Da piccolo giocavo", ar: "الماضي المستمر (imperfetto): زمان وكان بيحصل", gens: ["conj_imp"], tip: "{{imperfetto}} = الخلفية والعادة (كان بيـ…). {{passato prossimo}} = حدث خلص.",
    sections: [
      { h: "إمتى", p: ["العادة في الماضي: {{Da piccolo giocavo a calcio}} (وأنا صغير كنت بلعب كورة). الوصف: {{Era tardi, pioveva}}. وحاجة كانت بتحصل لما حاجة تانية حصلت: {{Dormivo quando hai chiamato}}."] },
      { h: "الشكل — سهل وتقريبًا من غير شواذ", p: ["{{-are → -avo}}، {{-ere → -evo}}، {{-ire → -ivo}}. النهايات: {{-vo, -vi, -va, -vamo, -vate, -vano}}. الشاذ المهم: {{essere → ero}}، {{fare → facevo}}، {{bere → bevevo}}."],
        table: [["", "parlare", "essere", "fare"], ["{{io}}", "{{parlavo}}", "{{ero}}", "{{facevo}}"], ["{{tu}}", "{{parlavi}}", "{{eri}}", "{{facevi}}"], ["{{lui/lei}}", "{{parlava}}", "{{era}}", "{{faceva}}"], ["{{noi}}", "{{parlavamo}}", "{{eravamo}}", "{{facevamo}}"]] },
      { h: "imperfetto ولا passato prossimo؟", p: ["{{Ieri ho mangiato una pizza}} (حدث واحد خلص). {{Da bambino mangiavo sempre la pizza}} (عادة). {{Mentre mangiavo, è arrivato Marco}} (الخلفية + الحدث)."] }
    ],
    items: D3("g14", [
      { ex: "Da piccolo [giocavo] a calcio.", d: ["ho giocato", "gioco", "giocherò"], exAr: "وأنا صغير كنت بلعب كورة.", why: "عادة في الماضي ← {{imperfetto}}" },
      { ex: "Quando ero in Egitto, [andavo] al mare ogni estate.", d: ["sono andato", "vado", "andrò"], exAr: "لما كنت في مصر كنت بروح البحر كل صيف.", why: "عادة ← {{andavo}}" },
      { ex: "Ieri [ero] stanchissimo.", d: ["sarò", "sono", "sarei"], exAr: "امبارح كنت تعبان جدًا.", why: "وصف حالة ← {{ero}}" },
      { ex: "[Pioveva] e faceva freddo.", d: ["Piove", "Pioverà", "Piovevano"], exAr: "كانت بتمطر والدنيا برد.", why: "وصف الجو ← {{imperfetto}}" },
      { ex: "[Dormivo] quando mi hai chiamato.", d: ["Ho dormito", "Dormo", "Dormirò"], exAr: "كنت نايم لما كلمتني.", why: "الخلفية ← {{dormivo}}" },
      { ex: "Mentre [cucinavo], è saltata la corrente.", d: ["ho cucinato", "cucino", "cucinerò"], exAr: "وأنا بطبخ الكهربا قطعت.", why: "{{mentre}} + {{imperfetto}}" },
      { ex: "Ieri sera [ho visto] un bel film.", d: ["vedevo", "vedo", "vedrò"], exAr: "امبارح بالليل شفت فيلم حلو.", why: "حدث واحد خلص ← {{passato prossimo}}" },
      { ex: "Da bambini [eravamo] molto vicini.", d: ["siamo", "saremo", "eravate"], exAr: "واحنا صغيرين كنا قريبين جدًا.", why: "{{noi}} ← {{eravamo}}" },
      { ex: "Che cosa [facevi] a quell'ora?", d: ["fai", "farai", "faresti"], exAr: "كنت بتعمل إيه الساعة دي؟", why: "{{fare}} ← {{facevi}}" },
      { ex: "Mia nonna [aveva] un giardino enorme.", d: ["ha", "avrà", "avrebbe"], exAr: "جدتي كان عندها جنينة ضخمة.", why: "وصف ← {{aveva}}" },
      { ex: "Prima [bevevo] tre caffè al giorno.", d: ["bevo", "berrò", "bevevamo"], exAr: "زمان كنت بشرب تلات قهوات في اليوم.", why: "{{bere}} ← {{bevevo}}" },
      { ex: "I miei genitori [lavoravano] tanto.", d: ["lavorano", "lavoreranno", "lavorava"], exAr: "أهلي كانوا بيشتغلوا كتير.", why: "{{loro}} ← {{-avano}}" },
      { ex: "[C'era] tanta gente alla festa.", d: ["C'è", "Ci sarà", "C'erano"], exAr: "كان فيه ناس كتير في الحفلة.", why: "وصف ← {{c'era}}" },
      { ex: "Volevo [dirti] una cosa.", d: ["ti dire", "dirmi", "dirci"], exAr: "كنت عايز أقولك حاجة.", why: "{{volevo}} = طلب مؤدب كمان" },
      { ex: "Quando sono arrivato, Marco [era] già uscito.", d: ["è", "sarà", "sarebbe"], exAr: "لما وصلت ماركو كان خرج خلاص.", why: "حالة في الخلفية ← {{era}}" },
      { ex: "Non [sapevo] che eri qui!", d: ["so", "saprò", "sapeva"], exAr: "ماكنتش أعرف إنك هنا!", why: "{{sapere}} في الماضي غالبًا ← {{sapevo}}" }
    ])
  });

  /* hook the new lessons into the A2 units' grammar needs */
  C.A2NEEDS = { u12: ["g11"], u14: ["g13"], u15: ["g16"], u16: ["g12"], u17: ["g15"], u19: ["g14"], u20: ["g14", "g16"] };
})();
