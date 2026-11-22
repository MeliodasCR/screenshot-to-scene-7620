export type QuizQuestion = { prompt: string; options: [string, string, string, string]; correct: number; explanation: string };

export const quiz: QuizQuestion[] = [
  { prompt: "______ is your birthday?", options: ["Where", "When", "Who", "Why"], correct: 1, explanation: "A birthday is a date, so we ask about time with WHEN." },
  { prompt: "______ do you live?", options: ["What", "When", "Where", "Whose"], correct: 2, explanation: "The answer is a place, so we use WHERE." },
  { prompt: "______ is your favourite subject?", options: ["What", "Who", "Where", "How many"], correct: 0, explanation: "We ask about a thing (a subject) with WHAT." },
  { prompt: "______ are you learning English?", options: ["Whose", "Why", "Where", "Which"], correct: 1, explanation: "We ask about a reason with WHY. Answer: Because…" },
  { prompt: "______ is your best friend?", options: ["When", "What", "Who", "How much"], correct: 2, explanation: "A best friend is a person, so we use WHO." },
  { prompt: "______ bag is this?", options: ["Who", "Whose", "Where", "When"], correct: 1, explanation: "We ask about the owner of the bag with WHOSE." },
  { prompt: "______ colour do you prefer, red or blue?", options: ["Which", "Who", "Why", "When"], correct: 0, explanation: "There are two options (red or blue), so we use WHICH." },
  { prompt: "______ do you go to school?", options: ["How", "Whose", "What", "When"], correct: 0, explanation: "We ask about the way (by bus, on foot) with HOW." },
  { prompt: "______ students are there in your class?", options: ["How much", "How many", "How long", "How old"], correct: 1, explanation: "Students are countable, so we use HOW MANY." },
  { prompt: "______ water do you drink every day?", options: ["How many", "How often", "How much", "How far"], correct: 2, explanation: "Water is uncountable, so we use HOW MUCH." },
  { prompt: "______ do you play football?", options: ["How often", "How old", "How tall", "How deep"], correct: 0, explanation: "We ask about frequency (twice a week) with HOW OFTEN." },
  { prompt: "______ does the film last?", options: ["How far", "How long", "How many", "How fast"], correct: 1, explanation: "We ask about length of time with HOW LONG." },
  { prompt: "______ is your brother?", options: ["How much", "How old", "How often", "How far"], correct: 1, explanation: "We ask about age with HOW OLD. Answer: He is 12." },
  { prompt: "______ did you go yesterday?", options: ["Where", "Whose", "How many", "Who"], correct: 0, explanation: "\"Go\" needs a place in the answer, so we use WHERE." },
  { prompt: "______ does this phone cost?", options: ["How long", "How far", "How much", "How tall"], correct: 2, explanation: "We ask about price with HOW MUCH." },
];

export function scoreQuiz(answers: (number | null)[]) {
  const correct = quiz.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0);
  return { correct, incorrect: quiz.length - correct, total: quiz.length, percent: Math.round((correct / quiz.length) * 100) };
}

export function performanceMessage(score: number) {
  if (score >= 13) return "Excellent! You have mastered WH-Questions!";
  if (score >= 10) return "Great job! You understand most WH-Questions.";
  if (score >= 7) return "Good effort! Review a few lessons and try again.";
  return "Keep practising! You can improve with more practice.";
}
