export const COLOR_BG = "#0B0F19";
export const COLOR_CYAN = "#00F0FF";
export const COLOR_PURPLE = "#8B5CF6";
export const COLOR_WHITE = "#FFFFFF";

export interface SceneData {
  id: string;
  duration: number; // in seconds
}

export const SCENES: SceneData[] = [
  { id: "hook", duration: 6 },
  { id: "reveal", duration: 10 },
  { id: "analogy", duration: 16 },
  { id: "example", duration: 14 },
  { id: "summary", duration: 8 },
  { id: "outro", duration: 6 },
];

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalDuration: 60,
};

export const CONTENT = {
  dayBadge: "DAY 1 / 15 • BACKEND SERIES",
  hook: {
    text1: "You click 'ORDER NOW' on Zomato...",
    text2: "Where does your order ACTUALLY go?",
  },
  reveal: {
    title: "Welcome to the BACKEND",
    subtitle: "Every app has 2 parts:",
    parts: [
      {
        title: "Frontend",
        desc: "What you see (Buttons, UI, Design)",
        color: COLOR_CYAN,
      },
      {
        title: "Backend",
        desc: "What makes it work (Brain, Logic, Data)",
        color: COLOR_PURPLE,
      },
    ],
  },
  analogy: {
    title: "The Restaurant Analogy",
    steps: [
      {
        label: "Dining Area",
        role: "Frontend",
        desc: "Menu & Table",
        icon: "🍽️",
      },
      {
        label: "Kitchen",
        role: "Backend",
        desc: "Logic & Cooking",
        icon: "👨‍🍳",
      },
      {
        label: "Fridge",
        role: "Database",
        desc: "Storage & Data",
        icon: "🧊",
      },
    ],
  },
  example: {
    title: "Instagram Like Button",
    subtitle: "What happens in 0.2 sec when you tap ❤️?",
    steps: [
      "Frontend sends request",
      "Backend checks if you're logged in",
      "Database saves +1 Like",
      "Backend sends updated count back",
    ],
  },
  summary: {
    title: "No Backend = Just a Pretty Static Page.",
    cta: "Comment 'BACKEND' if you're learning with us!",
  },
  outro: {
    status: "DAY 1 / 15 COMPLETE ✅",
    tomorrow: "Tomorrow (Day 2): How the Internet Works in 60s",
    button: "Follow @the_aarambhi for more updates",
  },
};
