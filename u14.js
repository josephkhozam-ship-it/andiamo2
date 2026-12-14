C.unit({
 id: "u14", lvl: "A2", free: 1, title: "Quanto costa la vita?", ar: "الأسعار والفلوس والشكوى من الغلا",
 intro: "الشمال غالي، الجنوب أرخص، والكل بيشتكي. هنا هتعرف تقارن وتشتكي وتفاصل وتتكلم عن الإيجار والفواتير.",
 pills: [
  { t: "più … di / meno … di = أكتر من / أقل من", b: "{{Milano è più cara di Napoli}}. {{Qui la vita costa meno che al Nord}} (قبل مكان بـ{{a}} بنستخدم {{che}}). {{caro}} = غالي، {{carissimo}} = غالي جدًا." },
  { t: "Costare un occhio della testa", b: "حرفيًا «يكلّف عين من الراس» = غالي موت. وفيه كمان {{costa una fortuna}} و{{è un furto!}} (ده سرقة!)." }
 ],
 items: [...C.add([
  { id: "u14.perchecaro", it: "Perché qui è tutto così caro?", ar: "ليه كل حاجة هنا غالية كده؟", g: "price", ex: "[Perché qui è tutto così caro]? Un caffè costa 1,50!", exAr: "ليه كل حاجة هنا غالية كده؟ القهوة بـ١.٥٠!" },
  { id: "u14.rispettosud", it: "rispetto al Sud", ar: "مقارنة بالجنوب", g: "price", ex: "Gli affitti a Milano sono il doppio [rispetto al Sud].", exAr: "الإيجارات في ميلانو الضعف مقارنة بالجنوب.", note: "{{rispetto a}} = مقارنة بـ. أداة مقارنة مهمة جدًا في النقاش." },
  { id: "u14.costaocchio", it: "Costa un occhio della testa", ar: "غالي موت", g: "price", ex: "Quell'appartamento [costa un occhio della testa].", exAr: "الشقة دي غالية موت." },
  { id: "u14.furto", it: "È un furto!", ar: "دي سرقة!", g: "price", ex: "Otto euro per un panino? [È un furto]!", exAr: "تمانية يورو لساندوتش؟ دي سرقة!" },
  { id: "u14.conveniente", it: "È conveniente", ar: "سعره كويس / مكسب", g: "price", ex: "Il menù del pranzo [è conveniente]: 10 euro con il caffè.", exAr: "منيو الغدا سعره كويس: ١٠ يورو بالقهوة.", note: "خلي بالك: {{conveniente}} مش «مريح»! معناها «مربح / سعره حلو»." },
  { id: "u14.prezzi", it: "I prezzi sono saliti", ar: "الأسعار غليت", g: "price", ex: "Dall'anno scorso [i prezzi sono saliti] tantissimo.", exAr: "من السنة اللي فاتت الأسعار غليت جدًا." },
  { id: "u14.sconto", it: "C'è uno sconto per studenti?", ar: "فيه خصم للطلبة؟", g: "shop", ex: "Scusi, [c'è uno sconto per studenti]?", exAr: "لو سمحت، فيه خصم للطلبة؟" },
  { id: "u14.saldi", it: "i saldi", ar: "الأوكازيون", g: "shop", ex: "Aspetto [i saldi] di gennaio per comprare il cappotto.", exAr: "مستني أوكازيون يناير عشان أشتري البالطو." },
  { id: "u14.offerta", it: "È in offerta", ar: "عليه عرض", g: "shop", ex: "La pasta [è in offerta]: prendi tre, paghi due.", exAr: "المكرونة عليها عرض: خد تلاتة وادفع تمن اتنين." },
  { id: "u14.risparmiare", it: "Sto cercando di risparmiare", ar: "بحاول أوفّر", g: "money", ex: "Niente ristorante, [sto cercando di risparmiare].", exAr: "مفيش مطعم، بحاول أوفّر." },
  { id: "u14.alverde", it: "Sono al verde", ar: "أنا مفلّس", g: "money", ex: "Fine mese, [sono al verde].", exAr: "آخر الشهر، أنا مفلّس." },
  { id: "u14.arrivarefine", it: "arrivare a fine mese", ar: "يكمّل الشهر (بالفلوس)", g: "money", ex: "Con questi affitti è difficile [arrivare a fine mese].", exAr: "بالإيجارات دي صعب تكمّل الشهر." },
  { id: "u14.affitto", it: "Quanto paghi d'affitto?", ar: "بتدفع إيجار كام؟", g: "money", ex: "[Quanto paghi d'affitto] per la stanza?", exAr: "بتدفع إيجار كام في الأوضة?" },
  { id: "u14.speseincluse", it: "spese incluse", ar: "شامل المصاريف (كهربا ومية…)", g: "money", ex: "550 euro al mese, [spese incluse].", exAr: "٥٥٠ يورو في الشهر، شامل المصاريف." },
  { id: "u14.bolletta", it: "la bolletta della luce", ar: "فاتورة الكهربا", g: "money", ex: "Quest'inverno [la bolletta della luce] è altissima.", exAr: "الشتا ده فاتورة الكهربا عالية جدًا." },
  { id: "u14.caparra", it: "la caparra", ar: "التأمين / العربون", g: "money", ex: "Per la stanza vogliono due mesi di [caparra].", exAr: "عشان الأوضة عايزين تأمين شهرين." },
  { id: "u14.spesa", it: "fare la spesa", ar: "يشتري طلبات البيت", g: "shop", ex: "Vado a [fare la spesa] al supermercato.", exAr: "رايح أشتري طلبات البيت من السوبرماركت.", note: "{{fare la spesa}} = طلبات أكل. {{fare shopping}} = هدوم ومحلات." },
  { id: "u14.scontrino", it: "Mi fa lo scontrino?", ar: "تديني الإيصال؟", g: "shop", ex: "Scusi, [mi fa lo scontrino]?", exAr: "لو سمحت، تديني الإيصال؟" },
  { id: "u14.reso", it: "Vorrei fare un reso", ar: "عايز أرجّع حاجة", g: "shop", ex: "[Vorrei fare un reso], la taglia è sbagliata.", exAr: "عايز أرجّع حاجة، المقاس غلط." },
  { id: "u14.contanti", it: "Si può pagare solo in contanti?", ar: "الدفع كاش بس؟", g: "shop", ex: "[Si può pagare solo in contanti]? Non ho spiccioli.", exAr: "الدفع كاش بس؟ معاييش فكة." },
  { id: "u14.spiccioli", it: "gli spiccioli", ar: "الفكة", g: "shop", ex: "Hai [gli spiccioli] per la macchinetta?", exAr: "معاك فكة لمكنة القهوة?" },
  { id: "u14.nord", it: "al Nord / al Sud", ar: "في الشمال / في الجنوب", g: "price", ex: "[Al Nord] si guadagna di più, ma si spende anche di più.", exAr: "في الشمال بتكسب أكتر، بس بتصرف أكتر كمان." },
  { id: "u14.guadagnare", it: "guadagnare", ar: "يكسب (فلوس)", g: "money", ex: "Quanto si [guadagna] con un tirocinio?", exAr: "بتكسب قد إيه من التدريب?" },
  { id: "u14.stipendio", it: "lo stipendio", ar: "المرتب", g: "money", ex: "Con questo [stipendio] non posso vivere a Milano.", exAr: "بالمرتب ده مقدرش أعيش في ميلانو." },
  { id: "u14.vale", it: "Ne vale la pena", ar: "يستاهل", g: "price", ex: "È caro, ma [ne vale la pena].", exAr: "غالي، بس يستاهل." },
  { id: "u14.nonvale", it: "Non vale la pena", ar: "ما يستاهلش", g: "price", ex: "Venti euro per questo? [Non vale la pena].", exAr: "عشرين يورو في ده؟ ما يستاهلش." },
  { id: "u14.mercato", it: "Al mercato costa la metà", ar: "في السوق بنص التمن", g: "shop", ex: "Non comprare la frutta qui: [al mercato costa la metà].", exAr: "ما تشتريش الفاكهة من هنا: في السوق بنص التمن." },
  { id: "u14.pagoio", it: "Pago io questa volta", ar: "أنا اللي هدفع المرة دي", g: "money", ex: "No, no, [pago io questa volta]!", exAr: "لأ لأ، أنا اللي هدفع المرة دي!" }
 ], { node: "u14" })],
 story: {
  title: "Nord contro Sud",
  lines: [
   ["Al bar, Karim guarda lo scontrino: «Un euro e cinquanta per un caffè? È un furto!»", "في البار، كريم بيبص على الإيصال: «يورو ونص للقهوة؟ دي سرقة!»"],
   ["Salvatore, un compagno di Napoli, ride: «Benvenuto al Nord. Da me costa un euro.»", "سالفاتوري، زميل من نابولي، بيضحك: «أهلاً بيك في الشمال. عندنا بيورو.»"],
   ["«E l'affitto? Io pago 550 euro, spese incluse, per una stanza piccola.»", "«والإيجار؟ أنا بدفع ٥٥٠ يورو، شامل المصاريف، لأوضة صغيرة.»"],
   ["«A Napoli con 550 euro prendi un appartamento intero!»", "«في نابولي بـ٥٥٠ يورو تاخد شقة كاملة!»"],
   ["«Allora perché sei venuto qui?» — «Perché al Nord c'è lavoro. Si guadagna di più.»", "«أمال جيت هنا ليه؟» — «عشان في الشمال فيه شغل. بتكسب أكتر.»"],
   ["«Ma si spende anche di più. Io a fine mese sono sempre al verde.»", "«بس بتصرف أكتر كمان. أنا آخر الشهر دايمًا مفلّس.»"],
   ["Salvatore alza il caffè: «Il Nord costa un occhio della testa… ma il caffè migliore è a Napoli.»", "سالفاتوري رفع القهوة: «الشمال غالي موت… بس أحلى قهوة في نابولي.»"],
   ["«Questo è da vedere», dice Karim. «Il caffè migliore è al Cairo.»", "«ده لسه هنشوفه»، قال كريم. «أحلى قهوة في القاهرة.»"]
  ],
  qs: [
   { q: "كريم بيدفع إيجار كام؟", o: ["٥٥٠ يورو شامل المصاريف", "٥٥٠ من غير المصاريف", "يورو ونص", "ولا حاجة"], a: 0 },
   { q: "سالفاتوري جه الشمال ليه؟", o: ["عشان فيه شغل وبتكسب أكتر", "عشان القهوة", "عشان الإيجار أرخص", "عشان الجامعة بس"], a: 0 },
   { q: "«sono al verde» يعني:", o: ["مفلّس", "مبسوط", "أخضر من البرد", "شبعان"], a: 0 }
  ]
 }
});
