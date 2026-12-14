C.unit({
 id: "u1", lvl: "A1", title: "Piacere!", ar: "أول لقاء: تسلّم وتعرّف نفسك", gram: "g1",
 intro: "هنا هتقابل **كريم**، طالب عمارة مصري لسه واصل لِكّو، و**جوليا**، زميلته اللي لسانها طويل. هتمشي معاهم الكورس كله.",
 items: [...C.add([
  { id: "u1.ciao", it: "Ciao!", ar: "أهلاً / سلام (للصحاب)", g: "greet", ex: "[Ciao], Giulia! Come va?", exAr: "أهلاً يا جوليا! إيه الأخبار؟", sit: "قابلت زميلتك في الجامعة", note: "{{Ciao}} بتتقال في الأول وفي الآخر، بس مع الناس اللي بتقولهم «انت»." },
  { id: "u1.buongiorno", it: "Buongiorno", ar: "صباح الخير", g: "greet", ex: "[Buongiorno], un caffè per favore.", exAr: "صباح الخير، قهوة لو سمحت.", sit: "داخل كافيه الساعة ٩ الصبح", note: "لحد الضهر تقريبًا. وبتنفع رسمي." },
  { id: "u1.buonasera", it: "Buonasera", ar: "مساء الخير", g: "greet", ex: "[Buonasera], signora Pina!", exAr: "مساء الخير يا مدام بينا!", sit: "داخل محل الساعة ٦ المغرب", note: "من بعد الضهر/العصر تقريبًا." },
  { id: "u1.salve", it: "Salve", ar: "أهلاً (محايدة: مش رسمي قوي ولا صحاب)", g: "greet", ex: "[Salve], posso entrare?", exAr: "أهلاً، ممكن أدخل؟", sit: "داخل مكتب إداري ومش عارف تقول ciao ولا buongiorno", note: "كلمة «سلامة الطوارئ»: لما تحتار، قول {{Salve}}." },
  { id: "u1.arrivederci", it: "Arrivederci", ar: "مع السلامة", g: "bye", ex: "Grazie mille, [arrivederci]!", exAr: "شكرًا جدًا، مع السلامة!", sit: "خارج من محل" },
  { id: "u1.adopo", it: "A dopo!", ar: "أشوفك بعدين (النهارده)", g: "bye", ex: "Vado a lezione, [a dopo]!", exAr: "رايح المحاضرة، أشوفك بعدين!" },
  { id: "u1.adomani", it: "A domani!", ar: "أشوفك بكرة", g: "bye", ex: "Ciao ragazzi, [a domani]!", exAr: "سلام يا شباب، أشوفكم بكرة!" },
  { id: "u1.piacere", it: "Piacere", ar: "تشرفنا", ex: "Io sono Karim. — [Piacere], Giulia.", exAr: "أنا كريم. — تشرفنا، جوليا.", sit: "حد اتعرّف عليك لأول مرة", note: "بتتقال وانت بتسلّم باليد. وفيه {{Piacere mio}} = الشرف ليّا." },
  { id: "u1.comechiami", it: "Come ti chiami?", ar: "اسمك إيه؟", g: "ask", ex: "Ciao! [Come ti chiami]?", exAr: "أهلاً! اسمك إيه؟", note: "رسمي: {{Come si chiama?}}" },
  { id: "u1.michiamo", it: "Mi chiamo Karim", ar: "اسمي كريم", ex: "[Mi chiamo] Karim, e tu?", exAr: "اسمي كريم، وانت؟", note: "حرفيًا «بنادي نفسي». شكلها غريب بس احفظها كده." },
  { id: "u1.didove", it: "Di dove sei?", ar: "انت منين؟", g: "ask", ex: "[Di dove sei]? Hai un accento strano.", exAr: "انت منين؟ لهجتك غريبة.", note: "رسمي: {{Di dov'è?}}" },
  { id: "u1.egiziano", it: "Sono egiziano", ar: "أنا مصري", ex: "[Sono egiziano], del Cairo.", exAr: "أنا مصري، من القاهرة.", note: "بنت: {{egiziana}}. وأسماء الجنسيات بحرف صغير في الإيطالي." },
  { id: "u1.comestai", it: "Come stai?", ar: "عامل إيه؟", g: "ask", ex: "Ciao Marco, [come stai]?", exAr: "أهلاً ماركو، عامل إيه؟", note: "رسمي: {{Come sta?}}. ومع الصحاب كتير: {{Come va?}}" },
  { id: "u1.stobene", it: "Sto bene", ar: "أنا كويس", g: "fine", ex: "[Sto bene], grazie. E tu?", exAr: "أنا كويس، شكرًا. وانت؟" },
  { id: "u1.cosicosi", it: "Così così", ar: "نص نص", g: "fine", ex: "Come va? — Mah, [così così].", exAr: "إيه الأخبار؟ — يعني، نص نص." },
  { id: "u1.tuttobene", it: "Tutto bene?", ar: "كله تمام؟", g: "fine", ex: "Hai una faccia stanca. [Tutto bene]?", exAr: "وشّك تعبان. كله تمام؟" },
  { id: "u1.grazie", it: "Grazie", ar: "شكرًا", g: "thanks", ex: "[Grazie] mille!", exAr: "ألف شكر!" },
  { id: "u1.prego", it: "Prego", ar: "العفو / اتفضل", g: "thanks", ex: "Grazie! — [Prego]!", exAr: "شكرًا! — العفو!", note: "كلمة سحرية: العفو، اتفضل ادخل، اتفضل اطلب، وكمان «أفندم؟»" },
  { id: "u1.scusa", it: "Scusa", alt: ["Scusi"], ar: "معلش / لو سمحت", ex: "[Scusa], dov'è la stazione?", exAr: "لو سمحت، المحطة فين؟", note: "{{Scusa}} لصاحبك، {{Scusi}} لحد معرفوش (رسمي)." },
  { id: "u1.perfavore", it: "Per favore", ar: "من فضلك", ex: "Un'acqua, [per favore].", exAr: "مية، من فضلك." },
  { id: "u1.benvenuto", it: "Benvenuto!", ar: "أهلاً بيك!", ex: "[Benvenuto] a Lecco!", exAr: "أهلاً بيك في لِكّو!", note: "لبنت: {{Benvenuta}}." },
  { id: "u1.anchio", it: "Anch'io", ar: "وأنا كمان", ex: "Studio architettura. — [Anch'io]!", exAr: "بدرس عمارة. — وأنا كمان!" },
  { id: "u1.allora", it: "Allora...", ar: "طيب... / بقى...", ex: "[Allora], andiamo?", exAr: "طيب، نمشي؟", note: "الإيطاليين بيبدأوا بيها نص كلامهم. قولها وانت بتفكر وهتبان إيطالي." },
  { id: "u1.boh", it: "Boh!", ar: "معرفش! (مع هزة كتاف)", ex: "Dov'è il prof? — [Boh]!", exAr: "البروفيسور فين؟ — معرفش!", note: "أشهر كلمة في الشارع. لازم معاها هزة كتف." },
  { id: "u1.dai", it: "Dai!", ar: "يلا! / بقى! / بجد؟", ex: "[Dai], ti accompagno.", exAr: "يلا، هوصّلك.", note: "{{Dai}} ليها ١٠٠ معنى حسب النبرة: يلا، كفاية، مش معقول." },
  { id: "u1.vabene", it: "Va bene", ar: "ماشي / تمام", ex: "Ci vediamo alle cinque? — [Va bene].", exAr: "نتقابل الساعة خمسة؟ — ماشي." },
  { id: "u1.stazione", it: "stazione", art: "la", pl: "stazioni", ar: "محطة", ex: "Dov'è [la stazione]?", exAr: "المحطة فين؟", artWhy: "مؤنث، بيبدأ بحرف ساكن عادي" },
  { id: "u1.valigia", it: "valigia", art: "la", pl: "valigie", ar: "شنطة سفر", ex: "Karim ha due [valigie] enormi.", exAr: "كريم معاه شنطتين ضخام.", artWhy: "مؤنث بينتهي بـ a" },
  { id: "u1.studente", it: "studente", art: "lo", pl: "studenti", ar: "طالب", ex: "Sono [uno studente] del Politecnico.", exAr: "أنا طالب في البوليتكنيكو.", artWhy: "مذكر بيبدأ بـ s + حرف ساكن ← lo" },
  { id: "u1.universita", it: "università", art: "l'", pl: "università", ar: "جامعة", ex: "[L'università] è in salita.", exAr: "الجامعة في طلعة.", artWhy: "بتبدأ بحرف متحرك ← l'" },
  { id: "u1.strada", it: "strada", art: "la", pl: "strade", ar: "شارع / طريق", ex: "Questa [strada] è molto in salita.", exAr: "الشارع ده طالع جدًا.", artWhy: "مؤنث بينتهي بـ a" }
 ], { node: "u1", kind: "w" }), "nb.celho"],
 pills: [
  { at: 9, t: "انت ولا حضرتك؟", b: "الإيطالي فيه «انت» {{tu}} للصحاب والشباب، و«حضرتك» {{Lei}} للناس الكبار والموظفين والبروفيسور. {{Come stai?}} لصاحبك، {{Come sta?}} لحضرتك. القاعدة البسيطة: لو مش متأكد، ابدأ بـ{{Lei}}، وهما هيقولولك «{{diamoci del tu}}» (خلّينا نقول انت)." },
  { at: 19, t: "أنا… انت… هو", b: "فعل «يكون» {{essere}}: {{io sono}} أنا، {{tu sei}} انت، {{lui/lei è}} هو/هي. الإيطاليين غالبًا بيشيلوا الضمير: بيقولوا {{Sono Karim}} مش {{Io sono Karim}}. الدرس الكامل في جرامر G1." }
 ],
 story: {
  title: "Benvenuto a Lecco",
  lines: [
   ["Karim arriva alla stazione di Lecco con due valigie enormi.", "كريم بيوصل محطة لِكّو ومعاه شنطتين ضخام."],
   ["Piove. Ovviamente.", "بتمطر. طبعًا."],
   ["Una ragazza lo guarda e ride: «Ciao! Tutto bene?»", "بنت بتبصله وبتضحك: «أهلاً! كله تمام؟»"],
   ["«Sì... cioè, no. Mi chiamo Karim. Sono egiziano.»", "«أيوه... قصدي لأ. اسمي كريم. أنا مصري.»"],
   ["«Piacere, io sono Giulia. Di dove sei, di preciso?»", "«تشرفنا، أنا جوليا. منين بالظبط؟»"],
   ["«Del Cairo. Lì non piove mai.»", "«من القاهرة. هناك عمرها ما بتمطر.»"],
   ["«Allora benvenuto in Lombardia! Qui piove sempre.»", "«يبقى أهلاً بيك في لومبارديا! هنا بتمطر على طول.»"],
   ["«Grazie... Scusa, dov'è il Politecnico?»", "«شكرًا... لو سمحتي، البوليتكنيكو فين؟»"],
   ["Giulia indica una strada in salita. Molto in salita.", "جوليا بتشاور على شارع طالع. طالع جدًا."],
   ["«Dai, ti accompagno. Anch'io studio architettura.»", "«يلا، هوصّلك. أنا كمان بدرس عمارة.»"],
   ["Dopo dieci minuti Karim non respira più. Giulia canta.", "بعد عشر دقايق كريم مبقاش بيتنفس. وجوليا بتغني."],
   ["«Tutto bene, egiziano?» «Boh!»", "«كله تمام يا مصري؟» «معرفش!»"],
   ["Karim guarda il lago e le montagne. Forse Lecco non è così male.", "كريم بيبص على البحيرة والجبال. يمكن لِكّو مش وحشة قوي كده."]
  ],
  qs: [
   { q: "Di dov'è Karim?", o: ["Del Cairo", "Di Milano", "Di Lecco", "Di Roma"], a: 0 },
   { q: "Che tempo fa a Lecco quando arriva Karim?", o: ["Piove", "C'è il sole", "Nevica", "Fa caldo"], a: 0 },
   { q: "جوليا بتدرس إيه؟", o: ["عمارة", "طب", "هندسة كهربا", "لغات"], a: 0 },
   { q: "ليه كريم «مبقاش بيتنفس»؟", o: ["عشان الشارع طالع جدًا", "عشان بيجري ورا القطر", "عشان خايف من جوليا", "عشان بيغني"], a: 0 },
   { q: "«Boh!» كريم قصده إيه؟", o: ["معرفش", "أيوه طبعًا", "شكرًا", "مع السلامة"], a: 0 }
  ]
 },
 culture: {
  title: "لِكّو: المدينة اللي اتكتب فيها أشهر رواية إيطالية",
  body: [
   "إيطاليا كدولة واحدة صغيرة في السن: اتوحّدت سنة **1861** بس. قبلها كانت ممالك ودوقيات ودول صغيرة، وده السبب إن كل منطقة ليها لهجتها وأكلها وطبعها لحد النهارده.",
   "لِكّو في منطقة **لومبارديا** (عاصمتها ميلانو)، وقاعدة على فرع من بحيرة كومو. أشهر رواية في الأدب الإيطالي، {{I promessi sposi}} («المخطوبين») بتاعة **ألِساندرو مانزوني** (1827، والنسخة النهائية 1840)، أحداثها بتبدأ هنا بالظبط. أول جملة فيها مشهورة جدًا: {{Quel ramo del lago di Como}} («فرع بحيرة كومو ده»)، وكل طالب إيطالي بيدرسها في المدرسة.",
   "مانزوني راح فلورنسا عشان يعيد كتابة الرواية بلغة توسكانا، وقال إنه «بيغسل هدومه في نهر الأرنو». الرواية دي ساعدت إن اللغة الإيطالية الواحدة تنتشر."
  ],
  lines: [["Il romanzo più famoso d'Italia inizia a Lecco.", "أشهر رواية في إيطاليا بتبدأ في لِكّو."], ["L'Italia è unita dal 1861.", "إيطاليا موحّدة من 1861."]],
  qs: [
   { q: "إيطاليا اتوحّدت سنة كام؟", o: ["1861", "1492", "1946", "1789"], a: 0 },
   { q: "مين كتب I promessi sposi؟", o: ["ألِساندرو مانزوني", "دانتي", "ليوناردو دافنشي", "أومبرتو إيكو"], a: 0 }
  ]
 }
});
