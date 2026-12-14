Object.assign(C.verbs, {
 prendere: { inf: "prendere", ar: "ياخد", f: ["prendo", "prendi", "prende", "prendiamo", "prendete", "prendono"] },
 vivere: { inf: "vivere", ar: "يعيش", f: ["vivo", "vivi", "vive", "viviamo", "vivete", "vivono"] },
 leggere: { inf: "leggere", ar: "يقرا", f: ["leggo", "leggi", "legge", "leggiamo", "leggete", "leggono"] },
 scrivere: { inf: "scrivere", ar: "يكتب", f: ["scrivo", "scrivi", "scrive", "scriviamo", "scrivete", "scrivono"] },
 chiudere: { inf: "chiudere", ar: "يقفل", f: ["chiudo", "chiudi", "chiude", "chiudiamo", "chiudete", "chiudono"] },
 vedere: { inf: "vedere", ar: "يشوف", f: ["vedo", "vedi", "vede", "vediamo", "vedete", "vedono"] },
 credere: { inf: "credere", ar: "يصدّق / يعتقد", f: ["credo", "credi", "crede", "crediamo", "credete", "credono"] },
 dormire: { inf: "dormire", ar: "ينام", f: ["dormo", "dormi", "dorme", "dormiamo", "dormite", "dormono"] },
 partire: { inf: "partire", ar: "يسافر / يقوم", f: ["parto", "parti", "parte", "partiamo", "partite", "partono"] },
 aprire: { inf: "aprire", ar: "يفتح", f: ["apro", "apri", "apre", "apriamo", "aprite", "aprono"] },
 sentire: { inf: "sentire", ar: "يسمع / يحس", f: ["sento", "senti", "sente", "sentiamo", "sentite", "sentono"] },
 capire: { inf: "capire", ar: "يفهم", f: ["capisco", "capisci", "capisce", "capiamo", "capite", "capiscono"] },
 finire: { inf: "finire", ar: "يخلّص", f: ["finisco", "finisci", "finisce", "finiamo", "finite", "finiscono"] },
 preferire: { inf: "preferire", ar: "يفضّل", f: ["preferisco", "preferisci", "preferisce", "preferiamo", "preferite", "preferiscono"] },
 pulire: { inf: "pulire", ar: "ينضّف", f: ["pulisco", "pulisci", "pulisce", "puliamo", "pulite", "puliscono"] },
 fare: { inf: "fare", ar: "يعمل", f: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"] },
 andare: { inf: "andare", ar: "يروح", f: ["vado", "vai", "va", "andiamo", "andate", "vanno"] },
 venire: { inf: "venire", ar: "ييجي", f: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"] },
 volere: { inf: "volere", ar: "يعوز", f: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"] },
 potere: { inf: "potere", ar: "يقدر", f: ["posso", "puoi", "può", "possiamo", "potete", "possono"] },
 dovere: { inf: "dovere", ar: "لازم", f: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"] },
 sapere: { inf: "sapere", ar: "يعرف (معلومة)", f: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"] },
 uscire: { inf: "uscire", ar: "يخرج", f: ["esco", "esci", "esce", "usciamo", "uscite", "escono"] },
 dire: { inf: "dire", ar: "يقول", f: ["dico", "dici", "dice", "diciamo", "dite", "dicono"] },
 stare: { inf: "stare", ar: "يكون/يفضل (حال)", f: ["sto", "stai", "sta", "stiamo", "state", "stanno"] },
 dare: { inf: "dare", ar: "يدّي", f: ["do", "dai", "dà", "diamo", "date", "danno"] },
 bere: { inf: "bere", ar: "يشرب", f: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"] },
 svegliarsi: { inf: "svegliarsi", ar: "يصحى", f: ["mi sveglio", "ti svegli", "si sveglia", "ci svegliamo", "vi svegliate", "si svegliano"] },
 alzarsi: { inf: "alzarsi", ar: "يقوم", f: ["mi alzo", "ti alzi", "si alza", "ci alziamo", "vi alzate", "si alzano"] },
 vestirsi: { inf: "vestirsi", ar: "يلبس", f: ["mi vesto", "ti vesti", "si veste", "ci vestiamo", "vi vestite", "si vestono"] },
 chiamarsi: { inf: "chiamarsi", ar: "اسمه", f: ["mi chiamo", "ti chiami", "si chiama", "ci chiamiamo", "vi chiamate", "si chiamano"] },
 divertirsi: { inf: "divertirsi", ar: "ينبسط", f: ["mi diverto", "ti diverti", "si diverte", "ci divertiamo", "vi divertite", "si divertono"] },
 sentirsi: { inf: "sentirsi", ar: "يحس بنفسه", f: ["mi sento", "ti senti", "si sente", "ci sentiamo", "vi sentite", "si sentono"] }
});
C.gens.conj_ere = { after: "g6", label: "تصريف -ere / -ire", make() { return C.conjGen(["prendere", "vivere", "leggere", "scrivere", "chiudere", "vedere", "credere", "dormire", "partire", "aprire", "sentire", "capire", "finire", "preferire", "pulire"], "تصريف -ere / -ire")(); } };
C.gens.conj_irr = { after: "g7", label: "الأفعال الشاذة", make() { return C.conjGen(["fare", "andare", "venire", "volere", "potere", "dovere", "sapere", "uscire", "dire", "stare", "dare", "bere"], "الأفعال الشاذة")(); } };
C.gens.conj_rifl = { after: "g9", label: "أفعال mi / ti / si", make() { return C.conjGen(["svegliarsi", "alzarsi", "vestirsi", "chiamarsi", "divertirsi", "sentirsi"], "أفعال mi / ti / si")(); } };
const PREP = [["di", "il", "del"], ["di", "lo", "dello"], ["di", "la", "della"], ["di", "l'", "dell'"], ["di", "i", "dei"], ["di", "gli", "degli"], ["di", "le", "delle"], ["a", "il", "al"], ["a", "lo", "allo"], ["a", "la", "alla"], ["a", "l'", "all'"], ["a", "i", "ai"], ["a", "gli", "agli"], ["a", "le", "alle"], ["da", "il", "dal"], ["da", "la", "dalla"], ["da", "l'", "dall'"], ["da", "i", "dai"], ["in", "il", "nel"], ["in", "lo", "nello"], ["in", "la", "nella"], ["in", "l'", "nell'"], ["in", "i", "nei"], ["in", "gli", "negli"], ["in", "le", "nelle"], ["su", "il", "sul"], ["su", "la", "sulla"], ["su", "l'", "sull'"], ["su", "i", "sui"]];
C.gens.prep = { after: "g8", label: "الحروف المدموجة", make() {
  const [p, a, r] = PREP[Math.floor(Math.random() * PREP.length)];
  const wrong = [...new Set(PREP.filter(x => x[2] !== r && (x[0] === p || x[1] === a)).map(x => x[2]))].sort(() => Math.random() - .5).slice(0, 3);
  return Math.random() < .5
    ? { kind: "الحروف المدموجة", q: `<span class="it">${p} + ${a}</span> = ؟`, mc: [{ h: `<span class="it">${r}</span>`, ok: true }, ...wrong.map(w => ({ h: `<span class="it">${w}</span>`, ok: false }))], fb: `<span class="it">${p} + ${a} = ${r}</span>` }
    : { kind: "الحروف المدموجة", q: `اكتب <span class="it">${p} + ${a}</span> مدموجين`, typed: [r], fb: `<span class="it">${p} + ${a} = ${r}</span>` };
} };
const PP = [["fare", "fatto", "عمل"], ["prendere", "preso", "خد"], ["vedere", "visto", "شاف"], ["leggere", "letto", "قرا"], ["scrivere", "scritto", "كتب"], ["dire", "detto", "قال"], ["aprire", "aperto", "فتح"], ["chiudere", "chiuso", "قفل"], ["mettere", "messo", "حط"], ["perdere", "perso", "ضيّع"], ["bere", "bevuto", "شرب"], ["venire", "venuto", "جه"], ["essere", "stato", "كان"], ["rimanere", "rimasto", "فضل"], ["scegliere", "scelto", "اختار"], ["decidere", "deciso", "قرر"], ["rispondere", "risposto", "رد"], ["chiedere", "chiesto", "سأل"], ["vivere", "vissuto", "عاش"], ["nascere", "nato", "اتولد"], ["parlare", "parlato", "اتكلم"], ["mangiare", "mangiato", "كل"], ["dormire", "dormito", "نام"], ["capire", "capito", "فهم"], ["andare", "andato", "راح"], ["uscire", "uscito", "خرج"], ["arrivare", "arrivato", "وصل"], ["partire", "partito", "سافر"]];
C.gens.pp = { after: "g10", label: "تصريف الماضي (participio)", make() {
  const [inf, pp, ar] = PP[Math.floor(Math.random() * PP.length)];
  const wrong = [inf.replace(/(are|ere|ire)$/, "uto"), inf.replace(/(are|ere|ire)$/, "ato"), inf.replace(/(are|ere|ire)$/, "ito")].filter(x => x !== pp);
  return Math.random() < .5
    ? { kind: "الـ participio", q: `الماضي من ${`<span class="it">${inf}</span>`} (${ar})؟`, mc: [{ h: `<span class="it">${pp}</span>`, ok: true }, ...[...new Set(wrong)].slice(0, 3).map(w => ({ h: `<span class="it">${w}</span>`, ok: false }))], fb: `<span class="it">${inf} → ${pp}</span>` }
    : { kind: "الـ participio", q: `اكتب الـ participio بتاع <span class="it">${inf}</span> (${ar})`, typed: [pp], fb: `<span class="it">${inf} → ${pp}</span>` };
} };

const D2 = (node, arr) => C.add(arr.map((o, i) => Object.assign({ id: node + ".d" + (i + 1), it: o.ex.replace(/[\[\]]/g, "") }, o)), { node, kind: "d" });

C.gram({
 id: "g6", lvl: "A1", after: "u6", title: "Prendo, dormo, capisco", ar: "المضارع ٢: أفعال -ere و-ire (و-isc)", gens: ["conj_ere"],
 sections: [
  { h: "-ere و-ire: نفس الوصفة تقريبًا", p: ["زي {{-are}} بالظبط، بس الـ«هو» بينتهي بـ{{-e}} بدل {{-a}}، و«انتو» بـ{{-ete}} أو {{-ite}}."],
    table: [["", "prendere (ياخد)", "dormire (ينام)"], ["{{io}}", "{{prendo}}", "{{dormo}}"], ["{{tu}}", "{{prendi}}", "{{dormi}}"], ["{{lui/lei}}", "{{prende}}", "{{dorme}}"], ["{{noi}}", "{{prendiamo}}", "{{dormiamo}}"], ["{{voi}}", "{{prendete}}", "{{dormite}}"], ["{{loro}}", "{{prendono}}", "{{dormono}}"]] },
  { h: "مقارنة سريعة بالـ-are", table: [["", "-are", "-ere", "-ire"], ["{{lui/lei}}", "{{parla}}", "{{prende}}", "{{dorme}}"], ["{{voi}}", "{{parlate}}", "{{prendete}}", "{{dormite}}"], ["{{loro}}", "{{parlano}}", "{{prendono}}", "{{dormono}}"]] },
  { h: "فخ -isc", p: ["فيه أفعال {{-ire}} كتير بتضيف {{-isc-}} في ٤ أشكال (كل حاجة ما عدا {{noi}} و{{voi}}): {{capire, finire, preferire, pulire, spedire}}. ماينفعش تعرف من الشكل، لازم تحفظ أنهي فعل كده."],
    table: [["", "capire (يفهم)"], ["{{io}}", "{{capisco}}"], ["{{tu}}", "{{capisci}}"], ["{{lui/lei}}", "{{capisce}}"], ["{{noi}}", "{{capiamo}}"], ["{{voi}}", "{{capite}}"], ["{{loro}}", "{{capiscono}}"]] },
  { h: "النطق: sc", p: ["{{capisco}} = «كابيسكو» (sk). بس {{capisci, capisce}} = «كابيشي، كابيشه» (sh). لأن {{sc}} قبل {{i}} أو {{e}} بتتنطق «ش». نفس الحكاية في {{lasciare}} و{{scena}}."] }
 ],
 items: D2("g6", [
  { ex: "Io [prendo] il treno delle otto.", d: ["prendi", "prende", "prendono"], exAr: "أنا باخد قطر تمانية.", why: "{{io}} ← {{-o}}" },
  { ex: "Tu [vivi] a Milano?", d: ["vive", "vivo", "vivete"], exAr: "انت عايش في ميلانو؟", why: "{{tu}} ← {{-i}}" },
  { ex: "Giulia [legge] sempre in treno.", d: ["leggi", "leggo", "leggono"], exAr: "جوليا بتقرا دايمًا في القطر.", why: "{{lei}} ← {{-e}} (مش -a!)" },
  { ex: "Noi [scriviamo] la relazione insieme.", d: ["scrivete", "scrivono", "scrivo"], exAr: "احنا بنكتب التقرير سوا.", why: "{{noi}} ← {{-iamo}}" },
  { ex: "Voi [prendete] un caffè?", d: ["prendiamo", "prendono", "prendate"], exAr: "انتو هتاخدوا قهوة؟", why: "{{-ere}} مع {{voi}} ← {{-ete}}" },
  { ex: "I negozi [chiudono] alle otto.", d: ["chiude", "chiudiamo", "chiudano"], exAr: "المحلات بتقفل الساعة تمانية.", why: "{{loro}} ← {{-ono}}" },
  { ex: "Il treno [parte] dal binario due.", d: ["parta", "parti", "partono"], exAr: "القطر هيقوم من رصيف ٢.", why: "{{-ire}} مع هو ← {{-e}}" },
  { ex: "Non [sento] niente, c'è troppo rumore.", d: ["senti", "sente", "sentono"], exAr: "مش سامع حاجة، الدوشة كتير.", why: "{{io}} ← {{sento}}" },
  { ex: "Voi [dormite] in ostello?", d: ["dormete", "dormiamo", "dormono"], exAr: "انتو نايمين في هوستل؟", why: "{{-ire}} مع {{voi}} ← {{-ite}}" },
  { ex: "Scusa, non [capisco].", d: ["capo", "capiscio", "capisce"], exAr: "معلش، مش فاهم.", why: "{{capire}} بياخد {{-isc}}: {{capisco}}" },
  { ex: "Tu [capisci] il milanese?", d: ["capi", "capisce", "capisco"], exAr: "انت بتفهم الميلانيزي؟", why: "{{tu capisci}} (بتتنطق «كابيشي»)" },
  { ex: "A che ora [finisce] la lezione?", d: ["fine", "finisca", "finiscono"], exAr: "المحاضرة بتخلص الساعة كام؟", why: "{{finire}} = {{-isc}}: {{finisce}}" },
  { ex: "Noi [capiamo] tutto, tranquillo.", d: ["capisciamo", "capiscono", "capite"], exAr: "احنا فاهمين كل حاجة، اهدى.", why: "مع {{noi}} مفيش {{-isc}}: {{capiamo}}" },
  { ex: "Io [preferisco] il tè.", d: ["prefero", "preferiamo", "preferisce"], exAr: "أنا بفضّل الشاي.", why: "{{preferire}} = {{-isc}}" },
  { ex: "Gli studenti [finiscono] tardi.", d: ["finono", "finisce", "finiamo"], exAr: "الطلبة بيخلّصوا متأخر.", why: "{{loro}} + {{-isc}} ← {{finiscono}}" },
  { ex: "Chi [pulisce] la cucina oggi?", d: ["pula", "pulisci", "pulite"], exAr: "مين هينضف المطبخ النهارده؟", why: "{{pulire}} = {{-isc}}" },
  { ex: "Che cosa [vedi] dalla finestra?", d: ["vede", "vedo", "vedete"], exAr: "بتشوف إيه من الشباك؟", why: "{{tu}} ← {{vedi}}" },
  { ex: "[Apro] la finestra, va bene?", d: ["Apri", "Apre", "Aprono"], exAr: "هفتح الشباك، ماشي؟", why: "{{io}} ← {{apro}}" },
  { ex: "Non ci [credo]!", d: ["credi", "crede", "crediamo"], exAr: "مش مصدّق!", why: "{{io}} ← {{credo}}" },
  { ex: "Domani [partiamo] per Roma.", d: ["partite", "partono", "parto"], exAr: "بكرة هنسافر روما.", why: "{{noi}} ← {{-iamo}}" }
 ])
});

C.gram({
 id: "g7", lvl: "A1", after: "u7", title: "Faccio, vado, voglio", ar: "الأفعال الشاذة الأهم (اللي بتستخدمها كل دقيقة)", gens: ["conj_irr"],
 sections: [
  { h: "ليه مهمين؟", p: ["أكتر ١٢ فعل استخدامًا في الإيطالي **كلهم شواذ**. الخبر الحلو إن {{noi}} و{{voi}} غالبًا عاديين، والصعوبة في الباقي. احفظهم كأغنية."] },
  { h: "fare / andare / venire / uscire", table: [["", "fare", "andare", "venire", "uscire"], ["{{io}}", "{{faccio}}", "{{vado}}", "{{vengo}}", "{{esco}}"], ["{{tu}}", "{{fai}}", "{{vai}}", "{{vieni}}", "{{esci}}"], ["{{lui/lei}}", "{{fa}}", "{{va}}", "{{viene}}", "{{esce}}"], ["{{noi}}", "{{facciamo}}", "{{andiamo}}", "{{veniamo}}", "{{usciamo}}"], ["{{voi}}", "{{fate}}", "{{andate}}", "{{venite}}", "{{uscite}}"], ["{{loro}}", "{{fanno}}", "{{vanno}}", "{{vengono}}", "{{escono}}"]] },
  { h: "volere / potere / dovere / sapere", p: ["الأربعة دول بييجي بعدهم فعل في المصدر على طول: {{Voglio dormire}}، {{Posso entrare?}}، {{Devo studiare}}، {{So nuotare}}."],
    table: [["", "volere (يعوز)", "potere (يقدر)", "dovere (لازم)", "sapere (يعرف)"], ["{{io}}", "{{voglio}}", "{{posso}}", "{{devo}}", "{{so}}"], ["{{tu}}", "{{vuoi}}", "{{puoi}}", "{{devi}}", "{{sai}}"], ["{{lui/lei}}", "{{vuole}}", "{{può}}", "{{deve}}", "{{sa}}"], ["{{noi}}", "{{vogliamo}}", "{{possiamo}}", "{{dobbiamo}}", "{{sappiamo}}"], ["{{voi}}", "{{volete}}", "{{potete}}", "{{dovete}}", "{{sapete}}"], ["{{loro}}", "{{vogliono}}", "{{possono}}", "{{devono}}", "{{sanno}}"]] },
  { h: "sapere ولا conoscere؟", p: ["{{sapere}} = تعرف معلومة أو تعرف تعمل حاجة: {{So che sei stanco}}، {{So guidare}}. {{conoscere}} = تعرف شخص أو مكان: {{Conosco Giulia}}، {{Conosci Lecco?}}."] },
  { h: "stare / dare / dire / bere", table: [["", "stare", "dare", "dire", "bere"], ["{{io}}", "{{sto}}", "{{do}}", "{{dico}}", "{{bevo}}"], ["{{tu}}", "{{stai}}", "{{dai}}", "{{dici}}", "{{bevi}}"], ["{{lui/lei}}", "{{sta}}", "{{dà}}", "{{dice}}", "{{beve}}"], ["{{noi}}", "{{stiamo}}", "{{diamo}}", "{{diciamo}}", "{{beviamo}}"], ["{{voi}}", "{{state}}", "{{date}}", "{{dite}}", "{{bevete}}"], ["{{loro}}", "{{stanno}}", "{{danno}}", "{{dicono}}", "{{bevono}}"]],
    p: ["{{stare}} = حال: {{Come stai?}}، و{{stare + -ndo}} = «بيعمل دلوقتي»: {{Sto studiando}}، {{Stai mangiando troppo}} (اللي في كراستك!)."] }
 ],
 items: D2("g7", [
  { ex: "Che cosa [fai] stasera?", d: ["fa", "faccio", "fate"], exAr: "هتعمل إيه النهارده بالليل؟", why: "{{tu}} ← {{fai}}" },
  { ex: "Io [faccio] colazione al bar.", d: ["fo", "fa", "fai"], exAr: "أنا بفطر في الكافيه.", why: "{{fare}}: {{io faccio}}" },
  { ex: "Loro [fanno] sempre tardi.", d: ["fano", "facciono", "fa"], exAr: "هم دايمًا بيتأخروا.", why: "{{fare}}: {{loro fanno}}" },
  { ex: "Domani [vado] a Milano.", d: ["ando", "va", "vai"], exAr: "بكرة رايح ميلانو.", why: "{{andare}}: {{io vado}}" },
  { ex: "Dove [vanno] i ragazzi?", d: ["andano", "vano", "va"], exAr: "الشباب رايحين فين؟", why: "{{andare}}: {{loro vanno}}" },
  { ex: "[Andiamo] a prendere un caffè?", d: ["Vadiamo", "Andate", "Vanno"], exAr: "نروح نشرب قهوة؟", why: "{{noi}} عادي: {{andiamo}}" },
  { ex: "[Vieni] alla festa?", d: ["Veni", "Viene", "Vengo"], exAr: "جاي الحفلة؟", why: "{{venire}}: {{tu vieni}}" },
  { ex: "Io [vengo] dall'Egitto.", d: ["veno", "viene", "vieno"], exAr: "أنا جاي من مصر.", why: "{{venire}}: {{io vengo}}" },
  { ex: "[Voglio] un caffè.", d: ["Volo", "Vuole", "Vuoi"], exAr: "عايز قهوة.", why: "{{volere}}: {{io voglio}}" },
  { ex: "Che cosa [vuoi] da me?", d: ["voli", "vuole", "voglio"], exAr: "عايز مني إيه؟", why: "{{volere}}: {{tu vuoi}}" },
  { ex: "[Posso] entrare?", d: ["Poto", "Può", "Puoi"], exAr: "ممكن أدخل؟", why: "{{potere}}: {{io posso}}" },
  { ex: "Non [può] venire, è malato.", d: ["pote", "puoi", "posso"], exAr: "مش هيقدر ييجي، عيان.", why: "{{potere}}: {{lui può}} (بعلامة)" },
  { ex: "[Devo] studiare stasera.", d: ["Dovo", "Deve", "Devi"], exAr: "لازم أذاكر النهارده بالليل.", why: "{{dovere}}: {{io devo}}" },
  { ex: "[Dobbiamo] sbrigarci!", d: ["Doviamo", "Devono", "Dovete"], exAr: "لازم نستعجل!", why: "{{dovere}}: {{noi dobbiamo}}" },
  { ex: "Non lo [so].", d: ["sapo", "sa", "sai"], exAr: "معرفش.", why: "{{sapere}}: {{io so}}" },
  { ex: "[Sai] dov'è la stazione?", d: ["Sapi", "Sa", "So"], exAr: "تعرف المحطة فين؟", why: "{{sapere}}: {{tu sai}}" },
  { ex: "[Conosci] Giulia?", d: ["Sai", "Conosce", "Sapi"], exAr: "تعرف جوليا؟", why: "شخص ← {{conoscere}} مش {{sapere}}" },
  { ex: "Stasera [esco] con gli amici.", d: ["uscio", "esce", "usco"], exAr: "النهارده بالليل خارج مع صحابي.", why: "{{uscire}}: {{io esco}}" },
  { ex: "Che cosa [dice] il prof?", d: ["dici", "dico", "dicono"], exAr: "البروفيسور بيقول إيه؟", why: "{{dire}}: {{lui dice}}" },
  { ex: "Come [stai]?", d: ["sti", "sta", "state"], exAr: "عامل إيه؟", why: "{{stare}}: {{tu stai}}" },
  { ex: "[Sto] studiando, non disturbare.", d: ["Stai", "Sono", "Ho"], exAr: "أنا بذاكر، ماتزعجنيش.", why: "{{stare + -ndo}} = بيعمل دلوقتي" },
  { ex: "Che cosa [bevi]?", d: ["bei", "beve", "bevo"], exAr: "هتشرب إيه؟", why: "{{bere}}: {{tu bevi}}" },
  { ex: "Mi [dai] una mano?", d: ["da", "do", "dici"], exAr: "تديني إيد (تساعدني)؟", why: "{{dare}}: {{tu dai}}" }
 ])
});

C.gram({
 id: "g8", lvl: "A1", after: "u8", title: "Di, a, da, in, su", ar: "الحروف والحروف المدموجة (al, nel, dalla…)", gens: ["prep"],
 sections: [
  { h: "الحروف الأساسية", table: [["الحرف", "معناه الأشهر", "مثال"], ["{{di}}", "بتاع / من (أصل)", "{{il libro di Karim, sono di Milano}}"], ["{{a}}", "لـ / في (مدينة) / الساعة", "{{vado a Roma, alle otto}}"], ["{{da}}", "من (مكان) / عند / بقاله", "{{vengo da Lecco, vado dal medico, studio da un anno}}"], ["{{in}}", "في (بلد، أماكن)", "{{in Italia, in biblioteca}}"], ["{{su}}", "على / عن", "{{sul tavolo, un libro su Roma}}"], ["{{con}}", "مع", "{{con Giulia}}"], ["{{per}}", "عشان / لـ (مدة)", "{{per te, per due anni}}"], ["{{tra / fra}}", "بين / كمان (وقت)", "{{tra dieci minuti}}"]] },
  { h: "الدمج: حرف + أداة = كلمة واحدة", p: ["{{di, a, da, in, su}} بيلزقوا في أداة التعريف بعدهم. {{in}} بتبقى {{ne-}}، و{{di}} بتبقى {{de-}}."],
    table: [["", "il", "lo", "la", "l'", "i", "gli", "le"], ["{{di}}", "{{del}}", "{{dello}}", "{{della}}", "{{dell'}}", "{{dei}}", "{{degli}}", "{{delle}}"], ["{{a}}", "{{al}}", "{{allo}}", "{{alla}}", "{{all'}}", "{{ai}}", "{{agli}}", "{{alle}}"], ["{{da}}", "{{dal}}", "{{dallo}}", "{{dalla}}", "{{dall'}}", "{{dai}}", "{{dagli}}", "{{dalle}}"], ["{{in}}", "{{nel}}", "{{nello}}", "{{nella}}", "{{nell'}}", "{{nei}}", "{{negli}}", "{{nelle}}"], ["{{su}}", "{{sul}}", "{{sullo}}", "{{sulla}}", "{{sull'}}", "{{sui}}", "{{sugli}}", "{{sulle}}"]] },
  { h: "حيلة: «عند حد» = da", p: ["{{Vado dal medico}} (عند الدكتور)، {{Ceno da Giulia}} (عند جوليا)، {{Sono dal parrucchiere}}. ومع الوقت: {{Studio italiano da sei mesi}} = بقالي ٦ شهور بذاكر (بالمضارع!)."] },
  { h: "in من غير أداة", p: ["أماكن كتير بتاخد {{in}} لوحدها: {{in aula, in biblioteca, in ufficio, in centro, in treno, in macchina}}. بس لو فيه صفة أو تحديد بترجع الأداة: {{nella biblioteca del Politecnico}}."] }
 ],
 items: D2("g8", [
  { ex: "Questo è il libro [di] Karim.", d: ["da", "a", "del"], exAr: "ده كتاب كريم.", why: "ملكية ← {{di}}" },
  { ex: "Vado [a] Milano domani.", d: ["in", "da", "al"], exAr: "رايح ميلانو بكرة.", why: "مدينة ← {{a}}" },
  { ex: "Vivo [in] Italia da due anni.", d: ["a", "nel", "di"], exAr: "عايش في إيطاليا بقالي سنتين.", why: "بلد ← {{in}}" },
  { ex: "Studio italiano [da] sei mesi.", d: ["per", "di", "a"], exAr: "بذاكر إيطالي بقالي ٦ شهور.", why: "«بقالي» ← {{da}} + المضارع" },
  { ex: "Stasera ceno [da] Giulia.", d: ["a", "di", "con"], exAr: "النهارده هتعشى عند جوليا.", why: "«عند حد» ← {{da}}" },
  { ex: "Ci vediamo [alle] otto.", d: ["a le", "nelle", "delle"], exAr: "نتقابل الساعة تمانية.", why: "الساعة: {{a + le = alle}}" },
  { ex: "Il libro è [sul] tavolo.", d: ["su il", "nel", "al"], exAr: "الكتاب على الترابيزة.", why: "{{su + il = sul}}" },
  { ex: "Le chiavi sono [nella] borsa.", d: ["in la", "sulla", "alla"], exAr: "المفاتيح في الشنطة.", why: "{{in + la = nella}}" },
  { ex: "Vado [dal] medico.", d: ["al", "da il", "del"], exAr: "رايح للدكتور.", why: "{{da + il = dal}} (عند)" },
  { ex: "Il treno arriva [dalla] Svizzera.", d: ["della", "alla", "nella"], exAr: "القطر جاي من سويسرا.", why: "{{da + la = dalla}}" },
  { ex: "Andiamo [al] bar?", d: ["nel", "a il", "del"], exAr: "نروح الكافيه؟", why: "{{a + il = al}}" },
  { ex: "È all'ultimo piano [dell'] edificio.", d: ["del", "nell'", "dello"], exAr: "في آخر دور في المبنى.", why: "{{di + l' = dell'}}" },
  { ex: "Studio [in] biblioteca.", d: ["nella", "alla", "a"], exAr: "بذاكر في المكتبة.", why: "أماكن عامة: {{in}} من غير أداة" },
  { ex: "Il prezzo [degli] spritz è aumentato.", d: ["dei", "delle", "dello"], exAr: "سعر السبريتز زاد.", why: "{{gli spritz}} ← {{di + gli = degli}}" },
  { ex: "Parto [tra] dieci minuti.", d: ["da", "per", "in"], exAr: "هتحرك كمان عشر دقايق.", why: "«كمان (وقت)» ← {{tra}}" },
  { ex: "Questo regalo è [per] te.", d: ["a", "da", "di"], exAr: "الهدية دي عشانك.", why: "«عشان / ليك» ← {{per}}" },
  { ex: "Ho lasciato lo zaino [in] macchina.", d: ["nella", "a", "sulla"], exAr: "سبت الشنطة في العربية.", why: "{{in macchina}} من غير أداة" },
  { ex: "Rispondo [alle] email domani.", d: ["a le", "delle", "nelle"], exAr: "هرد على الإيميلات بكرة.", why: "{{rispondere a}} + {{le}} = {{alle}}" },
  { ex: "Abito [nel] centro di Lecco.", d: ["in il", "al", "del"], exAr: "ساكن في وسط لِكّو.", why: "فيه تحديد ({{di Lecco}}) ← {{nel}}" },
  { ex: "Sono stanco [del] lavoro.", d: ["dal", "al", "di il"], exAr: "أنا تعبان من الشغل.", why: "{{stanco di}} + {{il}} = {{del}}" }
 ])
});

C.gram({
 id: "g9", lvl: "A1", after: "u9", title: "Mi sveglio, ti svegli", ar: "الأفعال اللي بترجع على نفسك (riflessivi)", gens: ["conj_rifl"],
 sections: [
  { h: "الفكرة", p: ["فيه أفعال الفعل فيها بيرجع على الفاعل نفسه: «بصحّي نفسي»، «بلبّس نفسي». في المصدر آخرها {{-si}}: {{svegliarsi, alzarsi, vestirsi, chiamarsi}}. وبيتصرفوا عادي بس بضمير قبلهم."],
    table: [["", "الضمير", "svegliarsi"], ["{{io}}", "{{mi}}", "{{mi sveglio}}"], ["{{tu}}", "{{ti}}", "{{ti svegli}}"], ["{{lui/lei}}", "{{si}}", "{{si sveglia}}"], ["{{noi}}", "{{ci}}", "{{ci svegliamo}}"], ["{{voi}}", "{{vi}}", "{{vi svegliate}}"], ["{{loro}}", "{{si}}", "{{si svegliano}}"]] },
  { h: "انت عارفهم من غير ما تاخد بالك", p: ["{{Mi chiamo Karim}} = «بنادي نفسي كريم». {{Come ti chiami?}}. {{Mi sono stufato}}، {{Mi sono perso}}، {{Ci sentiamo}}، {{Non ti preoccupare}}… كلهم من العيلة دي!"] },
  { h: "مع المصدر والأمر", p: ["الضمير بيلزق في آخر المصدر: {{Devo svegliarmi presto}} (لازم أصحى بدري)، {{Dobbiamo sbrigarci}}. وفي الأمر بيلزق في الآخر: {{Svegliati!}} (اصحى!)، {{Sbrigati!}} (استعجل!)."] },
  { h: "فخ: الجسم من غير «بتاعي»", p: ["{{Mi lavo le mani}} = بغسل إيدي. مش {{le mie mani}}. الضمير {{mi}} قايل خلاص إنها إيدك."] }
 ],
 items: D2("g9", [
  { ex: "Io [mi] sveglio alle sette.", d: ["ti", "si", "me"], exAr: "أنا بصحى الساعة سبعة.", why: "{{io}} ← {{mi}}" },
  { ex: "A che ora [ti] alzi?", d: ["mi", "si", "vi"], exAr: "بتقوم الساعة كام؟", why: "{{tu}} ← {{ti}}" },
  { ex: "Giulia [si] veste in dieci minuti.", d: ["se", "mi", "ci"], exAr: "جوليا بتلبس في عشر دقايق.", why: "{{lei}} ← {{si}}" },
  { ex: "Noi [ci] vediamo domani.", d: ["si", "vi", "ne"], exAr: "احنا هنتقابل بكرة.", why: "{{noi}} ← {{ci}}" },
  { ex: "Voi [vi] divertite?", d: ["ci", "si", "ti"], exAr: "انتو مبسوطين؟", why: "{{voi}} ← {{vi}}" },
  { ex: "I ragazzi [si] svegliano tardi.", d: ["ci", "vi", "li"], exAr: "الشباب بيصحوا متأخر.", why: "{{loro}} ← {{si}}" },
  { ex: "Come [ti chiami]?", d: ["chiami", "si chiami", "ti chiama"], exAr: "اسمك إيه؟", why: "{{chiamarsi}}: {{tu ti chiami}}" },
  { ex: "Lui [si chiama] Davide.", d: ["chiama", "mi chiama", "si chiamo"], exAr: "اسمه دافيدي.", why: "{{lui si chiama}}" },
  { ex: "Devo [svegliarmi] presto domani.", d: ["mi svegliare", "svegliarsi", "svegliarti"], exAr: "لازم أصحى بدري بكرة.", why: "مع المصدر الضمير بيلزق: {{svegliarmi}}" },
  { ex: "Dobbiamo [sbrigarci]!", d: ["sbrigarsi", "ci sbrigare", "sbrigarvi"], exAr: "لازم نستعجل!", why: "{{noi}} ← {{sbrigarci}}" },
  { ex: "[Svegliati], è tardi!", d: ["Ti sveglia", "Svegliarti", "Si sveglia"], exAr: "اصحى، الوقت اتأخر!", why: "الأمر: الضمير في الآخر {{Svegliati}}" },
  { ex: "Mi lavo [le mani].", d: ["le mie mani", "mie mani", "la mia mano"], exAr: "بغسل إيدي.", why: "الجسم من غير «بتاعي»" },
  { ex: "Non [mi sento] bene oggi.", d: ["sento", "si sento", "mi senti"], exAr: "مش حاسس إني كويس النهارده.", why: "{{sentirsi}} = يحس بنفسه" },
  { ex: "La sera [mi addormento] sul divano.", d: ["addormento", "ti addormenti", "si addormento"], exAr: "بالليل بنام على الكنبة.", why: "{{io}} ← {{mi addormento}}" },
  { ex: "Ci [sentiamo] stasera!", d: ["sentite", "sente", "sento"], exAr: "نتكلم بالليل!", why: "{{ci sentiamo}} = نتكلم (حرفيًا نسمع بعض)" },
  { ex: "Non [ti preoccupare]!", d: ["preoccupare", "si preoccupi", "ti preoccupi"], exAr: "ماتقلقش!", why: "النفي مع {{tu}}: {{non}} + مصدر: {{non ti preoccupare}} (أو {{non preoccuparti}})" },
  { ex: "Marco [si lamenta] sempre.", d: ["lamenta", "mi lamento", "si lamentano"], exAr: "ماركو دايمًا بيشتكي.", why: "{{lamentarsi}} = يشتكي (ومنها {{lamentoso}}!)" },
  { ex: "Vi [ricordate] di me?", d: ["ricordiamo", "ricorda", "ricordano"], exAr: "فاكريني؟", why: "{{voi}} ← {{vi ricordate}}" }
 ])
});

C.gram({
 id: "g10", lvl: "A1–A2", after: "u10", title: "Ho fatto, sono andato", ar: "الماضي: passato prossimo", gens: ["pp"],
 sections: [
  { h: "الوصفة", p: ["الماضي العادي في الكلام = **{{avere}} أو {{essere}}** في المضارع + **الـ{{participio}}** (الفعل متحوّل)."],
    table: [["المصدر", "participio", "مثال"], ["{{-are}}", "{{-ato}}", "{{parlare → ho parlato}}"], ["{{-ere}}", "{{-uto}}", "{{credere → ho creduto}}"], ["{{-ire}}", "{{-ito}}", "{{dormire → ho dormito}}"]] },
  { h: "avere ولا essere؟", p: ["**أغلب الأفعال** بـ{{avere}}: {{Ho mangiato, hai studiato, abbiamo visto}}.", "**{{essere}}** مع أفعال الحركة والتغيّر والأفعال اللي بـ{{si}}: {{andare, venire, arrivare, partire, uscire, tornare, nascere, stare, essere}} و{{mi sono svegliato}}. حيلة: لو تقدر تتخيلها «من مكان لمكان» أو «حالة اتغيرت»، غالبًا {{essere}}."] },
  { h: "مع essere: الـparticipio بيتغيّر", p: ["زي الصفة بالظبط: {{Karim è andato}}، {{Giulia è andata}}، {{I ragazzi sono andati}}، {{Le ragazze sono andate}}. مع {{avere}} مابيتغيرش: {{Giulia ha mangiato}}."],
    ex: [["Mi sono svegliato tardi.", "صحيت متأخر."], ["Giulia è arrivata alle otto.", "جوليا وصلت الساعة تمانية."], ["Abbiamo visto il Duomo.", "شفنا الدومو."]] },
  { h: "الشواذ اللي لازم تتحفظ", table: [["المصدر", "participio"], ["{{fare}}", "{{fatto}}"], ["{{prendere}}", "{{preso}}"], ["{{vedere}}", "{{visto}}"], ["{{leggere / scrivere}}", "{{letto / scritto}}"], ["{{dire}}", "{{detto}}"], ["{{aprire / chiudere}}", "{{aperto / chiuso}}"], ["{{mettere / perdere}}", "{{messo / perso}}"], ["{{essere / stare}}", "{{stato}}"], ["{{venire / rimanere}}", "{{venuto / rimasto}}"], ["{{bere}}", "{{bevuto}}"], ["{{nascere}}", "{{nato}}"]],
    p: ["لاحظ: كتير منهم في كراستك جاهزين: {{Ce l'ho fatta}}، {{Ho perso tutto}}، {{Mi hai fatto paura}}، {{Ho deciso}}، {{Chi te l'ha detto?}}، {{Ha bocciato}}."] }
 ],
 items: D2("g10", [
  { ex: "Ieri [ho mangiato] una pizza enorme.", d: ["sono mangiato", "ho mangiare", "ho mangiata"], exAr: "امبارح كلت بيتزا ضخمة.", why: "{{mangiare}} ← {{avere}}: {{ho mangiato}}" },
  { ex: "Giulia [è andata] a Roma.", d: ["ha andato", "è andato", "ha andata"], exAr: "جوليا راحت روما.", why: "حركة ← {{essere}}، ومؤنث ← {{andata}}" },
  { ex: "Che cosa [hai fatto] ieri sera?", d: ["hai fato", "sei fatto", "hai fare"], exAr: "عملت إيه امبارح بالليل؟", why: "شاذ: {{fare → fatto}}" },
  { ex: "Abbiamo [preso] il treno delle sei.", d: ["prenduto", "prendito", "presa"], exAr: "خدنا قطر ستة.", why: "شاذ: {{prendere → preso}}" },
  { ex: "Karim [è arrivato] in ritardo.", d: ["ha arrivato", "è arrivata", "ha arrivo"], exAr: "كريم وصل متأخر.", why: "{{arrivare}} ← {{essere}}" },
  { ex: "Ho [visto] il nuovo film di Sorrentino.", d: ["veduto", "vedito", "vista"], exAr: "شفت فيلم سورنتينو الجديد.", why: "شاذ: {{vedere → visto}}" },
  { ex: "I ragazzi [sono usciti] alle dieci.", d: ["hanno uscito", "sono uscito", "sono escuti"], exAr: "الشباب خرجوا الساعة عشرة.", why: "{{uscire}} ← {{essere}} + جمع ← {{usciti}}" },
  { ex: "[Ho letto] tutto il libro in un giorno.", d: ["Ho leggiuto", "Sono letto", "Ho letta"], exAr: "قريت الكتاب كله في يوم.", why: "شاذ: {{leggere → letto}}" },
  { ex: "Stamattina [mi sono svegliato] tardi.", d: ["ho svegliato", "mi ho svegliato", "sono svegliato"], exAr: "النهارده الصبح صحيت متأخر.", why: "فعل بـ{{si}} ← دايمًا {{essere}}" },
  { ex: "Chi te l'ha [detto]?", d: ["dito", "diciuto", "dicito"], exAr: "مين قالك؟", why: "شاذ: {{dire → detto}}" },
  { ex: "Il prof ha [bocciato] metà corso.", d: ["bocciuto", "bocciata", "bocciare"], exAr: "البروفيسور سقّط نص الدفعة.", why: "{{-are → -ato}}" },
  { ex: "Le ragazze [sono partite] ieri.", d: ["hanno partito", "sono partiti", "sono partita"], exAr: "البنات سافروا امبارح.", why: "{{partire}} ← {{essere}}، مؤنث جمع ← {{partite}}" },
  { ex: "Ho [perso] il portafoglio!", d: ["perduto", "perdito", "persa"], exAr: "ضيّعت المحفظة!", why: "{{perdere → perso}} (perduto موجودة بس أقل)" },
  { ex: "Ho [dormito] dieci ore.", d: ["dormuto", "dormato", "sono dormito"], exAr: "نمت عشر ساعات.", why: "{{-ire → -ito}}" },
  { ex: "Dove [sei stato] ieri?", d: ["hai stato", "sei essuto", "hai essere"], exAr: "كنت فين امبارح؟", why: "{{essere → sono stato}}" },
  { ex: "Avete [scritto] la relazione?", d: ["scrivuto", "scrivito", "scritta"], exAr: "كتبتوا التقرير؟", why: "شاذ: {{scrivere → scritto}}" },
  { ex: "Mi hai [fatto] paura!", d: ["fato", "fare", "fatta"], exAr: "خضّتني!", why: "تعبير من كراستك: {{mi hai fatto paura}}" },
  { ex: "[Sono nato] al Cairo.", d: ["Ho nato", "Sono nascuto", "Ho nascito"], exAr: "اتولدت في القاهرة.", why: "{{nascere → nato}} مع {{essere}}" },
  { ex: "Ho [aperto] il libro ieri sera.", d: ["aprito", "apruto", "aperta"], exAr: "فتحت الكتاب امبارح بالليل.", why: "شاذ: {{aprire → aperto}} (من حوار الطلبة)" },
  { ex: "Ce l'ho [fatta]!", d: ["fatto", "fata", "fatte"], exAr: "عملتها!", why: "{{la}} قبل الفعل بتخلي الـparticipio مؤنث: {{ce l'ho fatta}}" }
 ])
});

C.unit({ id: "r2", kind: "review", lvl: "A1", title: "Ripasso 2", ar: "مراجعة شاملة على الوحدات ٦–١٠", covers: ["u6", "u7", "u8", "u9", "u10"],
 intro: "كل كلمات الوحدات من ٦ لـ١٠ وقصصها، ومعاها التمارين المتولّدة على الجرامر. بعد المراجعة دي تبقى خلّصت A1." });
