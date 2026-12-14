C.unit({
 id: "u12", lvl: "A2", free: 1, title: "Ai fornelli", ar: "في المطبخ: بتطبخ وبتتكلم عن الأكل",
 intro: "الإيطاليين بيتكلموا عن الأكل أكتر من أي حاجة تانية. لو عرفت تحكي إنت طبخت إيه وإزاي، هتعرف تفتح كلام مع أي حد.",
 pills: [
  { t: "Ho cucinato da dio", b: "{{da dio}} حرفيًا «زي الإله» ومعناها «تحفة». {{È venuto benissimo}} = طلع حلو جدًا. {{È venuto uno schifo}} = طلع زفت." },
  { t: "Ci vuole / ci vogliono", b: "{{Ci vuole un'ora}} (محتاج ساعة)، {{ci vogliono due uova}} (محتاج بيضتين). مفرد {{vuole}}، جمع {{vogliono}}." }
 ],
 items: [...C.add([
  { id: "u12.dadio", it: "Ho cucinato da dio", ar: "طبخت تحفة", g: "result", ex: "Assaggia! [Ho cucinato da dio] stasera.", exAr: "دوق! طبخت تحفة النهارده." },
  { id: "u12.venutobene", it: "È venuto benissimo", ar: "طلع حلو جدًا", g: "result", ex: "Il risotto [è venuto benissimo].", exAr: "الريزوتو طلع حلو جدًا." },
  { id: "u12.bruciato", it: "Ho bruciato tutto", ar: "حرقت كل حاجة", g: "result", ex: "Ho risposto al telefono e [ho bruciato tutto].", exAr: "رديت على التليفون وحرقت كل حاجة." },
  { id: "u12.cuocere", it: "far cuocere a fuoco lento", ar: "يسيبه يستوي على نار هادية", g: "verb", ex: "Il ragù devi [far cuocere a fuoco lento] per due ore.", exAr: "الصلصة لازم تسيبها تستوي على نار هادية ساعتين." },
  { id: "u12.bollire", it: "Quando l'acqua bolle", ar: "لما المية تغلي", g: "verb", ex: "[Quando l'acqua bolle], butta la pasta.", exAr: "لما المية تغلي، ارمي المكرونة.", note: "{{buttare la pasta}} = تنزّل المكرونة في المية. تعبير يومي جدًا." },
  { id: "u12.salare", it: "Sala l'acqua", ar: "حط ملح في المية", g: "verb", ex: "Prima di buttare la pasta, [sala l'acqua].", exAr: "قبل ما تنزّل المكرونة، حط ملح في المية." },
  { id: "u12.tagliare", it: "tagliare a pezzetti", ar: "يقطّع حتت صغيرة", g: "verb", ex: "Devi [tagliare a pezzetti] la cipolla.", exAr: "لازم تقطّع البصل حتت صغيرة." },
  { id: "u12.soffriggere", it: "soffriggere la cipolla", ar: "يحمّر البصل (تشويح)", g: "verb", ex: "Prima [soffriggere la cipolla] nell'olio.", exAr: "الأول حمّر البصل في الزيت." },
  { id: "u12.mescolare", it: "mescolare", ar: "يقلّب", g: "verb", ex: "Continua a [mescolare], sennò si attacca.", exAr: "فضل قلّب، وإلا هيلزق." },
  { id: "u12.siattacca", it: "Si attacca alla pentola", ar: "بيلزق في الحلة", g: "verb", ex: "Il riso [si attacca alla pentola]!", exAr: "الرز بيلزق في الحلة!" },
  { id: "u12.aldente", it: "al dente", ar: "مستوية بس لسه فيها قوام", g: "food", ex: "La pasta deve essere [al dente], non scotta.", exAr: "المكرونة لازم تبقى al dente، مش مستوية زيادة.", note: "{{scotta}} = اتسلقت زيادة وطريت. أكبر جريمة عند الإيطاليين." },
  { id: "u12.scotta", it: "La pasta è scotta", ar: "المكرونة استوت زيادة", g: "food", ex: "Mi dispiace, [la pasta è scotta].", exAr: "آسف، المكرونة استوت زيادة." },
  { id: "u12.avanzi", it: "gli avanzi", ar: "البواقي (أكل)", g: "food", ex: "Stasera mangiamo [gli avanzi] di ieri.", exAr: "النهارده بالليل هناكل بواقي امبارح." },
  { id: "u12.ricetta", it: "la ricetta", ar: "الوصفة", g: "food", ex: "Mi dai [la ricetta] della tua torta?", exAr: "تديني وصفة الكيكة بتاعتك؟", note: "ومنها جت كلمة «روشتة» في العامية المصري! نفس الكلمة: وصفة الدكتور." },
  { id: "u12.pentola", it: "la pentola / la padella", ar: "الحلة / الطاسة", g: "tool", ex: "Metti l'acqua nella [pentola] e l'olio nella padella.", exAr: "حط المية في الحلة والزيت في الطاسة." },
  { id: "u12.forno", it: "il forno", ar: "الفرن", g: "tool", ex: "Accendi [il forno] a 180 gradi.", exAr: "ولّع الفرن على ١٨٠ درجة." },
  { id: "u12.fornello", it: "il fornello", ar: "عين البوتاجاز", g: "tool", ex: "Nel dormitorio c'è un solo [fornello] per quattro persone.", exAr: "في السكن فيه عين بوتاجاز واحدة لأربع أشخاص." },
  { id: "u12.piccante", it: "Non è troppo piccante?", ar: "مش حراق زيادة؟", g: "taste", ex: "Ho messo il peperoncino… [non è troppo piccante]?", exAr: "حطيت شطة… مش حراق زيادة؟" },
  { id: "u12.insipido", it: "È un po' insipido", ar: "ماسخ شوية", g: "taste", ex: "[È un po' insipido], manca il sale.", exAr: "ماسخ شوية، ناقص ملح." },
  { id: "u12.manca", it: "Manca il sale", ar: "ناقصه ملح", g: "taste", ex: "Buono, ma [manca il sale].", exAr: "حلو، بس ناقصه ملح." },
  { id: "u12.squisito", it: "È squisito", ar: "حاجة تجنن (طعمه)", g: "taste", ex: "Questo tiramisù [è squisito]!", exAr: "التيراميسو ده يجنن!" },
  { id: "u12.acquolina", it: "Mi viene l'acquolina in bocca", ar: "ريقي بيجري", g: "taste", ex: "Solo a sentire il profumo [mi viene l'acquolina in bocca].", exAr: "بمجرد ما بشم الريحة ريقي بيجري." },
  { id: "u12.cucinaegiziana", it: "Vi preparo un piatto egiziano", ar: "هعملكم أكلة مصري", g: "social", ex: "Sabato [vi preparo un piatto egiziano]: il koshari!", exAr: "السبت هعملكم أكلة مصري: الكشري!" },
  { id: "u12.portare", it: "Cosa porto?", ar: "أجيب معايا إيه؟", g: "social", ex: "Vengo volentieri! [Cosa porto]?", exAr: "جاي بكل سرور! أجيب معايا إيه?", note: "لما حد يعزمك على أكل في إيطاليا، الأصول إنك تسأل كده. والرد المعتاد: {{il vino}} أو {{il dolce}}." },
  { id: "u12.servitevi", it: "Servitevi pure!", ar: "اتفضلوا، اغرفوا لنفسكم!", g: "social", ex: "È pronto! [Servitevi pure]!", exAr: "جاهز! اتفضلوا اغرفوا!" },
  { id: "u12.buonappetito", it: "Buon appetito!", ar: "بالهنا والشفا!", g: "social", ex: "A tavola, ragazzi! [Buon appetito]!", exAr: "على السفرة يا شباب! بالهنا والشفا!" },
  { id: "u12.bis", it: "Posso fare il bis?", ar: "ممكن أغرف تاني؟", g: "social", ex: "Buonissimo! [Posso fare il bis]?", exAr: "حلو جدًا! ممكن أغرف تاني?" },
  { id: "u12.lavapiatti", it: "Lavo io i piatti", ar: "أنا هغسل المواعين", g: "social", ex: "Tu hai cucinato, [lavo io i piatti].", exAr: "انت طبخت، أنا هغسل المواعين." },
  { id: "u12.surgelato", it: "surgelato", ar: "مجمّد (فريزر)", g: "food", ex: "Non ho tempo: mangio una pizza [surgelata].", exAr: "مش فاضي: هاكل بيتزا مجمدة." },
  { id: "u12.scadere", it: "È scaduto ieri", ar: "خلصت صلاحيته امبارح", g: "food", ex: "Non bere quel latte, [è scaduto ieri].", exAr: "ما تشربش اللبن ده، خلصت صلاحيته امبارح." }
 ], { node: "u12" })],
 story: {
  title: "Koshari a Lecco",
  lines: [
   ["Sabato sera Karim invita gli amici: «Vi preparo un piatto egiziano!»", "السبت بالليل كريم عزم صحابه: «هعملكم أكلة مصري!»"],
   ["Marco chiede: «Cosa porto?» — «Il dolce, grazie.»", "ماركو سأل: «أجيب إيه؟» — «الحلو، شكرًا.»"],
   ["In cucina c'è un solo fornello. Karim cucina riso, lenticchie e pasta… uno dopo l'altro.", "في المطبخ عين واحدة. كريم بيطبخ رز وعدس ومكرونة… واحدة ورا التانية."],
   ["Giulia guarda la pasta: «Ma è scotta!» — «Nel koshari va bene così!»", "جوليا بتبص على المكرونة: «دي استوت زيادة!» — «في الكشري كده عادي!»"],
   ["Poi la salsa: pomodoro, aglio, aceto e tanto peperoncino.", "وبعدين الصلصة: طماطم وتوم وخل وشطة كتير."],
   ["Marco assaggia e diventa rosso: «Non è troppo piccante?!»", "ماركو داق ووشه احمرّ: «مش حراق زيادة؟!»"],
   ["Alla fine tutti fanno il bis. Giulia chiede la ricetta.", "في الآخر الكل غرف تاني. وجوليا طلبت الوصفة."],
   ["Karim sorride: «Ho cucinato da dio, eh?» — «Sì, ma i piatti li lavi tu.»", "كريم ابتسم: «طبخت تحفة، صح؟» — «آه، بس المواعين انت اللي هتغسلها.»"]
  ],
  qs: [
   { q: "ماركو جاب معاه إيه؟", o: ["الحلو", "النبيت", "العيش", "ولا حاجة"], a: 0 },
   { q: "ليه الطبخ خد وقت طويل؟", o: ["فيه عين بوتاجاز واحدة بس", "الفرن عطلان", "ما كانش فيه مية", "كريم نسي الوصفة"], a: 0 },
   { q: "«fare il bis» يعني:", o: ["يغرف تاني", "يغسل الأطباق", "يطلب الوصفة", "يدوق"], a: 0 }
  ]
 }
});
