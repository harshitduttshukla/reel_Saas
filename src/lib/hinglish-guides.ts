import type { Topic } from "./locale-guides.ts";

export interface HinglishGuide {
  slug: string;
  short: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  intro: string;
  steps: { t: string; d: string }[];
  sections: { h: string; p: string[] }[];
  faqs: { q: string; a: string }[];
  /** Equivalent-translation topic cluster (hreflang). Only set when the page is a true translation. */
  topic?: Topic;
  /** Last substantive content change (sitemap lastModified). */
  updated?: string;
}

export const HINGLISH_GUIDES: HinglishGuide[] = [
  {
    slug: "iphone-me-reel-kaise-download-kare",
    short: "iPhone me reel download",
    title: "iPhone me Instagram Reel Kaise Download Kare?",
    metaTitle: "iPhone me Instagram Reel Kaise Download Kare?",
    description: "iPhone me Instagram reel download karne ka sabse aasan tarika – Safari me link paste karo aur reel Photos/Gallery me save karo. Free, bina app, bina login.",
    keywords: ["iphone me reel kaise download kare", "iphone me instagram reel download", "iphone reel save kaise kare", "ios reel download"],
    intro: "iPhone par Instagram reel download karne ke liye kisi app ki zarurat nahi hai. Safari browser se ReelSave use karke reel seedha aapke iPhone me save ho jati hai – aur 2 tap me Photos me bhi aa jati hai.",
    steps: [
      { t: "Reel ka link copy karein", d: "Instagram app me reel kholein, Share (✈️) icon dabayein aur “Copy link” chunein." },
      { t: "Safari me ReelSave kholein", d: "Safari browser me reelsave.vrumo.in kholein aur upar box me link paste karein." },
      { t: "Download Video dabayein", d: "Preview aane par “Download Video” dabayein aur “Download” confirm karein." },
      { t: "Files app me video kholein", d: "Files app › Downloads me jaayein – aapki reel wahan MP4 file ke roop me hogi." },
      { t: "Photos me save karein", d: "Video kholein, Share button dabayein aur “Save Video” chunein. Ab reel aapki Photos (Gallery) me hai." },
    ],
    sections: [
      { h: "Download ki hui reel iPhone me kahan milti hai?", p: ["Safari se download hui files default roop se Files › On My iPhone › Downloads me jaati hain. Aap Settings › Apps › Safari › Downloads me jaakar location badal sakte hain, jaise iCloud Drive."] },
      { h: "iPhone me download button kaam nahi kar raha?", p: ["iOS 13 ya usse purane version me Safari files download nahi kar sakta – iOS update karein. Agar Chrome use kar rahe hain aur problem aa rahi hai, to Safari me try karein. Content blocker ya VPN on ho to use band karke dobara try karein."] },
      { h: "Kya iPad par bhi kaam karta hai?", p: ["Haan. iPadOS par bhi steps bilkul same hain – Safari me link paste karein aur reel download karein."] },
      { h: "Reel ko Photos / gallery me kaise rakhein?", p: ["Files app se “Save Video” karte hi reel Photos me aa jati hai. Gallery me save karne ke sabhi tarike, music aur “reel nahi dikh rahi” jaisi problems ke liye padhein: [Instagram Reel gallery me kaise save kare](/hi/reel-gallery-me-kaise-save-kare)."] },
    ],
    faqs: [
      { q: "iPhone me reel download karne ke liye app chahiye?", a: "Nahi. ReelSave Safari browser me chalta hai – koi app install nahi karni." },
      { q: "Reel Photos me kaise laayein?", a: "Files › Downloads me video kholein, Share dabayein aur “Save Video” chunein." },
      { q: "Kya awaaz/music ke sath download hogi?", a: "Haan, agar reel Instagram par awaaz ke sath chal rahi hai. Instagram ne jo gaana mute kar diya ho, woh download me bhi nahi aata." },
    ],
    topic: "iphone",
  },
  {
    slug: "reel-gallery-me-kaise-save-kare",
    short: "Reel gallery me save",
    title: "Instagram Reel Gallery Me Kaise Save Kare?",
    metaTitle: "Instagram Reel Gallery Me Kaise Save Kare? Music Ke Sath",
    description: "Instagram ki reels gallery me kaise save kare? Android aur iPhone par reel ko music ke sath phone gallery me save karne ka aasan tarika – free, bina app.",
    keywords: ["instagram ki reels ko gallery me kaise save kare", "insta ki reel gallery me kaise save kare", "reel gallery me kaise save kare", "instagram reel gallery me save kaise kare", "reel music ke sath gallery me save", "reel phone me save kaise kare"],
    intro: "Instagram ki reel gallery me save karne ke liye reel ka link copy karein, ReelSave me paste karein aur “Download Video” dabayein. Reel ek MP4 video ban kar aapke phone me aa jati hai – Android me seedha Gallery me, aur iPhone me Files app se ek step me Photos me. Dhyan rahe, Instagram ka bookmark (🔖) button reel ko sirf app ke andar save karta hai, gallery me nahi.",
    steps: [
      { t: "Reel ka link copy karein", d: "Reel par Share (✈️) icon dabayein aur “Copy link” chunein." },
      { t: "ReelSave me paste karein", d: "Browser me ReelSave kholein aur link paste karein – check apne-aap shuru ho jayega." },
      { t: "Download Video dabayein", d: "Preview aane ke baad “Download Video” dabayein. Reel MP4 file ke roop me download ho jayegi." },
      { t: "Gallery me dekhein", d: "Android me reel Gallery / Google Photos me dikhegi. iPhone me Files › Downloads me video kholein, Share dabayein aur “Save Video” chunein." },
    ],
    sections: [
      { h: "Instagram ki reels gallery me kaise save kare?", p: [
        "Instagram har reel ke liye gallery me save karne ka option nahi deta. Kuch public reels par Share › Download aata hai, lekin us video par Instagram ka logo aur creator ka username lag jata hai, aur copyright music wali reels me aksar gaana hat jata hai.",
        "ReelSave me sirf reel ka link paste karna hota hai – na app install karni, na Instagram login. Upar diye 4 steps se reel MP4 file ban kar aapke phone me save ho jati hai.",
      ] },
      { h: "Instagram Reel music ke sath gallery me kaise save kare?", p: [
        "ReelSave reel ko ek MP4 file me deta hai jisme video ke sath wahi audio hota hai jo Instagram us reel me chalata hai – gaana, voice-over ya original sound. Isliye alag se kuch nahi karna padta.",
        "Ek baat dhyan rakhein: agar Instagram ne copyright ki wajah se gaana mute ya hata diya hai, to reel Instagram par bhi bina awaaz chalti hai aur download me bhi awaaz nahi hogi. Hata hua gaana koi bhi tool wapas nahi la sakta.",
        "English me detail: [How to save Instagram Reels with music](/blog/save-instagram-reels-with-music).",
      ] },
      { h: "Android phone me Reel kaise save kare?", p: [
        "Chrome ya Samsung Internet me ReelSave kholein, link paste karein aur Download Video dabayein. Video Downloads folder me save hota hai aur kuch second me Gallery / Google Photos me dikh jata hai.",
        "Poori guide: [Android me Instagram reel kaise download kare](/hi/android-me-reel-kaise-download-kare).",
      ] },
      { h: "iPhone me Reel Photos app me kaise save kare?", p: [
        "iPhone me Safari download ki hui video ko seedha Photos me nahi, Files app me rakhta hai. Isliye ek step extra hai: Files › Downloads kholein, video par tap karein, Share dabayein aur “Save Video” chunein. Ab reel Photos (camera roll) me hai.",
        "Poori guide: [iPhone me Instagram reel kaise download kare](/hi/iphone-me-reel-kaise-download-kare).",
      ] },
      { h: "Instagram Save button aur gallery download me kya fark hai?", p: [
        "Instagram ka Save (🔖) button reel ko sirf aapke Instagram “Saved” collection me rakhta hai. Woh internet ke bina nahi chalti, aur agar creator reel delete kar de to aapke collection se bhi gayab ho jati hai.",
        "Gallery me download ki hui reel ek video file hai – aapke phone me rehti hai, offline chalti hai aur aap use share ya backup kar sakte hain.",
      ] },
      { h: "Download ki hui Reel gallery me nahi dikh rahi to kya kare?", p: [
        "Android: File Manager › Downloads folder check karein. Google Photos me Library › Download folder dekhein. Kuch phones me Gallery ko nayi file dikhane me thoda time lagta hai.",
        "iPhone: reel Files › Downloads me hogi. Jab tak aap “Save Video” nahi karte, woh Photos me nahi dikhegi.",
        "Agar file kahin nahi mili, to shayad download poora nahi hua. Internet check karke dobara download karein.",
      ] },
      { h: "Reel download hone ke baad music nahi aa raha to kya kare?", p: [
        "Pehle phone ka media volume badhayein – Android me ringtone aur media volume alag hote hain, isliye video chalate waqt volume button dabayein.",
        "Phir dekhein ki reel Instagram app me awaaz ke sath chal rahi hai ya nahi. Agar wahan bhi gaana mute hai, to Instagram ne use hata diya hai aur download me bhi nahi aayega.",
        "Screen recording ki jagah download karein, kyunki zyada tar phones screen recording me andar ki awaaz record nahi karte. Phir bhi awaaz na aaye to VLC jaisa dusra video player try karein.",
      ] },
      { h: "Screen recording se kyun nahi?", p: ["Screen recording me quality kam ho jati hai, notification aur buttons bhi record ho jate hain, aur kai phones me awaaz record nahi hoti. Download karne se poori video aur uski awaaz ek file me milti hai."] },
    ],
    faqs: [
      { q: "Instagram ki reel gallery me kaise save kare?", a: "Reel ka link copy karein, ReelSave me paste karein aur Download Video dabayein. Android me reel Gallery me aa jayegi; iPhone me Files › Downloads se Share › Save Video karein." },
      { q: "Kya Instagram ka Save button reel ko gallery me rakhta hai?", a: "Nahi, woh sirf Instagram app ke andar save karta hai. Gallery ke liye reel download karni padti hai." },
      { q: "Kya reel music ke sath save hogi?", a: "Haan, agar reel Instagram par awaaz ke sath chal rahi hai. Jo gaana Instagram ne mute ya hata diya ho, woh download me bhi nahi hoga." },
      { q: "Download hui reel kahan milegi?", a: "Android me Downloads folder aur Gallery me. iPhone me Files › Downloads me, jab tak aap use “Save Video” se Photos me na daalein." },
      { q: "Gallery me save ki hui reel bina internet chalegi?", a: "Haan, download ki hui reel aapke phone me ek file hai – bina internet ke bhi chalegi." },
      { q: "Kya yeh free hai?", a: "Haan, ReelSave free hai – bina app aur bina login. Bahut zyada requests bhejne par thodi der ka limit lag sakta hai." },
    ],
    updated: "2026-12-12",
  },
  {
    slug: "android-me-reel-kaise-download-kare",
    short: "Android me reel download",
    title: "Android Phone me Instagram Reel Kaise Download Kare?",
    metaTitle: "Android me Instagram Reel Kaise Download Kare? (Bina App)",
    description: "Android phone me Instagram reel download karne ka tarika – Chrome me link paste karo aur reel Gallery me save karo. Free, bina app, bina login.",
    keywords: ["android me reel kaise download kare", "mobile me instagram reel download kaise kare", "phone me reel download kaise kare"],
    intro: "Android phone me Instagram reel download karna sabse aasan hai – Chrome browser me link paste karo aur reel seedha Gallery me aa jati hai. Kisi APK ya app ki zarurat nahi.",
    steps: [
      { t: "Reel ka link copy karein", d: "Instagram app me reel kholein, Share (✈️) icon dabayein aur “Copy link” chunein." },
      { t: "Chrome me ReelSave kholein", d: "Chrome me reelsave.vrumo.in kholein aur link paste karein – check apne-aap shuru hoga." },
      { t: "Download Video dabayein", d: "Reel Downloads folder me MP4 ke roop me save ho jayegi." },
      { t: "Gallery me dekhein", d: "Gallery ya Google Photos kholein – reel wahan dikh jayegi." },
    ],
    sections: [
      { h: "ReelSave ko app jaisa kaise use karein?", p: ["Chrome menu (⋮) › “Add to Home screen” dabayein. ReelSave ka icon aapki home screen par aa jayega aur ek tap me khulega – bilkul app ki tarah, bina install kiye."] },
      { h: "Anjaan reel downloader APK se bachein", p: ["Play Store ke bahar ke APK apps me aksar ads, virus aur data chori ka khatra hota hai. ReelSave ek website hai – koi permission ya install nahi maangti."] },
      { h: "Samsung, Xiaomi, Vivo, Oppo – sab par chalega?", p: ["Haan. Chrome, Samsung Internet, Firefox ya kisi bhi browser me chalta hai – har Android phone par."] },
      { h: "Reel Gallery me nahi dikh rahi?", p: ["File Manager › Downloads check karein ya Google Photos me Library › Download dekhein. Music na aane jaisi problems ke liye: [Instagram Reel gallery me kaise save kare](/hi/reel-gallery-me-kaise-save-kare)."] },
    ],
    faqs: [
      { q: "Android me reel kahan save hoti hai?", a: "Downloads folder me, aur Gallery / Google Photos me bhi dikhti hai." },
      { q: "Kya reel download karne ke liye app chahiye?", a: "Nahi, ReelSave browser me chalta hai." },
      { q: "Kitna data lagega?", a: "Ek reel aam taur par 1–10 MB ki hoti hai – utna hi jitna Instagram par ek baar dekhne me lagta hai." },
    ],
    topic: "android",
  },
  {
    slug: "bina-watermark-reel-kaise-download-kare",
    short: "Bina watermark reel",
    title: "Bina Watermark Instagram Reel Kaise Download Kare?",
    metaTitle: "Bina Watermark Instagram Reel Kaise Download Kare? (HD)",
    description: "Instagram ke download option se reel par logo aur username aa jata hai. Jaaniye bina watermark, original quality me reel kaise download kare.",
    keywords: ["bina watermark reel kaise download kare", "without watermark reel download", "instagram reel download without watermark hindi"],
    intro: "Instagram ka apna “Download” option reel par chalta hua Instagram logo aur creator ka username laga deta hai. Agar aapko apni reel ki saaf (clean) copy chahiye – jaise YouTube Shorts par daalne ke liye – to yeh tarika use karein.",
    steps: [
      { t: "Reel ka link copy karein", d: "Share (✈️) › “Copy link”." },
      { t: "ReelSave me paste karein", d: "Link paste karte hi reel check hogi." },
      { t: "Download Video dabayein", d: "Reel original MP4 me download hogi – ReelSave koi watermark nahi lagata." },
    ],
    sections: [
      { h: "Instagram ke download me watermark kyun aata hai?", p: ["Instagram public reels ko download karne par ek nayi copy banata hai jisme logo aur @username hota hai, taaki repost hone par creator ka credit rahe. App me jo original video chalta hai usme koi watermark nahi hota – ReelSave wahi original deta hai."] },
      { h: "Quality kam to nahi hogi?", p: ["ReelSave video ko dobara compress nahi karta – aapko wahi MP4 milti hai jo Instagram video chalane ke liye deta hai, uski awaaz ke sath. Resolution original upload par depend karta hai aur hamesha sabse high nahi hota, isliye 1080p ya 4K ki guarantee nahi hai."] },
      { h: "Video me pehle se laga watermark?", p: ["Agar creator ka naam ya logo video ke andar hi bana hai (jaise TikTok se repost ki gayi reel), to woh video ka hissa hai aur download me rahega. ReelSave video edit nahi karta, sirf apni taraf se koi watermark nahi lagata."] },
      { h: "Zimmedari se use karein", p: ["Apni reels bina watermark freely download karein. Dusre creators ki reel sirf permission se save karein, repost se pehle poochhein aur credit zarur dein."] },
    ],
    faqs: [
      { q: "Kya ReelSave apna watermark lagata hai?", a: "Nahi, download hui reel par ReelSave ka koi logo nahi hota." },
      { q: "Apni reel bina watermark kaise save karein?", a: "Post karne se pehle Reels editor me download (⬇) button dabayein, ya post hone ke baad ReelSave se link paste karke download karein." },
    ],
    topic: "watermark",
  },
  {
    slug: "instagram-se-video-kaise-download-kare",
    short: "Instagram se video download",
    title: "Instagram se Video Kaise Download Kare? (Reels Video Gallery me)",
    metaTitle: "Instagram se Video Kaise Download Kare? (Bina App)",
    description: "Instagram se reels video kaise download kare – link copy karo, ReelSave me paste karo aur gallery me save karo. Free, bina app, bina login, music ke sath.",
    keywords: ["instagram se video kaise download kare", "instagram video download kaise kare", "insta ka video kaise download kare", "instagram reels video download kaise kare", "instagram me se video kaise download kare", "instagram reels ki video save kaise kare", "इंस्टाग्राम से वीडियो कैसे डाउनलोड करें"],
    intro: "Instagram par aaj lagbhag har video Reel ke roop me hi post hota hai. Isliye “Instagram se video kaise download kare” ka sabse aasan jawab hai – video ka link copy karo aur ReelSave me paste karo. Video MP4 file ke roop me, Instagram ki awaaz ke sath, aapke phone me save ho jayega.",
    steps: [
      { t: "Video ka link copy karein", d: "Instagram me video/reel kholein, Share (✈️) icon dabayein aur “Copy link” chunein." },
      { t: "ReelSave kholein", d: "Chrome ya Safari me ReelSave kholein aur link box me paste karein." },
      { t: "Download Video dabayein", d: "Preview aane ke baad “Download Video” dabayein – video MP4 me download ho jayega." },
      { t: "Gallery me dekhein", d: "Android me Gallery / Google Photos me milega. iPhone me Files › Downloads se Share › “Save Video” karein." },
    ],
    sections: [
      { h: "Kaun se Instagram video download hote hain?", p: ["ReelSave public Reels download karta hai – jinke link me /reel/ hota hai. Agar link me /p/ (photo/carousel post) ya /stories/ hai to woh abhi support nahi hai. Private account ke video kabhi download nahi hote."] },
      { h: "Instagram ki puri video gallery me kaise download kare?", p: ["ReelSave poori reel – shuru se aakhir tak – ek MP4 file me deta hai. Screen recording ki tarah beech me kuch kat-ta nahi aur video dobara compress nahi hota.", "Gallery me save karne ka poora tarika (Android aur iPhone dono): [Instagram Reel gallery me kaise save kare](/hi/reel-gallery-me-kaise-save-kare)."] },
      { h: "Bina kisi app ke video kaise download kare?", p: ["ReelSave ek website hai – Play Store / App Store se kuch install nahi karna. Chrome menu › “Add to Home screen” karke ise app jaisa bhi use kar sakte hain."] },
    ],
    faqs: [
      { q: "Instagram video download karne ke liye login karna padega?", a: "Nahi, sirf video ka link chahiye. Hum kabhi Instagram password nahi maangte." },
      { q: "Kya video music ke sath download hoga?", a: "Haan, agar video Instagram par awaaz ke sath chal raha hai. Instagram ne jo gaana mute kar diya ho, woh download me bhi nahi aata." },
      { q: "Kya photo post download ho sakti hai?", a: "Abhi ReelSave sirf Reels video support karta hai." },
    ],
  },
];

export const getHinglishGuide = (slug: string) => HINGLISH_GUIDES.find((g) => g.slug === slug);
