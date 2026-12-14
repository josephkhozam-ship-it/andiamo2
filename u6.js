C.unit({
 id: "u6", lvl: "A1", title: "Casa e cantiere", ar: "البيت، الموقع ومواد البناء", gram: "g6",
 intro: "مفردات البيت ومعاها لغة الشغل: المسقط، القطاع، الخرسانة المسلحة والعزل الحراري. دي الكلمات اللي هتسمعها في الستوديو وفي الموقع.",
 items: [...C.add([
  { id: "u6.casa", it: "casa", art: "la", pl: "case", ar: "بيت", g: "room", ex: "Torno a [casa] alle sette.", exAr: "برجع البيت الساعة سبعة.", note: "«في البيت» = {{a casa}} من غير أداة." },
  { id: "u6.appartamento", it: "appartamento", art: "l'", pl: "appartamenti", ar: "شقة", g: "room", ex: "Cerco un [appartamento] vicino al Politecnico.", exAr: "بدوّر على شقة قريبة من البوليتكنيكو." },
  { id: "u6.monolocale", it: "monolocale / bilocale", ar: "ستوديو (أوضة واحدة) / شقة أوضتين", g: "room", ex: "Un [bilocale] a Milano costa un occhio della testa.", exAr: "شقة أوضتين في ميلانو غالية نار.", note: "في إعلانات الإيجار: {{monolocale}} = أوضة واحدة، {{bilocale}} = أوضة وصالة، {{trilocale}} = تلات أوض." },
  { id: "u6.stanza", it: "stanza", art: "la", pl: "stanze", ar: "أوضة", g: "room", ex: "Affitto una [stanza] singola.", exAr: "بأجّر أوضة فردي." },
  { id: "u6.cameraletto", it: "camera da letto", art: "la", ar: "أوضة النوم", g: "room", ex: "La [camera da letto] dà sul lago.", exAr: "أوضة النوم بتطل على البحيرة.", note: "{{dare su}} = يطل على. جملة إعلانات عقارات كلاسيكية." },
  { id: "u6.soggiorno", it: "soggiorno", art: "il", ar: "الصالة / الليفنج", g: "room", ex: "Il [soggiorno] è luminoso.", exAr: "الصالة منوّرة." },
  { id: "u6.cucina", it: "cucina", art: "la", ar: "مطبخ (وكمان طبخ)", g: "room", ex: "La [cucina] è piccola ma abitabile.", exAr: "المطبخ صغير بس ينفع تقعد فيه.", note: "{{cucina abitabile}} = مطبخ فيه مكان للأكل. {{angolo cottura}} = ركن طبخ في الصالة." },
  { id: "u6.bagno", it: "bagno", art: "il", ar: "حمام", g: "room", ex: "Scusi, dov'è il [bagno]?", exAr: "لو سمحت، الحمام فين؟" },
  { id: "u6.balcone", it: "balcone", art: "il", ar: "بلكونة", g: "room", ex: "Fumo solo sul [balcone].", exAr: "بشرب سجاير في البلكونة بس." },
  { id: "u6.finestra", it: "finestra", art: "la", pl: "finestre", ar: "شباك", g: "part", ex: "Apri la [finestra], fa caldo!", exAr: "افتح الشباك، الدنيا حر!" },
  { id: "u6.porta", it: "porta", art: "la", pl: "porte", ar: "باب", g: "part", ex: "Chiudi la [porta], c'è corrente.", exAr: "اقفل الباب، فيه تيار هوا." },
  { id: "u6.piano", it: "piano", art: "il", ar: "دور (طابق) / مستوى", g: "part", ex: "Abito al terzo [piano] senza ascensore.", exAr: "ساكن في الدور التالت من غير أسانسير.", note: "{{piano terra}} = الدور الأرضي. و{{piano}} كمان = «بالراحة» ({{più piano}}) و«خطة»." },
  { id: "u6.ascensore", it: "ascensore", art: "l'", ar: "أسانسير", g: "part", ex: "L'[ascensore] è guasto, di nuovo.", exAr: "الأسانسير عطلان، تاني." },
  { id: "u6.scale", it: "scale", art: "le", ar: "سلم", g: "part", ex: "Prendo le [scale], è più veloce.", exAr: "هطلع على السلم، أسرع.", note: "دايمًا جمع: {{le scale}}." },
  { id: "u6.tetto", it: "tetto", art: "il", pl: "tetti", ar: "سقف (من برّه)", g: "part", ex: "Un [tetto] a capanna, come in Norvegia.", exAr: "سقف جمالون، زي النرويج.", note: "{{tetto}} = السقف من برّه. {{soffitto}} = السقف من جوه." },
  { id: "u6.soffitto", it: "soffitto", art: "il", ar: "سقف (من جوه)", g: "part", ex: "Il [soffitto] è alto quattro metri.", exAr: "السقف ارتفاعه أربعة متر." },
  { id: "u6.parete", it: "parete", art: "la", pl: "pareti", ar: "حيطة (من جوه)", g: "part", ex: "Una [parete] di vetro separa lo studio.", exAr: "حيطة إزاز بتفصل الستوديو.", note: "{{parete}} = حيطة داخلية/جدار. {{muro}} = سور/حيطة سميكة." },
  { id: "u6.pavimento", it: "pavimento", art: "il", ar: "أرضية", g: "part", ex: "Il [pavimento] è in legno di rovere.", exAr: "الأرضية خشب بلوط." },
  { id: "u6.facciata", it: "facciata", art: "la", pl: "facciate", ar: "واجهة", g: "arch", ex: "La [facciata] ventilata protegge dal sole.", exAr: "الواجهة المهوّاة بتحمي من الشمس." },
  { id: "u6.copertura", it: "copertura", art: "la", ar: "السقف (كعنصر إنشائي) / التغطية", g: "arch", ex: "La [copertura] è in pannelli sandwich.", exAr: "التغطية ساندوتش بانل." },
  { id: "u6.grondaia", it: "grondaia", art: "la", ar: "مزراب / جَتَر", g: "arch", ex: "La [grondaia] perde acqua.", exAr: "المزراب بيسرّب مية." },
  { id: "u6.trave", it: "trave", art: "la", pl: "travi", ar: "كمرة", g: "arch", ex: "La [trave] in acciaio è a vista.", exAr: "الكمرة الحديد ظاهرة.", note: "خلي بالك: {{la trave}} مؤنث." },
  { id: "u6.pilastro", it: "pilastro", art: "il", pl: "pilastri", ar: "عمود (خرساني/إنشائي)", g: "arch", ex: "Il [pilastro] porta tutto il carico.", exAr: "العمود شايل كل الحمل.", note: "{{pilastro}} في الإنشاءات، {{colonna}} في العمارة الكلاسيكية." },
  { id: "u6.fondazioni", it: "fondazioni", art: "le", ar: "أساسات", g: "arch", ex: "Le [fondazioni] sono su pali.", exAr: "الأساسات على خوازيق." },
  { id: "u6.calcestruzzo", it: "calcestruzzo armato", art: "il", ar: "خرسانة مسلحة", g: "mat", ex: "La struttura è in [calcestruzzo armato].", exAr: "الهيكل خرسانة مسلحة.", note: "في الكلام اليومي بيقولوا {{cemento armato}}، بس في الشغل {{calcestruzzo}} أدق." },
  { id: "u6.acciaio", it: "acciaio", art: "l'", ar: "صلب / حديد", g: "mat", ex: "Una struttura in [acciaio] è più leggera.", exAr: "هيكل الصلب أخف." },
  { id: "u6.legno", it: "legno", art: "il", ar: "خشب", g: "mat", ex: "Il [legno] lamellare è molto usato in Norvegia.", exAr: "الخشب الملصوق (جلولام) مستخدم جدًا في النرويج.", artWhy: "مذكر بيبدأ بحرف ساكن عادي ← il" },
  { id: "u6.vetro", it: "vetro", art: "il", ar: "إزاز", g: "mat", ex: "Una facciata in [vetro] strutturale.", exAr: "واجهة إزاز إنشائي." },
  { id: "u6.mattone", it: "mattone", art: "il", pl: "mattoni", ar: "طوب", g: "mat", ex: "Le case di Milano sono in [mattoni] rossi.", exAr: "بيوت ميلانو طوب أحمر." },
  { id: "u6.pietra", it: "pietra", art: "la", ar: "حجر", g: "mat", ex: "Un muro in [pietra] locale.", exAr: "حيطة حجر محلي." },
  { id: "u6.isolamento", it: "isolamento termico", art: "l'", ar: "عزل حراري", g: "mat", ex: "L'[isolamento termico] deve essere continuo.", exAr: "العزل الحراري لازم يبقى متصل." },
  { id: "u6.cantiere", it: "cantiere", art: "il", ar: "موقع البناء", g: "work", ex: "Domani visitiamo il [cantiere].", exAr: "بكرة هنزور الموقع.", note: "اليافطة المشهورة: {{Lavori in corso}} = أعمال جارية." },
  { id: "u6.progetto", it: "progetto", art: "il", pl: "progetti", ar: "مشروع / تصميم", g: "work", ex: "Il [progetto] è quasi finito.", exAr: "المشروع قرّب يخلص.", note: "{{progettare}} = يصمم. {{progettista}} = المصمم." },
  { id: "u6.pianta", it: "pianta", art: "la", ar: "مسقط أفقي (وكمان نبات)", g: "work", ex: "Guarda la [pianta] del piano terra.", exAr: "بص على مسقط الدور الأرضي." },
  { id: "u6.sezione", it: "sezione", art: "la", ar: "قطاع", g: "work", ex: "Mi manca la [sezione] trasversale.", exAr: "ناقصني القطاع العرضي." },
  { id: "u6.prospetto", it: "prospetto", art: "il", ar: "واجهة (رسم) / Elevation", g: "work", ex: "Il [prospetto] nord è troppo chiuso.", exAr: "الواجهة الشمالية مقفولة قوي." },
  { id: "u6.plastico", it: "plastico", art: "il", ar: "ماكيت", g: "work", ex: "Il [plastico] è in scala 1:200.", exAr: "الماكيت بمقياس ١:٢٠٠.", note: "مش plastic! {{plastico}} = الماكيت. والمقياس: {{scala uno a duecento}}." },
  { id: "u6.metriquadri", it: "metri quadri", ar: "متر مربع", ex: "L'appartamento è di sessanta [metri quadri].", exAr: "الشقة ستين متر مربع.", note: "بيكتبوها {{mq}} أو {{m²}}." },
  { id: "u6.luminoso", it: "luminoso", ar: "منوّر (فيه نور طبيعي)", ex: "Cerco una casa [luminosa] e silenziosa.", exAr: "بدوّر على بيت منوّر وهادي." },
  { id: "u6.ristrutturare", it: "ristrutturare", ar: "يجدد / يعمل ترميم", ex: "Vogliono [ristrutturare] la vecchia fabbrica.", exAr: "عايزين يجددوا المصنع القديم." },
  { id: "u6.inaffitto", it: "in affitto", ar: "للإيجار", ex: "Questo bilocale è [in affitto], non in vendita.", exAr: "الشقة دي للإيجار مش للبيع.", note: "{{in vendita}} = للبيع. {{spese condominiali}} = مصاريف العمارة." }
 ], { node: "u6", kind: "w" }), "nb.freddo", "nb.arrivo", "nb.occhiata", "nb.strumento"],
 pills: [
  { t: "in legno = خشب", b: "مادة الحاجة بـ{{in}}: {{una casa in legno}}، {{una struttura in acciaio}}، {{un muro in pietra}}. (وكمان {{di}} بتنفع: {{un tavolo di legno}}.)" },
  { t: "c'è / ci sono في البيت", b: "{{Nell'appartamento c'è un balcone e ci sono due bagni}}. حاجة واحدة {{c'è}}، أكتر {{ci sono}}. مفيدة جدًا وانت بتوصف مشروع." }
 ],
 story: {
  title: "Il plastico",
  lines: [
   ["Sono le due di notte. Karim e Giulia sono nello studio del Politecnico.", "الساعة اتنين بالليل. كريم وجوليا في ستوديو البوليتكنيكو."],
   ["Domani c'è la revisione con il professor Bianchi.", "بكرة فيه مراجعة مع البروفيسور بيانكي."],
   ["Il plastico è in scala 1:100: legno, vetro e tanta colla.", "الماكيت مقياس ١:١٠٠: خشب وإزاز وكمية غرا."],
   ["«Manca la copertura», dice Giulia. «E le travi.»", "«ناقص السقف»، جوليا بتقول. «والكمرات.»"],
   ["«E il tetto? Non ce la faccio più.»", "«والسقف؟ أنا مش قادر خلاص.»"],
   ["Marco entra con tre caffè: «Ragazzi, ci penso io alla facciata!»", "ماركو بيدخل ومعاه تلات قهاوي: «يا شباب، سيبوا الواجهة عليّا!»"],
   ["Dopo un'ora la facciata è... rosa.", "بعد ساعة الواجهة… بقت بمبي."],
   ["«Marco! Il progetto è in pietra e acciaio, non è una casa di Barbie!»", "«ماركو! المشروع حجر وصلب، مش بيت باربي!»"],
   ["Alle nove il professore guarda il plastico per un minuto. Silenzio.", "الساعة تسعة البروفيسور بيبص على الماكيت دقيقة. سكوت."],
   ["«Interessante. La sezione funziona, la pianta è chiara...»", "«مثير. القطاع شغّال، والمسقط واضح…»"],
   ["«Ma la facciata rosa... è coraggiosa. Mi piace.»", "«بس الواجهة البمبي… جريئة. عجبتني.»"],
   ["Marco sorride. Giulia e Karim non ci possono credere.", "ماركو بيبتسم. وجوليا وكريم مش مصدّقين."]
  ],
  qs: [
   { q: "In che scala è il plastico?", o: ["1:100", "1:200", "1:50", "1:1000"], a: 0 },
   { q: "Che cosa manca al plastico?", o: ["La copertura e le travi", "Le fondazioni", "Le finestre", "Il balcone"], a: 0 },
   { q: "Di che colore è la facciata di Marco?", o: ["Rosa", "Rossa", "Grigia", "Bianca"], a: 0 },
   { q: "المشروع الأصلي مصمم بأنهي مواد؟", o: ["حجر وصلب", "خشب وإزاز", "طوب أحمر", "خرسانة بس"], a: 0 },
   { q: "البروفيسور قال إيه عن الواجهة البمبي؟", o: ["إنها جريئة وعجبته", "إنها وحشة جدًا", "إنها لازم تتغير", "مقالش حاجة"], a: 0 }
  ]
 },
 culture: {
  title: "Bosco Verticale: غابة على عمارتين في ميلانو",
  body: [
   "في حي **Porta Nuova** في ميلانو فيه برجين سكنيين اسمهم {{Bosco Verticale}} («الغابة الرأسية»)، من تصميم المعماري **ستيفانو بويري**، واتفتحوا سنة **2014**. البلكونات فيها حوالي **٨٠٠ شجرة** وآلاف النباتات، والفكرة إن الخضرة دي تقلّل الحرارة والتراب في المدينة.",
   "البرجين أخدوا جايزة {{International Highrise Award}} سنة 2014، وبقوا رمز لميلانو الجديدة. صيانة الشجر بتعملها فرقة اسمهم {{i giardinieri volanti}} («الجناينية الطايرين») بيتدلّوا بالحبال من السطح!",
   "وقبلها بخمسين سنة، ميلانو كان رمزها برج **Pirellone** بتاع **جيو بونتي** (1960): من أوائل ناطحات السحاب الخرسانية الرفيعة في أوروبا."
  ],
  lines: [["Il Bosco Verticale è a Milano, nel quartiere Porta Nuova.", "البوسكو فيرتيكالي في ميلانو، في حي بورتا نوفا."], ["Sui balconi ci sono centinaia di alberi.", "على البلكونات فيه مئات الشجر."]],
  qs: [
   { q: "مين صمم Bosco Verticale؟", o: ["ستيفانو بويري", "رينزو بيانو", "جيو بونتي", "ألدو روسي"], a: 0 },
   { q: "i giardinieri volanti بيعملوا إيه؟", o: ["بيصونوا الشجر وهم متدليين بالحبال", "بيصمموا الحدائق", "بيطيّروا درونز", "بينضفوا الإزاز"], a: 0 }
  ]
 }
});
