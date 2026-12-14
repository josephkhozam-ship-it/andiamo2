C.unit({
 id: "u16", lvl: "A2", free: 1, title: "Che si fa stasera?", ar: "مع الصحاب: خروجات وعزومات وهزار",
 intro: "تعزم، تتعزم، تعتذر من غير ما تجرح، وتهزر. ده كلام الصحاب الحقيقي، مش كلام الكتب.",
 pills: [
  { t: "Ti va di…? = ليك مزاج…؟", b: "أشيك طريقة تعزم بيها: {{Ti va di uscire?}} (ليك مزاج تخرج؟). الرد: {{Mi va!}} أو {{Oggi non mi va}}. وللجمع: {{Vi va una pizza?}}" },
  { t: "Ci sto! = أنا معاكم", b: "لما حد يقترح خطة: {{Ci sto!}} = موافق ومعاكم. {{Ci sei?}} = جاي معانا؟ / انت معانا؟" }
 ],
 items: [...C.add([
  { id: "u16.chesifa", it: "Che si fa stasera?", ar: "هنعمل إيه النهارده بالليل؟", g: "plan", ex: "Ragazzi, [che si fa stasera]?", exAr: "يا شباب، هنعمل إيه النهارده بالليل?" },
  { id: "u16.tiva", it: "Ti va di uscire?", ar: "ليك مزاج تخرج؟", g: "plan", ex: "[Ti va di uscire] dopo lezione?", exAr: "ليك مزاج نخرج بعد المحاضرة?" },
  { id: "u16.cisto", it: "Ci sto!", ar: "أنا معاكم!", g: "yes", ex: "Pizza e poi cinema? — [Ci sto]!", exAr: "بيتزا وبعدين سينما؟ — أنا معاكم!" },
  { id: "u16.volentieri", it: "Volentieri!", ar: "بكل سرور!", g: "yes", ex: "Vieni a cena da noi? — [Volentieri]!", exAr: "تيجي تتعشى عندنا؟ — بكل سرور!" },
  { id: "u16.peccato", it: "Che peccato, non posso", ar: "خسارة، مش هقدر", g: "no", ex: "Sabato? [Che peccato, non posso], ho la consegna.", exAr: "السبت؟ خسارة، مش هقدر، عندي تسليم." },
  { id: "u16.altravolta", it: "Sarà per la prossima volta", ar: "خليها المرة الجاية", g: "no", ex: "Stasera no, [sarà per la prossima volta].", exAr: "النهارده لأ، خليها المرة الجاية." },
  { id: "u16.nonmiva", it: "Oggi non mi va", ar: "النهارده ماليش مزاج", g: "no", ex: "Scusa, [oggi non mi va], sono stanco.", exAr: "معلش، النهارده ماليش مزاج، أنا تعبان." },
  { id: "u16.ritrovo", it: "Dove ci troviamo?", ar: "نتقابل فين؟", g: "plan", ex: "Perfetto. [Dove ci troviamo]?", exAr: "تمام. نتقابل فين?" },
  { id: "u16.passoa", it: "Passo a prenderti", ar: "هعدّي آخدك", g: "plan", ex: "[Passo a prenderti] alle otto.", exAr: "هعدّي آخدك الساعة تمانية." },
  { id: "u16.festa", it: "Facciamo una festa da me", ar: "هنعمل حفلة عندي", g: "plan", ex: "Venerdì [facciamo una festa da me], porta chi vuoi.", exAr: "الجمعة هنعمل حفلة عندي، هات اللي انت عايزه." },
  { id: "u16.scherzo", it: "Sto scherzando!", ar: "بهزر!", g: "fun", ex: "Ti sei offeso? [Sto scherzando]!", exAr: "زعلت؟ بهزر!" },
  { id: "u16.prendiingiro", it: "Mi prendi in giro?", ar: "انت بتتريق عليّا؟", g: "fun", ex: "Hai vinto alla lotteria? [Mi prendi in giro]?", exAr: "كسبت اليانصيب؟ انت بتتريق عليّا?" },
  { id: "u16.chefigata", it: "Che figata!", ar: "إيه الحلاوة دي! / جامد!", g: "fun", ex: "Hai preso lo stage da BIG? [Che figata]!", exAr: "خدت التدريب عند BIG؟ جامد!", note: "عامية شبابية جدًا (شمال إيطاليا خصوصًا). ما تقولهاش للبروفيسور." },
  { id: "u16.chepalle", it: "Che palle!", ar: "إيه الرخامة دي! / زهق", g: "fun", ex: "Ancora pioggia? [Che palle]!", exAr: "مطر تاني؟ إيه الرخامة دي!", note: "عامية خشنة شوية. بين الصحاب بس." },
  { id: "u16.mitocca", it: "Mi tocca studiare", ar: "مضطر أذاكر", g: "no", ex: "Niente festa, [mi tocca studiare].", exAr: "مفيش حفلة، مضطر أذاكر.", note: "{{mi tocca}} = «جه عليّا الدور / مضطر». {{tocca a te}} = دورك." },
  { id: "u16.toccate", it: "Tocca a te!", ar: "دورك!", g: "fun", ex: "Ho pagato io l'ultima volta, [tocca a te]!", exAr: "أنا دفعت آخر مرة، دورك!" },
  { id: "u16.racconta", it: "Raccontami tutto!", ar: "احكيلي كل حاجة!", g: "chat", ex: "Sei uscito con lei? [Raccontami tutto]!", exAr: "خرجت معاها؟ احكيلي كل حاجة!" },
  { id: "u16.davvero", it: "Ma dai, davvero?", ar: "لا يا شيخ، بجد؟", g: "chat", ex: "Si sono lasciati? [Ma dai, davvero]?", exAr: "سابوا بعض؟ لا يا شيخ، بجد?" },
  { id: "u16.nonciposso", it: "Non ci posso credere!", ar: "مش مصدق!", g: "chat", ex: "Hai finito la tesi? [Non ci posso credere]!", exAr: "خلصت الرسالة؟ مش مصدق!" },
  { id: "u16.chestai", it: "Che fine hai fatto?", ar: "انت فين؟ اختفيت!", g: "chat", ex: "Ciao! [Che fine hai fatto]? Non ti vedo da mesi!", exAr: "أهلاً! انت فين؟ بقالي شهور ما شفتكش!" },
  { id: "u16.salutami", it: "Salutami tutti!", ar: "سلّملي على الكل!", g: "chat", ex: "Vai a casa? [Salutami tutti]!", exAr: "رايح البيت؟ سلّملي على الكل!" },
  { id: "u16.compleanno", it: "Tanti auguri!", ar: "كل سنة وانت طيب!", g: "chat", ex: "Oggi è il tuo compleanno? [Tanti auguri]!", exAr: "النهارده عيد ميلادك؟ كل سنة وانت طيب!" },
  { id: "u16.brindisi", it: "Facciamo un brindisi!", ar: "يلا نشرب نخب!", g: "fun", ex: "Abbiamo finito l'esame: [facciamo un brindisi]!", exAr: "خلصنا الامتحان: يلا نشرب نخب!", note: "مع الكاس بيقولوا {{Cin cin!}} أو {{Salute!}}. ولو مش بتشرب، العصير ينفع بنفس الكلام." },
  { id: "u16.conoscere", it: "Ti presento Marco", ar: "أعرّفك على ماركو", g: "chat", ex: "[Ti presento Marco], il mio coinquilino.", exAr: "أعرّفك على ماركو، اللي ساكن معايا." },
  { id: "u16.uscireinsieme", it: "Usciamo insieme qualche volta?", ar: "نخرج سوا مرة؟", g: "plan", ex: "Mi piace parlare con te. [Usciamo insieme qualche volta]?", exAr: "بحب أتكلم معاك. نخرج سوا مرة?" },
  { id: "u16.numero", it: "Mi dai il tuo numero?", ar: "تديني رقمك؟", g: "plan", ex: "[Mi dai il tuo numero]? Ti scrivo su WhatsApp.", exAr: "تديني رقمك؟ هكتبلك على واتساب." }
 ], { node: "u16" })]
});
