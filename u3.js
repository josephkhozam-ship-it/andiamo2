C.unit({
 id: "u3", lvl: "A1", title: "Parli italiano?", ar: "البلاد، الجنسيات واللغات", gram: "g3",
 intro: "أول يوم في الكورس الدولي في البوليتكنيكو: ٢٠ جنسية في أوضة واحدة، وماركو اللي بيبالغ في كل حاجة.",
 items: [...C.add([
  { id: "u3.italia", it: "Italia — italiano", ar: "إيطاليا — إيطالي", g: "c", ex: "In [Italia] si parla italiano.", exAr: "في إيطاليا بيتكلموا إيطالي." },
  { id: "u3.egitto", it: "Egitto — egiziano", ar: "مصر — مصري", g: "c", ex: "Vengo dall'[Egitto].", exAr: "أنا جاي من مصر.", note: "{{Vengo dall'Egitto}} = جاي من مصر. {{Sono egiziano}} = أنا مصري." },
  { id: "u3.francia", it: "Francia — francese", ar: "فرنسا — فرنساوي", g: "c", ex: "Claire è [francese], di Lione.", exAr: "كلير فرنساوية، من ليون.", note: "الجنسيات اللي بتنتهي بـ{{-ese}} نفس الشكل للولد والبنت: {{lui è francese, lei è francese}}." },
  { id: "u3.germania", it: "Germania — tedesco", ar: "ألمانيا — ألماني", g: "c", ex: "Jonas è [tedesco], ma vive a Milano.", exAr: "يوناس ألماني، بس عايش في ميلانو.", note: "خلي بالك: ألماني = {{tedesco}} مش germanico!" },
  { id: "u3.spagna", it: "Spagna — spagnolo", ar: "إسبانيا — إسباني", g: "c", ex: "Lo [spagnolo] e l'italiano sono simili.", exAr: "الإسباني والإيطالي شبه بعض." },
  { id: "u3.inghilterra", it: "Inghilterra — inglese", ar: "إنجلترا — إنجليزي", g: "c", ex: "Parlo [inglese] molto meglio dell'italiano.", exAr: "بتكلم إنجليزي أحسن من الإيطالي بكتير." },
  { id: "u3.statiuniti", it: "Stati Uniti — americano", ar: "أمريكا — أمريكاني", g: "c", ex: "Il prof è [americano] ma parla italiano perfetto.", exAr: "البروفيسور أمريكاني بس بيتكلم إيطالي ممتاز." },
  { id: "u3.cina", it: "Cina — cinese", ar: "الصين — صيني", g: "c", ex: "Li Wei è [cinese], di Shanghai.", exAr: "لي وي صيني، من شنغهاي." },
  { id: "u3.giappone", it: "Giappone — giapponese", ar: "اليابان — ياباني", g: "c", ex: "L'architettura [giapponese] è minimalista.", exAr: "العمارة اليابانية بسيطة (مينيماليست)." },
  { id: "u3.svizzera", it: "Svizzera — svizzero", ar: "سويسرا — سويسري", g: "c", ex: "La [Svizzera] è a un'ora da Lecco.", exAr: "سويسرا على بعد ساعة من لِكّو.", note: "في سويسرا جزء بيتكلم إيطالي: {{Ticino}}، وعاصمته {{Lugano}}." },
  { id: "u3.grecia", it: "Grecia — greco", ar: "اليونان — يوناني", g: "c", ex: "Il tempio [greco] ha colonne doriche.", exAr: "المعبد اليوناني فيه أعمدة دوريّة." },
  { id: "u3.marocco", it: "Marocco — marocchino", ar: "المغرب — مغربي", g: "c", ex: "Il mio coinquilino è [marocchino].", exAr: "اللي ساكن معايا مغربي.", note: "{{marocchino}} كمان اسم قهوة في ميلانو: إسبريسو + كاكاو + رغوة لبن!" },
  { id: "u3.brasile", it: "Brasile — brasiliano", ar: "البرازيل — برازيلي", g: "c", ex: "Ana è [brasiliana], di San Paolo.", exAr: "آنا برازيلية، من ساو باولو." },
  { id: "u3.portogallo", it: "Portogallo — portoghese", ar: "البرتغال — برتغالي", g: "c", ex: "Ho un amico [portoghese] a Lisbona.", exAr: "عندي صاحب برتغالي في لشبونة." },
  { id: "u3.danimarca", it: "Danimarca — danese", ar: "الدنمارك — دنماركي", g: "c", ex: "Gli studi [danesi] come BIG sono famosi.", exAr: "المكاتب الدنماركية زي BIG مشهورة." },
  { id: "u3.norvegia", it: "Norvegia — norvegese", ar: "النرويج — نرويجي", g: "c", ex: "Le case [norvegesi] hanno tetti a capanna.", exAr: "البيوت النرويجية سقفها جمالون." },
  { id: "u3.paesibassi", it: "Paesi Bassi — olandese", ar: "هولندا — هولندي", g: "c", ex: "MVRDV è uno studio [olandese].", exAr: "MVRDV مكتب هولندي." },
  { id: "u3.arabo", it: "arabo", ar: "عربي (اللغة)", g: "c", ex: "Parlo [arabo] e inglese.", exAr: "بتكلم عربي وإنجليزي." },
  { id: "u3.parli", it: "Parli italiano?", ar: "بتتكلم إيطالي؟", g: "lang", ex: "[Parli italiano]? — Un po'.", exAr: "بتتكلم إيطالي؟ — شوية." },
  { id: "u3.unpo", it: "Parlo un po' d'italiano", ar: "بتكلم شوية إيطالي", g: "lang", ex: "[Parlo un po'] d'italiano, ma capisco di più.", exAr: "بتكلم شوية إيطالي، بس بفهم أكتر." },
  { id: "u3.piupiano", it: "Più piano, per favore", ar: "أبطأ لو سمحت", g: "lang", ex: "Scusi, [più piano], per favore!", exAr: "لو سمحت، أبطأ!", sit: "حد بيتكلم بسرعة الصاروخ" },
  { id: "u3.comesidice", it: "Come si dice... in italiano?", ar: "إزاي تتقال ... بالإيطالي؟", g: "lang", ex: "[Come si dice] «window» in italiano? — Finestra.", exAr: "إزاي تتقال window بالإيطالي؟ — Finestra.", sit: "مش فاكر كلمة وعايز تسأل" },
  { id: "u3.chesignifica", it: "Che significa?", ar: "يعني إيه؟", g: "lang", ex: "«Boh»? [Che significa]?", exAr: "«بوه»؟ يعني إيه؟", sit: "سمعت كلمة مش فاهمها" },
  { id: "u3.nonhocapito", it: "Non ho capito", ar: "مفهمتش", g: "lang", ex: "Scusa, [non ho capito]. Puoi ripetere?", exAr: "معلش، مفهمتش. ممكن تعيد؟" },
  { id: "u3.vengoda", it: "Vengo da...", ar: "أنا جاي من...", ex: "[Vengo da] Il Cairo, in Egitto.", exAr: "أنا جاي من القاهرة، في مصر." },
  { id: "u3.abitoa", it: "Abito a Lecco", ar: "ساكن في لِكّو", ex: "[Abito a] Lecco, vicino al lago.", exAr: "ساكن في لِكّو، جنب البحيرة.", note: "مدينة ← {{a}}: {{abito a Milano}}. بلد ← {{in}}: {{abito in Italia}}." },
  { id: "u3.lingua", it: "lingua", art: "la", pl: "lingue", ar: "لغة (وكمان لسان)", ex: "L'italiano è una [lingua] musicale.", exAr: "الإيطالي لغة موسيقية." },
  { id: "u3.paese", it: "paese", art: "il", pl: "paesi", ar: "بلد / قرية", ex: "Il mio [paese] è l'Egitto.", exAr: "بلدي مصر.", note: "{{paese}} = بلد، وكمان قرية صغيرة. {{il Bel Paese}} = إيطاليا." },
  { id: "u3.amico", it: "amico", art: "l'", pl: "amici", ar: "صاحب", ex: "Marco è un [amico] di Giulia.", exAr: "ماركو صاحب جوليا.", artWhy: "بتبدأ بحرف متحرك ← l'" },
  { id: "u3.zaino", it: "zaino", art: "lo", pl: "zaini", ar: "شنطة ضهر", ex: "Ho dimenticato [lo zaino] in aula!", exAr: "نسيت الشنطة في القاعة!", artWhy: "بيبدأ بـ z ← lo" }
 ], { node: "u3", kind: "w" }), "nb.puoiripetere", "nb.esagera"],
 pills: [
  { at: 4, t: "ولد ولا بنت؟", b: "الصفات اللي بتنتهي بـ{{-o}} بتتغير: {{egiziano / egiziana}}، {{tedesco / tedesca}}. اللي بتنتهي بـ{{-e}} ثابتة: {{francese, inglese, cinese}} للاتنين. سهلة!" },
  { at: 24, t: "a ولا in؟", b: "مع المدن {{a}}: {{a Roma, a Lecco}}. مع البلاد {{in}}: {{in Italia, in Egitto}}. وجاي من: {{da}}: {{vengo da Milano}}، ومع البلاد {{dall'Egitto}}، {{dalla Francia}} (هتفهم الحاجات دي في درس الحروف)." }
 ],
 story: {
  title: "Venti nazionalità in un'aula",
  lines: [
   ["Prima lezione. In aula ci sono studenti di venti paesi.", "أول محاضرة. في القاعة فيه طلبة من ٢٠ بلد."],
   ["Il professore è svizzero, di Lugano. Parla italiano, francese, tedesco e inglese.", "البروفيسور سويسري، من لوجانو. بيتكلم إيطالي وفرنساوي وألماني وإنجليزي."],
   ["«Presentatevi! Nome e paese, per favore.»", "«عرّفوا نفسكم! الاسم والبلد لو سمحتوا.»"],
   ["«Mi chiamo Ana, sono brasiliana.» «Io sono Li Wei, vengo dalla Cina.»", "«اسمي آنا، برازيلية.» «أنا لي وي، جاي من الصين.»"],
   ["«Sono Karim, sono egiziano. Parlo arabo, inglese... e un po' d'italiano.»", "«أنا كريم، مصري. بتكلم عربي وإنجليزي… وشوية إيطالي.»"],
   ["Un ragazzo alza la mano: «Io sono Marco, di Milano. Parlo sette lingue!»", "ولد بيرفع إيده: «أنا ماركو، من ميلانو. بتكلم سبع لغات!»"],
   ["Giulia sussurra a Karim: «Marco esagera sempre. Parla italiano e milanese.»", "جوليا بتوشوش لكريم: «ماركو دايمًا بيبالغ. بيتكلم إيطالي وميلانيزي.»"],
   ["Il professore parla veloce. Velocissimo.", "البروفيسور بيتكلم بسرعة. بسرعة جدًا."],
   ["Karim alza la mano: «Scusi... più piano, per favore?»", "كريم بيرفع إيده: «لو سمحت… أبطأ؟»"],
   ["Tutti ridono. Poi Ana dice: «Grazie! Non ho capito niente neanch'io.»", "الكل بيضحك. بعدين آنا بتقول: «شكرًا! وأنا كمان مفهمتش حاجة.»"],
   ["Venti studenti alzano la mano. Il professore sorride: «Va bene, va bene.»", "عشرين طالب بيرفعوا إيدهم. البروفيسور بيبتسم: «ماشي، ماشي.»"]
  ],
  qs: [
   { q: "Di dov'è il professore?", o: ["Di Lugano, in Svizzera", "Di Milano", "Di Lione, in Francia", "Di Berlino"], a: 0 },
   { q: "Quante lingue parla Marco, davvero?", o: ["Italiano e milanese", "Sette lingue", "Solo inglese", "Quattro lingue"], a: 0 },
   { q: "Ana di dov'è?", o: ["È brasiliana", "È cinese", "È spagnola", "È portoghese"], a: 0 },
   { q: "كريم طلب إيه من البروفيسور؟", o: ["يتكلم أبطأ", "يعيد المحاضرة بكرة", "يتكلم إنجليزي", "يكتب على السبورة"], a: 0 },
   { q: "ليه الكل رفع إيده في الآخر؟", o: ["عشان محدش فهم حاجة", "عشان عايزين يمشوا", "عشان عندهم سؤال عن الامتحان", "عشان بيحيّوا البروفيسور"], a: 0 }
  ]
 },
 culture: {
  title: "دانتي: الراجل اللي اخترع الإيطالي تقريبًا",
  body: [
   "لما إيطاليا اتوحّدت سنة 1861، معظم الناس **مكانوش بيتكلموا إيطالي**! كل واحد كان بيتكلم لهجة منطقته: النابوليتاني، الصقلي، الفينيسي، الميلانيزي… والعالم اللغوي **تُليو دي ماورو** قدّر إن نسبة اللي بيتكلموا الإيطالي الموحّد ساعتها كانت حوالي **2.5%** بس.",
   "الإيطالي اللي بتتعلمه النهارده أصله **لهجة فلورنسا**، اللغة اللي كتب بيها **دانتي أليغييري** {{La Divina Commedia}} («الكوميديا الإلهية») في أوائل القرن الـ14. عشان كده دانتي اسمه {{il padre della lingua italiana}}.",
   "مين وحّد اللغة فعلًا؟ **التلفزيون**! من 1960 لـ1968 برنامج اسمه {{Non è mai troppo tardi}} («عمره ما بيبقى متأخر») علّم ملايين الكبار يقروا ويكتبوا. يعني لو حاسس إنك كبرت على التعلم… عمره ما بيبقى متأخر."
  ],
  lines: [["Dante è il padre della lingua italiana.", "دانتي أبو اللغة الإيطالية."], ["Non è mai troppo tardi per imparare.", "عمره ما بيبقى متأخر عشان تتعلم."]],
  qs: [
   { q: "الإيطالي الموحّد أصله لهجة أنهي مدينة؟", o: ["فلورنسا", "روما", "ميلانو", "نابولي"], a: 0 },
   { q: "«Non è mai troppo tardi» كان إيه؟", o: ["برنامج تلفزيون علّم الكبار القراية", "رواية لدانتي", "أغنية مشهورة", "شعار الوحدة الإيطالية"], a: 0 }
  ]
 }
});
