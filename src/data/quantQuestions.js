export const QUANT_QUESTIONS = [
  // 1. Number System
  {
    id: 'ns-1',
    topic: 'Number System',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'Find the unit digit of the product 7^35 × 3^71.',
    options: ['1', '3', '7', '9'],
    correctIndex: 0,
    explanation: 'Powers of 7 repeat unit digits in cycles of 4 (7, 9, 3, 1). Since 35 mod 4 = 3, 7^35 ends in 3. Powers of 3 also cycle every 4 (3, 9, 7, 1). Since 71 mod 4 = 3, 3^71 ends in 7. Multiplying the unit digits: 3 × 7 = 21, so the unit digit is 1.'
  },
  {
    id: 'ns-2',
    topic: 'Number System',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'What is the smallest 4-digit number that is completely divisible by 12, 15, and 18?',
    options: ['1020', '1080', '1140', '1260'],
    correctIndex: 1,
    explanation: 'First find LCM(12, 15, 18) = 180. Dividing the smallest 4-digit number (1000) by 180 gives 5 with a remainder of 100. The next multiple is 6 × 180 = 1080.'
  },
  {
    id: 'ns-3',
    topic: 'Number System',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'A number when divided by 221 leaves a remainder of 64. What remainder will the same number leave when divided by 13?',
    options: ['4', '9', '11', '12'],
    correctIndex: 3,
    explanation: 'Notice that 221 = 13 × 17, so 221 is divisible by 13. Writing N = 221k + 64 = 13(17k) + 13(4) + 12, the remainder upon division by 13 is 12.'
  },
  {
    id: 'ns-4',
    topic: 'Number System',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'How many trailing zeroes are there in 125! (125 factorial)?',
    options: ['25', '30', '31', '32'],
    correctIndex: 2,
    explanation: 'Trailing zeroes equal the highest power of 5 dividing 125!: floor(125/5) + floor(125/25) + floor(125/125) = 25 + 5 + 1 = 31.'
  },
  {
    id: 'ns-5',
    topic: 'Number System',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'What is the total number of positive factors (divisors) of 720?',
    options: ['24', '28', '30', '36'],
    correctIndex: 2,
    explanation: 'Prime factorization: 720 = 2^4 × 3^2 × 5^1. Total positive factors = (4 + 1)(2 + 1)(1 + 1) = 5 × 3 × 2 = 30.'
  },
  {
    id: 'ns-6',
    topic: 'Number System',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Find the remainder when 2^51 is divided by 7.',
    options: ['1', '2', '4', '6'],
    correctIndex: 0,
    explanation: 'Since 2^3 = 8 ≡ 1 (mod 7), rewrite 2^51 = (2^3)^17 ≡ 1^17 = 1 (mod 7). Therefore, the remainder is 1.'
  },

  // 2. Percentage
  {
    id: 'pct-1',
    topic: 'Percentage',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'If 35% of a number is 140, what is 60% of the same number?',
    options: ['210', '220', '240', '280'],
    correctIndex: 2,
    explanation: 'If 35% = 140, then 1% = 140 / 35 = 4, so the number is 400. Thus, 60% of 400 = 0.60 × 400 = 240.'
  },
  {
    id: 'pct-2',
    topic: 'Percentage',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'In an exam, a student scored 32% marks and failed by 16 marks, while another scored 44% and got 20 marks above passing. What are the maximum marks?',
    options: ['250', '300', '350', '400'],
    correctIndex: 1,
    explanation: 'The difference in percentages (44% - 32% = 12%) corresponds to 20 + 16 = 36 marks. Hence 1% = 3 marks, and maximum marks (100%) = 300.'
  },
  {
    id: 'pct-3',
    topic: 'Percentage',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'The price of sugar rises by 25%. By what percentage should a household reduce consumption so that expenditure rises by only 10%?',
    options: ['10%', '12%', '15%', '16%'],
    correctIndex: 1,
    explanation: 'Let original price = 100 and consumption = 100 (expenditure = 10,000). New price = 125 and target expenditure = 11,000. New consumption = 11,000 / 125 = 88, which is a 12% reduction.'
  },
  {
    id: 'pct-4',
    topic: 'Percentage',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'In a two-candidate election, 10% of registered voters did not vote and 10% of cast votes were invalid. The winner secured 54% of valid votes and won by 1,620 votes. Find the total registered voters.',
    options: ['20,000', '22,500', '25,000', '30,000'],
    correctIndex: 2,
    explanation: 'Valid votes = 0.90 × 0.90 × V = 0.81V. Winner margin = (54% - 46%) = 8% of valid votes = 0.08 × 0.81V = 0.0648V = 1,620. Solving gives V = 25,000.'
  },
  {
    id: 'pct-5',
    topic: 'Percentage',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'A town’s population grows by 10% in year 1, drops by 20% in year 2, and grows by 25% in year 3. If the population after 3 years is 22,000, what was the initial population?',
    options: ['18,000', '19,500', '20,000', '21,000'],
    correctIndex: 2,
    explanation: 'Net multiplier = 1.10 × 0.80 × 1.25 = 1.10. Initial population = 22,000 / 1.10 = 20,000.'
  },
  {
    id: 'pct-6',
    topic: 'Percentage',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Fresh fruit contains 72% water while dry fruit contains 20% water. How many kilograms of dry fruit can be obtained from 100 kg of fresh fruit?',
    options: ['28 kg', '32 kg', '35 kg', '40 kg'],
    correctIndex: 2,
    explanation: 'Non-water pulp in 100 kg fresh fruit = 28% = 28 kg. In dry fruit, pulp makes up 80%. So 0.80 × DryWeight = 28, giving DryWeight = 35 kg.'
  },

  // 3. Ratio and Proportion
  {
    id: 'rp-1',
    topic: 'Ratio and Proportion',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'If A : B = 3 : 4 and B : C = 6 : 7, what is A : B : C?',
    options: ['9 : 12 : 14', '3 : 6 : 7', '9 : 10 : 14', '6 : 8 : 14'],
    correctIndex: 0,
    explanation: 'Equalize B using LCM(4, 6) = 12. Multiply A:B by 3 to get 9:12, and B:C by 2 to get 12:14. Thus A : B : C = 9 : 12 : 14.'
  },
  {
    id: 'rp-2',
    topic: 'Ratio and Proportion',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'Rs. 1,560 is divided among P, Q, and R in the ratio 2 : 5 : 6. What is Q’s share?',
    options: ['Rs. 480', 'Rs. 540', 'Rs. 600', 'Rs. 720'],
    correctIndex: 2,
    explanation: 'Total parts = 2 + 5 + 6 = 13. Q’s share = (5 / 13) × 1,560 = 5 × 120 = Rs. 600.'
  },
  {
    id: 'rp-3',
    topic: 'Ratio and Proportion',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'A bag contains 50p, 25p, and 10p coins in the ratio 5 : 9 : 4, totaling Rs. 206. How many 25p coins are in the bag?',
    options: ['200', '280', '320', '360'],
    correctIndex: 3,
    explanation: 'Total value = 5k(0.50) + 9k(0.25) + 4k(0.10) = (2.50 + 2.25 + 0.40)k = 5.15k = 206, so k = 40. Number of 25p coins = 9 × 40 = 360.'
  },
  {
    id: 'rp-4',
    topic: 'Ratio and Proportion',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'A 60-litre mixture has milk and water in the ratio 2 : 1. How many litres of water must be added to make the ratio 1 : 2?',
    options: ['30 litres', '40 litres', '50 litres', '60 litres'],
    correctIndex: 3,
    explanation: 'Initially, milk = 40 L and water = 20 L. For a 1 : 2 milk-to-water ratio, water must equal 2 × 40 = 80 L. Water to add = 80 - 20 = 60 litres.'
  },
  {
    id: 'rp-5',
    topic: 'Ratio and Proportion',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'A and B start a business with Rs. 45,000 and Rs. 60,000. After 4 months, A adds Rs. 15,000 while B withdraws Rs. 15,000. What is A’s share from a year-end profit of Rs. 1,05,000?',
    options: ['Rs. 50,000', 'Rs. 52,500', 'Rs. 55,000', 'Rs. 60,000'],
    correctIndex: 2,
    explanation: 'Investment-months (in thousands): A = 45×4 + 60×8 = 660; B = 60×4 + 45×8 = 600. Ratio A:B = 11:10. A’s share = (11/21) × 1,05,000 = Rs. 55,000.'
  },
  {
    id: 'rp-6',
    topic: 'Ratio and Proportion',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Monthly incomes of P and Q are in the ratio 5 : 4 and their expenditures are in the ratio 3 : 2. If each saves Rs. 6,000 per month, what is P’s monthly income?',
    options: ['Rs. 12,000', 'Rs. 15,000', 'Rs. 18,000', 'Rs. 20,000'],
    correctIndex: 1,
    explanation: 'Since both income and expenditure ratios differ by 2 units (5-3 = 2 and 4-2 = 2), 2 units = Rs. 6,000, so 1 unit = Rs. 3,000. P’s income = 5 × 3,000 = Rs. 15,000.'
  },

  // 4. Average
  {
    id: 'avg-1',
    topic: 'Average',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'The average of 5 consecutive odd numbers is 27. What is the largest of these numbers?',
    options: ['29', '31', '33', '35'],
    correctIndex: 1,
    explanation: 'For an odd count of consecutive odd numbers, the middle number equals the average (27). The numbers are 23, 25, 27, 29, 31, so the largest is 31.'
  },
  {
    id: 'avg-2',
    topic: 'Average',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'The average weight of 24 students is 45 kg. When the teacher’s weight is included, the average increases by 1.5 kg. What is the teacher’s weight?',
    options: ['78.5 kg', '80 kg', '82.5 kg', '84 kg'],
    correctIndex: 2,
    explanation: 'New average = 46.5 kg. The teacher contributes 46.5 kg plus 1.5 kg for each of the 24 students: 46.5 + (24 × 1.5) = 46.5 + 36 = 82.5 kg.'
  },
  {
    id: 'avg-3',
    topic: 'Average',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'A batter has an average of 42 runs after 15 innings. How many runs must he score in his 16th innings to raise his average to 45?',
    options: ['85', '88', '90', '96'],
    correctIndex: 2,
    explanation: 'Total runs needed for 16 innings = 16 × 45 = 720. Current total = 15 × 42 = 630. Runs needed in 16th innings = 720 - 630 = 90.'
  },
  {
    id: 'avg-4',
    topic: 'Average',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'Four years ago, the average age of a 5-member family was 24 years. A baby was born in between, and today the average age of the 6-member family is still 24 years. How old is the baby today?',
    options: ['2 years', '3 years', '4 years', '5 years'],
    correctIndex: 2,
    explanation: 'Sum of the 5 members 4 years ago = 5 × 24 = 120. Today those 5 total 120 + (5 × 4) = 140. Today all 6 total 6 × 24 = 144. Baby’s age = 144 - 140 = 4 years.'
  },
  {
    id: 'avg-5',
    topic: 'Average',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'The average score of 40 students was recorded as 68. Later it was found that scores of 54 and 66 were misread as 45 and 87. Find the correct average.',
    options: ['67.3', '67.7', '68.3', '68.7'],
    correctIndex: 1,
    explanation: 'True sum minus recorded sum = (54 + 66) - (45 + 87) = 120 - 132 = -12. Change in average = -12 / 40 = -0.3. Correct average = 68 - 0.3 = 67.7.'
  },
  {
    id: 'avg-6',
    topic: 'Average',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Across 120 employees, the average salary is Rs. 40,000. Managers average Rs. 75,000 and associates average Rs. 35,000. How many managers work at the company?',
    options: ['12', '15', '18', '20'],
    correctIndex: 1,
    explanation: 'Using alligation: (40,000 - 35,000) : (75,000 - 40,000) = 5,000 : 35,000 = 1 : 7 (Managers : Associates). Managers = (1 / 8) × 120 = 15.'
  },

  // 5. Profit and Loss
  {
    id: 'pl-1',
    topic: 'Profit and Loss',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'A laptop is bought for Rs. 32,000 and sold for Rs. 36,800. What is the profit percentage?',
    options: ['12%', '14%', '15%', '18%'],
    correctIndex: 2,
    explanation: 'Profit = 36,800 - 32,000 = Rs. 4,800. Profit % = (4,800 / 32,000) × 100 = 15%.'
  },
  {
    id: 'pl-2',
    topic: 'Profit and Loss',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'Selling an article for Rs. 720 causes a 10% loss. At what price should it be sold to earn a 20% profit?',
    options: ['Rs. 880', 'Rs. 920', 'Rs. 960', 'Rs. 1,000'],
    correctIndex: 2,
    explanation: '90% of CP = 720, so CP = 800. To gain 20%, selling price = 1.20 × 800 = Rs. 960.'
  },
  {
    id: 'pl-3',
    topic: 'Profit and Loss',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'If the cost price of 18 pens is equal to the selling price of 15 pens, what is the profit percentage?',
    options: ['16.67%', '18%', '20%', '25%'],
    correctIndex: 2,
    explanation: '18 × CP = 15 × SP implies SP / CP = 18 / 15 = 6 / 5. Gain = 1/5 = 20%.'
  },
  {
    id: 'pl-4',
    topic: 'Profit and Loss',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'Two items are sold for Rs. 1,980 each—one at a 10% profit and the other at a 10% loss. What is the net result?',
    options: ['No profit, no loss', '1% profit', '1% loss', '2% loss'],
    correctIndex: 2,
    explanation: 'When two items share the same selling price with equal profit% and loss% (x%), there is always a net loss of (x^2 / 100)% = (100 / 100)% = 1% loss.'
  },
  {
    id: 'pl-5',
    topic: 'Profit and Loss',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'A trader marks goods 40% above cost price, gives a 20% discount, and uses an 800 g weight instead of 1 kg. What is his actual profit percentage?',
    options: ['25%', '32%', '35%', '40%'],
    correctIndex: 3,
    explanation: 'Let CP of 1000 g = 100. Marked price = 140; after 20% discount, SP = 112. Because he gives only 800 g, his true CP = 80. Profit = (112 - 80) / 80 = 32 / 80 = 40%.'
  },
  {
    id: 'pl-6',
    topic: 'Profit and Loss',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'After giving two successive discounts of 20% and 10% on the marked price of a jacket, a seller still makes 20% profit. If the cost price is Rs. 1,800, find the marked price.',
    options: ['Rs. 2,700', 'Rs. 2,880', 'Rs. 3,000', 'Rs. 3,200'],
    correctIndex: 2,
    explanation: 'SP = 1,800 × 1.20 = Rs. 2,160. Effective multiplier after 20% and 10% discounts = 0.80 × 0.90 = 0.72. Thus MP = 2,160 / 0.72 = Rs. 3,000.'
  },

  // 6. Simple and Compound Interest
  {
    id: 'sci-1',
    topic: 'Simple and Compound Interest',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'Find the simple interest on Rs. 8,000 at 7.5% per annum for 4 years.',
    options: ['Rs. 2,000', 'Rs. 2,200', 'Rs. 2,400', 'Rs. 2,600'],
    correctIndex: 2,
    explanation: 'SI = (P × R × T) / 100 = (8,000 × 7.5 × 4) / 100 = 80 × 30 = Rs. 2,400.'
  },
  {
    id: 'sci-2',
    topic: 'Simple and Compound Interest',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'At what annual rate of simple interest will a sum of money double itself in 8 years?',
    options: ['10%', '12%', '12.5%', '15%'],
    correctIndex: 2,
    explanation: 'To double, interest must equal 100% of principal. Rate = 100% / 8 = 12.5% per annum.'
  },
  {
    id: 'sci-3',
    topic: 'Simple and Compound Interest',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'Calculate the compound interest on Rs. 10,000 for 2 years at 10% per annum, compounded annually.',
    options: ['Rs. 2,000', 'Rs. 2,100', 'Rs. 2,200', 'Rs. 2,210'],
    correctIndex: 1,
    explanation: 'Amount = 10,000 × (1.10)^2 = Rs. 12,100. Compound interest = 12,100 - 10,000 = Rs. 2,100.'
  },
  {
    id: 'sci-4',
    topic: 'Simple and Compound Interest',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'The difference between CI and SI on a sum for 2 years at 8% per annum is Rs. 64. Find the principal amount.',
    options: ['Rs. 8,000', 'Rs. 10,000', 'Rs. 12,000', 'Rs. 12,500'],
    correctIndex: 1,
    explanation: 'For 2 years, CI - SI = P × (R / 100)^2. So P × (8/100)^2 = 64 => P × 0.0064 = 64 => P = Rs. 10,000.'
  },
  {
    id: 'sci-5',
    topic: 'Simple and Compound Interest',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'A sum at compound interest amounts to Rs. 6,720 in 2 years and Rs. 7,392 in 3 years. Find the annual rate of interest.',
    options: ['8%', '9%', '10%', '12%'],
    correctIndex: 2,
    explanation: 'Interest earned in the 3rd year = 7,392 - 6,720 = Rs. 672 on Rs. 6,720. Rate = (672 / 6,720) × 100 = 10%.'
  },
  {
    id: 'sci-6',
    topic: 'Simple and Compound Interest',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Find the compound interest on Rs. 16,000 for 1.5 years at 10% per annum, compounded half-yearly.',
    options: ['Rs. 2,400', 'Rs. 2,482', 'Rs. 2,522', 'Rs. 2,610'],
    correctIndex: 2,
    explanation: 'Half-yearly rate = 5%, number of periods = 3. Amount = 16,000 × (21/20)^3 = 16,000 × 9261/8000 = Rs. 18,522. CI = 18,522 - 16,000 = Rs. 2,522.'
  },

  // 7. Time and Work
  {
    id: 'tw-1',
    topic: 'Time and Work',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'A can finish a task in 12 days and B can finish it in 24 days. Working together, how many days will they take?',
    options: ['6 days', '8 days', '9 days', '10 days'],
    correctIndex: 1,
    explanation: 'Combined daily rate = 1/12 + 1/24 = 3/24 = 1/8 of the task per day. Thus they finish in 8 days.'
  },
  {
    id: 'tw-2',
    topic: 'Time and Work',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'If 15 workers can build a wall in 12 days, how many days will 20 workers take to build the same wall?',
    options: ['8 days', '9 days', '10 days', '16 days'],
    correctIndex: 1,
    explanation: 'Total man-days = 15 × 12 = 180. With 20 workers, days required = 180 / 20 = 9 days.'
  },
  {
    id: 'tw-3',
    topic: 'Time and Work',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'A and B complete a job in 10 days, B and C in 15 days, and C and A in 12 days. In how many days can A, B, and C complete it together?',
    options: ['6 days', '7.5 days', '8 days', '10 days'],
    correctIndex: 2,
    explanation: 'Adding rates: 2(A + B + C) = 1/10 + 1/15 + 1/12 = (6 + 4 + 5)/60 = 15/60 = 1/4. So A + B + C = 1/8, taking 8 days.'
  },
  {
    id: 'tw-4',
    topic: 'Time and Work',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'Pipe P fills a tank in 15 hours, Pipe Q fills it in 20 hours, and Pipe R empties it in 30 hours. If all three are opened together, when will the tank be full?',
    options: ['10 hours', '12 hours', '14 hours', '15 hours'],
    correctIndex: 1,
    explanation: 'Net hourly rate = 1/15 + 1/20 - 1/30 = (4 + 3 - 2)/60 = 5/60 = 1/12. So it fills in 12 hours.'
  },
  {
    id: 'tw-5',
    topic: 'Time and Work',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'A can do a job in 18 days and B in 24 days. They work together for 6 days, then A leaves. How many more days will B need to complete the remaining work?',
    options: ['8 days', '9 days', '10 days', '12 days'],
    correctIndex: 2,
    explanation: 'In 6 days together, work done = 6 × (1/18 + 1/24) = 6 × 7/72 = 7/12. Remaining work = 5/12. B takes (5/12) × 24 = 10 more days.'
  },
  {
    id: 'tw-6',
    topic: 'Time and Work',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'A is twice as efficient as B. Together they finish a project in 14 days. How many days would A alone take?',
    options: ['18 days', '21 days', '24 days', '28 days'],
    correctIndex: 1,
    explanation: 'Let B’s rate = 1 unit/day and A’s rate = 2 units/day. Combined rate = 3 units/day, so total work = 3 × 14 = 42 units. A alone takes 42 / 2 = 21 days.'
  },

  // 8. Time, Speed and Distance
  {
    id: 'tsd-1',
    topic: 'Time, Speed and Distance',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'A car travels 180 km in 2.5 hours. What is its speed in metres per second (m/s)?',
    options: ['15 m/s', '18 m/s', '20 m/s', '25 m/s'],
    correctIndex: 2,
    explanation: 'Speed in km/h = 180 / 2.5 = 72 km/h. Convert to m/s: 72 × (5 / 18) = 20 m/s.'
  },
  {
    id: 'tsd-2',
    topic: 'Time, Speed and Distance',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'A 240-metre-long train crosses a stationary pole in 12 seconds. Find the speed of the train in km/h.',
    options: ['60 km/h', '64 km/h', '72 km/h', '80 km/h'],
    correctIndex: 2,
    explanation: 'Speed = 240 / 12 = 20 m/s. Converting to km/h: 20 × (18 / 5) = 72 km/h.'
  },
  {
    id: 'tsd-3',
    topic: 'Time, Speed and Distance',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'A cyclist rides from town P to Q at 40 km/h and returns along the same route at 60 km/h. What is the average speed for the entire trip?',
    options: ['46 km/h', '48 km/h', '50 km/h', '52 km/h'],
    correctIndex: 1,
    explanation: 'For equal distances, average speed = 2ab / (a + b) = (2 × 40 × 60) / (40 + 60) = 4,800 / 100 = 48 km/h.'
  },
  {
    id: 'tsd-4',
    topic: 'Time, Speed and Distance',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'Walking at 3/4 of his usual speed, a student reaches college 15 minutes late. What is his usual travel time?',
    options: ['30 minutes', '40 minutes', '45 minutes', '60 minutes'],
    correctIndex: 2,
    explanation: 'At 3/4 speed, time becomes 4/3 of usual time, adding 1/3 of usual time. Since 1/3 of usual time = 15 min, usual time = 45 minutes.'
  },
  {
    id: 'tsd-5',
    topic: 'Time, Speed and Distance',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Two trains of lengths 160 m and 140 m move on parallel tracks in opposite directions at 54 km/h and 36 km/h. How long will they take to cross each other completely?',
    options: ['10 seconds', '12 seconds', '15 seconds', '18 seconds'],
    correctIndex: 1,
    explanation: 'Total distance = 160 + 140 = 300 m. Relative speed = 54 + 36 = 90 km/h = 25 m/s. Time = 300 / 25 = 12 seconds.'
  },
  {
    id: 'tsd-6',
    topic: 'Time, Speed and Distance',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'A boat covers 36 km downstream in 3 hours and returns the same 36 km upstream in 6 hours. Find the speed of the stream.',
    options: ['2 km/h', '2.5 km/h', '3 km/h', '4 km/h'],
    correctIndex: 2,
    explanation: 'Downstream speed = 36 / 3 = 12 km/h; Upstream speed = 36 / 6 = 6 km/h. Stream speed = (12 - 6) / 2 = 3 km/h.'
  },

  // 9. Permutation and Combination
  {
    id: 'pnc-1',
    topic: 'Permutation and Combination',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'In how many distinct ways can all the letters of the word "SMART" be arranged?',
    options: ['60', '100', '120', '240'],
    correctIndex: 2,
    explanation: 'SMART has 5 distinct letters. The number of permutations is 5! = 5 × 4 × 3 × 2 × 1 = 120.'
  },
  {
    id: 'pnc-2',
    topic: 'Permutation and Combination',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'From 6 boys and 4 girls, a committee of 2 boys and 1 girl is to be selected. How many different committees are possible?',
    options: ['45', '60', '72', '90'],
    correctIndex: 1,
    explanation: 'Number of ways = C(6, 2) × C(4, 1) = 15 × 4 = 60.'
  },
  {
    id: 'pnc-3',
    topic: 'Permutation and Combination',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'How many 4-digit numbers divisible by 5 can be formed using the digits 1, 2, 3, 4, 5 without repetition?',
    options: ['12', '24', '48', '60'],
    correctIndex: 1,
    explanation: 'To be divisible by 5, the units digit must be 5 (1 choice). The remaining 3 places can be filled from {1, 2, 3, 4} in 4 × 3 × 2 = 24 ways.'
  },
  {
    id: 'pnc-4',
    topic: 'Permutation and Combination',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'In how many distinct ways can the letters of the word "APPLE" be arranged?',
    options: ['30', '60', '90', '120'],
    correctIndex: 1,
    explanation: 'APPLE has 5 letters where P repeats twice. Total unique arrangements = 5! / 2! = 120 / 2 = 60.'
  },
  {
    id: 'pnc-5',
    topic: 'Permutation and Combination',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'In how many ways can 6 people sit around a circular table if two specific people must always sit next to each other?',
    options: ['24', '48', '96', '120'],
    correctIndex: 1,
    explanation: 'Treat the two people as 1 combined unit, giving 5 units in a circle: (5 - 1)! = 24 ways. The two can swap seats in 2! = 2 ways. Total = 24 × 2 = 48.'
  },
  {
    id: 'pnc-6',
    topic: 'Permutation and Combination',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'How many permutations of the word "ORANGE" keep all three vowels together?',
    options: ['72', '120', '144', '216'],
    correctIndex: 2,
    explanation: 'Group the vowels (OAE) as one block alongside R, N, G -> 4 items arranged in 4! = 24 ways. The 3 vowels internally arrange in 3! = 6 ways. Total = 24 × 6 = 144.'
  },

  // 10. Probability
  {
    id: 'prob-1',
    topic: 'Probability',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'Two fair coins are tossed at the same time. What is the probability of getting at least one head?',
    options: ['1/4', '1/2', '2/3', '3/4'],
    correctIndex: 3,
    explanation: 'Sample space = {HH, HT, TH, TT}. Three outcomes contain at least one head, so probability = 3/4.'
  },
  {
    id: 'prob-2',
    topic: 'Probability',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'One card is drawn at random from a standard 52-card deck. What is the probability that it is a face card (Jack, Queen, or King)?',
    options: ['1/13', '3/26', '3/13', '4/13'],
    correctIndex: 2,
    explanation: 'There are 3 face cards in each of the 4 suits = 12 face cards total. Probability = 12 / 52 = 3/13.'
  },
  {
    id: 'prob-3',
    topic: 'Probability',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'Two fair six-sided dice are rolled simultaneously. What is the probability of getting a sum equal to 9?',
    options: ['1/12', '1/9', '1/6', '5/36'],
    correctIndex: 1,
    explanation: 'Favorable pairs summing to 9: (3,6), (4,5), (5,4), (6,3) — 4 outcomes out of 36 total. Probability = 4 / 36 = 1/9.'
  },
  {
    id: 'prob-4',
    topic: 'Probability',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'A bag holds 5 red and 7 blue balls. If 2 balls are drawn randomly without replacement, what is the probability both are red?',
    options: ['5/33', '25/144', '1/6', '7/33'],
    correctIndex: 0,
    explanation: 'Probability = C(5, 2) / C(12, 2) = 10 / 66 = 5/33.'
  },
  {
    id: 'prob-5',
    topic: 'Probability',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Two students A and B independently attempt a puzzle with probabilities 1/3 and 1/4 of solving it. What is the probability that the puzzle gets solved?',
    options: ['5/12', '1/2', '7/12', '2/3'],
    correctIndex: 1,
    explanation: 'P(solved) = 1 - P(neither solves) = 1 - (2/3 × 3/4) = 1 - 1/2 = 1/2.'
  },
  {
    id: 'prob-6',
    topic: 'Probability',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'A box contains 4 white and 6 black balls. Two balls are drawn at random. What is the probability of drawing one white and one black ball?',
    options: ['4/15', '7/15', '8/15', '11/15'],
    correctIndex: 2,
    explanation: 'Favorable ways = 4 × 6 = 24. Total ways = C(10, 2) = 45. Probability = 24 / 45 = 8/15.'
  },

  // 11. Data Interpretation
  {
    id: 'di-1',
    topic: 'Data Interpretation',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'Store X recorded unit sales of: Jan = 120, Feb = 150, Mar = 180, Apr = 150. What is the average monthly sales over these 4 months?',
    options: ['140', '145', '150', '160'],
    correctIndex: 2,
    explanation: 'Total sales = 120 + 150 + 180 + 150 = 600 units. Average = 600 / 4 = 150 units.'
  },
  {
    id: 'di-2',
    topic: 'Data Interpretation',
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    xp: 20,
    question: 'A SaaS startup’s quarterly revenue increased from Rs. 40 lakh in Q1 to Rs. 52 lakh in Q2. What is the percentage growth in revenue?',
    options: ['24%', '25%', '30%', '35%'],
    correctIndex: 2,
    explanation: 'Increase = 52 - 40 = 12 lakh. Growth % = (12 / 40) × 100 = 30%.'
  },
  {
    id: 'di-3',
    topic: 'Data Interpretation',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'In a placement report: CS had 120 offers out of 150 students, while ECE had 80 offers out of 125 students. What is the difference in placement percentages between CS and ECE?',
    options: ['12%', '14%', '16%', '18%'],
    correctIndex: 2,
    explanation: 'CS placement rate = (120 / 150) × 100 = 80%. ECE placement rate = (80 / 125) × 100 = 64%. Difference = 80% - 64% = 16%.'
  },
  {
    id: 'di-4',
    topic: 'Data Interpretation',
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    xp: 35,
    question: 'A monthly budget pie chart of Rs. 72,000 shows: Rent = 120°, Food = 90°, Transport = 45°, and Savings = remaining angle. How much is allocated to Savings?',
    options: ['Rs. 18,000', 'Rs. 20,000', 'Rs. 21,000', 'Rs. 24,000'],
    correctIndex: 2,
    explanation: 'Savings angle = 360° - (120° + 90° + 45°) = 105°. Savings amount = (105 / 360) × 72,000 = 105 × 200 = Rs. 21,000.'
  },
  {
    id: 'di-5',
    topic: 'Data Interpretation',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Factory output across Lines A & B was: 2024 -> (A: 400, B: 500); 2025 -> (A: 520, B: 560). What is the overall percentage growth in total output from 2024 to 2025?',
    options: ['15%', '18%', '20%', '24%'],
    correctIndex: 2,
    explanation: '2024 total = 400 + 500 = 900. 2025 total = 520 + 560 = 1,080. Growth = (180 / 900) × 100 = 20%.'
  },
  {
    id: 'di-6',
    topic: 'Data Interpretation',
    category: 'Quantitative Aptitude',
    difficulty: 'Hard',
    xp: 50,
    question: 'Quarterly department expenses (Rs. thousands): R&D = 240, Marketing = 180, Operations = 300, HR = 80. What is the ratio of (R&D + HR) to (Marketing + Operations)?',
    options: ['1 : 2', '2 : 3', '3 : 4', '4 : 5'],
    correctIndex: 1,
    explanation: 'R&D + HR = 240 + 80 = 320. Marketing + Operations = 180 + 300 = 480. Ratio = 320 : 480 = 2 : 3.'
  }
];
