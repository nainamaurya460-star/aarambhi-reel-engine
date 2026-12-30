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
    duration: 6,
    voiceText: "जब आप ब्राउज़र में google.com टाइप करके Enter दबाते हैं... तो अगले 50 मिलीसेकंड में क्या होता है?",
    imagePath: "images/day2/hook-browser.jpg",
  },
  {
    id: "reveal",
    duration: 10,
    voiceText: "इंटरनेट कोई जादू नहीं, बल्कि एक ग्लोबल नेटवर्क है। आपका फोन यानी Client एक रिक्वेस्ट भेजता है, और हज़ारों किलोमीटर दूर रखा Server उसका जवाब देता है।",
    imagePath: "images/day2/reveal-cables.jpg",
  },
  {
    id: "analogy",
    duration: 16,
    voiceText: "इसे अपने फोन के Contacts ऐप की तरह समझो। google.com एक नाम है। DNS इंटरनेट की फोनबुक है, जो उस नाम का असली नंबर यानी IP Address ढूँढकर निकालती है।",
    imagePath: "images/day2/analogy-dns.jpg",
  },
  {
    id: "example",
    duration: 14,
    voiceText: "जैसे ही IP मिलता है, आपकी रिक्वेस्ट समंदर के नीचे बिछी फाइबर केबल्स से होती हुई सर्वर तक पहुँचती है। सर्वर वेबसाइट को छोटे-छोटे Data Packets में तोड़कर वापस भेजता है, और आपका ब्राउज़र उन्हें जोड़कर पेज दिखा देता है।",
    imagePath: "images/day2/example-packets.jpg",
  },
  {
    id: "summary",
    duration: 8,
    voiceText: "सिंपल बात है: इंटरनेट मतलब केबल्स, DNS और डेटा पैकेट्स। कमेंट में INTERNET लिखो अगर यह कॉन्सेप्ट क्लियर हो गया!",
    imagePath: "images/day2/summary-globe.jpg",
  },
  {
    id: "outro",
    duration: 6,
    voiceText: "डे 2 कंप्लीट! कल डे 3 में देखेंगे: API क्या होती है? Follow the aarambhi for more updates!",
    imagePath: null,
  },
];

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
};

export const CONTENT = {
  dayBadge: "DAY 2 / 15 • BACKEND SERIES",
  hook: {
    text1: "You type 'google.com' and hit Enter...",
    text2: "What happens in the next 50 milliseconds?",
  },
  reveal: {
    title: "It's a Global Race",
    subtitle: "Your request talks to 2 things:",
    parts: [
      {
        title: "Your Device (Client)",
        desc: "Sends request over Wi-Fi/Fiber",
      },
      {
        title: "Data Center (Server)",
        desc: "Lives thousands of km away & replies back",
      },
    ],
  },
  analogy: {
    title: "The Contacts App Analogy",
    steps: [
      {
        label: "URL",
        role: "google.com",
        desc: "Contact Name (🌐)",
        icon: "🌐",
      },
      {
        label: "DNS Server",
        role: "Phonebook",
        desc: "📖",
      },
      {
        label: "IP Address",
        role: "Phone Number",
        desc: "📍",
      },
    ],
  },
  example: {
    title: "How a Page Loads",
    subtitle: "Broken into tiny Data Packets",
    steps: [
      "Browser asks DNS for google.com's IP",
      "Request travels through undersea fiber cables",
      "Server splits the website into tiny packets",
      "Browser reassembles packets into a full page",
    ],
  },
  summary: {
    title: "Internet = Cables + DNS + Packets",
    cta: "Comment 'INTERNET' if this clicked!",
  },
  outro: {
    status: "DAY 2 / 15 COMPLETE ✅",
    tomorrow: "Tomorrow (Day 3): What is an API? (Waiter Analogy)",
    button: "Follow @the_aarambhi for more updates",
  },
};
