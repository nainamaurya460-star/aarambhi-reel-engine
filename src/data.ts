export const COLOR_BG = "#0B0F19";
export const COLOR_CYAN = "#00F0FF";
export const COLOR_PURPLE = "#8B5CF6";
export const COLOR_WHITE = "#FFFFFF";

export interface SceneData {
  id: string;
  duration: number; // in seconds
  voiceText: string;
  imagePath?: string | null;
}

export const SCENES: SceneData[] = [
  {
    id: "hook",
    duration: 10,
    voiceText: "जब आप अपने फोन या लैपटॉप के ब्राउज़र में google.com टाइप करके Enter दबाते हैं... तो आपको लगता है पेज बस स्क्रीन पर आ गया। लेकिन क्या आप जानते हैं कि अगले सिर्फ 50 मिलीसेकंड में आपका डेटा हज़ारों किलोमीटर का सफ़र तय करता है? आइए समझते हैं पूरा प्रोसेस!",
    imagePath: "images/day2/hook-browser.jpg",
  },
  {
    id: "reveal",
    duration: 20,
    voiceText: "इंटरनेट कोई बादलों में उड़ती हुई मैजिक चीज़ नहीं है। असल में दुनिया के सारे कंप्यूटर समंदर के नीचे बिछी मोटी फाइबर ऑप्टिक केबल्स से जुड़े हुए हैं। जब आप कुछ सर्च करते हैं, तो आपका फोन यानी Client एक रिक्वेस्ट भेजता है, और दुनिया के किसी दूसरे कोने में रखा Server उसका जवाब देता है।",
    imagePath: "images/day2/reveal-cables.jpg",
  },
  {
    id: "analogy",
    duration: 28,
    voiceText: "लेकिन आपका ब्राउज़र को google.com का नाम नहीं पता—उसे सिर्फ नंबर समझ आते हैं, जिन्हें हम IP Address कहते हैं। इसे अपने फोन के Contacts ऐप की तरह समझो। google.com एक दोस्त का नाम है। आप सबसे पहले DNS सर्वर से पूछते हैं, जो इंटरनेट की फोनबुक है। DNS तुरंत उस नाम का असली नंबर यानी IP Address ढूँढकर आपके ब्राउज़र को दे देता है।",
    imagePath: "images/day2/analogy-dns.jpg",
  },
  {
    id: "example",
    duration: 32,
    voiceText: "असली सफ़र अब शुरू होता है। IP मिलते ही आपकी रिक्वेस्ट आपके Wi-Fi राउटर और ISP से होते हुए फाइबर केबल में लाइट पल्स बनकर दौड़ती है। सर्वर पूरी वेबसाइट को एक साथ नहीं भेजता, बल्कि उसे छोटे-छोटे Data Packets में तोड़कर भेजता है—जैसे किसी बड़ी चीज़ को अलग-अलग बॉक्स में पैक करके भेजना। आपके फोन पर पहुँचते ही ब्राउज़र इन सारे पैकेट्स को वापस जोड़ता है और आपको एक पूरा वेबपेज दिख जाता है।",
    imagePath: "images/day2/example-packets.jpg",
  },
  {
    id: "summary",
    duration: 18,
    voiceText: "तो सिंपल शब्दों में याद रखो: DNS रास्ता ढूँढता है, फाइबर केबल्स डेटा ले जाती हैं, और पैकेट्स पेज को तेज़ी से लोड करते हैं। अगर यह एक्सप्लेनेशन पसंद आया तो इस रील को सेव कर लो, और कमेंट में INTERNET लिखो!",
    imagePath: "images/day2/summary-globe.jpg",
  },
  {
    id: "outro",
    duration: 12,
    voiceText: "डे 2 कंप्लीट! कल डे 3 में हम एक बहुत इंटरेस्टिंग टॉपिक समझेंगे—API क्या होती है, एक मज़ेदार वेटर एनालॉजी के साथ। डेली बैकएंड रील्स के लिए Follow करो the aarambhi!",
    imagePath: null,
  },
];

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalDuration: 120,
};

export const CONTENT = {
  dayBadge: "DAY 2 / 15 • BACKEND SERIES",
  hook: {
    text1: "You type 'google.com' and hit Enter...",
    text2: "In the next 50ms, your data travels thousands of KM!",
  },
  reveal: {
    title: "Not Magic — It's a Global Network",
    subtitle: "Your request talks across 3 layers:",
    parts: [
      {
        title: "Your Device (Client)",
        desc: "Browser sends an HTTP request",
      },
      {
        title: "Undersea Cables & Routers",
        desc: "Carries light pulses across oceans",
      },
      {
        title: "Data Center (Server)",
        desc: "Processes & sends the website back",
      },
    ],
  },
  analogy: {
    title: "The Contacts App Analogy (DNS)",
    steps: [
      {
        label: "URL",
        role: "google.com",
        desc: "Contact Name (Easy for humans to remember) 🌐",
        icon: "🌐",
      },
      {
        label: "DNS Server",
        role: "Internet's Phonebook",
        desc: "Finds the exact address 📖",
      },
      {
        label: "IP Address",
        role: "Phone Number",
        desc: "Actual server location 📍",
      },
    ],
  },
  example: {
    title: "How a Full Webpage Loads",
    subtitle: "Step-by-step Journey in Milliseconds",
    steps: [
      "Browser asks DNS for google.com's IP address",
      "Request jumps through your Wi-Fi router & ISP",
      "Travels as light pulses in undersea fiber cables",
      "Server splits HTML, CSS & images into Data Packets",
      "Browser reassembles packets into a full page",
    ],
  },
  summary: {
    title: "Internet = DNS + Fiber Cables + Data Packets",
    cta: "Save this reel & comment 'INTERNET' for notes!",
  },
  outro: {
    status: "DAY 2 / 15 COMPLETE ✅",
    tomorrow: "Next (Day 3): What is an API? (Waiter Analogy)",
    button: "Follow @the_aarambhi for daily Backend reels",
  },
};
