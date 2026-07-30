export type DiscType = "D" | "I" | "S" | "C";

export interface Option {
  type: DiscType;
  text: string;
}

export interface Question {
  id: number;
  prompt: string;
  options: Option[];
}

export const DISC_LABELS: Record<DiscType, string> = {
  D: "Dominance",
  I: "Influence",
  S: "Steadiness",
  C: "Conscientiousness",
};

export interface TypeProfile {
  title: string;
  tagline: string;
  summary: string;
  strengths: string[];
  watchOuts: string[];
}

export const TYPE_PROFILES: Record<DiscType, TypeProfile> = {
  D: {
    title: "Dominance",
    tagline: "Direct, decisive, results-driven",
    summary:
      "You are motivated by results and challenge. You take charge, make quick decisions, and push hard to overcome obstacles and reach goals.",
    strengths: ["Decisive and confident", "Goal-oriented", "Thrives under pressure", "Comfortable leading"],
    watchOuts: ["Can seem impatient or blunt", "May overlook details", "Risk of overstepping others"],
  },
  I: {
    title: "Influence",
    tagline: "Outgoing, enthusiastic, persuasive",
    summary:
      "You are motivated by connection and recognition. You energize others, communicate with warmth, and build relationships easily.",
    strengths: ["Persuasive communicator", "Optimistic and energetic", "Builds rapport quickly", "Motivates teams"],
    watchOuts: ["Can lose focus on details", "May over-promise", "Dislikes routine tasks"],
  },
  S: {
    title: "Steadiness",
    tagline: "Patient, dependable, supportive",
    summary:
      "You are motivated by stability and cooperation. You are a loyal, calm team player who values harmony and consistency.",
    strengths: ["Reliable and patient", "Great listener", "Loyal teammate", "Calm under change"],
    watchOuts: ["May resist change", "Can avoid conflict", "Slow to make big decisions"],
  },
  C: {
    title: "Conscientiousness",
    tagline: "Analytical, precise, systematic",
    summary:
      "You are motivated by accuracy and quality. You value structure, analyze carefully, and hold high standards for your work.",
    strengths: ["Detail-oriented", "High quality standards", "Logical and objective", "Well-organized"],
    watchOuts: ["Can be overly critical", "Risk of over-analysis", "May resist quick decisions"],
  },
};

