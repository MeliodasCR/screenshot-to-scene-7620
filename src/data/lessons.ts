export type Lesson = {
  word: string; uz: string; explanation: string; use: string;
  examples: { q: string; a: string }[];
  dialogue: { speaker: string; line: string }[];
  mistake: { wrong: string; right: string; note: string };
  note?: { title: string; body: string };
};

export const lessons: Lesson[] = [
  {
    word: "What", uz: "Nima? Qanday?",
    explanation: "We use WHAT to ask about things, information, activities and descriptions.",
    use: "Use it when you want to know the name of a thing, an action or some information.",
    examples: [
      { q: "What is your favourite food?", a: "Pizza." },
      { q: "What do you do after school?", a: "I do my homework." },
      { q: "What colour is your bag?", a: "It is black." },
    ],
    dialogue: [
      { speaker: "Anna", line: "What are you reading?" },
      { speaker: "Ben", line: "A book about animals." },
      { speaker: "Anna", line: "What is your favourite animal?" },
      { speaker: "Ben", line: "The lion!" },
    ],
    mistake: { wrong: "What you want?", right: "What do you want?", note: "Don't forget the helping verb do/does." },
  },
  {
    word: "Where", uz: "Qayerda? Qayerga?",
    explanation: "We use WHERE to ask about places and locations.",
    use: "Use it when the answer is a place: a city, a room, a shop, a country.",
    examples: [
      { q: "Where do you live?", a: "I live in Andijan." },
      { q: "Where is your school?", a: "It is near my house." },
      { q: "Where are you going?", a: "I am going to the park." },
    ],
    dialogue: [
      { speaker: "Lola", line: "Where are my keys?" },
      { speaker: "Mum", line: "They are on the table." },
      { speaker: "Lola", line: "Thanks! Where is my phone?" },
      { speaker: "Mum", line: "It is in your bag." },
    ],
    mistake: { wrong: "Where you are from?", right: "Where are you from?", note: "Put the verb be before the subject." },
  },
  {
    word: "When", uz: "Qachon?",
    explanation: "We use WHEN to ask about time, dates and events.",
    use: "Use it when the answer is a time: a day, a month, a year or o'clock.",
    examples: [
      { q: "When is your birthday?", a: "It is in August." },
      { q: "When do you wake up?", a: "At 7 o'clock." },
      { q: "When does the lesson start?", a: "At 9 AM." },
    ],
    dialogue: [
      { speaker: "Tom", line: "When is the football match?" },
      { speaker: "Sam", line: "On Saturday." },
      { speaker: "Tom", line: "When does it start?" },
      { speaker: "Sam", line: "At 4 o'clock." },
    ],
    mistake: { wrong: "When starts the film?", right: "When does the film start?", note: "Use does + base verb in the Present Simple." },
  },
  {
    word: "Why", uz: "Nega? Nima uchun?",
    explanation: "We use WHY to ask about reasons.",
    use: "Answers to WHY questions often start with \"Because\".",
    examples: [
      { q: "Why are you happy?", a: "Because it is my birthday." },
      { q: "Why do you study English?", a: "Because I like it." },
      { q: "Why are you late?", a: "Because the bus was late." },
    ],
    dialogue: [
      { speaker: "Teacher", line: "Why are you tired today?" },
      { speaker: "Aziz", line: "Because I went to bed late." },
      { speaker: "Teacher", line: "Why did you go to bed late?" },
      { speaker: "Aziz", line: "Because I watched a film." },
    ],
    mistake: { wrong: "Why you are sad?", right: "Why are you sad?", note: "Verb first, then the subject." },
  },
  {
    word: "Who", uz: "Kim?",
    explanation: "We use WHO to ask about people.",
    use: "Use it when the answer is a person or a name.",
    examples: [
      { q: "Who is your English teacher?", a: "Mr. Ali." },
      { q: "Who is your best friend?", a: "My best friend is Tom." },
      { q: "Who is that girl?", a: "She is my sister." },
    ],
    dialogue: [
      { speaker: "Kate", line: "Who is that man?" },
      { speaker: "Mia", line: "He is my uncle." },
      { speaker: "Kate", line: "Who is the boy next to him?" },
      { speaker: "Mia", line: "That's my cousin, Leo." },
    ],
    mistake: { wrong: "Who is this pen?", right: "Whose pen is this?", note: "WHO asks about a person; for ownership use WHOSE." },
  },
  {
    word: "Whose", uz: "Kimning? Kimniki?",
    explanation: "We use WHOSE to ask about ownership — who something belongs to.",
    use: "Answers often use mine, yours, his, hers or a name + 's.",
    examples: [
      { q: "Whose pencil is this?", a: "It is mine." },
      { q: "Whose phone is that?", a: "It is my brother's." },
      { q: "Whose bag is this?", a: "It is Sarah's." },
    ],
    dialogue: [
      { speaker: "Teacher", line: "Whose notebook is this?" },
      { speaker: "Nodir", line: "It's mine. Thank you!" },
      { speaker: "Teacher", line: "And whose jacket is on the chair?" },
      { speaker: "Nodir", line: "It's Dilnoza's." },
    ],
    mistake: { wrong: "Who's bag is this?", right: "Whose bag is this?", note: "Who's = who is. Whose = belongs to." },
    note: { title: "WHO vs WHOSE", body: "WHO asks about a person: Who is she? — My sister. WHOSE asks about the owner: Whose car is it? — It's my dad's." },
  },
  {
    word: "Which", uz: "Qaysi? Qaysi biri?",
    explanation: "We use WHICH when someone chooses between specific options.",
    use: "Use it when there is a small, clear group of choices.",
    examples: [
      { q: "Which colour do you prefer, blue or green?", a: "Blue." },
      { q: "Which subject do you like?", a: "Biology." },
      { q: "Which one is your book?", a: "The red one." },
    ],
    dialogue: [
      { speaker: "Seller", line: "Which T-shirt do you want, the white one or the black one?" },
      { speaker: "Customer", line: "The black one, please." },
      { speaker: "Seller", line: "Which size?" },
      { speaker: "Customer", line: "Medium." },
    ],
    mistake: { wrong: "Which is your name?", right: "What is your name?", note: "There are no options here, so use WHAT." },
    note: { title: "WHAT vs WHICH", body: "WHAT is for open questions with many possible answers: What music do you like? WHICH is for a limited choice: Which do you like, rock or pop?" },
  },
  {
    word: "How", uz: "Qanday? Qay tarzda?",
    explanation: "We use HOW to ask about methods, conditions and the way we do something.",
    use: "Use it to ask about feelings, transport, or steps.",
    examples: [
      { q: "How are you?", a: "I am fine." },
      { q: "How do you go to school?", a: "By bus." },
      { q: "How do you make tea?", a: "First, boil some water." },
    ],
    dialogue: [
      { speaker: "Sara", line: "Hi! How are you?" },
      { speaker: "Jamshid", line: "I'm great, thanks. How was your weekend?" },
      { speaker: "Sara", line: "It was nice. How do you get to work?" },
      { speaker: "Jamshid", line: "I usually walk." },
    ],
    mistake: { wrong: "How you go to school?", right: "How do you go to school?", note: "Add do/does before the subject." },
  },
];

