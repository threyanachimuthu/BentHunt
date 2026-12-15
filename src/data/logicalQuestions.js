export const LOGICAL_QUESTIONS = [
  // 12. Number Series
  {
    id: 'nser-1',
    topic: 'Number Series',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'Find the missing number in the series: 3, 7, 15, 31, 63, ?',
    options: ['95', '119', '127', '131'],
    correctIndex: 2,
    explanation: 'Each term follows the rule (previous term × 2) + 1: 3×2+1=7, 7×2+1=15, 15×2+1=31, 31×2+1=63, and 63×2+1 = 127.'
  },
  {
    id: 'nser-2',
    topic: 'Number Series',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'What comes next in the sequence: 5, 11, 20, 32, 47, ?',
    options: ['62', '65', '68', '71'],
    correctIndex: 1,
    explanation: 'Consecutive differences increase by 3 each step: +6, +9, +12, +15. The next difference is +18, so 47 + 18 = 65.'
  },
  {
    id: 'nser-3',
    topic: 'Number Series',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'Complete the series: 2, 6, 12, 20, 30, 42, ?',
    options: ['52', '54', '56', '60'],
    correctIndex: 2,
    explanation: 'The terms equal n × (n + 1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42, so the next term is 7×8 = 56.'
  },
  {
    id: 'nser-4',
    topic: 'Number Series',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'Find the next number: 4, 18, 48, 100, 180, ?',
    options: ['256', '284', '294', '312'],
    correctIndex: 2,
    explanation: 'Each term follows n^3 - n^2 starting from n = 2: 2^3-2^2=4, 3^3-3^2=18, 4^3-4^2=48, 5^3-5^2=100, 6^3-6^2=180. Next is 7^3 - 7^2 = 343 - 49 = 294.'
  },
  {
    id: 'nser-5',
    topic: 'Number Series',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'Identify the missing term: 12, 13, 28, 87, 352, ?',
    options: ['1412', '1755', '1765', '1780'],
    correctIndex: 2,
    explanation: 'Pattern is ×1+1, ×2+2, ×3+3, ×4+4, ×5+5: 12×1+1=13, 13×2+2=28, 28×3+3=87, 87×4+4=352, and 352×5+5 = 1765.'
  },
  {
    id: 'nser-6',
    topic: 'Number Series',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'Find the next number in the series: 7, 10, 16, 28, 52, ?',
    options: ['88', '96', '100', '104'],
    correctIndex: 2,
    explanation: 'Differences double at each step: +3, +6, +12, +24. Next difference is +48, giving 52 + 48 = 100.'
  },

  // 13. Coding and Decoding
  {
    id: 'cd-1',
    topic: 'Coding and Decoding',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'In a certain code, TRAIN is written as USBJO. How is BRAIN written in that code?',
    options: ['CSBJO', 'CSBKP', 'CTBJO', 'DSBJO'],
    correctIndex: 0,
    explanation: 'Each letter is shifted forward by +1 in the alphabet: B->C, R->S, A->B, I->J, N->O, producing CSBJO.'
  },
  {
    id: 'cd-2',
    topic: 'Coding and Decoding',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'If CAT = 24 and DOG = 26, what is the code for FOX?',
    options: ['42', '44', '45', '48'],
    correctIndex: 2,
    explanation: 'Values equal the sum of A=1..Z=26 letter positions: C(3)+A(1)+T(20)=24, D(4)+O(15)+G(7)=26. Thus F(6)+O(15)+X(24) = 45.'
  },
  {
    id: 'cd-3',
    topic: 'Coding and Decoding',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'In a code language, HUNT is written as ITOS. How will RANK be written?',
    options: ['SZOJ', 'SZPJ', 'QZOJ', 'SBNJ'],
    correctIndex: 0,
    explanation: 'The pattern alternates +1, -1, +1, -1: R(+1)=S, A(-1)=Z, N(+1)=O, K(-1)=J, resulting in SZOJ.'
  },
  {
    id: 'cd-4',
    topic: 'Coding and Decoding',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'If SMART is coded as USBNT, how is PULSE coded in the same language?',
    options: ['FTMVQ', 'QVMTF', 'FTMUP', 'ESMUP'],
    correctIndex: 0,
    explanation: 'Reverse the word first (SMART -> TRAMS), then shift every letter by +1 (TRAMS -> USBNT). Reversing PULSE gives ESLUP; shifting +1 yields FTMVQ.'
  },
  {
    id: 'cd-5',
    topic: 'Coding and Decoding',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'In a cipher, CODE is written as 24-12-23-22. How is BYTE written in that cipher?',
    options: ['25-2-7-22', '2-25-20-5', '24-2-7-22', '25-3-8-22'],
    correctIndex: 0,
    explanation: 'Each letter is mapped to its reverse alphabetical rank (27 - position): B(2)->25, Y(25)->2, T(20)->7, E(5)->22, giving 25-2-7-22.'
  },
  {
    id: 'cd-6',
    topic: 'Coding and Decoding',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'In a certain language, "ti na ko" means "study hard daily", "ko pa re" means "daily quiz score", and "re ma ti" means "score high study". Which word means "hard"?',
    options: ['ti', 'na', 'ko', 're'],
    correctIndex: 1,
    explanation: 'Comparing statements 1 and 2, "ko" = "daily". Comparing 1 and 3, "ti" = "study". Therefore, in "ti na ko" = "study hard daily", "na" means "hard".'
  },

  // 14. Blood Relations
  {
    id: 'br-1',
    topic: 'Blood Relations',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'Pointing to a man, Priya says, "His mother is the only daughter of my mother." How is Priya related to the man?',
    options: ['Sister', 'Aunt', 'Mother', 'Grandmother'],
    correctIndex: 2,
    explanation: 'The "only daughter of Priya’s mother" is Priya herself. Since that person is the man’s mother, Priya is his mother.'
  },
  {
    id: 'br-2',
    topic: 'Blood Relations',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'A is the brother of B. C is the father of A. D is the sister of C. How is D related to B?',
    options: ['Mother', 'Aunt', 'Sister', 'Cousin'],
    correctIndex: 1,
    explanation: 'C is the father of both A and B. Since D is C’s sister, D is B’s paternal aunt.'
  },
  {
    id: 'br-3',
    topic: 'Blood Relations',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'P is the father of Q. R is the mother of P. S is the brother of R. How is S related to P?',
    options: ['Grandfather', 'Maternal Uncle', 'Brother', 'Nephew'],
    correctIndex: 1,
    explanation: 'R is P’s mother, and S is R’s brother. The brother of one’s mother is a maternal uncle.'
  },
  {
    id: 'br-4',
    topic: 'Blood Relations',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'If X + Y means X is the father of Y, X - Y means X is the sister of Y, and X * Y means X is the brother of Y, how is M related to P in "M * N + P"?',
    options: ['Father', 'Grandfather', 'Uncle', 'Brother'],
    correctIndex: 2,
    explanation: 'M * N means M is the brother of N, and N + P means N is the father of P. Hence M is P’s paternal uncle.'
  },
  {
    id: 'br-5',
    topic: 'Blood Relations',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'A family of six (A, B, C, D, E, F) has two married couples. D is the grandmother of A and mother of B. C is the wife of B and mother of F. F is the granddaughter of E. How is C related to A?',
    options: ['Aunt', 'Mother', 'Sister', 'Grandmother'],
    correctIndex: 1,
    explanation: 'D and E form the elder married couple (grandparents), while B and C form the younger married couple. Since D is A’s grandmother and only B-C are parents in that generation, A and F are children of B and C. Thus C is A’s mother.'
  },
  {
    id: 'br-6',
    topic: 'Blood Relations',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'Introducing a man, Neha said, "His wife is the only daughter of my father." How is the man related to Neha?',
    options: ['Brother', 'Father', 'Husband', 'Cousin'],
    correctIndex: 2,
    explanation: 'The "only daughter of Neha’s father" is Neha herself. Since Neha is the man’s wife, the man is Neha’s husband.'
  },

  // 15. Direction Sense
  {
    id: 'ds-1',
    topic: 'Direction Sense',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'Arjun walks 10 m North, turns right and walks 15 m, then turns right again and walks 10 m. How far and in which direction is he from his starting point?',
    options: ['15 m West', '15 m East', '10 m North', '25 m East'],
    correctIndex: 1,
    explanation: 'Walking 10 m North and later 10 m South cancels vertical displacement, leaving him 15 m East of the start.'
  },
  {
    id: 'ds-2',
    topic: 'Direction Sense',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'A student is facing South. He turns 90° clockwise and then 180° anticlockwise. Which direction is he facing now?',
    options: ['North', 'South', 'East', 'West'],
    correctIndex: 2,
    explanation: 'Facing South, turning 90° clockwise points him West. Turning 180° anticlockwise from West reverses his direction to East.'
  },
  {
    id: 'ds-3',
    topic: 'Direction Sense',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'Kavya walks 8 km West, turns left and walks 6 km. What is the shortest straight-line distance from her starting point?',
    options: ['10 km', '12 km', '14 km', '8 km'],
    correctIndex: 0,
    explanation: 'Turning left from West heads South. By the Pythagorean theorem, shortest distance = sqrt(8^2 + 6^2) = sqrt(64 + 36) = 10 km.'
  },
  {
    id: 'ds-4',
    topic: 'Direction Sense',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'One morning after sunrise, Vikram and Kabir stood facing each other. If Kabir’s shadow fell directly to his own left, which direction was Vikram facing?',
    options: ['North', 'South', 'East', 'West'],
    correctIndex: 1,
    explanation: 'Morning sunlight comes from the East, casting shadows to the West. Since Kabir’s left is West, Kabir faces North. Facing Kabir, Vikram must be facing South.'
  },
  {
    id: 'ds-5',
    topic: 'Direction Sense',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'From point O, Maya walks 12 m East, turns left and walks 5 m, turns left and walks 24 m, and turns left again to walk 10 m to reach P. What is the straight-line distance OP?',
    options: ['11 m', '13 m', '15 m', '17 m'],
    correctIndex: 1,
    explanation: 'Net horizontal displacement = 12 East - 24 West = 12 m West. Net vertical displacement = 5 North - 10 South = 5 m South. Distance = sqrt(12^2 + 5^2) = 13 m.'
  },
  {
    id: 'ds-6',
    topic: 'Direction Sense',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'If South-East becomes North and North-East becomes West, what will West become?',
    options: ['North-East', 'South-East', 'South-West', 'North-West'],
    correctIndex: 1,
    explanation: 'Each direction rotates 135° anticlockwise (South-East -> North, North-East -> West). Rotating West by 135° anticlockwise yields South-East.'
  },

  // 16. Analogy
  {
    id: 'ana-1',
    topic: 'Analogy',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'Doctor : Hospital :: Chef : ?',
    options: ['Menu', 'Kitchen', 'Recipe', 'Waiter'],
    correctIndex: 1,
    explanation: 'A doctor works in a hospital; similarly, a chef works in a kitchen.'
  },
  {
    id: 'ana-2',
    topic: 'Analogy',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: '8 : 64 :: 11 : ?',
    options: ['110', '121', '132', '144'],
    correctIndex: 1,
    explanation: 'The second number is the square of the first: 8^2 = 64, so 11^2 = 121.'
  },
  {
    id: 'ana-3',
    topic: 'Analogy',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'ACE : FHJ :: KMO : ?',
    options: ['OQS', 'PRT', 'QSU', 'PRU'],
    correctIndex: 1,
    explanation: 'Each letter advances by +5 positions: A->F, C->H, E->J. Applying +5 to KMO gives P, R, T (PRT).'
  },
  {
    id: 'ana-4',
    topic: 'Analogy',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: '5 : 130 :: 7 : ?',
    options: ['343', '348', '350', '357'],
    correctIndex: 2,
    explanation: 'The relationship is n : n^3 + n. For 5: 5^3 + 5 = 130. For 7: 7^3 + 7 = 343 + 7 = 350.'
  },
  {
    id: 'ana-5',
    topic: 'Analogy',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'Thermometer : Temperature :: Anemometer : ?',
    options: ['Humidity', 'Atmospheric Pressure', 'Wind Speed', 'Rainfall'],
    correctIndex: 2,
    explanation: 'A thermometer measures temperature, while an anemometer is the instrument used to measure wind speed.'
  },
  {
    id: 'ana-6',
    topic: 'Analogy',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: '14 : 98 :: 18 : ?',
    options: ['144', '156', '162', '180'],
    correctIndex: 2,
    explanation: 'The rule is n : n × (n / 2). For 14: 14 × 7 = 98. For 18: 18 × 9 = 162.'
  },

  // 17. Syllogisms
  {
    id: 'syl-1',
    topic: 'Syllogisms',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'Statements: All laptops are devices. All devices are electronic.\nConclusions: (I) All laptops are electronic. (II) Some electronic items are laptops.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows'
    ],
    correctIndex: 2,
    explanation: 'Laptops are a subset of devices, which are a subset of electronic items. Thus all laptops are electronic (I) and some electronic items are laptops (II).'
  },
  {
    id: 'syl-2',
    topic: 'Syllogisms',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'Statements: Some pens are books. All books are papers.\nConclusions: (I) Some pens are papers. (II) All papers are books.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows'
    ],
    correctIndex: 0,
    explanation: 'The pens that are books must also be papers, so Conclusion I follows. All books being papers does not imply all papers are books, so II does not follow.'
  },
  {
    id: 'syl-3',
    topic: 'Syllogisms',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'Statements: No cat is a dog. All dogs are animals.\nConclusions: (I) No cat is an animal. (II) Some animals are not cats.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows'
    ],
    correctIndex: 1,
    explanation: 'Because all dogs are animals and no dog is a cat, those animals that are dogs are definitely not cats (II follows). Cats could still be other animals, so I does not follow.'
  },
  {
    id: 'syl-4',
    topic: 'Syllogisms',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'Statements: Some coders are gamers. No gamer is lazy.\nConclusions: (I) Some coders are not lazy. (II) No coder is lazy.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows'
    ],
    correctIndex: 0,
    explanation: 'The coders who are gamers cannot be lazy, guaranteeing Conclusion I. Coders who are not gamers might be lazy, so II does not follow.'
  },
  {
    id: 'syl-5',
    topic: 'Syllogisms',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'Statements: Some apples are mangoes. No mango is a grape.\nConclusions: (I) All apples being grapes is a possibility. (II) Some apples are not grapes.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Either I or II follows',
      'Neither I nor II follows'
    ],
    correctIndex: 1,
    explanation: 'The portion of apples that are mangoes can never be grapes. Therefore all apples can never be grapes (I is false), and some apples are definitely not grapes (II follows).'
  },
  {
    id: 'syl-6',
    topic: 'Syllogisms',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'Statements: All rivers are lakes. Some lakes are oceans.\nConclusions: (I) Some rivers are oceans. (II) No river is an ocean.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Either I or II follows',
      'Both I and II follow'
    ],
    correctIndex: 2,
    explanation: 'Rivers may or may not overlap with the ocean portion of lakes. Since I ("Some") and II ("No") form a complementary pair, either I or II must follow.'
  },

  // 18. Seating Arrangement
  {
    id: 'sa-1',
    topic: 'Seating Arrangement',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'Five friends A, B, C, D, and E sit in a row facing North. C sits in the exact middle. A and E sit at the two extreme ends. B sits immediately to the left of C. Who sits immediately to the right of C?',
    options: ['A', 'B', 'D', 'E'],
    correctIndex: 2,
    explanation: 'In a 5-seat row, C is at seat 3 and B is at seat 2. A and E occupy seats 1 and 5, leaving seat 4 (immediately right of C) for D.'
  },
  {
    id: 'sa-2',
    topic: 'Seating Arrangement',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    xp: 20,
    question: 'Four students P, Q, R, and S sit around a circular table facing the center. P sits opposite R, and Q sits immediately to the right of P. Who sits immediately to the left of P?',
    options: ['Q', 'R', 'S', 'Cannot be determined'],
    correctIndex: 2,
    explanation: 'With 4 seats, P and R are opposite, Q occupies the seat to P’s right, leaving only S for the seat immediately to P’s left.'
  },
  {
    id: 'sa-3',
    topic: 'Seating Arrangement',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'Six colleagues (A, B, C, D, E, F) sit in a row facing North. F is second from the right end. B is third to the left of F. A sits immediately to the left of B. How many people sit to the left of A?',
    options: ['0', '1', '2', '3'],
    correctIndex: 0,
    explanation: 'Numbering seats 1 to 6 left-to-right: F is at 5 (second from right). Three places left of 5 is seat 2 (B). Immediately left of B is seat 1 (A). Thus 0 people sit to the left of A.'
  },
  {
    id: 'sa-4',
    topic: 'Seating Arrangement',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    xp: 35,
    question: 'Six friends (P, Q, R, S, T, U) sit around a circular table facing the center. P is opposite S. Q sits immediately right of P, while T sits immediately left of S. U sits opposite Q. Who sits immediately to the left of P?',
    options: ['Q', 'R', 'T', 'U'],
    correctIndex: 1,
    explanation: 'Ordering seats 1–6 counter-clockwise (facing center, +1 is right): P=1, Q=2, T=3 (left of S=4), U=5 (opposite Q). The remaining seat 6 (immediately left of P) belongs to R.'
  },
  {
    id: 'sa-5',
    topic: 'Seating Arrangement',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'Seven runners (A–G) sit in a row facing North. D sits in the exact center. A is at the left end and G is at the right end. E sits two places to the right of D. C sits immediately left of D, and B sits between A and C. Who sits between D and E?',
    options: ['B', 'C', 'F', 'G'],
    correctIndex: 2,
    explanation: 'Positions 1 to 7: A(1), B(2), C(3), D(4), _(5), E(6), G(7). The only remaining runner for seat 5 (between D and E) is F.'
  },
  {
    id: 'sa-6',
    topic: 'Seating Arrangement',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    xp: 50,
    question: 'Eight friends (A–H) sit around a circular table facing the center. A is opposite E, and B is second to the right of A. C sits immediately left of E, while D sits immediately right of E. F sits opposite B, and G sits between A and F. Who sits immediately to the right of A?',
    options: ['C', 'D', 'G', 'H'],
    correctIndex: 3,
    explanation: 'Numbering seats 1–8 counter-clockwise (facing center, +1 = right): A=1, B=3, C=4, E=5, D=6, F=7, G=8. The only open seat is 2 (immediately right of A), so H sits there.'
  }
];
