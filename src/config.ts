export type RatingOption = {
  score: number;
  rangeLabel: string;
  emoji: string;
  label: string;
};

export type FeedbackQuestion = {
  id: string;
  title: string;
  subtitle: string;
};

export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL || "https://YOUR-RENDER-SERVICE.onrender.com").replace(/\/+$/, "");

export const DEPARTMENT_ID = "stage-show";
export const DEPARTMENT_NAME = "Stage Show";
export const EVENT_NAME = "Zephyr 2026–2027";

export const EMOJI_SCALE: RatingOption[] = [
  { score: 2, rangeLabel: "1–2", emoji: "😞", label: "Needs Work" },
  { score: 4, rangeLabel: "3–4", emoji: "😐", label: "Fair" },
  { score: 6, rangeLabel: "5–6", emoji: "🙂", label: "Good" },
  { score: 8, rangeLabel: "7–8", emoji: "😄", label: "Great" },
  { score: 10, rangeLabel: "9–10", emoji: "🤩", label: "Amazing" }
];

export const QUESTIONS: FeedbackQuestion[] = [
  {
    id: "overallExperience",
    title: "How would you rate your overall experience at Stage Show?",
    subtitle: "Your overall impression of this department."
  },
  {
    id: "quality",
    title: "How would you rate the quality of this experience?",
    subtitle: "Consider the quality of the activity, display, food, or performance."
  },
  {
    id: "creativity",
    title: "How would you rate the creativity and presentation?",
    subtitle: "Think about the ideas, presentation, and attention to detail."
  },
  {
    id: "engagement",
    title: "How engaging and enjoyable was this experience?",
    subtitle: "Consider how interesting, welcoming, and enjoyable it felt."
  },
  {
    id: "organisation",
    title: "How would you rate the organisation and visitor experience?",
    subtitle: "Consider clarity, coordination, and how smoothly everything worked."
  }
];