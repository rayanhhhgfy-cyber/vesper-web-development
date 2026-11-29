/* Every user-facing string in English and Arabic. Components read
   the active side through the Vesper context (see
   src/components/vesper/vesper-context.tsx) and the page flips to RTL
   for Arabic. */

export type Lang = "en" | "ar";

export const STRINGS = {
  en: {
    navCalibre: "The Calibre",
    navSpecs: "Specifications",
    navHeart: "The Heart",
    navAcquire: "Acquire",
    navLabel: "Main",
    reserveViewing: "Reserve a viewing",
    langLabel: "Switch to Arabic",
    langShort: "عربي",
    // Hero
    heroEyebrow: "Vesper · Maison Horlogère",
    heroTitleA: "Time, assembled",
    heroTitleEm: "by hand",
    heroTitleDot: ".",
    heroSub:
      "Scroll to assemble the Masterpiece — every jewel, every gear, every hairspring, in the order a watchmaker would set them.",
    beat1a: "Three hundred and nineteen",
    beat1b: "pieces, in search",
    beat1c: "of one another.",
    beat2a: "Forty-two jewels.",
    beat2b: "Six hundred hours",
    beat2c: "of a single pair of hands.",
    beat3a: "A window",
    beat3b: "to its beating heart.",
    revealTitle: "The Masterpiece",
    revealSub: "Calibre IX — Open-Heart Automatic",
    hudLabel: "Components set",
    cue: "Begin the assembly",
    // Manifesto
    manifestoEyebrow: "The philosophy",
    manifesto:
      "A watch is the only machine you wear against your pulse. So we build it the slow way — one jewel, one bridge, one hairspring at a time — until six hundred hours of a single watchmaker's hands become a heartbeat you can keep for a lifetime.",
    // Specs
    specsTitleA: "Calibre IX,",
    specsTitleB: "measured.",
    specUnitComponents: "components",
    specLabelComponents: "Every one finished by hand",
    specUnitJewels: "jewels",
    specLabelJewels: "Synthetic ruby bearings",
    specUnitHours: "hours",
    specLabelHours: "Power reserve, fully wound",
    specUnitVph: "vph",
    specLabelVph: "Balance frequency, 4 Hz",
    // Heart
    heartEyebrow: "The open heart",
    heartTitleA: "Watch it",
    heartTitleB: "breathe.",
    heartBody:
      "At six o'clock, the dial opens. Through it, the balance wheel oscillates twenty-eight thousand, eight hundred times an hour — a living aperture onto the one part of the watch that never rests.",
    heartNote: "Exhibition caseback · sapphire, both sides",
    // Anatomy
    anatomyEyebrow: "The anatomy · five studies",
    viewStudy: "View the study",
    studyWord: "Study",
    // Heritage
    heritageEyebrow: "Genève · since 1926",
    heritageTitleA: "One bench.",
    heritageTitleB: "One watchmaker.",
    heritageTitleC: "Start to finish.",
    heritageBody1:
      "There is no assembly line at Vesper. A single horologer receives the components in a numbered tray and does not put down the loupe until the seconds hand sweeps true — three weeks, sometimes four, for one watch.",
    heritageBody2:
      "Their initials are engraved, small, beneath the balance. You will need the loupe to find them.",
    // Statement
    stmt1: "“A machine that measures time",
    stmt2: "should be worth the time",
    stmt3: "it takes to make.”",
    // Acquire
    acquireEyebrow: "Acquire the Masterpiece",
    acquireTitleA: "Two hundred pieces.",
    acquireTitleB: "Then the dies are broken.",
    acquireBody:
      "Ref. IX-A · steel on integrated bracelet · CHF 18,500. Reserved by private appointment at the Geneva atelier, or a video viewing from anywhere.",
    acquireCta: "Reserve a private viewing",
    acquireNote: "Individually numbered · lifetime servicing",
    // Footer
    footerTag: "Maison Horlogère · Genève · est. 1926",
    footerNote: "© 2026 Vesper (fictional) · a scroll-assembly template",
    creditAr: "هذا الموقع بُني بالكامل بواسطة ريان الجمل",
    creditEn: "Fully built by Rayyan Aljamal",
    // Booking modal
    bookTitle: "Reserve a private viewing",
    bookName: "Your name",
    bookNamePh: "e.g. Rayyan",
    bookDate: "Date",
    bookTime: "Time",
    bookGuests: "Guests",
    bookType: "Viewing type",
    bookTypeAtelier: "At the Geneva atelier",
    bookTypeVideo: "Video viewing",
    bookSubmit: "Confirm reservation",
    bookNeed: "Please add your name and pick a date.",
    bookedTitle: "Viewing reserved!",
    bookedBody: "We will hold your appointment and write to you to confirm the details.",
    bookRef: "Reservation ref",
    bookAnother: "Reserve another viewing",
    close: "Close",
    guestOne: "guest",
    guestMany: "guests",
  },
  ar: {
    navCalibre: "العيار",
    navSpecs: "المواصفات",
    navHeart: "القلب",
    navAcquire: "الاقتناء",
    navLabel: "التنقل",
    reserveViewing: "احجز معاينة",
    langLabel: "التبديل إلى الإنجليزية",
    langShort: "EN",
    // Hero
    heroEyebrow: "فيسبر · دار الساعات",
    heroTitleA: "الوقت، يُركَّب",
    heroTitleEm: "باليد",
    heroTitleDot: ".",
    heroSub:
      "مرّر لتُركّب التحفة — كل جوهرة، كل ترس، كل نابض شعري، بالترتيب الذي يضعه صانع الساعات.",
    beat1a: "ثلاثمئة وتسع عشرة",
    beat1b: "قطعة، تبحث",
    beat1c: "عن بعضها بعضاً.",
    beat2a: "اثنتان وأربعون جوهرة.",
    beat2b: "ستمئة ساعة",
    beat2c: "من يدٍ واحدة.",
    beat3a: "نافذة",
    beat3b: "على قلبها النابض.",
    revealTitle: "التحفة",
    revealSub: "عيار IX — أوتوماتيكي بقلب مكشوف",
    hudLabel: "قطع مُركَّبة",
    cue: "ابدأ التركيب",
    // Manifesto
    manifestoEyebrow: "الفلسفة",
    manifesto:
      "الساعة هي الآلة الوحيدة التي ترتديها على نبضك. لذلك نبنيها بالطريقة البطيئة — جوهرةً جوهرة، وجسراً جسراً، ونابضاً نابضاً — حتى تصبح ستمئة ساعة من يدي صانع ساعاتٍ واحد نبضاً يمكنك الاحتفاظ به مدى الحياة.",
    // Specs
    specsTitleA: "عيار IX،",
    specsTitleB: "بالأرقام.",
    specUnitComponents: "قطعة",
    specLabelComponents: "كل واحدة تُنهى باليد",
    specUnitJewels: "جوهرة",
    specLabelJewels: "محامل من الياقوت الصناعي",
    specUnitHours: "ساعة",
    specLabelHours: "احتياطي طاقة عند التعبئة الكاملة",
    specUnitVph: "ذبذبة/ساعة",
    specLabelVph: "تردد الميزان، 4 هرتز",
    // Heart
    heartEyebrow: "القلب المكشوف",
    heartTitleA: "شاهده",
    heartTitleB: "يتنفّس.",
    heartBody:
      "عند السادسة، ينفتح الميناء. ومن خلاله يتأرجح دولاب التوازن ثمانية وعشرين ألفاً وثمانمئة مرة في الساعة — فتحة حيّة على الجزء الوحيد من الساعة الذي لا يهدأ أبداً.",
    heartNote: "غطاء خلفي للعرض · زفير من الجانبين",
    // Anatomy
    anatomyEyebrow: "التشريح · خمس دراسات",
    viewStudy: "شاهد الدراسة",
    studyWord: "دراسة",
    // Heritage
    heritageEyebrow: "جنيف · منذ 1926",
    heritageTitleA: "مقعد واحد.",
    heritageTitleB: "صانع ساعات واحد.",
    heritageTitleC: "من البداية إلى النهاية.",
    heritageBody1:
      "لا يوجد خط تجميع في فيسبر. صانع ساعات واحد يستلم القطع في صينية مرقّمة ولا يضع العدسة جانباً حتى يسير عقرب الثواني بثبات — ثلاثة أسابيع، وأحياناً أربعة، لساعة واحدة.",
    heritageBody2:
      "أحرفه الأولى منقوشة، صغيرة، تحت الميزان. ستحتاج إلى العدسة لتجدها.",
    // Statement
    stmt1: "«الآلة التي تقيس الوقت",
    stmt2: "يجب أن تستحق الوقت",
    stmt3: "الذي يستغرقه صنعها.»",
    // Acquire
    acquireEyebrow: "اقتنِ التحفة",
    acquireTitleA: "مئتا قطعة.",
    acquireTitleB: "ثم تُكسَّر القوالب.",
    acquireBody:
      "مرجع IX-A · فولاذ على سوار مدمج · 18,500 فرنك سويسري. تُحجز بموعد خاص في مشغل جنيف، أو بمعاينة بالفيديو من أي مكان.",
    acquireCta: "احجز معاينة خاصة",
    acquireNote: "مرقّمة فردياً · صيانة مدى الحياة",
    // Footer
    footerTag: "دار ساعات · جنيف · منذ 1926",
    footerNote: "© 2026 فيسبر (خيالي) · قالب تركيب بالتمرير",
    creditAr: "هذا الموقع بُني بالكامل بواسطة ريان الجمل",
    creditEn: "Fully built by Rayyan Aljamal",
    // Booking modal
    bookTitle: "احجز معاينة خاصة",
    bookName: "اسمك",
    bookNamePh: "مثال: ريان",
    bookDate: "التاريخ",
    bookTime: "الوقت",
    bookGuests: "عدد الضيوف",
    bookType: "نوع المعاينة",
    bookTypeAtelier: "في مشغل جنيف",
    bookTypeVideo: "معاينة بالفيديو",
    bookSubmit: "أكّد الحجز",
    bookNeed: "فضلاً أدخل اسمك واختر التاريخ.",
    bookedTitle: "تم حجز المعاينة!",
    bookedBody: "سنحتفظ بموعدك وسنراسلك لتأكيد التفاصيل.",
    bookRef: "مرجع الحجز",
    bookAnother: "احجز معاينة أخرى",
    close: "إغلاق",
    guestOne: "ضيف",
    guestMany: "ضيوف",
  },
} as const;

