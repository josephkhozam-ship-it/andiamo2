C.unit({
 id: "u11", lvl: "A2", free: 1, title: "Come stai davvero?", ar: "عامل إيه بجد: النوم والمزاج والطاقة",
 intro: "مش «sto bene» وخلاص. هنا الكلام اللي بتقوله فعلًا: نمت وحش، مصدّع، مضغوط، فرحان، زهقان. ده أكتر كلام بيتقال بين الصحاب.",
 pills: [
  { t: "Ho dormito = نمت (الماضي)", b: "الماضي القريب بيتعمل بـ{{ho}} + الفعل المصرّف: {{ho dormito}}، {{ho mangiato}}، {{ho lavorato}}. ومع أفعال الحركة والحالة بـ{{sono}}: {{sono stato}}، {{sono andato}}." },
  { t: "Mi sento… = حاسس إني…", b: "{{Mi sento stanco}} (حاسس إني تعبان)، {{mi sento meglio}} (أحسن)، {{non mi sento bene}} (مش كويس). البنت: {{stanca}}." }
 ],
 items: [...C.add([
  { id: "u11.dormitomale", it: "Ho dormito malissimo", ar: "نمت وحش جدًا", g: "sleep", ex: "Stanotte [ho dormito malissimo], c'era un rumore pazzesco.", exAr: "امبارح بالليل نمت وحش جدًا، كان فيه دوشة رهيبة.", sit: "صاحبك سألك ليه وشّك تعبان" },
  { id: "u11.dormitobene", it: "Ho dormito come un sasso", ar: "نمت زي القتيل", g: "sleep", ex: "Ero stanchissimo, [ho dormito come un sasso].", exAr: "كنت تعبان جدًا، نمت زي القتيل.", note: "حرفيًا «نمت زي الحجر». وفيه كمان {{ho dormito come un ghiro}} (زي السنجاب النايم)." },
  { id: "u11.nonhochiuso", it: "Non ho chiuso occhio", ar: "ما غمضتش عيني", g: "sleep", ex: "[Non ho chiuso occhio] tutta la notte per l'esame.", exAr: "ما غمضتش عيني طول الليل عشان الامتحان." },
  { id: "u11.sonno", it: "Ho sonno", ar: "عايز أنام / نعسان", g: "sleep", ex: "Scusa, [ho sonno], vado a letto.", exAr: "معلش، نعسان، هروح أنام.", note: "زي {{ho fame}}: الإيطالي بيقول «عندي نوم»." },
  { id: "u11.sveglio", it: "Sono sveglio dalle cinque", ar: "صاحي من الساعة خمسة", g: "sleep", ex: "[Sono sveglio dalle cinque], sono distrutto.", exAr: "صاحي من خمسة الصبح، أنا مهدود." },
  { id: "u11.distrutto", it: "Sono distrutto", ar: "أنا مهدود / مكسّر", g: "tired", ex: "Dopo dieci ore in studio [sono distrutto].", exAr: "بعد عشر ساعات في الاستوديو أنا مهدود." },
  { id: "u11.stanco", it: "Sono stanco morto", ar: "تعبان موت", g: "tired", ex: "Non esco stasera, [sono stanco morto].", exAr: "مش خارج النهارده بالليل، أنا تعبان موت." },
  { id: "u11.sottopressione", it: "Sono sotto pressione", ar: "أنا مضغوط", g: "mood", ex: "Con la consegna venerdì [sono sotto pressione].", exAr: "مع التسليم يوم الجمعة أنا مضغوط." },
  { id: "u11.stressato", it: "Sono stressato", ar: "متوتر / مضغوط أعصاب", g: "mood", ex: "Scusa se rispondo male, [sono stressato].", exAr: "معلش لو بارد في الرد، أنا متوتر." },
  { id: "u11.giu", it: "Mi sento un po' giù", ar: "حاسس إني مضايق شوية", g: "mood", ex: "Oggi [mi sento un po' giù], non so perché.", exAr: "النهارده حاسس إني مضايق شوية، مش عارف ليه.", note: "{{giù}} = تحت. {{essere giù di morale}} = معنوياتك واطية." },
  { id: "u11.dimorale", it: "Sono giù di morale", ar: "معنوياتي في الأرض", g: "mood", ex: "Da quando è partita la mia amica [sono giù di morale].", exAr: "من ساعة ما صاحبتي سافرت معنوياتي في الأرض." },
  { id: "u11.solo", it: "Mi sento solo", ar: "حاسس بالوحدة", g: "mood", ex: "A volte, lontano da casa, [mi sento solo].", exAr: "ساعات، وأنا بعيد عن البيت، بحس بالوحدة.", note: "{{solo}} = لوحدي، و{{mi sento solo}} = حاسس بالوحدة." },
  { id: "u11.annoio", it: "Mi annoio", ar: "زهقان", g: "mood", ex: "La domenica a Lecco [mi annoio] un po'.", exAr: "يوم الحد في لِكّو بزهق شوية.", note: "{{sono annoiato}} برضه. بس {{sono noioso}} = أنا مُمل! خلي بالك." },
  { id: "u11.dibuonumore", it: "Sono di buon umore", ar: "مزاجي حلو", g: "good", ex: "Oggi c'è il sole e [sono di buon umore].", exAr: "النهارده فيه شمس ومزاجي حلو.", note: "العكس: {{sono di cattivo umore}} = مزاجي وحش." },
  { id: "u11.felice", it: "Sono felicissimo", ar: "مبسوط جدًا", g: "good", ex: "Ho passato l'esame, [sono felicissimo]!", exAr: "عدّيت الامتحان، أنا مبسوط جدًا!" },
  { id: "u11.mancacasa", it: "Mi manca casa", ar: "البيت واحشني", g: "mood", ex: "[Mi manca casa], soprattutto il cibo di mia madre.", exAr: "البيت واحشني، خصوصًا أكل أمي.", note: "تركيبها مقلوب: الحاجة هي الفاعل. {{mi manchi}} = واحشني (انت). {{mi mancano i miei amici}} = صحابي واحشني." },
  { id: "u11.maltesta", it: "Ho mal di testa", ar: "عندي صداع", g: "body", ex: "Spegni la musica, [ho mal di testa].", exAr: "اقفل المزيكا، عندي صداع." },
  { id: "u11.nonhoenergia", it: "Non ho energia", ar: "مش فيّا حيل", g: "tired", ex: "[Non ho energia] per cucinare stasera.", exAr: "مش فيّا حيل أطبخ النهارده بالليل." },
  { id: "u11.rilassarmi", it: "Ho bisogno di rilassarmi", ar: "محتاج أفصل / أرتاح", g: "tired", ex: "Dopo la consegna [ho bisogno di rilassarmi].", exAr: "بعد التسليم محتاج أفصل." },
  { id: "u11.staccare", it: "Devo staccare un po'", ar: "لازم أفصل شوية", g: "tired", ex: "Spengo il telefono, [devo staccare un po'].", exAr: "هقفل التليفون، لازم أفصل شوية.", note: "{{staccare}} حرفيًا «يفك/يفصل». بتتقال عن الشغل والضغط." },
  { id: "u11.nervoso", it: "Mi fa innervosire", ar: "بيعصبني", g: "mood", ex: "Il rumore dei vicini [mi fa innervosire].", exAr: "دوشة الجيران بتعصبني." },
  { id: "u11.avantinonce", it: "Non ce la faccio più", ar: "مش قادر خلاص", g: "tired", ex: "Tre consegne in una settimana: [non ce la faccio più]!", exAr: "تلات تسليمات في أسبوع: مش قادر خلاص!" },
  { id: "u11.meglio", it: "Va meglio, grazie", ar: "أحسن، شكرًا", g: "good", ex: "Come va la testa? — [Va meglio, grazie].", exAr: "راسك عاملة إيه؟ — أحسن، شكرًا." },
  { id: "u11.dipende", it: "Dipende dai giorni", ar: "على حسب اليوم", g: "good", ex: "Come stai qui in Italia? — [Dipende dai giorni].", exAr: "عامل إيه هنا في إيطاليا؟ — على حسب اليوم." },
  { id: "u11.sfogarmi", it: "Ho bisogno di sfogarmi", ar: "محتاج أفضفض", g: "mood", ex: "Hai cinque minuti? [Ho bisogno di sfogarmi].", exAr: "فاضي خمس دقايق؟ محتاج أفضفض." },
  { id: "u11.tiricapisco", it: "Ti capisco benissimo", ar: "فاهمك جدًا", g: "good", ex: "Anche io sono lontano da casa, [ti capisco benissimo].", exAr: "أنا كمان بعيد عن البيت، فاهمك جدًا." },
  { id: "u11.coraggio", it: "Dai, coraggio!", ar: "يلا، شد حيلك!", g: "good", ex: "Ancora un esame e hai finito. [Dai, coraggio]!", exAr: "امتحان واحد كمان وتخلص. يلا، شد حيلك!" },
  { id: "u11.passera", it: "Passerà", ar: "هتعدّي", g: "good", ex: "È un periodo difficile, ma [passerà].", exAr: "دي فترة صعبة، بس هتعدّي." },
  { id: "u11.riposato", it: "Mi sono svegliato riposato", ar: "صحيت فايق", g: "sleep", ex: "Finalmente [mi sono svegliato riposato].", exAr: "أخيرًا صحيت فايق." },
  { id: "u11.ansia", it: "Ho l'ansia per l'esame", ar: "عندي قلق من الامتحان", g: "mood", ex: "Domani c'è l'orale e [ho l'ansia per l'esame].", exAr: "بكرة الشفوي وعندي قلق من الامتحان.", note: "الإيطاليين بيقولوا {{ho l'ansia}} كتير جدًا في الكلام اليومي، مش بس كمرض." }
 ], { node: "u11" })],
 story: {
  title: "Una notte senza sonno",
  lines: [
   ["Sono le otto. Karim entra in aula con una faccia terribile.", "الساعة تمانية. كريم داخل المدرج بوش فظيع."],
   ["Giulia: «Oddio, che faccia! Tutto bene?»", "جوليا: «يا ساتر، إيه الوش ده! كله تمام؟»"],
   ["«No. Non ho chiuso occhio. Il mio vicino ha fatto festa fino alle quattro.»", "«لأ. ما غمضتش عيني. جاري عمل حفلة لحد أربعة.»"],
   ["«E non hai detto niente?»", "«وما قلتش حاجة؟»"],
   ["«Ho bussato due volte. Niente. Sono distrutto, e alle dieci c'è la revisione.»", "«خبطت مرتين. ولا حاجة. أنا مهدود، والساعة عشرة فيه المراجعة.»"],
   ["«Dai, coraggio. Ti offro un caffè doppio.»", "«يلا، شد حيلك. عزمتك على قهوة دبل.»"],
   ["«Grazie… Sai, a volte mi manca casa. Lì almeno dormivo.»", "«شكرًا… تعرفي، ساعات البيت بيوحشني. هناك على الأقل كنت بنام.»"],
   ["«Ti capisco benissimo. Il primo anno anch'io ero giù di morale. Passerà.»", "«فاهماك جدًا. أول سنة أنا كمان معنوياتي كانت في الأرض. هتعدّي.»"]
  ],
  qs: [
   { q: "ليه كريم ما نامش؟", o: ["جاره عمل حفلة", "كان بيذاكر", "كان عنده صداع", "التليفون رن"], a: 0 },
   { q: "«Non ho chiuso occhio» يعني:", o: ["ما غمضتش عيني", "ما قفلتش الباب", "ما شفتش حاجة", "ما فتحتش الشباك"], a: 0 },
   { q: "جوليا قالت إيه عن أول سنة ليها؟", o: ["كانت معنوياتها واطية", "كانت مبسوطة جدًا", "ما كانتش بتنام خالص", "كانت عايشة مع جيران دوشة"], a: 0 }
  ]
 }
});
