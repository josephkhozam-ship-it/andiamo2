/* Verbs used by the conjugation generators */
Object.assign(C.verbs, {
 essere: { inf: "essere", ar: "يكون", f: ["sono", "sei", "è", "siamo", "siete", "sono"] },
 avere: { inf: "avere", ar: "يملك / عنده", f: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"] },
 parlare: { inf: "parlare", ar: "يتكلم", f: ["parlo", "parli", "parla", "parliamo", "parlate", "parlano"] },
 abitare: { inf: "abitare", ar: "يسكن", f: ["abito", "abiti", "abita", "abitiamo", "abitate", "abitano"] },
 lavorare: { inf: "lavorare", ar: "يشتغل", f: ["lavoro", "lavori", "lavora", "lavoriamo", "lavorate", "lavorano"] },
 studiare: { inf: "studiare", ar: "يذاكر / يدرس", f: ["studio", "studi", "studia", "studiamo", "studiate", "studiano"] },
 mangiare: { inf: "mangiare", ar: "ياكل", f: ["mangio", "mangi", "mangia", "mangiamo", "mangiate", "mangiano"] },
 cercare: { inf: "cercare", ar: "يدوّر", f: ["cerco", "cerchi", "cerca", "cerchiamo", "cercate", "cercano"] },
 pagare: { inf: "pagare", ar: "يدفع", f: ["pago", "paghi", "paga", "paghiamo", "pagate", "pagano"] },
 arrivare: { inf: "arrivare", ar: "يوصل", f: ["arrivo", "arrivi", "arriva", "arriviamo", "arrivate", "arrivano"] },
 disegnare: { inf: "disegnare", ar: "يرسم", f: ["disegno", "disegni", "disegna", "disegniamo", "disegnate", "disegnano"] },
 aspettare: { inf: "aspettare", ar: "يستنى", f: ["aspetto", "aspetti", "aspetta", "aspettiamo", "aspettate", "aspettano"] },
 comprare: { inf: "comprare", ar: "يشتري", f: ["compro", "compri", "compra", "compriamo", "comprate", "comprano"] },
 tornare: { inf: "tornare", ar: "يرجع", f: ["torno", "torni", "torna", "torniamo", "tornate", "tornano"] },
 guardare: { inf: "guardare", ar: "يبص / يتفرج", f: ["guardo", "guardi", "guarda", "guardiamo", "guardate", "guardano"] },
 imparare: { inf: "imparare", ar: "يتعلم", f: ["imparo", "impari", "impara", "impariamo", "imparate", "imparano"] }
});
C.gens.conj_essere = { after: "g1", label: "تصريف essere", make() { return C.conjGen(["essere"], "تصريف essere")(); } };
C.gens.conj_avere = { after: "g4", label: "تصريف avere", make() { return C.conjGen(["avere"], "تصريف avere")(); } };
C.gens.conj_are = { after: "g5", label: "تصريف -are", make() { return C.conjGen(["parlare", "abitare", "lavorare", "studiare", "mangiare", "cercare", "pagare", "arrivare", "disegnare", "aspettare", "comprare", "tornare", "guardare", "imparare"], "تصريف أفعال -are")(); } };

const D = (node, arr) => C.add(arr.map((o, i) => Object.assign({ id: node + ".d" + (i + 1), it: o.ex.replace(/[\[\]]/g, "") }, o)), { node, kind: "d" });

/* ---------------- G1 ---------------- */
C.gram({
 id: "g1", lvl: "A1", after: "u1", title: "Io sono, tu sei", ar: "الضماير وفعل «يكون» essere + النفي",
 gens: ["conj_essere"],
 sections: [
  { h: "الضماير", p: ["الإيطالي عنده ٦ ضماير أساسية. الحلو إنك غالبًا **مش محتاجهم**، عشان آخر الفعل بيقول مين اللي بيتكلم."],
    table: [["إيطالي", "عربي"], ["{{io}}", "أنا"], ["{{tu}}", "انت / انتي"], ["{{lui / lei}}", "هو / هي"], ["{{Lei}}", "حضرتك (رسمي)"], ["{{noi}}", "احنا"], ["{{voi}}", "انتو"], ["{{loro}}", "هم"]] },
  { h: "essere = يكون", p: ["أهم فعل في اللغة، وشاذ تمامًا، فاحفظه زي ما هو:"],
    table: [["", "essere"], ["{{io}}", "{{sono}}"], ["{{tu}}", "{{sei}}"], ["{{lui / lei / Lei}}", "{{è}}"], ["{{noi}}", "{{siamo}}"], ["{{voi}}", "{{siete}}"], ["{{loro}}", "{{sono}}"]],
    ex: [["Sono egiziano.", "أنا مصري."], ["Giulia è di Milano.", "جوليا من ميلانو."], ["Siamo studenti.", "احنا طلبة."]] },
  { h: "فخ: è ولا e؟", p: ["{{è}} بعلامة = «يكون» (هو/هي). {{e}} من غير علامة = «و». {{Karim è egiziano e Giulia è italiana}} = كريم مصري وجوليا إيطالية. العلامة بتفرق في المعنى!"] },
  { h: "النفي: non", p: ["عشان تنفي، حط {{non}} قبل الفعل على طول. خلاص كده."],
    ex: [["Non sono italiano.", "أنا مش إيطالي."], ["Il treno non è in orario.", "القطر مش في معاده."]] },
  { h: "السؤال", p: ["السؤال زي الجملة العادية بالظبط، بس الصوت بيطلع في الآخر. {{Sei egiziano.}} (خبر) ← {{Sei egiziano?}} (سؤال). زي العامية المصرية بالظبط!"] }
 ],
 items: D("g1", [
  { ex: "Io [sono] egiziano.", d: ["sei", "è", "siamo"], exAr: "أنا مصري.", why: "{{io}} ← {{sono}}" },
  { ex: "Tu [sei] di Milano?", d: ["sono", "è", "siete"], exAr: "انت من ميلانو؟", why: "{{tu}} ← {{sei}}" },
  { ex: "Giulia [è] una studentessa.", d: ["e", "sei", "sono"], exAr: "جوليا طالبة.", why: "{{lei}} ← {{è}} (بالعلامة)" },
  { ex: "Noi [siamo] in ritardo!", d: ["siete", "sono", "sei"], exAr: "احنا متأخرين!", why: "{{noi}} ← {{siamo}}" },
  { ex: "Voi [siete] svizzeri?", d: ["siamo", "sono", "è"], exAr: "انتو سويسريين؟", why: "{{voi}} ← {{siete}}" },
  { ex: "Marco e Ana [sono] amici.", d: ["siamo", "è", "siete"], exAr: "ماركو وآنا صحاب.", why: "هم ({{loro}}) ← {{sono}}" },
  { ex: "Karim è egiziano [e] Giulia è italiana.", d: ["è", "a", "o"], exAr: "كريم مصري وجوليا إيطالية.", why: "«و» = {{e}} من غير علامة" },
  { ex: "Io [non] sono italiano.", d: ["no", "nè", "niente"], exAr: "أنا مش إيطالي.", why: "النفي = {{non}} قبل الفعل" },
  { ex: "Il caffè [non è] caldo.", d: ["è non", "no è", "non e"], exAr: "القهوة مش سخنة.", why: "{{non}} قبل الفعل: {{non è}}" },
  { ex: "Signora, Lei [è] di Lecco?", d: ["sei", "sono", "siete"], exAr: "حضرتك من لِكّو يا مدام؟", why: "{{Lei}} (حضرتك) بيتصرف زي «هي»: {{è}}" },
  { ex: "Scusi, [è] lei la professoressa?", d: ["sei", "sono", "e"], exAr: "لو سمحتي، حضرتك البروفيسورة؟", why: "{{è}} مع هي/حضرتك" },
  { ex: "Tutto bene? — Sì, [sono] solo stanco.", d: ["è", "sei", "siamo"], exAr: "كله تمام؟ — أيوه، أنا بس تعبان.", why: "الكلام عن نفسي ← {{sono}}" },
  { ex: "Ragazzi, dove [siete]?", d: ["siamo", "sono", "sei"], exAr: "يا جماعة، انتو فين؟", why: "«انتو» ← {{siete}}" },
  { ex: "Dov'[è] la stazione?", d: ["e", "sono", "sei"], exAr: "المحطة فين؟", why: "{{Dov'è}} = {{dove + è}}" },
  { ex: "Le valigie [sono] pesanti.", d: ["è", "siete", "siamo"], exAr: "الشنط تقيلة.", why: "جمع ← {{sono}}" },
  { ex: "Non [sono] di qui, scusi.", d: ["è", "sei", "siete"], exAr: "أنا مش من هنا، معلش.", why: "جملة مفيدة جدًا في الشارع: {{Non sono di qui}}" }
 ])
});

/* ---------------- G2 ---------------- */
C.gram({
 id: "g2", lvl: "A1", after: "u2", title: "Il, lo, la, l'", ar: "المذكر والمؤنث وأدوات التعريف",
 gens: ["art"],
 sections: [
  { h: "كل حاجة ليها جنس", p: ["زي العربي: كل اسم يا مذكر يا مؤنث. القاعدة السريعة: آخره {{-o}} غالبًا مذكر ({{treno}})، آخره {{-a}} غالبًا مؤنث ({{valigia}})، آخره {{-e}}… احفظه مع الأداة ({{la stazione}}، {{il mese}})."] },
  { h: "أداة التعريف (ال)", table: [["", "مذكر", "مؤنث"], ["عادي", "{{il treno}}", "{{la strada}}"], ["قبل حرف متحرك", "{{l'anno}}", "{{l'università}}"], ["قبل s+ساكن، z، ps، gn، y", "{{lo studente}}، {{lo zaino}}", "—"]],
    p: ["**{{lo}}** هي اللي بتلخبط: بتيجي قبل المذكر اللي بيبدأ بـ{{s}} + حرف ساكن ({{lo sciopero, lo scontrino, lo spritz}}) أو بـ{{z}} ({{lo zaino}})."] },
  { h: "أداة النكرة (واحد/واحدة)", table: [["", "مذكر", "مؤنث"], ["عادي", "{{un treno}}", "{{una strada}}"], ["قبل حرف متحرك", "{{un amico}}", "{{un'amica}}"], ["قبل s+ساكن، z", "{{uno studente}}", "—"]],
    p: ["لاحظ: {{un amico}} (مذكر، من غير ') بس {{un'amica}} (مؤنث، بـ')."] },
  { h: "حيلة للمعماري", p: ["كلمات العمارة اللي بتنتهي بـ{{-zione}} كلها مؤنثة: {{la costruzione, la stazione, la progettazione}}. واللي بتنتهي بـ{{-tà}} برضه مؤنثة: {{la città, l'università}}. واللي بتنتهي بـ{{-ma}} وجاية من اليوناني مذكر: {{il sistema, il problema, il programma}}."] }
 ],
 items: D("g2", [
  { ex: "[Il] treno è in ritardo.", d: ["Lo", "La", "L'"], exAr: "القطر متأخر.", why: "مذكر عادي ← {{il}}" },
  { ex: "[Lo] studente è egiziano.", d: ["Il", "La", "L'"], exAr: "الطالب مصري.", why: "{{s}} + ساكن ({{st}}) ← {{lo}}" },
  { ex: "[La] stazione è chiusa.", d: ["Il", "Lo", "L'"], exAr: "المحطة قافلة.", why: "{{-zione}} مؤنث ← {{la}}" },
  { ex: "[L']università è in salita.", d: ["La", "Il", "Lo"], exAr: "الجامعة في طلعة.", why: "حرف متحرك ← {{l'}}" },
  { ex: "Dov'è [lo] zaino?", d: ["il", "la", "l'"], exAr: "الشنطة فين؟", why: "{{z}} ← {{lo}}" },
  { ex: "[Lo] sciopero è domani.", d: ["Il", "La", "L'"], exAr: "الإضراب بكرة.", why: "{{sc}} = {{s}} + ساكن ← {{lo}}" },
  { ex: "Vorrei [un] caffè.", d: ["uno", "una", "un'"], exAr: "عايز قهوة.", why: "مذكر عادي ← {{un}}" },
  { ex: "Vorrei [uno] spritz.", d: ["un", "una", "un'"], exAr: "عايز سبريتز.", why: "{{sp}} ← {{uno}}" },
  { ex: "Ho [un'] amica a Roma.", d: ["un", "uno", "una"], exAr: "عندي صاحبة في روما.", why: "مؤنث + حرف متحرك ← {{un'}}" },
  { ex: "Ho [un] amico a Roma.", d: ["un'", "uno", "una"], exAr: "عندي صاحب في روما.", why: "مذكر + حرف متحرك ← {{un}} من غير '" },
  { ex: "È [una] città bellissima.", d: ["un", "uno", "un'"], exAr: "دي مدينة حلوة جدًا.", why: "{{-tà}} مؤنث ← {{una}}" },
  { ex: "[Il] sistema strutturale è complesso.", d: ["La", "Lo", "L'"], exAr: "النظام الإنشائي معقد.", why: "{{-ma}} اليوناني مذكر: {{il sistema}}" },
  { ex: "[La] costruzione è finita.", d: ["Il", "Lo", "L'"], exAr: "المبنى خلص.", why: "{{-zione}} ← {{la}}" },
  { ex: "[Il] problema è il budget.", d: ["La", "Lo", "L'"], exAr: "المشكلة في الميزانية.", why: "{{problema}} مذكر رغم الـ a!" },
  { ex: "[L']anno prossimo.", d: ["Il", "Lo", "La"], exAr: "السنة الجاية.", why: "حرف متحرك ← {{l'}}" },
  { ex: "Prendo [lo] scontrino.", d: ["il", "la", "l'"], exAr: "هاخد الإيصال.", why: "{{sc}} ← {{lo}}" }
 ])
});

/* ---------------- G3 ---------------- */
C.gram({
 id: "g3", lvl: "A1", after: "u3", title: "I treni, le stazioni", ar: "الجمع وأدواته",
 sections: [
  { h: "جمع الاسم", table: [["المفرد بينتهي بـ", "الجمع", "مثال"], ["{{-o}}", "{{-i}}", "{{treno → treni}}"], ["{{-a}}", "{{-e}}", "{{strada → strade}}"], ["{{-e}}", "{{-i}}", "{{stazione → stazioni}}"], ["حرف عليه علامة أو كلمة أجنبية", "مابيتغيرش", "{{città → città, bar → bar}}"]] },
  { h: "أدوات الجمع", table: [["مفرد", "جمع"], ["{{il}}", "{{i}}"], ["{{lo / l'}} (مذكر)", "{{gli}}"], ["{{la / l'}} (مؤنث)", "{{le}}"]],
    ex: [["I treni sono in ritardo.", "القطارات متأخرة."], ["Gli studenti sono stanchi.", "الطلبة تعبانين."], ["Le stazioni sono chiuse.", "المحطات قافلة."]] },
  { h: "الفخ الكبير: gli", p: ["{{gli}} بتتنطق «لْيي» (زي li بس اللسان لازق في سقف البُق). بتيجي مع المذكر اللي كان بياخد {{lo}} أو {{l'}}: {{lo studente → gli studenti}}، {{l'amico → gli amici}}."] },
  { h: "حاجات شاذة لازم تتحفظ", p: ["{{l'uomo → gli uomini}} (الراجل/الرجالة)، {{l'amico → gli amici}} (من غير h)، بس {{il parco → i parchi}} (بـ h عشان الصوت يفضل «ك»). والصفة بتمشي مع الاسم: {{i treni lenti, le case nuove}}."] }
 ],
 items: D("g3", [
  { ex: "Due [treni] per Milano.", d: ["treno", "trene", "trenni"], exAr: "قطرين لميلانو.", why: "{{-o → -i}}" },
  { ex: "Le [strade] sono bagnate.", d: ["strada", "stradi", "strado"], exAr: "الشوارع مبلولة.", why: "{{-a → -e}}" },
  { ex: "Tre [stazioni].", d: ["stazione", "stazionie", "staziona"], exAr: "تلات محطات.", why: "{{-e → -i}}" },
  { ex: "Due [città] italiane.", d: ["citte", "citti", "cittàe"], exAr: "مدينتين إيطاليين.", why: "اللي بينتهي بحرف عليه علامة مابيتغيرش" },
  { ex: "[Gli] studenti sono in aula.", d: ["I", "Le", "Lo"], exAr: "الطلبة في القاعة.", why: "{{lo studente → gli studenti}}" },
  { ex: "[I] biglietti costano troppo.", d: ["Gli", "Le", "Il"], exAr: "التذاكر غالية قوي.", why: "{{il → i}}" },
  { ex: "[Le] valigie sono pesanti.", d: ["I", "Gli", "La"], exAr: "الشنط تقيلة.", why: "{{la → le}}" },
  { ex: "[Gli] amici di Marco esagerano.", d: ["I", "Le", "L'"], exAr: "صحاب ماركو بيبالغوا.", why: "{{l'amico → gli amici}}" },
  { ex: "Ci sono due [bar] qui vicino.", d: ["bari", "bare", "barri"], exAr: "فيه اتنين كافيه قريبين هنا.", why: "الكلمات الأجنبية مابتتغيرش: {{il bar → i bar}}" },
  { ex: "Le lingue [straniere] sono difficili.", d: ["straniera", "stranieri", "straniero"], exAr: "اللغات الأجنبية صعبة.", why: "الصفة بتمشي مع الاسم: مؤنث جمع ← {{-e}}" },
  { ex: "I treni sono [lenti].", d: ["lento", "lente", "lenta"], exAr: "القطارات بطيئة.", why: "مذكر جمع ← {{-i}}" },
  { ex: "[Gli] zaini sono in macchina.", d: ["I", "Le", "Lo"], exAr: "الشنط في العربية.", why: "{{lo zaino → gli zaini}}" },
  { ex: "Due [amiche] brasiliane.", d: ["amice", "amichi", "amica"], exAr: "صاحبتين برازيليين.", why: "{{amica → amiche}} (بـ h عشان الصوت)" },
  { ex: "Tre [uomini] e una donna.", d: ["uomi", "uomo", "uome"], exAr: "تلات رجالة وست.", why: "شاذ: {{uomo → uomini}}" }
 ])
});

/* ---------------- G4 ---------------- */
C.gram({
 id: "g4", lvl: "A1", after: "u4", title: "Ho fame, c'è il sole", ar: "avere وتعبيراته + c'è / ci sono",
 gens: ["conj_avere"],
 sections: [
  { h: "avere = عنده / يملك", table: [["", "avere"], ["{{io}}", "{{ho}}"], ["{{tu}}", "{{hai}}"], ["{{lui / lei / Lei}}", "{{ha}}"], ["{{noi}}", "{{abbiamo}}"], ["{{voi}}", "{{avete}}"], ["{{loro}}", "{{hanno}}"]],
    p: ["حرف {{h}} **مابيتنطقش** خالص: {{ho}} = «أو»، {{hanno}} = «آنّو». موجود بس عشان يفرّق {{ho}} (عندي) عن {{o}} (أو)."] },
  { h: "الحاجات اللي «عندك» في الإيطالي", p: ["ده سر مهم: الإيطالي بيقول «عندي جوع» مش «أنا جعان». احفظهم كأنهم كلمة واحدة:"],
    table: [["إيطالي", "عربي"], ["{{ho fame}}", "جعان"], ["{{ho sete}}", "عطشان"], ["{{ho sonno}}", "عايز أنام"], ["{{ho freddo / caldo}}", "بردان / حرّان"], ["{{ho fretta}}", "مستعجل"], ["{{ho paura}}", "خايف"], ["{{ho ragione / torto}}", "معايا حق / غلطان"], ["{{ho voglia di}}", "نفسي في"], ["{{ho 28 anni}}", "عندي ٢٨ سنة"]] },
  { h: "c'è / ci sono = فيه", p: ["«فيه» حاجة واحدة: {{c'è}}. «فيه» حاجات: {{ci sono}}."],
    ex: [["C'è un bar qui vicino?", "فيه كافيه قريب من هنا؟"], ["Ci sono tanti studenti stranieri.", "فيه طلبة أجانب كتير."], ["Oggi c'è lo sciopero.", "النهارده فيه إضراب."]] }
 ],
 items: D("g4", [
  { ex: "Io [ho] fame.", d: ["hai", "ha", "sono"], exAr: "أنا جعان.", why: "{{io}} ← {{ho}}" },
  { ex: "[Hai] sete?", d: ["Ho", "Ha", "Sei"], exAr: "انت عطشان؟", why: "{{tu}} ← {{hai}}" },
  { ex: "Giulia [ha] ventisei anni.", d: ["è", "hai", "hanno"], exAr: "جوليا عندها ٢٦ سنة.", why: "السن بـ{{avere}}: {{ha 26 anni}}" },
  { ex: "Noi [abbiamo] fretta!", d: ["siamo", "avete", "hanno"], exAr: "احنا مستعجلين!", why: "{{noi}} ← {{abbiamo}}" },
  { ex: "Voi [avete] il biglietto?", d: ["abbiamo", "hanno", "siete"], exAr: "انتو معاكم التذكرة؟", why: "{{voi}} ← {{avete}}" },
  { ex: "I ragazzi [hanno] sonno.", d: ["sono", "ha", "avete"], exAr: "الشباب عايزين يناموا.", why: "{{loro}} ← {{hanno}}" },
  { ex: "Ho [ragione] io!", d: ["vero", "giusto", "torto"], exAr: "أنا اللي معايا حق!", why: "{{avere ragione}} = معاه حق" },
  { ex: "Chiudi la finestra, ho [freddo]!", d: ["fame", "fretta", "sete"], exAr: "اقفل الشباك، أنا بردان!", why: "{{ho freddo}} = بردان" },
  { ex: "[C'è] un bar qui vicino?", d: ["Ci sono", "È", "Ha"], exAr: "فيه كافيه قريب من هنا؟", why: "حاجة واحدة ← {{c'è}}" },
  { ex: "[Ci sono] tanti turisti in Duomo.", d: ["C'è", "Sono", "Hanno"], exAr: "فيه سياح كتير عند الدومو.", why: "جمع ← {{ci sono}}" },
  { ex: "Oggi [c'è] lo sciopero.", d: ["ci sono", "è", "ha"], exAr: "النهارده فيه إضراب.", why: "{{lo sciopero}} مفرد ← {{c'è}}" },
  { ex: "Quanti anni [hai]?", d: ["sei", "ha", "ho"], exAr: "عندك كام سنة؟", why: "السن بـ{{avere}}" },
  { ex: "Non ho [paura] del prof.", d: ["fame", "voglia", "sonno"], exAr: "أنا مش خايف من البروفيسور.", why: "{{avere paura}} = خايف" },
  { ex: "[Ho] voglia di uno spritz.", d: ["Sono", "Ha", "Hai"], exAr: "نفسي في سبريتز.", why: "{{avere voglia di}} = نفسي في" }
 ])
});

/* ---------------- G5 ---------------- */
C.gram({
 id: "g5", lvl: "A1", after: "u5", title: "Parlo, parli, parla", ar: "المضارع: أفعال -are (أسهل وأكتر أفعال)",
 gens: ["conj_are"],
 sections: [
  { h: "الوصفة", p: ["٧٠٪ من الأفعال الإيطالية بتنتهي بـ{{-are}}. شيل {{-are}} وحط النهاية دي:"],
    table: [["", "النهاية", "parlare (يتكلم)"], ["{{io}}", "{{-o}}", "{{parlo}}"], ["{{tu}}", "{{-i}}", "{{parli}}"], ["{{lui / lei}}", "{{-a}}", "{{parla}}"], ["{{noi}}", "{{-iamo}}", "{{parliamo}}"], ["{{voi}}", "{{-ate}}", "{{parlate}}"], ["{{loro}}", "{{-ano}}", "{{parlano}}"]] },
  { h: "النطق: الفخ في loro", p: ["{{parlano}} الضغط على **أول** مقطع: «بَارلانو» مش «بارلانّو». نفس الحكاية: {{abitano}} «آبيتانو». ده بيبان أوي في الكلام."] },
  { h: "أفعال بتتلوّى شوية", p: ["{{cercare}} و{{pagare}}: بيضيفوا {{h}} قبل {{i}} عشان الصوت يفضل «ك» و«ج» الجامدة: {{cerchi, paghi}}. و{{mangiare}} و{{studiare}} مابيكرروش الـ{{i}}: {{mangi}} مش mangii، {{studi}} مش studii."],
    ex: [["Cerchi casa a Milano?", "بتدوّر على بيت في ميلانو؟"], ["Paghi tu o pago io?", "تدفع انت ولا أدفع أنا؟"]] },
  { h: "المضارع = الحاضر والمستقبل القريب", p: ["{{Domani parto}} = بكرة هسافر. الإيطاليين بيستخدموا المضارع للمستقبل القريب على طول، فده يوفّر عليك كتير."] }
 ],
 items: D("g5", [
  { ex: "Io [parlo] arabo.", d: ["parli", "parla", "parlano"], exAr: "أنا بتكلم عربي.", why: "{{io}} ← {{-o}}" },
  { ex: "Tu [abiti] a Lecco?", d: ["abito", "abita", "abitate"], exAr: "انت ساكن في لِكّو؟", why: "{{tu}} ← {{-i}}" },
  { ex: "Giulia [studia] architettura.", d: ["studi", "studio", "studiano"], exAr: "جوليا بتدرس عمارة.", why: "{{lei}} ← {{-a}}" },
  { ex: "Noi [lavoriamo] sabato.", d: ["lavorate", "lavorano", "lavoro"], exAr: "احنا بنشتغل السبت.", why: "{{noi}} ← {{-iamo}}" },
  { ex: "Voi [mangiate] la pizza con le mani?", d: ["mangiamo", "mangiano", "mangi"], exAr: "انتو بتاكلوا البيتزا بإيدكم؟", why: "{{voi}} ← {{-ate}}" },
  { ex: "I milanesi [parlano] veloce.", d: ["parla", "parliamo", "parlate"], exAr: "الميلانيزيين بيتكلموا بسرعة.", why: "{{loro}} ← {{-ano}}" },
  { ex: "[Cerchi] casa?", d: ["Cerci", "Cerca", "Cercio"], exAr: "بتدوّر على بيت؟", why: "{{cercare}}: {{tu cerchi}} بـ h" },
  { ex: "Oggi [pago] io!", d: ["paghi", "paga", "pagano"], exAr: "النهارده أنا اللي هدفع!", why: "{{io}} ← {{pago}}" },
  { ex: "Tu [paghi] il caffè?", d: ["pagi", "paga", "pago"], exAr: "انت اللي هتدفع القهوة؟", why: "{{pagare}}: {{tu paghi}} بـ h" },
  { ex: "Tu [mangi] troppo!", d: ["mangii", "mangia", "mangio"], exAr: "انت بتاكل كتير!", why: "{{mangiare}}: {{tu mangi}} (i واحدة)" },
  { ex: "Il treno [arriva] alle tre.", d: ["arrivo", "arrivano", "arrivi"], exAr: "القطر هيوصل الساعة تلاتة.", why: "{{il treno}} = هو ← {{arriva}}" },
  { ex: "Karim e Giulia [disegnano] tutto il tempo.", d: ["disegna", "disegniamo", "disegnate"], exAr: "كريم وجوليا بيرسموا طول الوقت.", why: "هم ← {{-ano}}" },
  { ex: "Domani [torno] al Cairo.", d: ["torni", "torna", "tornano"], exAr: "بكرة هرجع القاهرة.", why: "المضارع للمستقبل القريب: {{domani torno}}" },
  { ex: "Cosa [guardi]?", d: ["guardo", "guarda", "guardate"], exAr: "بتبص على إيه؟", why: "{{tu}} ← {{guardi}}" },
  { ex: "[Impariamo] l'italiano insieme!", d: ["Imparate", "Imparano", "Impari"], exAr: "يلا نتعلم إيطالي سوا!", why: "{{noi}} ← {{impariamo}}" },
  { ex: "Scusi, [aspetto] da un'ora!", d: ["aspetti", "aspetta", "aspettano"], exAr: "لو سمحت، أنا مستني بقالي ساعة!", why: "{{io}} ← {{aspetto}}" }
 ])
});

/* ---------------- Review 1 ---------------- */
C.unit({ id: "r1", kind: "review", lvl: "A1", title: "Ripasso 1", ar: "مراجعة شاملة على الوحدات ١–٥", covers: ["u1", "u2", "u3", "u4", "u5"],
 intro: "قبل ما تكمّل: كل كلمة اتعلمتها في الخمس وحدات هتجيلك مرة، والقصص، والأرقام. ده اللي بيثبّت الحاجة في الدماغ على المدى الطويل." });