export type Strings = (typeof STRINGS)[Lang];

export const LANG_KEY = "vesper-lang";
export const BOOKING_KEY = "vesper-booking";

/* The five anatomy studies. Images are language-independent; the copy
   lives here so both languages travel with the same study. */
export type Part = {
  n: string;
  img: string;
  name: { en: string; ar: string };
  spec: { en: string; ar: string };
  line: { en: string; ar: string };
  detail: { en: string; ar: string };
};

export const PARTS: Part[] = [
  {
    n: "I",
    img: "https://smartduke.studio/demo/vesper/img/forming.jpg",
    name: { en: "The Movement", ar: "الحركة" },
    spec: { en: "Calibre IX · self-winding · 319 components", ar: "عيار IX · تعبئة ذاتية · 319 قطعة" },
    line: {
      en: "Nine bridges, hand-bevelled and black-polished, laid over the mainplate like architecture.",
      ar: "تسعة جسور، مشطوفة باليد ومصقولة بالأسود، موضوعة فوق اللوح الرئيسي كأنها عمارة.",
    },
    detail: {
      en: "Every bridge is bevelled by hand under a loupe, then black-polished until it holds a reflection like still water. The movement is assembled once, taken apart, and assembled again — the second build is the one that ships.",
      ar: "كل جسر يُشطف باليد تحت العدسة، ثم يُصقل بالأسود حتى يعكس الصورة كماء ساكن. تُركَّب الحركة مرة، ثم تُفكَّك وتُركَّب من جديد — فالبناء الثاني هو الذي يُسلَّم.",
    },
  },
  {
    n: "II",
    img: "https://smartduke.studio/demo/vesper/img/macro.jpg",
    name: { en: "The Balance", ar: "الميزان" },
    spec: { en: "4 Hz · free-sprung · 42 jewels", ar: "4 هرتز · حر النوابض · 42 جوهرة" },
    line: {
      en: "The one part that never sleeps — 28,800 half-swings an hour, regulated to the breath of a second.",
      ar: "الجزء الوحيد الذي لا ينام أبداً — 28,800 نصف تأرجح في الساعة، مضبوط على نَفَس الثانية.",
    },
    detail: {
      en: "The free-sprung balance has no regulator pin to drift with a knock. It is timed in six positions over three weeks, and it only leaves the bench when its daily rate holds inside a few seconds.",
      ar: "الميزان حر النوابض بلا دبوس تنظيم ينحرف مع أي صدمة. يُضبط في ستة أوضاع على مدى ثلاثة أسابيع، ولا يغادر المقعد إلا عندما يثبت معدله اليومي ضمن ثوانٍ معدودة.",
    },
  },
  {
    n: "III",
    img: "https://smartduke.studio/demo/vesper/img/dial.jpg",
    name: { en: "The Dial", ar: "الميناء" },
    spec: { en: "Galvanic black · applied indices", ar: "أسود غلفاني · مؤشرات مطبّقة" },
    line: {
      en: "Sixteen facets to each index, hand-set under a loupe, catching light like still water.",
      ar: "ستة عشر وجهاً لكل مؤشر، تُثبَّت باليد تحت العدسة، وتلتقط الضوء كماء ساكن.",
    },
    detail: {
      en: "The dial is galvanised black in a single bath, then each applied index is set by hand — sixteen hand-cut facets, one loupe, no second chances. At six o'clock it opens onto the balance below.",
      ar: "يُغلَّف الميناء بالأسود الغلفاني في حمام واحد، ثم يُثبَّت كل مؤشر مطبّق باليد — ستة عشر وجهاً مقطوعة يدوياً، وعدسة واحدة، بلا فرصة ثانية. وعند السادسة ينفتح على الميزان تحته.",
    },
  },
  {
    n: "IV",
    img: "https://smartduke.studio/demo/vesper/img/case.jpg",
    name: { en: "The Case", ar: "العلبة" },
    spec: { en: "39 mm · steel · 50 m", ar: "39 مم · فولاذ · 50 م" },
    line: {
      en: "Alternating brushed and mirror flanks, each transition cut by a diamond tool to a single clean line.",
      ar: "جوانب متناوبة بين المصقول والمرآوي، وكل انتقال مقطوع بأداة ماسية في خط واحد نظيف.",
    },
    detail: {
      en: "Thirty-nine millimetres of steel, brushed and mirror-polished in alternating flanks. The transition between the two finishes is cut with a diamond tool — one line, no blur — and the case is sealed to fifty metres.",
      ar: "تسعة وثلاثون مليمتراً من الفولاذ، مصقولة ومرآوية في جوانب متناوبة. والانتقال بين النهايتين مقطوع بأداة ماسية — خط واحد، بلا ضبابية — والعلبة محكمة حتى خمسين متراً.",
    },
  },
  {
    n: "V",
    img: "https://smartduke.studio/demo/vesper/img/bracelet.jpg",
    name: { en: "The Bracelet", ar: "السوار" },
    spec: { en: "Integrated · tapered · on-the-fly adjust", ar: "مدمج · متدرج · ضبط أثناء الارتداء" },
    line: {
      en: "Fifty-one links, articulated so it falls around the wrist like cloth, not metal.",
      ar: "واحد وخمسون حلقة، مفصلية بحيث تنسدل حول المعصم كالقماش، لا كالمعدن.",
    },
    detail: {
      en: "Fifty-one links, each articulated by hand so the bracelet falls around the wrist like cloth. The clasp adjusts on the fly — a half-link at a time — for a wrist that changes through the day.",
      ar: "واحد وخمسون حلقة، كل منها مفصلية باليد بحيث ينسدل السوار حول المعصم كالقماش. والمشبك يُضبط أثناء الارتداء — نصف حلقة في كل مرة — لمعصم يتغير خلال اليوم.",
    },
  },
];

export const TIME_SLOTS: string[] = (() => {
  const out: string[] = [];
  for (let h = 10; h <= 18; h++) {
    out.push(`${String(h).padStart(2, "0")}:00`);
    if (h < 18) out.push(`${String(h).padStart(2, "0")}:30`);
  }
  return out;
})();

export function todayLocal(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