export const QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: "When starting a new project, I tend to...",
    options: [
      { type: "D", text: "Take charge and set the direction immediately" },
      { type: "I", text: "Get everyone excited and talk through ideas" },
      { type: "S", text: "Make sure the team is comfortable and ready" },
      { type: "C", text: "Research thoroughly and plan the details first" },
    ],
  },
  {
    id: 2,
    prompt: "In a disagreement, I usually...",
    options: [
      { type: "D", text: "State my position firmly and push for a decision" },
      { type: "I", text: "Try to keep it light and win people over" },
      { type: "S", text: "Look for a compromise that keeps the peace" },
      { type: "C", text: "Rely on facts and logic to make my case" },
    ],
  },
  {
    id: 3,
    prompt: "My ideal work environment is...",
    options: [
      { type: "D", text: "Fast-paced with challenging goals" },
      { type: "I", text: "Social, collaborative, and lively" },
      { type: "S", text: "Stable, predictable, and supportive" },
      { type: "C", text: "Structured, organized, and quiet" },
    ],
  },
  {
    id: 4,
    prompt: "When making decisions, I...",
    options: [
      { type: "D", text: "Decide quickly and move on" },
      { type: "I", text: "Go with my gut and enthusiasm" },
      { type: "S", text: "Take my time to consider everyone involved" },
      { type: "C", text: "Weigh all the data before committing" },
    ],
  },
  {
    id: 5,
    prompt: "Others would describe me as...",
    options: [
      { type: "D", text: "Bold and determined" },
      { type: "I", text: "Outgoing and inspiring" },
      { type: "S", text: "Calm and dependable" },
      { type: "C", text: "Precise and thoughtful" },
    ],
  },
  {
    id: 6,
    prompt: "Under pressure, I...",
    options: [
      { type: "D", text: "Become more assertive and take control" },
      { type: "I", text: "Talk it out and stay optimistic" },
      { type: "S", text: "Stay steady and keep things calm" },
      { type: "C", text: "Focus on getting the details right" },
    ],
  },
  {
    id: 7,
    prompt: "I feel most rewarded by...",
    options: [
      { type: "D", text: "Winning and achieving results" },
      { type: "I", text: "Recognition and social approval" },
      { type: "S", text: "Helping others and being appreciated" },
      { type: "C", text: "Producing accurate, high-quality work" },
    ],
  },
  {
    id: 8,
    prompt: "When someone brings me a problem, I...",
    options: [
      { type: "D", text: "Give a direct solution right away" },
      { type: "I", text: "Encourage them and brainstorm options" },
      { type: "S", text: "Listen patiently and offer support" },
      { type: "C", text: "Ask questions to fully understand it first" },
    ],
  },
  {
    id: 9,
    prompt: "My approach to rules is...",
    options: [
      { type: "D", text: "Bend them if they get in the way of results" },
      { type: "I", text: "Follow the ones that matter, keep it flexible" },
      { type: "S", text: "Respect them to keep things running smoothly" },
      { type: "C", text: "Follow them carefully and precisely" },
    ],
  },
  {
    id: 10,
    prompt: "In a group, I naturally...",
    options: [
      { type: "D", text: "Take the lead" },
      { type: "I", text: "Keep the energy and conversation going" },
      { type: "S", text: "Support and include everyone" },
      { type: "C", text: "Keep track of details and accuracy" },
    ],
  },
  {
    id: 11,
    prompt: "I get frustrated when...",
    options: [
      { type: "D", text: "Things move too slowly" },
      { type: "I", text: "The mood becomes negative or dull" },
      { type: "S", text: "There is sudden change or conflict" },
      { type: "C", text: "Work is sloppy or disorganized" },
    ],
  },
  {
    id: 12,
    prompt: "When learning something new, I prefer to...",
    options: [
      { type: "D", text: "Jump in and figure it out by doing" },
      { type: "I", text: "Learn alongside others and discuss it" },
      { type: "S", text: "Take it step by step at a steady pace" },
      { type: "C", text: "Study the manual and understand it fully" },
    ],
  },
  {
    id: 13,
    prompt: "My communication style is...",
    options: [
      { type: "D", text: "Direct and to the point" },
      { type: "I", text: "Expressive and enthusiastic" },
      { type: "S", text: "Warm and patient" },
      { type: "C", text: "Precise and factual" },
    ],
  },
  {
    id: 14,
    prompt: "When facing risk, I...",
    options: [
      { type: "D", text: "Take it if the payoff is worth it" },
      { type: "I", text: "Feel optimistic it will work out" },
      { type: "S", text: "Prefer the safe, proven path" },
      { type: "C", text: "Analyze it carefully before acting" },
    ],
  },
  {
    id: 15,
    prompt: "I am motivated most by...",
    options: [
      { type: "D", text: "Power and achievement" },
      { type: "I", text: "People and excitement" },
      { type: "S", text: "Security and belonging" },
      { type: "C", text: "Accuracy and mastery" },
    ],
  },
  {
    id: 16,
    prompt: "When a plan changes suddenly, I...",
    options: [
      { type: "D", text: "Adapt fast and drive the new direction" },
      { type: "I", text: "Roll with it and stay upbeat" },
      { type: "S", text: "Need time to adjust to the change" },
      { type: "C", text: "Want to know the reasons and new details" },
    ],
  },
  {
    id: 17,
    prompt: "My desk or workspace is usually...",
    options: [
      { type: "D", text: "Functional, whatever gets results" },
      { type: "I", text: "Full of personal, fun touches" },
      { type: "S", text: "Comfortable and familiar" },
      { type: "C", text: "Neat, organized, and systematic" },
    ],
  },
  {
    id: 18,
    prompt: "When giving feedback, I...",
    options: [
      { type: "D", text: "Say it straight and honest" },
      { type: "I", text: "Keep it positive and encouraging" },
      { type: "S", text: "Deliver it gently and kindly" },
      { type: "C", text: "Base it on specific facts and examples" },
    ],
  },
  {
    id: 19,
    prompt: "I tend to focus on...",
    options: [
      { type: "D", text: "The end goal and the bottom line" },
      { type: "I", text: "The people and the possibilities" },
      { type: "S", text: "The team and keeping harmony" },
      { type: "C", text: "The process and the details" },
    ],
  },
  {
    id: 20,
    prompt: "At a social event, I am the one who...",
    options: [
      { type: "D", text: "Networks with purpose and leads conversations" },
      { type: "I", text: "Mingles and lights up the room" },
      { type: "S", text: "Has deep talks with a few close people" },
      { type: "C", text: "Observes and engages selectively" },
    ],
  },
  {
    id: 21,
    prompt: "When I set goals, they are...",
    options: [
      { type: "D", text: "Ambitious and competitive" },
      { type: "I", text: "Inspiring and people-focused" },
      { type: "S", text: "Realistic and steady" },
      { type: "C", text: "Detailed and measurable" },
    ],
  },
  {
    id: 22,
    prompt: "I handle conflict by...",
    options: [
      { type: "D", text: "Confronting it head-on" },
      { type: "I", text: "Talking it out and easing tension" },
      { type: "S", text: "Smoothing it over and avoiding drama" },
      { type: "C", text: "Analyzing what went wrong objectively" },
    ],
  },
  {
    id: 23,
    prompt: "People rely on me for...",
    options: [
      { type: "D", text: "Getting things done and making calls" },
      { type: "I", text: "Energy, ideas, and encouragement" },
      { type: "S", text: "Loyalty, patience, and support" },
      { type: "C", text: "Accuracy, expertise, and quality" },
    ],
  },
  {
    id: 24,
    prompt: "My biggest pet peeve is...",
    options: [
      { type: "D", text: "Indecision and wasted time" },
      { type: "I", text: "Being ignored or bored" },
      { type: "S", text: "Pushiness and instability" },
      { type: "C", text: "Carelessness and inaccuracy" },
    ],
  },
  {
    id: 25,
    prompt: "When I succeed, I credit...",
    options: [
      { type: "D", text: "My drive and determination" },
      { type: "I", text: "My relationships and enthusiasm" },
      { type: "S", text: "My consistency and teamwork" },
      { type: "C", text: "My preparation and attention to detail" },
    ],
  },
  {
    id: 26,
    prompt: "I prefer tasks that are...",
    options: [
      { type: "D", text: "Challenging with clear stakes" },
      { type: "I", text: "Creative and involve people" },
      { type: "S", text: "Steady with a predictable rhythm" },
      { type: "C", text: "Detailed and require precision" },
    ],
  },
  {
    id: 27,
    prompt: "My pace at work tends to be...",
    options: [
      { type: "D", text: "Fast and urgent" },
      { type: "I", text: "Lively and spontaneous" },
      { type: "S", text: "Steady and consistent" },
      { type: "C", text: "Measured and careful" },
    ],
  },
  {
    id: 28,
    prompt: "When leading others, I emphasize...",
    options: [
      { type: "D", text: "Results and accountability" },
      { type: "I", text: "Vision and motivation" },
      { type: "S", text: "Support and cooperation" },
      { type: "C", text: "Standards and structure" },
    ],
  },
  {
    id: 29,
    prompt: "I make an impression as someone who is...",
    options: [
      { type: "D", text: "Strong-willed and confident" },
      { type: "I", text: "Friendly and charismatic" },
      { type: "S", text: "Genuine and easygoing" },
      { type: "C", text: "Competent and thorough" },
    ],
  },
  {
    id: 30,
    prompt: "At my core, I value...",
    options: [
      { type: "D", text: "Winning and independence" },
      { type: "I", text: "Connection and fun" },
      { type: "S", text: "Trust and stability" },
      { type: "C", text: "Truth and excellence" },
    ],
  },
];

export interface Scores {
  D: number;
  I: number;
  S: number;
  C: number;
}

/** answers: map of questionId -> selected DiscType */
export function computeScores(answers: Record<number, DiscType>): Scores {
  const scores: Scores = { D: 0, I: 0, S: 0, C: 0 };
  for (const type of Object.values(answers)) {
    scores[type] += 1;
  }
  return scores;
}

export function dominantType(scores: Scores): DiscType {
  const order: DiscType[] = ["D", "I", "S", "C"];
  return order.reduce((best, t) => (scores[t] > scores[best] ? t : best), order[0]);
}