export const howExpressions = [
  { phrase: "How many", uz: "Nechta?", explain: "For countable nouns (things you can count).", ex: ["How many brothers do you have?", "How many apples are there?"] },
  { phrase: "How much", uz: "Qancha?", explain: "For uncountable nouns and for prices.", ex: ["How much milk do you need?", "How much is this shirt?"] },
  { phrase: "How often", uz: "Qanchalik tez-tez?", explain: "Asks about frequency — how many times.", ex: ["How often do you go to the gym?", "How often does she call you?"] },
  { phrase: "How long", uz: "Qancha vaqt?", explain: "Asks about the length of time (or length of things).", ex: ["How long is the film?", "How long did you stay in London?"] },
  { phrase: "How far", uz: "Qanchalik uzoq?", explain: "Asks about distance.", ex: ["How far is the airport?", "How far do you walk every day?"] },
  { phrase: "How old", uz: "Necha yoshda?", explain: "Asks about age.", ex: ["How old are you?", "How old is your grandmother?"] },
  { phrase: "How tall", uz: "Bo'yi qancha?", explain: "Asks about height of people or buildings.", ex: ["How tall is your brother?", "How tall is that tower?"] },
  { phrase: "How fast", uz: "Qanchalik tez?", explain: "Asks about speed.", ex: ["How fast can you run?", "How fast does this car go?"] },
  { phrase: "How big", uz: "Qanchalik katta?", explain: "Asks about size.", ex: ["How big is your house?", "How big is the park?"] },
  { phrase: "How deep", uz: "Qanchalik chuqur?", explain: "Asks about depth.", ex: ["How deep is the lake?", "How deep is the swimming pool?"] },
];

export const introExamples = [
  "What is your name?", "Where do you live?", "When is your birthday?", "Why are you learning English?",
  "Who is your best friend?", "Which subject do you like?", "Whose book is this?", "How do you go to school?",
];
