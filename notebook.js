/* Joseph's notebook — every expression from his pages, with a natural example. */
(() => {
const P = (id, title, ar, after, arr) => C.pack({ id, title, ar, after, lvl: "A1–B1", items: C.add(arr, { node: id, kind: "e" }) });

P("n1", "Che c'entra?", "صفحة ١: أول ١٢ تعبير", "u1", [
 { id: "nb.centra", it: "Che c'entra?", ar: "وده ماله ومال الموضوع؟", g: "rel", ex: "Parliamo dell'esame... e il calcio [che c'entra]?", exAr: "بنتكلم عن الامتحان... والكورة مالها ومال الموضوع؟", sit: "صاحبك بيتكلم عن الامتحان وفجأة دخّل حكاية ملهاش أي علاقة" },
 { id: "nb.mesento", it: "Non me la sento", ar: "مش حاسس إني قادر / مليش نفس", g: "tired", ex: "Scusa, stasera non [me la sento] di uscire.", exAr: "معلش، النهارده مليش نفس أخرج.", sit: "عزموك على حفلة بس انت مرهق خالص" },
 { id: "nb.goditela", it: "Goditela!", ar: "استمتع بيها!", ex: "Una settimana al mare? [Goditela]!", exAr: "أسبوع على البحر؟ استمتع بيه!", sit: "صاحبك قالك إنه طالع أجازة أسبوع" },
 { id: "nb.citengo", it: "Ci tengo a questo lavoro", ar: "الشغل ده يهمني / فارق معايا", g: "tired", ex: "[Ci tengo] molto a questo lavoro.", exAr: "الشغل ده يهمني جدًا.", sit: "في الإنترفيو عايز توضح إن الوظيفة دي مهمة ليك", note: "{{Ci tengo a...}} = فارق معايا. جملة ذهبية في الإنترفيوهات." },
 { id: "nb.celho", it: "Ce l'ho", ar: "معايا / عندي", ex: "Hai il passaporto? Sì, [ce l'ho].", exAr: "معاك الباسبور؟ أيوه معايا.", sit: "الموظف سألك: معاك الباسبور؟ وهو معاك", note: "الإيطاليين بيقولوا {{ce l'ho}} مش {{l'ho}} لما يتكلموا عن حاجة معاهم." },
 { id: "nb.cimetto", it: "Ci metto 10 minuti", ar: "أنا باخد ١٠ دقايق", g: "time", ex: "Per arrivare alla stazione [ci metto] dieci minuti.", exAr: "عشان أوصل المحطة باخد عشر دقايق.", sit: "حد سألك بتاخد قد إيه توصل المحطة مشي (انت اللي بتاخد الوقت)", note: "{{ci metto}} = أنا اللي باخد الوقت. {{ci vuole}} = الحاجة نفسها محتاجة وقت." },
 { id: "nb.civuole", it: "Ci vuole un'ora", ar: "(الحاجة) محتاجة ساعة", g: "time", ex: "Da Lecco a Milano [ci vuole] un'ora.", exAr: "من لِكّو لميلانو محتاج ساعة.", sit: "بتشرح إن المشوار عمومًا بياخد ساعة", note: "مع الجمع: {{ci vogliono due ore}}." },
 { id: "nb.sappia", it: "Che io sappia", ar: "على حد علمي", g: "know", ex: "[Che io sappia], il museo è chiuso il lunedì.", exAr: "على حد علمي المتحف قافل يوم الاتنين.", sit: "سألوك المتحف فاتح الاتنين؟ وانت مش متأكد ١٠٠٪" },
 { id: "nb.comunque", it: "Comunque sia", alt: ["Sia come sia"], ar: "على العموم / أيًا كان", g: "resign", ex: "Non so chi ha ragione. [Comunque sia], andiamo avanti.", exAr: "مش عارف مين اللي معاه حق. على العموم، نكمّل.", sit: "اتخانقتوا مين اللي غلطان وعايز تقفل الموضوع وتكمّلوا", note: "{{Sia come sia}} نفس المعنى." },
 { id: "nb.comesenulla", it: "Come se niente fosse", ar: "ولا كأن حاجة حصلت", g: "react", ex: "Ha rotto il vaso ed è uscito [come se niente fosse].", exAr: "كسر الفازة وخرج ولا كأن حاجة حصلت.", sit: "واحد كسر حاجة ومشي عادي خالص" },
 { id: "nb.noneche", it: "Non è che mi passi il sale?", ar: "مش ممكن تناولني الملح؟ (طلب لطيف)", ex: "[Non è che] mi presti la penna?", exAr: "مش ممكن تسلّفني القلم؟", sit: "على السفرة وعايز الملح بلطف", note: "{{Non è che...?}} بتخلي أي طلب ألطف." },
 { id: "nb.sara", it: "Sarà", ar: "يمكن / جايز (ومش مقتنع قوي)", g: "fut", ex: "Dice che l'esame è facile. Mah, [sarà]...", exAr: "بيقول الامتحان سهل. ماشي، جايز...", sit: "زميلك قال «الامتحان سهل جدًا» وانت مش مصدّق" }
]);

P("n2", "Non ne posso più", "صفحة ١ و٢", null, [
 { id: "nb.avra", it: "Avrà trent'anni", ar: "غالبًا عنده ٣٠ سنة", g: "fut", ex: "Non so quanti anni ha, [avrà] trent'anni.", exAr: "مش عارف عنده كام سنة، غالبًا ٣٠.", sit: "بتخمّن سن حد معرفوش", note: "المستقبل في الإيطالي بيُستخدم للتخمين في الحاضر." },
 { id: "nb.saranno", it: "Saranno le cinque", ar: "الساعة تقريبًا خمسة", g: "fut", ex: "Che ore sono? Boh, [saranno] le cinque.", exAr: "الساعة كام؟ مش عارف، تقريبًا خمسة.", sit: "حد سألك الساعة كام ومعكش ساعة", note: "{{saranno}} جمع عشان {{le cinque}} (مش sarranno)." },
 { id: "nb.nonnepossopiu", it: "Non ne posso più", ar: "زهقت / مش قادر خلاص", g: "tired", ex: "Questo rumore! [Non ne posso più]!", exAr: "الدوشة دي! مش قادر خلاص!", sit: "الجيران بيخبطوا بقالهم ٣ ساعات" },
 { id: "nb.misa", it: "Mi sa che piove", ar: "شكلها هتمطر", g: "know", ex: "Il cielo è grigio, [mi sa] che piove.", exAr: "السما رمادي، شكلها هتمطر.", sit: "بصيت من الشباك والسما مغيّمة", note: "{{Mi sa che...}} = حاسس إن / شكله." },
 { id: "nb.chicivuoifare", it: "Che ci vuoi fare?", ar: "هتعمل إيه بقى (أمر واقع)", g: "resign", ex: "Il treno è cancellato... [Che ci vuoi fare]?", exAr: "القطر اتلغى... هتعمل إيه بقى؟", sit: "القطر اتلغى ومفيش في إيدك حاجة" },
 { id: "nb.nesoqualcosa", it: "Ne so qualcosa", ar: "أنا عارف الكلام ده كويس (جربته)", g: "know", ex: "La burocrazia italiana? [Ne so qualcosa]!", exAr: "البيروقراطية الإيطالية؟ أنا عارفها كويس!", sit: "زميلك بيشتكي من حاجة انت عانيت منها" },
 { id: "nb.cisiamo", it: "Ci siamo!", ar: "وصلنا! / أخيرًا جه الوقت", g: "react", ex: "Dopo tre ore di viaggio... [ci siamo]!", exAr: "بعد ٣ ساعات سفر... وصلنا!", sit: "بعد سواقة طويلة شفت يافطة المدينة" },
 { id: "nb.cimancava", it: "Ci mancava solo questa!", ar: "هو ده اللي كان ناقص!", g: "resign", ex: "Piove e ho perso le chiavi. [Ci mancava solo questa]!", exAr: "بتمطر وضيّعت المفاتيح. هو ده اللي كان ناقص!", sit: "المطر نزل، وبعدين اكتشفت إنك نسيت المفاتيح" },
 { id: "nb.vuoivedere", it: "Vuoi vedere che...?", ar: "تراهن إن...؟ / هتشوف إن...", ex: "[Vuoi vedere che] il treno è di nuovo in ritardo?", exAr: "تراهن إن القطر متأخر تاني؟", sit: "مستني القطر وحاسس إنه هيتأخر زي كل مرة" },
 { id: "nb.fammisapere", it: "Fammi sapere", ar: "عرّفني / بلّغني", g: "tell", ex: "Quando arrivi, [fammi sapere].", exAr: "لما توصل عرّفني.", sit: "صاحبك مسافر وعايزه يطمّنك" },
 { id: "nb.lasciaperdere", it: "Lascia perdere", alt: ["Lascia stare"], ar: "سيبك / انسى الموضوع", g: "tell", ex: "Non vale la pena, [lascia perdere].", exAr: "مش مستاهلة، سيبك.", sit: "صاحبك عايز يتخانق عشان حاجة تافهة", note: "{{Lascia stare}} نفس المعنى." },
 { id: "nb.dammiretta", it: "Dammi retta!", ar: "اسمع كلامي!", g: "tell", ex: "[Dammi retta]: porta l'ombrello.", exAr: "اسمع كلامي: خد الشمسية.", sit: "صاحبك خارج من غير شمسية والدنيا هتمطر" }
]);

P("n3", "Ma dai!", "صفحة ٢", null, [
 { id: "nb.madai", it: "Ma dai!", alt: ["Ma va'", "Ma va"], ar: "مش معقول! / بجد؟!", g: "react", ex: "Ho vinto la lotteria! — [Ma dai]!", exAr: "كسبت اليانصيب! — بجد؟!", sit: "صاحبك قالك إنه كسب اليانصيب", note: "{{Ma va'!}} نفس المعنى." },
 { id: "nb.facciapure", it: "Faccia pure", ar: "اتفضل حضرتك (رسمي)", ex: "Posso sedermi qui? — Certo, [faccia pure].", exAr: "ممكن أقعد هنا؟ — طبعًا، اتفضل.", sit: "راجل كبير معرفوش سألك: ممكن أقعد هنا؟", note: "{{Faccia}} = رسمي (Lei). مع صاحبك: {{Fai pure}}." },
 { id: "nb.pazienza", it: "Pazienza!", ar: "معلش / نصيب", g: "resign", ex: "Il negozio è chiuso? [Pazienza], torno domani.", exAr: "المحل قافل؟ معلش، هرجع بكرة.", sit: "روحت المحل لقيته قافل، مش مشكلة كبيرة" },
 { id: "nb.neanche", it: "Neanche per sogno!", ar: "ولا في الأحلام! / مستحيل", g: "react", ex: "Lavorare gratis? [Neanche per sogno]!", exAr: "أشتغل ببلاش؟ ولا في الأحلام!", sit: "حد طلب منك تشتغل ببلاش كل أجازة", note: "{{Neanche}} بـ N مش M." },
 { id: "nb.mitocca", it: "Mi tocca lavorare sabato", ar: "مضطر أشتغل السبت", g: "tocca", ex: "Uffa, [mi tocca] lavorare anche sabato.", exAr: "يوه، مضطر أشتغل السبت كمان.", sit: "بتشتكي إنك مجبور تشتغل يوم أجازتك", note: "{{Mi tocca}} + فعل = مضطر. {{Tocca a te}} = دورك." },
 { id: "nb.toccaate", it: "Tocca a te!", ar: "دورك!", g: "tocca", ex: "Io ho già giocato, ora [tocca a te].", exAr: "أنا لعبت خلاص، دلوقتي دورك.", sit: "بتلعبوا كوتشينة وانت خلّصت لعبتك" },
 { id: "nb.grazievenuto", it: "Grazie per essere venuto", ar: "شكرًا إنك جيت", ex: "Grazie [per] essere venuto!", exAr: "شكرًا إنك جيت!", sit: "صاحبك جه عيد ميلادك وهو ماشي", note: "ماتنساش {{per}}. ولبنت: {{venuta}}." },
 { id: "nb.andratutto", it: "Andrà tutto bene", ar: "كل حاجة هتبقى كويسة", ex: "Non preoccuparti, [andrà tutto bene].", exAr: "ماتقلقش، كل حاجة هتبقى كويسة.", sit: "صاحبك قلقان من الإنترفيو بكرة" },
 { id: "nb.stessopiatto", it: "Non mettono mai insieme lo stesso piatto", ar: "عمرهم ما بيحطوا الحاجتين دول في نفس الطبق", ex: "In Italia pasta e pollo? Non li mettono mai [nello stesso piatto].", exAr: "في إيطاليا مكرونة وفراخ؟ عمرهم ما بيحطوهم في نفس الطبق.", note: "قاعدة إيطالية مقدسة: الـ{{primo}} (مكرونة) لوحده والـ{{secondo}} (لحمة/فراخ) لوحده." },
 { id: "nb.haicapito", it: "Hai capito?", ar: "فهمت؟", ex: "Te lo spiego un'ultima volta. [Hai capito]?", exAr: "هشرحهالك آخر مرة. فهمت؟", sit: "شرحت حاجة لحد وعايز تتأكد إنه فهم", note: "{{capito}} بـ p واحدة." },
 { id: "nb.tirendiconto", it: "Ti rendi conto...?", ar: "انت مدرك...؟ / متخيل؟", ex: "[Ti rendi conto] che sono le due di notte?", exAr: "انت مدرك إن الساعة اتنين بالليل؟", sit: "صاحبك بيكلمك الساعة ٢ بالليل" },
 { id: "nb.nonpreoccuparti", it: "Non preoccuparti", ar: "ماتقلقش", ex: "[Non preoccuparti], ci penso io.", exAr: "ماتقلقش، أنا هتصرف." , sit: "صاحبك متوتر عشان نسي حاجة وانت هتحلها" }
]);

P("n4", "Non vedo l'ora", "صفحة ٣: تعابير على طول", null, [
 { id: "nb.nonvedolora", it: "Non vedo l'ora", ar: "مستني على نار / مش قادر أستنى", ex: "Venerdì parto per Roma, [non vedo l'ora]!", exAr: "الجمعة مسافر روما، مش قادر أستنى!", sit: "فاضل يومين على سفرية بتحلم بيها" },
 { id: "nb.menomale", it: "Meno male", ar: "الحمد لله / كويس إن...", g: "react2", ex: "Il treno è in orario? [Meno male]!", exAr: "القطر في معاده؟ الحمد لله!", sit: "كنت خايف تتأخر واكتشفت إن القطر في معاده" },
 { id: "nb.cimancherebbe", it: "Ci mancherebbe!", ar: "العفو / ده واجب (ولا يهمك)", g: "thanks", ex: "Grazie dell'aiuto! — [Ci mancherebbe]!", exAr: "شكرًا على المساعدة! — ده واجب!", sit: "حد بيشكرك جامد على حاجة بسيطة عملتها" },
 { id: "nb.figurati", it: "Figurati!", alt: ["Si figuri"], ar: "ولا يهمك / العفو", g: "thanks", ex: "Scusa il disturbo. — [Figurati]!", exAr: "آسف على الإزعاج. — ولا يهمك!", sit: "صاحبك بيعتذر إنه أزعجك", note: "{{Figurati}} مع صاحبك، {{Si figuri}} رسمي." },
 { id: "nb.micamale", it: "Mica male!", ar: "مش وحش خالص! / حلو", g: "react2", ex: "Questo progetto non è [mica male]!", exAr: "المشروع ده مش وحش خالص!", sit: "شفت تصميم زميلك وطلع أحلى مما توقعت" },
 { id: "nb.noncipossocredere", it: "Non ci posso credere!", ar: "مش مصدّق!", g: "react", ex: "Ho passato l'esame! [Non ci posso credere]!", exAr: "عدّيت الامتحان! مش مصدّق!", sit: "طلعت نتيجتك وعدّيت مادة صعبة جدًا" },
 { id: "nb.chenesso", it: "Che ne so?", ar: "وأنا إيه عرّفني؟", g: "know", ex: "Dov'è Marco? — [Che ne so]? Non è mio fratello!", exAr: "ماركو فين؟ — وأنا إيه عرّفني؟ مش أخويا!", sit: "حد سألك عن حاجة ملكش دعوة بيها خالص" },
 { id: "nb.noncentra", it: "Non c'entra niente", ar: "ملوش علاقة بالموضوع خالص", g: "rel", ex: "Il meteo [non c'entra niente] con il ritardo.", exAr: "الجو ملوش علاقة بالتأخير خالص.", sit: "حد بيبرر غلطة بسبب ملوش علاقة" },
 { id: "nb.tantovale", it: "Tanto vale...", ar: "يبقى أحسن / مدام كده يبقى...", ex: "L'autobus non arriva, [tanto vale] andare a piedi.", exAr: "الأتوبيس مش جاي، يبقى أحسن نروح مشي.", sit: "الأتوبيس اتأخر جدًا والمشوار قريب" },
 { id: "nb.nevalelapena", it: "Ne vale la pena", ar: "تستاهل", g: "worth", ex: "È lontano, ma [ne vale la pena].", exAr: "بعيد، بس يستاهل.", sit: "بتنصح صاحبك يزور مكان بعيد بس جميل" },
 { id: "nb.faniente", it: "Fa niente", ar: "مش مشكلة / ولا يهمك", g: "resign", ex: "Hai dimenticato il libro? [Fa niente].", exAr: "نسيت الكتاب؟ مش مشكلة.", sit: "زميلك نسي يجيبلك حاجة مش مهمة" },
 { id: "nb.miraccomando", it: "Mi raccomando!", ar: "خلي بالك بقى! / أوعى تنسى", ex: "Domani alle otto, [mi raccomando]!", exAr: "بكرة الساعة تمانية، أوعى تنسى!", sit: "بتأكد على صاحبك إنه مايتأخرش" }
]);

P("n5", "Ce l'ho fatta!", "صفحة ٣ و٤", null, [
 { id: "nb.celhofatta", it: "Ce l'ho fatta!", ar: "عملتها! / نجحت!", g: "cela", ex: "Ho finito la tesi, [ce l'ho fatta]!", exAr: "خلّصت الرسالة، عملتها!", sit: "أخيرًا خلّصت حاجة صعبة جدًا", note: "من {{farcela}} = يقدر يعملها. {{ce la faccio / ce la fai / ce l'ho fatta}}." },
 { id: "nb.menevado", it: "Me ne vado", ar: "أنا ماشي", ex: "È tardi, [me ne vado]. Ciao a tutti!", exAr: "الوقت اتأخر، أنا ماشي. سلام يا جماعة!", sit: "عايز تمشي من الحفلة" },
 { id: "nb.cipensoio", it: "Ci penso io", ar: "سيبها عليّا", ex: "Il conto? [Ci penso io].", exAr: "الحساب؟ سيبه عليّا.", sit: "الحساب جه وانت عايز تدفع" },
 { id: "nb.cisentiamo", it: "Ci sentiamo", ar: "نتكلم بعدين", ex: "Adesso devo andare, [ci sentiamo] stasera!", exAr: "لازم أمشي دلوقتي، نتكلم بالليل!", sit: "بتقفل التليفون مع صاحبك" },
 { id: "nb.hovoglia", it: "Ho voglia di un caffè", ar: "نفسي في قهوة", ex: "[Ho voglia di] un caffè, vieni?", exAr: "نفسي في قهوة، تيجي؟", sit: "عايز تقول إن نفسك في حاجة", note: "{{avere voglia di}} + حاجة أو فعل: {{ho voglia di dormire}}." },
 { id: "nb.prenderingiro", it: "Mi prendi in giro?", ar: "بتتريق عليّا؟ / بتهزر؟", ex: "Il treno parte alle 4 di notte? [Mi prendi in giro]?", exAr: "القطر بيقوم ٤ الفجر؟ بتهزر؟", sit: "حد قالك معلومة غريبة جدًا مش مصدّقها", note: "{{prendere in giro}} = يتريق على / يضحك على." },
 { id: "nb.duepassi", it: "Fare due passi", ar: "يتمشّى شوية", ex: "Dopo cena andiamo a [fare due passi] sul lago?", exAr: "بعد العشا نتمشى شوية على البحيرة؟", sit: "عايز تقترح تمشية خفيفة" },
 { id: "nb.marrangio", it: "M'arrangio", ar: "هتصرف / بدبّر حالي", ex: "Non parlo bene italiano, ma [m'arrangio].", exAr: "مش بتكلم إيطالي كويس، بس بتصرف.", sit: "حد سألك هتعرف تتصرف لوحدك؟", note: "من {{arrangiarsi}} = يدبّر نفسه. كلمة إيطالية جدًا." },
 { id: "nb.chepalle", it: "Che palle!", ar: "إيه الملل ده! / يا ساتر (عامية)", ex: "Altre tre ore di lezione? [Che palle]!", exAr: "تلات ساعات محاضرة كمان؟ إيه الملل ده!", sit: "اكتشفت إن عندك ٣ ساعات زيادة في محاضرة مملة", note: "عامية وقليلة الأدب شوية. ماتقولهاش للبروفيسور." },
 { id: "nb.nonmefrega", it: "Non me ne frega niente", ar: "مايهمنيش خالص (عامية)", ex: "Il calcio? [Non me ne frega niente].", exAr: "الكورة؟ ماتهمنيش خالص.", sit: "حد بيكلمك عن حاجة مش فارقة معاك خالص", note: "عامية. المؤدبة: {{non m'interessa}}." },
 { id: "nb.occhiodellatesta", it: "Costare un occhio della testa", ar: "غالي نار / بدم قلبي", ex: "Un affitto a Milano [costa un occhio della testa].", exAr: "الإيجار في ميلانو غالي نار.", sit: "بتشتكي من الأسعار في ميلانو" },
 { id: "nb.alverde", it: "Sono al verde", ar: "مفلس / معييش ولا مليم", ex: "Fine mese, [sono al verde].", exAr: "آخر الشهر، أنا مفلس.", sit: "صاحبك عزمك على العشا وانت مفلس" }
]);

P("n6", "Me la cavo", "صفحة ٤", null, [
 { id: "nb.maniinmano", it: "Stare con le mani in mano", ar: "قاعد حاطط إيده على خده", ex: "Non [stare con le mani in mano], aiutami!", exAr: "ماتقعدش حاطط إيدك على خدك، ساعدني!", sit: "الكل بيشتغل وواحد قاعد مش بيعمل حاجة" },
 { id: "nb.scarpetta", it: "Fare la scarpetta", ar: "يغمّس العيش في الصلصة لآخرها", ex: "Il sugo è troppo buono, [faccio la scarpetta]!", exAr: "الصلصة حلوة جدًا، هغمّس فيها لآخرها!", note: "حركة إيطالية مقدسة في البيت، بس في المطاعم الشيك بيبصولك." },
 { id: "nb.noncelafaccio", it: "Non ce la faccio più", ar: "مش قادر خلاص", g: "tired", ex: "Mezz'ora ancora? [Non ce la faccio più].", exAr: "نص ساعة كمان؟ مش قادر خلاص.", sit: "المحاضرة طويلة جدًا وانت فاصل" },
 { id: "nb.celafai", it: "Ce la fai?", ar: "تقدر؟ / هتعرف؟", g: "cela", ex: "La valigia è pesante, [ce la fai]?", exAr: "الشنطة تقيلة، هتقدر؟", sit: "صاحبك شايل شنطة تقيلة على السلم" },
 { id: "nb.melacavo", it: "Me la cavo", ar: "ماشي حالي / بعرف أتصرف", ex: "Come va con l'italiano? — [Me la cavo].", exAr: "إيه أخبار الإيطالي؟ — ماشي حالي.", sit: "حد سألك إيطاليك عامل إيه", note: "من {{cavarsela}}: {{Te la cavi con l'italiano?}} = إيطاليك ماشي؟" },
 { id: "nb.vattene", it: "Vattene!", ar: "امشي من هنا!", ex: "[Vattene], voglio stare da solo!", exAr: "امشي من هنا، عايز أبقى لوحدي!", sit: "مضايق وعايز حد يسيبك (بعصبية)" },
 { id: "nb.nontelaprendere", it: "Non te la prendere", ar: "ماتزعلش / ماتاخدهاش على صدرك", ex: "Era solo uno scherzo, [non te la prendere].", exAr: "كانت هزار بس، ماتزعلش.", sit: "صاحبك زعل من هزار" },
 { id: "nb.celhaiconme", it: "Ce l'hai con me?", ar: "انت زعلان مني؟ / شايل مني؟", ex: "Non mi rispondi da ieri... [ce l'hai con me]?", exAr: "مش بترد عليّا من امبارح... انت زعلان مني؟", sit: "صاحبك مش بيرد عليك بقاله يوم" },
 { id: "nb.smettila", it: "Smettila!", ar: "بطّل بقى!", ex: "[Smettila] di ridere, non è divertente!", exAr: "بطّل ضحك، مش مضحكة!", sit: "حد بيضايقك ومكمّل" },
 { id: "nb.nontisento", it: "Non ti sento bene", ar: "مش سامعك كويس", g: "phone", ex: "Pronto? [Non ti sento bene], c'è vento.", exAr: "ألو؟ مش سامعك كويس، فيه هوا.", sit: "بتتكلم في التليفون والشبكة وحشة" },
 { id: "nb.puoiripetere", it: "Puoi ripetere?", ar: "ممكن تعيد؟", g: "phone", ex: "Scusa, [puoi ripetere]? Più piano, per favore.", exAr: "معلش، ممكن تعيد؟ أبطأ لو سمحت.", sit: "حد اتكلم بسرعة ومفهمتش" },
 { id: "nb.scusaritardo", it: "Scusa il ritardo", ar: "آسف على التأخير", ex: "[Scusa il ritardo], il treno era soppresso.", exAr: "آسف على التأخير، القطر كان ملغي.", sit: "وصلت متأخر ربع ساعة على معاد صاحبك" }
]);

P("n7", "Hai fame?", "صفحة ٥: أكل وبيت", null, [
 { id: "nb.puoiaiutarmi", it: "Puoi aiutarmi?", ar: "ممكن تساعدني؟", ex: "[Puoi aiutarmi] con questa valigia?", exAr: "ممكن تساعدني في الشنطة دي؟", sit: "شايل شنطة تقيلة وعايز مساعدة" },
 { id: "nb.nonnevale", it: "Non ne vale la pena", ar: "مش مستاهلة", g: "worth", ex: "Litigare per due euro? [Non ne vale la pena].", exAr: "نتخانق على ٢ يورو؟ مش مستاهلة.", sit: "حد عايز يتخانق على حاجة تافهة" },
 { id: "nb.stufato", it: "Mi sono stufato", ar: "زهقت", g: "tired", ex: "[Mi sono stufato] di aspettare.", exAr: "زهقت من الاستنى.", sit: "بقالك ساعة مستني", note: "لو بنت: {{mi sono stufata}}." },
 { id: "nb.inevitabile", it: "Era inevitabile", ar: "كان لازم يحصل / مكانش منه مفر", ex: "Con questo traffico, il ritardo [era inevitabile].", exAr: "مع الزحمة دي، التأخير مكانش منه مفر." },
 { id: "nb.haifame", it: "Hai fame?", ar: "انت جعان؟", ex: "[Hai fame]? Ho fatto la pasta.", exAr: "انت جعان؟ عملت مكرونة.", sit: "عايز تعرف صاحبك جعان ولا لأ" },
 { id: "nb.solounpo", it: "Solo un po'", ar: "شوية بس", ex: "Vuoi la pasta? — [Solo un po'], grazie.", exAr: "عايز مكرونة؟ — شوية بس، شكرًا." },
 { id: "nb.tantissimo", it: "È tantissimo!", ar: "ده كتير جدًا!", ex: "Tutto questo per me? [È tantissimo]!", exAr: "كل ده ليّا؟ ده كتير جدًا!", sit: "الحماة الإيطالية حطتلك طبق ضخم" },
 { id: "nb.antipasto", it: "È solo l'antipasto", ar: "ده لسه المقبلات بس", ex: "Sei già pieno? Ma [è solo l'antipasto]!", exAr: "شبعت خلاص؟ ده لسه المقبلات!", note: "الأكلة الإيطالية: {{antipasto}} ← {{primo}} ← {{secondo}} ← {{dolce}} ← {{caffè}}." },
 { id: "nb.troppotardi", it: "È troppo tardi!", ar: "اتأخرنا قوي! / فات الأوان", ex: "[È troppo tardi], il supermercato è chiuso.", exAr: "اتأخرنا قوي، السوبرماركت قفل." },
 { id: "nb.ancorapasta", it: "Posso avere ancora un po' di pasta?", ar: "ممكن شوية مكرونة كمان؟", ex: "Buonissima! Posso avere [ancora un po'] di pasta?", exAr: "حلوة جدًا! ممكن شوية مكرونة كمان؟", sit: "الأكل حلو وعايز تاني" },
 { id: "nb.mangiandotroppo", it: "Stai mangiando troppo", ar: "انت بتاكل كتير قوي", ex: "[Stai mangiando] troppo, non avrai fame a cena.", exAr: "انت بتاكل كتير، مش هتجوع على العشا.", note: "في كراستك مكتوبة sei mangiando — الصح {{stai mangiando}} (stare + الفعل)." },
 { id: "nb.nonfarcicaso", it: "Non farci caso", ar: "ماتاخدش في بالك / ماتركّزش", ex: "È sempre così nervoso, [non farci caso].", exAr: "هو دايمًا عصبي كده، ماتاخدش في بالك.", sit: "حد اتعصب على صاحبك من غير سبب" }
]);

P("n8", "Sbrighiamoci!", "صفحة ٥ و٦: البيت والصبح", null, [
 { id: "nb.paura", it: "Mi hai fatto paura!", ar: "خضّتني!", ex: "Ah! [Mi hai fatto paura]!", exAr: "آه! خضّتني!", sit: "حد طلعلك فجأة من ورا الباب" },
 { id: "nb.attimo", it: "Aspetta un attimo", ar: "استنى لحظة", ex: "[Aspetta un attimo], cerco le chiavi.", exAr: "استنى لحظة، بدوّر على المفاتيح." },
 { id: "nb.tantagente", it: "Tanta gente", ar: "ناس كتير", ex: "In Duomo c'è sempre [tanta gente].", exAr: "عند الدومو دايمًا فيه ناس كتير.", note: "{{gente}} مفرد في الإيطالي: {{la gente è}} مش sono." },
 { id: "nb.freddo", it: "Che freddo fa qui dentro!", ar: "إيه البرد اللي جوه هنا ده!", ex: "Chiudi la finestra, [che freddo] fa qui dentro!", exAr: "اقفل الشباك، إيه البرد اللي هنا ده!" },
 { id: "nb.arrivo", it: "Arrivo!", ar: "جاي!", ex: "Apri la porta! — [Arrivo]!", exAr: "افتح الباب! — جاي!", sit: "حد بيخبط على الباب" },
 { id: "nb.orario", it: "In perfetto orario", ar: "في المعاد بالظبط", ex: "Sei arrivato [in perfetto orario]!", exAr: "وصلت في المعاد بالظبط!" },
 { id: "nb.svegliati", it: "Svegliati, è ora di andare!", ar: "اصحى، جه وقت الشغل!", ex: "[Svegliati], è ora di andare al lavoro!", exAr: "اصحى، جه وقت تروح الشغل!", note: "{{è ora di}} + فعل = جه وقت إن..." },
 { id: "nb.checebotta", it: "Che c'è?", ar: "فيه إيه؟", ex: "[Che c'è]? Perché mi guardi così?", exAr: "فيه إيه؟ بتبصلي كده ليه؟", sit: "صاحبك بيبصلك بشكل غريب" },
 { id: "nb.botta", it: "Che botta!", ar: "يا لهوي على الخبطة!", ex: "Ho sbattuto la testa... [che botta]!", exAr: "خبطت دماغي... يا لهوي على الخبطة!" },
 { id: "nb.mivesto", it: "Mi vesto", ar: "بلبس هدومي", ex: "Aspetta, [mi vesto] e arrivo.", exAr: "استنى، هلبس وأجي." },
 { id: "nb.dicorsa", it: "Vado di corsa", ar: "أنا مستعجل / ماشي جري", ex: "Eccomi! Scusa, [vado di corsa].", exAr: "أنا أهو! معلش، أنا مستعجل." },
 { id: "nb.pigrone", it: "Sei ancora qui, pigrone!", ar: "انت لسه هنا يا كسلان!", ex: "Sono le dieci e [sei ancora] a letto, pigrone!", exAr: "الساعة عشرة وانت لسه في السرير يا كسلان!" }
]);

P("n9", "Ci provo", "صفحة ٦", null, [
 { id: "nb.corri", it: "Corri subito!", ar: "اجري حالًا!", ex: "Il treno parte! [Corri subito]!", exAr: "القطر هيقوم! اجري حالًا!" },
 { id: "nb.portacibo", it: "Porta il cibo a tuo padre", ar: "ودّي الأكل لأبوك", ex: "[Porta] il cibo a tuo padre, è in giardino.", exAr: "ودّي الأكل لأبوك، هو في الجنينة." },
 { id: "nb.sbrigarci", it: "Dobbiamo sbrigarci", ar: "لازم نستعجل", ex: "Sono già le otto, [dobbiamo sbrigarci]!", exAr: "الساعة بقت تمانية، لازم نستعجل!" },
 { id: "nb.raggiungimi", it: "Raggiungimi, vado avanti io", ar: "حصّلني، أنا هسبقك", ex: "Dai, [raggiungimi] al bar, vado avanti io.", exAr: "يلا، حصّلني على الكافيه، أنا هسبقك." },
 { id: "nb.ancoraadesso", it: "Ancora adesso...", ar: "لحد دلوقتي...", ex: "[Ancora adesso] non capisco cosa è successo.", exAr: "لحد دلوقتي مش فاهم إيه اللي حصل." },
 { id: "nb.ciprovo", it: "Ci provo", ar: "هحاول / هجرّب", ex: "Non è facile, ma [ci provo].", exAr: "مش سهلة، بس هحاول." },
 { id: "nb.chetiprende", it: "Che ti prende?", ar: "مالك؟ / إيه اللي جرالك؟", ex: "Perché urli? [Che ti prende]?", exAr: "بتزعق ليه؟ مالك؟", sit: "صاحبك اتعصب فجأة من غير سبب" },
 { id: "nb.pronto", it: "Pronto, con chi parlo?", ar: "ألو، مين معايا؟", g: "phone", ex: "[Pronto], con chi parlo?", exAr: "ألو، مين معايا؟", sit: "رقم غريب بيتصل بيك" },
 { id: "nb.fammivedere", it: "Fammi vedere", ar: "ورّيني", ex: "Hai finito il disegno? [Fammi vedere]!", exAr: "خلّصت الرسمة؟ ورّيني!" },
 { id: "nb.persotutto", it: "Ho perso tutto", ar: "خسرت كل حاجة / ضيّعت كل حاجة", ex: "Il computer si è spento... [ho perso tutto]!", exAr: "الكمبيوتر فصل... ضيّعت كل حاجة!", sit: "الكمبيوتر قفل قبل ما تسيف الشغل" },
 { id: "nb.dicisulserio", it: "Dici sul serio?", ar: "بتتكلم جد؟", ex: "Vai a vivere in Norvegia? [Dici sul serio]?", exAr: "هتعيش في النرويج؟ بتتكلم جد؟", sit: "صاحبك قالك خبر صادم" },
 { id: "nb.nonmidire", it: "Non mi dire che...", ar: "ماتقوليش إن...", ex: "[Non mi dire che] hai perso di nuovo le chiavi!", exAr: "ماتقوليش إنك ضيّعت المفاتيح تاني!" }
]);

P("n10", "La mia storia", "صفحة ٧: تحكي قصتك", null, [
 { id: "nb.ricerca", it: "Sono alla ricerca di qualcuno", ar: "بدوّر على حد", ex: "[Sono alla ricerca di] un coinquilino per l'appartamento.", exAr: "بدوّر على حد يسكن معايا في الشقة." },
 { id: "nb.pericolosa", it: "Una ricerca pericolosa", ar: "بحث خطير", ex: "Era [una ricerca pericolosa] per una donna sola.", exAr: "كان بحث خطير على ست لوحدها." },
 { id: "nb.senzalingua", it: "Sono arrivato in Italia senza conoscere la lingua", ar: "وصلت إيطاليا من غير ما أعرف اللغة", ex: "[Sono arrivato] in Italia senza conoscere la lingua.", exAr: "وصلت إيطاليا من غير ما أعرف اللغة.", note: "{{senza}} + فعل في المصدر = من غير ما." },
 { id: "nb.noncapivo", it: "Non capivo niente quando la gente parlava", ar: "مكنتش بفهم حاجة لما الناس بتتكلم", ex: "All'inizio [non capivo] niente quando la gente parlava.", exAr: "في الأول مكنتش بفهم أي حاجة لما الناس تتكلم.", note: "{{capivo}} ماضي مستمر (imperfetto) — هتاخده في الجرامر بعدين، احفظه كده." },
 { id: "nb.hodeciso", it: "Ho deciso di imparare l'italiano", ar: "قررت أتعلم إيطالي", ex: "[Ho deciso di] imparare l'italiano ogni giorno.", exAr: "قررت أتعلم إيطالي كل يوم." },
 { id: "nb.ovunque", it: "Cercavo lavoro ovunque", ar: "كنت بدوّر على شغل في كل حتة", ex: "Cercavo lavoro [ovunque]: bar, negozi, studi.", exAr: "كنت بدوّر على شغل في كل حتة: كافيهات، محلات، مكاتب." },
 { id: "nb.infretta", it: "Posso imparare in fretta", ar: "أقدر أتعلم بسرعة", ex: "Ho detto: cerco lavoro, [posso imparare in fretta].", exAr: "قلت: بدوّر على شغل، أقدر أتعلم بسرعة.", sit: "في الإنترفيو وعايز تقول إنك سريع التعلم" },
 { id: "nb.esperienza", it: "Un'esperienza che mi è accaduta di recente", ar: "تجربة حصلتلي من قريب", ex: "Vi racconto [un'esperienza] che mi è accaduta di recente.", exAr: "هحكيلكم تجربة حصلتلي من قريب." },
 { id: "nb.forsesai", it: "Forse sai che...", ar: "يمكن تكون عارف إن...", ex: "[Forse sai che] in Italia si cena tardi.", exAr: "يمكن تكون عارف إن في إيطاليا بيتعشوا متأخر." },
 { id: "nb.notizie", it: "Se hai letto le notizie", ar: "لو قريت الأخبار", ex: "[Se hai letto] le notizie, sai cosa è successo.", exAr: "لو قريت الأخبار، هتعرف إيه اللي حصل." },
 { id: "nb.raccontare", it: "Ti voglio raccontare una storia", ar: "عايز أحكيلك حكاية", ex: "[Ti voglio raccontare] una storia vera.", exAr: "عايز أحكيلك حكاية حقيقية." },
 { id: "nb.conogniprob", it: "Con ogni probabilità", ar: "على الأغلب", ex: "[Con ogni probabilità] domani piove.", exAr: "على الأغلب بكرة هتمطر." }
]);

P("n11", "Che tipo è?", "صفحة ٨: صفات الشخصية", null, [
 { id: "nb.lamentoso", it: "lamentoso", ar: "نكدي / بيشتكي على طول", g: "pers", ex: "Marco è così [lamentoso]: il caffè è freddo, il treno è lento...", exAr: "ماركو نكدي جدًا: القهوة باردة، القطر بطيء..." },
 { id: "nb.arrogante", it: "arrogante", ar: "متكبّر / مغرور", g: "pers", ex: "Il nuovo capo è un po' [arrogante].", exAr: "المدير الجديد مغرور شوية." },
 { id: "nb.egoista", it: "egoista", ar: "أناني", g: "pers", ex: "Non dividi mai la pizza? Sei proprio [egoista]!", exAr: "عمرك ما بتقسم البيتزا؟ انت أناني بجد!", note: "{{egoista}} نفس الشكل للولد والبنت." },
 { id: "nb.negligente", it: "negligente", ar: "مهمل", g: "pers", ex: "Un architetto [negligente] dimentica i dettagli.", exAr: "المعماري المهمل بينسى التفاصيل." },
 { id: "nb.ipocrita", it: "ipocrita", ar: "منافق", g: "pers", ex: "Dice una cosa e ne fa un'altra: è un [ipocrita].", exAr: "بيقول حاجة ويعمل حاجة تانية: منافق." },
 { id: "nb.malizioso", it: "malizioso", ar: "خبيث / لئيم (بخبث)", g: "pers", ex: "Mi ha fatto un sorriso [malizioso].", exAr: "ابتسملي ابتسامة خبيثة." },
 { id: "nb.indeciso", it: "indeciso", ar: "متردد", g: "pers", ex: "Pizza o pasta? Sono sempre [indeciso]!", exAr: "بيتزا ولا مكرونة؟ أنا دايمًا متردد!" },
 { id: "nb.principiante", it: "principiante", ar: "مبتدئ", ex: "Sono un [principiante], parla piano per favore.", exAr: "أنا مبتدئ، اتكلم براحة لو سمحت." },
 { id: "nb.chistaimparando", it: "Chi sta imparando", ar: "اللي بيتعلم", ex: "Questo podcast è per [chi sta imparando] l'italiano.", exAr: "البودكاست ده للي بيتعلم إيطالي." },
 { id: "nb.contenuti", it: "Contenuti semplici", ar: "محتوى بسيط", ex: "Cerco [contenuti semplici] per principianti.", exAr: "بدوّر على محتوى بسيط للمبتدئين." },
 { id: "nb.spero", it: "Spero", ar: "أتمنى / بتمنى", ex: "[Spero] di passare l'esame.", exAr: "أتمنى أعدّي الامتحان." },
 { id: "nb.almeno", it: "Almeno", ar: "على الأقل", ex: "Non è perfetto, ma [almeno] è finito.", exAr: "مش مثالي، بس على الأقل خلص." }
]);

P("n12", "Ti ricordo che", "صفحة ٩: لغة البودكاست", null, [
 { id: "nb.tiricordo", it: "Ti ricordo che...", ar: "بفكّرك إن...", ex: "[Ti ricordo che] domani c'è l'esame.", exAr: "بفكّرك إن بكرة فيه امتحان." },
 { id: "nb.strumento", it: "È uno strumento fondamentale", ar: "ده أداة أساسية", ex: "Grasshopper [è uno strumento fondamentale] per il design parametrico.", exAr: "جراسهوبر أداة أساسية للتصميم البارامتري." },
 { id: "nb.tipermette", it: "Ti permette di scoprire", ar: "بيخليك تكتشف", ex: "È davvero utile perché [ti permette di] scoprire parole nuove.", exAr: "مفيد جدًا عشان بيخليك تكتشف كلمات جديدة." },
 { id: "nb.costruzione", it: "Una costruzione che non conosci", ar: "تركيبة (لغوية) مش عارفها", ex: "Nel testo c'è [una costruzione] che non conosci.", exAr: "في النص فيه تركيبة مش عارفها.", note: "{{costruzione}} = بناء/تشييد، وكمان تركيبة لغوية. كمعماري هتسمعها كتير." },
 { id: "nb.ticonsiglio", it: "Ti consiglio di andare", ar: "بنصحك تروح", ex: "[Ti consiglio di] andare a Bergamo Alta.", exAr: "بنصحك تروح برجامو العليا." },
 { id: "nb.occhiata", it: "Andare a dare un'occhiata", ar: "يروح يبص بصّة", ex: "Vado a [dare un'occhiata] al cantiere.", exAr: "هروح أبص بصّة على موقع الشغل." },
 { id: "nb.linkdiretto", it: "Trovi il link diretto nelle note", ar: "هتلاقي اللينك المباشر في الوصف", ex: "[Trovi] anche il link diretto alla pagina nelle note.", exAr: "هتلاقي كمان لينك الصفحة المباشر في الوصف." },
 { id: "nb.mistaiascoltando", it: "L'app dove mi stai ascoltando", ar: "الأبلكيشن اللي بتسمعني منه", ex: "Lascia una recensione nell'app dove [mi stai ascoltando].", exAr: "سيب تقييم في الأبلكيشن اللي بتسمعني منه." },
 { id: "nb.davveroutile", it: "È davvero utile", ar: "مفيد بجد", ex: "Questo corso [è davvero utile].", exAr: "الكورس ده مفيد بجد." },
 { id: "nb.sei_mito", it: "Sei un mito!", ar: "انت أسطورة!", ex: "Mi hai passato gli appunti? [Sei un mito]!", exAr: "بعتّلي الملاحظات؟ انت أسطورة!", sit: "صاحبك بعتلك ملخص المحاضرة اللي فاتتك" },
 { id: "nb.zitto", it: "Zitto, ci sta guardando!", ar: "اسكت، بيبصلنا!", ex: "[Zitto], il prof ci sta guardando!", exAr: "اسكت، البروفيسور بيبصلنا!", sit: "بتتكلموا في المحاضرة والبروفيسور بص عليكم" },
 { id: "nb.fintadiniente", it: "Fai finta di niente", ar: "اعمل نفسك مش واخد بالك", ex: "Arriva il prof... [fai finta di niente]!", exAr: "البروفيسور جاي... اعمل نفسك مش واخد بالك!" }
]);

P("n13", "In bocca al lupo!", "صفحة ١٠: حوار الطلبة قبل الامتحان", null, [
 { id: "nb.cheha", it: "Che ha detto?", ar: "قال إيه؟", ex: "[Che ha detto] il prof? Non ho sentito.", exAr: "البروفيسور قال إيه؟ مسمعتش." },
 { id: "nb.miperso", it: "Mi sono perso", ar: "توهت", ex: "Boh, non ci ho capito niente, [mi sono perso] tipo dieci minuti fa.", exAr: "مش عارف، مفهمتش حاجة، توهت من حوالي عشر دقايق." },
 { id: "nb.velocissimo", it: "Sta andando velocissimo", ar: "ماشي بسرعة جدًا", ex: "Pure io, [sta andando velocissimo].", exAr: "وأنا كمان، ماشي بسرعة جدًا." },
 { id: "nb.appunti", it: "Mi passi gli appunti dopo?", ar: "تبعتلي الملاحظات بعدين؟", ex: "Mi passi [gli appunti] dopo?", exAr: "تبعتلي الملاحظات بعدين؟" },
 { id: "nb.qualiappunti", it: "Ma quali appunti?", ar: "ملاحظات إيه بس؟", ex: "[Ma quali appunti]? Ho disegnato tutto il tempo.", exAr: "ملاحظات إيه بس؟ أنا كنت برسم طول الوقت." },
 { id: "nb.quantomanca", it: "Quanto manca alla fine?", ar: "فاضل قد إيه على الآخر؟", ex: "[Quanto manca] alla fine? — Mezz'ora.", exAr: "فاضل قد إيه؟ — نص ساعة." },
 { id: "nb.cisto", it: "Ci sto!", ar: "موافق! / أنا معاكم", ex: "Dopo andiamo a prendere un caffè? — [Ci sto]!", exAr: "بعدين نروح نشرب قهوة؟ — موافق!", sit: "صحابك بيقترحوا خروجة وانت موافق" },
 { id: "nb.macche", it: "Macché!", ar: "ولا حاجة! / أبدًا!", ex: "Hai studiato? — [Macché]! Ho aperto il libro ieri sera.", exAr: "ذاكرت؟ — أبدًا! فتحت الكتاب امبارح بالليل." },
 { id: "nb.seifuori", it: "Sei fuori!", ar: "انت مجنون! / انت مش طبيعي", ex: "[Sei fuori]! L'esame è domani!", exAr: "انت مجنون! الامتحان بكرة!" },
 { id: "nb.scherzando", it: "Sto scherzando", ar: "بهزر", ex: "Lo so, lo so, [sto scherzando].", exAr: "عارف، عارف، بهزر." },
 { id: "nb.celafai2", it: "Dai che ce la fai!", ar: "يلا هتقدر!", g: "cela", ex: "[Dai che ce la fai], il prof è tranquillo all'orale.", exAr: "يلا هتقدر، البروفيسور هادي في الشفوي." },
 { id: "nb.bocciato", it: "Ha bocciato metà corso", ar: "سقّط نص الدفعة", ex: "Sì, vabbè. L'anno scorso [ha bocciato] metà corso.", exAr: "آه طبعًا. السنة اللي فاتت سقّط نص الدفعة." }
]);

P("n14", "Crepi!", "صفحة ١٠: آخر الحوار", null, [
 { id: "nb.chiteloha", it: "Chi te l'ha detto?", ar: "مين قالك؟", ex: "Ma va'! [Chi te l'ha detto]?", exAr: "بجد؟! مين قالك؟" },
 { id: "nb.esagera", it: "Esagera sempre", ar: "دايمًا بيبالغ", ex: "Marco? Marco [esagera sempre], lascia perdere.", exAr: "ماركو؟ ماركو دايمًا بيبالغ، سيبك." },
 { id: "nb.speriamo", it: "Speriamo!", ar: "يا رب! / نتمنى", ex: "Domani c'è il sole? — [Speriamo]!", exAr: "بكرة فيه شمس؟ — يا رب!" },
 { id: "nb.offroio", it: "Offro io", ar: "أنا اللي هعزم", ex: "Se passo, [offro io] lo spritz.", exAr: "لو عدّيت، أنا اللي هعزم على السبريتز." },
 { id: "nb.affarefatto", it: "Affare fatto!", ar: "اتفقنا!", ex: "Tu porti il vino e io la pizza? — [Affare fatto]!", exAr: "انت تجيب النبيذ وأنا البيتزا؟ — اتفقنا!" },
 { id: "nb.inbocca", it: "In bocca al lupo!", ar: "بالتوفيق! (قبل امتحان)", ex: "Domani hai l'esame? [In bocca al lupo]!", exAr: "عندك امتحان بكرة؟ بالتوفيق!", sit: "صاحبك داخل امتحان بكرة", note: "حرفيًا «في بُق الديب». والرد عليها دايمًا {{Crepi!}} (يموت الديب). ماتقولش «grazie»!" },
 { id: "nb.crepi", it: "Crepi!", ar: "الرد على In bocca al lupo", ex: "In bocca al lupo! — [Crepi]!", exAr: "بالتوفيق! — (الرد التقليدي)", sit: "حد قالك In bocca al lupo!" },
 { id: "nb.vabbe", it: "Sì, vabbè", ar: "آه طبعًا (بسخرية)", ex: "Il prof è tranquillo? [Sì, vabbè]...", exAr: "البروفيسور هادي؟ آه طبعًا..." }
]);
})();
