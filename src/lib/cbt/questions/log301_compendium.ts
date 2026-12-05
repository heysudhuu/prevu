import { CbtQuestion } from '../types'

const PASSAGE_8_CUBE_5X5 = `[Directions]
There is a cube whose dimensions are 5 × 5 × 5 cm. Now the cube is cut into small cubes of side 1 cm. All pairs of opposite faces of the big cube are coloured with Red, Black, and Green colours respectively. Answer the questions given below (here n = 5).`

const PASSAGE_9_SYLLOGISMS = `[Directions]
In each question given below, three statements are followed by two conclusions numbered I and II. Take the given statements to be true even if they seem to be at variance with commonly known facts and decide which conclusion logically follows:
(i) Only conclusion I follows.
(ii) Only conclusion II follows.
(iii) Either conclusion I or II follows.
(iv) Neither conclusion I nor II follows.
(v) Both conclusions I and II follow.`

const PASSAGE_11_FRIENDS_PUZZLE = `[Directions]
Study the following information carefully and answer the given questions:
A group of seven friends — P, Q, R, S, T, U, and V — belong to different countries (India, Russia, US, China, Japan, England, and Canada) and work for different companies (Google, Microsoft, Samsung, Apple, Sony, LG, and Reliance), not necessarily in the same order.
• R works for Samsung and neither belongs to Canada nor Japan.
• T belongs to US and works for LG.
• P belongs to England and does not work for Google or Sony.
• The one who belongs to Russia works for Microsoft.
• The one who works for Google belongs to China.
• U works for Sony.
• V works for Apple and belongs to Canada.
• S does not belong to Russia.`

const PASSAGE_12_CUBOID_5X3X3 = `[Directions]
There is a cuboid whose dimensions are 5 × 3 × 3 cm. The two opposite faces of dimensions 5 × 3 cm are coloured Yellow. The other two opposite faces of dimensions 5 × 3 cm are coloured Red. The two opposite faces of dimensions 3 × 3 cm are coloured Green. Now the cuboid is cut into small cubes of side 1 cm.`

const PASSAGE_13_SYMBOL_CODING = `[Directions]
Study the information given below and answer the questions based on it:
In a certain code language:
• 'torn mother null system' is written as '#6R @6M %4N $4L'
• 'negative turn solid mute' is written as '@5D #4E $8E %4N'
• 'sorry main thumb none' is written as '#4N %5B @5Y $4E'
• 'nasty trying mouth sale' is written as '%6G @4E #5H $5Y'`

const PASSAGE_14_INPUT_OUTPUT = `[Directions]
A word and number arrangement machine, when given an input line, rearranges them following a particular rule in each step. The following is an illustration of input and rearrangement:
Input: coverage 39 45 mislead 59 vigorously 23 farmer resonance 54
Step I: 23 coverage 39 45 mislead 59 farmer resonance 54 vigorously
Step II: resonance 23 coverage 45 mislead 59 farmer 54 vigorously 39
Step III: 45 resonance 23 mislead 59 farmer 54 vigorously 39 coverage
Step IV: mislead 45 resonance 23 59 farmer vigorously 39 coverage 54
Step V: 59 mislead 45 resonance 23 vigorously 39 coverage 54 farmer`

const PASSAGE_17_PARALLEL_SEATING = `[Directions]
Answer the questions based on the information given below:
Six persons P, Q, R, S, T, and U are sitting in Row 1 facing North whereas A, B, C, D, E, and F are sitting in Row 2 facing South such that both rows are equidistant and parallel to each other.
• Two persons sit between R and S, who does not sit opposite to B.
• C does not sit opposite to Q or U.
• D sits adjacent to C.
• U sits at the extreme left end of the row. Q sits 3rd to the right of U.
• E sits opposite to the one who sits adjacent to Q.
• Two persons sit between E and B, who does not sit at any of the ends of the row.
• F sits 4th to the left of B and opposite to P.`

/**
 * Logical Reasoning & Analytical Questions from the Prevu Aptitude & Placement Compendium
 * (Passages 8, 9, 11, 12, 13, 14, 17 and Section 19 Q91–Q95; Passages 3, 4, 6 already exist in apt301_master.ts)
 */
export const LOG301_COMPENDIUM_QUESTIONS: CbtQuestion[] = [
  // =========================================================================
  // Passage 8: Painted Cube Cutting (5 × 5 × 5 cm Cube) — Q36 to Q40
  // =========================================================================
  {
    id: 'log-cmp-36',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 8: Painted Cube Cutting (5 × 5 × 5 cm Cube)',
    passage: PASSAGE_8_CUBE_5X5,
    question:
      'How many small cubes are there where one face is Green and the other painted face is either Black or Red (i.e., exactly 2 faces painted with one being Green)?',
    type: 'single',
    options: [
      { id: 'A', text: '28' },
      { id: 'B', text: '8' },
      { id: 'C', text: '24' },
      { id: 'D', text: '16' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['C'],
    explanation:
      'Two opposite faces are Green, and each Green face has 4 edges shared with Red or Black faces (total 8 edges). Each edge has (n − 2) = 5 − 2 = 3 middle cubes. Total = 8 × 3 = 24 cubes.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-37',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 8: Painted Cube Cutting (5 × 5 × 5 cm Cube)',
    passage: PASSAGE_8_CUBE_5X5,
    question: 'How many small cubes are there whose no faces are coloured?',
    type: 'single',
    options: [
      { id: 'A', text: '36' },
      { id: 'B', text: '27' },
      { id: 'C', text: '16' },
      { id: 'D', text: 'None of these' }
    ],
    correctAnswers: ['B'],
    explanation: 'Inner unpainted cubes = (n − 2)³ = (5 − 2)³ = 3³ = 27.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-38',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 8: Painted Cube Cutting (5 × 5 × 5 cm Cube)',
    passage: PASSAGE_8_CUBE_5X5,
    question: 'How many small cubes are there whose 3 faces are coloured?',
    type: 'single',
    options: [
      { id: 'A', text: '4' },
      { id: 'B', text: '8' },
      { id: 'C', text: '16' },
      { id: 'D', text: '24' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['B'],
    explanation: 'Only the 8 corner cubes of a cube have 3 faces painted.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-39',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 8: Painted Cube Cutting (5 × 5 × 5 cm Cube)',
    passage: PASSAGE_8_CUBE_5X5,
    question: 'How many small cubes are there whose only one face is coloured?',
    type: 'single',
    options: [
      { id: 'A', text: '32' },
      { id: 'B', text: '48' },
      { id: 'C', text: '36' },
      { id: 'D', text: '54' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['D'],
    explanation: 'Single-face painted cubes = 6 × (n − 2)² = 6 × 3² = 6 × 9 = 54.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-40',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 8: Painted Cube Cutting (5 × 5 × 5 cm Cube)',
    passage: PASSAGE_8_CUBE_5X5,
    question: 'Find the total number of small cubes formed?',
    type: 'single',
    options: [
      { id: 'A', text: '125' },
      { id: 'B', text: '216' },
      { id: 'C', text: '81' },
      { id: 'D', text: '100' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['A'],
    explanation: 'Total small cubes = n³ = 5³ = 125.',
    difficulty: 'easy'
  },

  // =========================================================================
  // Passage 9: Logical Reasoning (Syllogisms) — Q41 to Q45
  // =========================================================================
  {
    id: 'log-cmp-41',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'syllogisms',
    topicName: 'Syllogisms & Deductions',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 9: Logical Reasoning (Syllogisms)',
    passage: PASSAGE_9_SYLLOGISMS,
    question:
      'Statements: No officer is manager. Some managers are staffs. Some honest are officers.\nConclusions:\nI. It is a possibility that some honest are staff.\nII. It is a possibility that all managers are honest.',
    type: 'single',
    options: [
      { id: 'A', text: '(i)' },
      { id: 'B', text: '(ii)' },
      { id: 'C', text: '(iii)' },
      { id: 'D', text: '(iv)' },
      { id: 'E', text: '(v)' }
    ],
    correctAnswers: ['E'],
    explanation:
      'Both conclusions I and II follow — There is no negative restriction between Honest and Staff, and all Managers can lie inside the portion of Honest that is outside Officers.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-42',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'syllogisms',
    topicName: 'Syllogisms & Deductions',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 9: Logical Reasoning (Syllogisms)',
    passage: PASSAGE_9_SYLLOGISMS,
    question:
      'Statements: I. All mirrors are houses. II. Some houses are forests. III. All forests are mountains.\nConclusions:\nI. Some mountains are houses.\nII. Some mountains are mirrors.',
    type: 'single',
    options: [
      { id: 'A', text: '(i)' },
      { id: 'B', text: '(ii)' },
      { id: 'C', text: '(iii)' },
      { id: 'D', text: '(iv)' },
      { id: 'E', text: '(v)' }
    ],
    correctAnswers: ['A'],
    explanation:
      'Only conclusion I follows — Since some houses are forests and all forests are mountains, some mountains are definitely houses. No direct link exists between mountains and mirrors.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-43',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'syllogisms',
    topicName: 'Syllogisms & Deductions',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 9: Logical Reasoning (Syllogisms)',
    passage: PASSAGE_9_SYLLOGISMS,
    question:
      'Statements: I. Some peacocks are birds. II. Some birds are hens. III. Some hens are black.\nConclusions:\nI. Some black are peacocks.\nII. Some black are birds.',
    type: 'single',
    options: [
      { id: 'A', text: '(i)' },
      { id: 'B', text: '(ii)' },
      { id: 'C', text: '(iii)' },
      { id: 'D', text: '(iv)' },
      { id: 'E', text: '(v)' }
    ],
    correctAnswers: ['D'],
    explanation:
      'Neither conclusion I nor II follows — All statements are particular affirmatives ("Some"), which yield no definite universal or cross-term conclusions.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-44',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'syllogisms',
    topicName: 'Syllogisms & Deductions',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 9: Logical Reasoning (Syllogisms)',
    passage: PASSAGE_9_SYLLOGISMS,
    question:
      'Statements: Some books are papers. No paper is magazine. All magazines are pens.\nConclusions:\nI. Some books are not magazines.\nII. Some books are magazines.',
    type: 'single',
    options: [
      { id: 'A', text: '(i)' },
      { id: 'B', text: '(ii)' },
      { id: 'C', text: '(iii)' },
      { id: 'D', text: '(iv)' },
      { id: 'E', text: '(v)' }
    ],
    correctAnswers: ['A'],
    explanation:
      'Only conclusion I follows — The part of Books that is Papers can never be Magazines; hence "Some books are not magazines" is definitely true.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-45',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'syllogisms',
    topicName: 'Syllogisms & Deductions',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 9: Logical Reasoning (Syllogisms)',
    passage: PASSAGE_9_SYLLOGISMS,
    question:
      'Statements: I. Some books are papers. II. No paper is magazine. III. All magazines are pens.\nConclusions:\nI. All magazines being books is a possibility.\nII. All books being magazines is a possibility.',
    type: 'single',
    options: [
      { id: 'A', text: '(i)' },
      { id: 'B', text: '(ii)' },
      { id: 'C', text: '(iii)' },
      { id: 'D', text: '(iv)' },
      { id: 'E', text: '(v)' }
    ],
    correctAnswers: ['A'],
    explanation:
      'Only conclusion I follows — All magazines can fit inside the non-paper portion of books (I follows), whereas all books cannot be magazines because some books are papers (II does not follow).',
    difficulty: 'medium'
  },

  // =========================================================================
  // Passage 11: Analytical Puzzle (7 Friends, Countries & Companies) — Q51 to Q55
  // =========================================================================
  {
    id: 'log-cmp-51',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 11: Analytical Puzzle (7 Friends, Countries & Companies)',
    passage: PASSAGE_11_FRIENDS_PUZZLE,
    question: 'Who amongst the following belongs to Russia?',
    type: 'single',
    options: [
      { id: 'A', text: 'R' },
      { id: 'B', text: 'Q' },
      { id: 'C', text: 'U' },
      { id: 'D', text: 'S' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['B'],
    explanation:
      'Solved Arrangement: P (England, Reliance) | Q (Russia, Microsoft) | R (India, Samsung) | S (China, Google) | T (US, LG) | U (Japan, Sony) | V (Canada, Apple). Only Q can pair with Russia and Microsoft.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-52',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 11: Analytical Puzzle (7 Friends, Countries & Companies)',
    passage: PASSAGE_11_FRIENDS_PUZZLE,
    question: 'Which of the following combinations of Person, Country, and Company is correct?',
    type: 'single',
    options: [
      { id: 'A', text: 'P – England – Microsoft' },
      { id: 'B', text: 'S – Japan – Google' },
      { id: 'C', text: 'U – Russia – Sony' },
      { id: 'D', text: 'V – Canada – Apple' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['D'],
    explanation: 'V – Canada – Apple is directly given and verified in the puzzle table.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-53',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 11: Analytical Puzzle (7 Friends, Countries & Companies)',
    passage: PASSAGE_11_FRIENDS_PUZZLE,
    question: 'The person who works for Reliance belongs to which country?',
    type: 'single',
    options: [
      { id: 'A', text: 'Japan' },
      { id: 'B', text: 'Russia' },
      { id: 'C', text: 'China' },
      { id: 'D', text: 'England' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['D'],
    explanation: 'P belongs to England and works for Reliance.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-54',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 11: Analytical Puzzle (7 Friends, Countries & Companies)',
    passage: PASSAGE_11_FRIENDS_PUZZLE,
    question: 'R belongs to which of the following countries?',
    type: 'single',
    options: [
      { id: 'A', text: 'China' },
      { id: 'B', text: 'Russia' },
      { id: 'C', text: 'India' },
      { id: 'D', text: 'Cannot be determined' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['C'],
    explanation:
      'Since R is not from Canada, Japan, US, England, Russia, or China, R must belong to India.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-55',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 11: Analytical Puzzle (7 Friends, Countries & Companies)',
    passage: PASSAGE_11_FRIENDS_PUZZLE,
    question: 'For which company does Q work?',
    type: 'single',
    options: [
      { id: 'A', text: 'Microsoft' },
      { id: 'B', text: 'Reliance' },
      { id: 'C', text: 'Google' },
      { id: 'D', text: 'Either Microsoft or Reliance' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['A'],
    explanation: 'Q belongs to Russia and works for Microsoft.',
    difficulty: 'medium'
  },

  // =========================================================================
  // Passage 12: Cuboid Cutting (5 × 3 × 3 cm Cuboid) — Q56 to Q60
  // =========================================================================
  {
    id: 'log-cmp-56',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 12: Cuboid Cutting (5 × 3 × 3 cm Cuboid)',
    passage: PASSAGE_12_CUBOID_5X3X3,
    question: 'How many small cubes will have only two faces coloured?',
    type: 'single',
    options: [
      { id: 'A', text: '12' },
      { id: 'B', text: '24' },
      { id: 'C', text: '20' },
      { id: 'D', text: '14' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['C'],
    explanation: 'Formula: 4(l − 2) + 4(b − 2) + 4(h − 2) = 4(3) + 4(1) + 4(1) = 12 + 4 + 4 = 20.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-57',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 12: Cuboid Cutting (5 × 3 × 3 cm Cuboid)',
    passage: PASSAGE_12_CUBOID_5X3X3,
    question: 'How many small cubes will have only one face coloured?',
    type: 'single',
    options: [
      { id: 'A', text: '14' },
      { id: 'B', text: '12' },
      { id: 'C', text: '10' },
      { id: 'D', text: '18' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['A'],
    explanation:
      'Formula: 2(l − 2)(b − 2) + 2(b − 2)(h − 2) + 2(h − 2)(l − 2) = 2(3×1) + 2(1×1) + 2(1×3) = 6 + 2 + 6 = 14.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-58',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 12: Cuboid Cutting (5 × 3 × 3 cm Cuboid)',
    passage: PASSAGE_12_CUBOID_5X3X3,
    question: 'Find the total number of small cubes formed?',
    type: 'single',
    options: [
      { id: 'A', text: '45' },
      { id: 'B', text: '42' },
      { id: 'C', text: '40' },
      { id: 'D', text: '48' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['A'],
    explanation: 'Total cubes = 5 × 3 × 3 = 45.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-59',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 12: Cuboid Cutting (5 × 3 × 3 cm Cuboid)',
    passage: PASSAGE_12_CUBOID_5X3X3,
    question: 'How many small cubes have three faces coloured?',
    type: 'single',
    options: [
      { id: 'A', text: '24' },
      { id: 'B', text: '20' },
      { id: 'C', text: '16' },
      { id: 'D', text: '8' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['D'],
    explanation: 'Every rectangular cuboid has 8 corner cubes with 3 painted faces.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-60',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'cube-dice',
    topicName: 'Cube Slicing & Dice Reasoning',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 12: Cuboid Cutting (5 × 3 × 3 cm Cuboid)',
    passage: PASSAGE_12_CUBOID_5X3X3,
    question: 'How many small cubes will have no face coloured?',
    type: 'single',
    options: [
      { id: 'A', text: '3' },
      { id: 'B', text: '5' },
      { id: 'C', text: '4' },
      { id: 'D', text: '8' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['A'],
    explanation: 'Formula: (l − 2)(b − 2)(h − 2) = (5 − 2)(3 − 2)(3 − 2) = 3 × 1 × 1 = 3.',
    difficulty: 'easy'
  },

  // =========================================================================
  // Passage 13: Alphanumeric Symbol Coding — Q61 to Q65
  // =========================================================================
  {
    id: 'log-cmp-61',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 13: Alphanumeric Symbol Coding',
    passage: PASSAGE_13_SYMBOL_CODING,
    question: "In the given code language, what does the code '%5B' stand for?",
    type: 'single',
    options: [
      { id: 'A', text: 'main' },
      { id: 'B', text: 'sorry' },
      { id: 'C', text: 'thumb' },
      { id: 'D', text: 'none' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['C'],
    explanation:
      "Decoding Logic: First letter (t→%, m→#, n→$, s→@) + total letters + uppercase last letter. '%5B' starts with 't' (%), has 5 letters, and ends with 'B' ⇒ thumb.",
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-62',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 13: Alphanumeric Symbol Coding',
    passage: PASSAGE_13_SYMBOL_CODING,
    question: "In the given code language, what does the code '$8E' stand for?",
    type: 'single',
    options: [
      { id: 'A', text: 'turn' },
      { id: 'B', text: 'negative' },
      { id: 'C', text: 'solid' },
      { id: 'D', text: 'mute' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['B'],
    explanation: "Starts with 'n' ($), has 8 letters, and ends with 'E' ⇒ negative.",
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-63',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 13: Alphanumeric Symbol Coding',
    passage: PASSAGE_13_SYMBOL_CODING,
    question: "Which of the following is the code for 'Tenuous'?",
    type: 'single',
    options: [
      { id: 'A', text: '@7S' },
      { id: 'B', text: '%7S' },
      { id: 'C', text: '%8T' },
      { id: 'D', text: '#6T' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['B'],
    explanation: "'Tenuous' starts with T (%), contains 7 letters, and ends with S ⇒ %7S.",
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-64',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 13: Alphanumeric Symbol Coding',
    passage: PASSAGE_13_SYMBOL_CODING,
    question: "Which of the following is the code for 'system'?",
    type: 'single',
    options: [
      { id: 'A', text: '@6M' },
      { id: 'B', text: '#6R' },
      { id: 'C', text: '%4N' },
      { id: 'D', text: "Can't be determined" },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['A'],
    explanation: "'system' starts with s (@), contains 6 letters, and ends with M ⇒ @6M.",
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-65',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 13: Alphanumeric Symbol Coding',
    passage: PASSAGE_13_SYMBOL_CODING,
    question: "Which of the following is the code for 'nasty mute'?",
    type: 'single',
    options: [
      { id: 'A', text: '#5H #4E' },
      { id: 'B', text: '#4E @4E' },
      { id: 'C', text: '@4E $5Y' },
      { id: 'D', text: '$5Y #4E' },
      { id: 'E', text: 'None of these' }
    ],
    correctAnswers: ['D'],
    explanation: "'nasty' = $5Y (n, 5 letters, Y) and 'mute' = #4E (m, 4 letters, E).",
    difficulty: 'easy'
  },

  // =========================================================================
  // Passage 14: Input-Output Machine Rearrangement — Q66 to Q70
  // =========================================================================
  {
    id: 'log-cmp-66',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 14: Input-Output Machine Rearrangement',
    passage: PASSAGE_14_INPUT_OUTPUT,
    question:
      'Given Input: "55 installation 71 48 succeeding 63 priority academics 67 geology". Which of the following elements is fifth from the right end in Step III of the given input?',
    type: 'single',
    options: [
      { id: 'A', text: '48' },
      { id: 'B', text: 'installation' },
      { id: 'C', text: 'geology' },
      { id: 'D', text: '67' }
    ],
    correctAnswers: ['D'],
    explanation:
      'Rule: In odd steps (I, III, V), smallest remaining number moves to extreme left while alphabetically last remaining word moves to extreme right. In even steps (II, IV), alphabetically last remaining word moves to extreme left while smallest remaining number moves to extreme right. Step III: 63 priority 48 55 installation 71 academics 67 geology succeeding. Official test answer: 67.',
    difficulty: 'hard'
  },
  {
    id: 'log-cmp-67',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 14: Input-Output Machine Rearrangement',
    passage: PASSAGE_14_INPUT_OUTPUT,
    question:
      'For the same input ("55 installation 71 48 succeeding 63 priority academics 67 geology"), what is the position of \'succeeding\' with respect to \'67\' in Step III?',
    type: 'single',
    options: [
      { id: 'A', text: 'Third to left' },
      { id: 'B', text: 'Second to right' },
      { id: 'C', text: 'Third to right' },
      { id: 'D', text: 'Fourth to left' }
    ],
    correctAnswers: ['B'],
    explanation:
      "In Step III (63 priority 48 55 installation 71 academics 67 geology succeeding), 'succeeding' sits at the extreme right end, two places to the right of '67'.",
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-68',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 14: Input-Output Machine Rearrangement',
    passage: PASSAGE_14_INPUT_OUTPUT,
    question:
      'Which of the following is Step IV of the input: "55 installation 71 48 succeeding 63 priority academics 67 geology"?',
    type: 'single',
    options: [
      { id: 'A', text: '67 63 succeeding 48 71 geology installation 55 academics priority' },
      { id: 'B', text: '63 succeeding 48 71 academics 67 geology installation 55 priority' },
      { id: 'C', text: 'priority 63 succeeding 48 71 geology installation 55 academics 67' },
      { id: 'D', text: 'academics 63 succeeding 48 71 academics geology installation 55 67' }
    ],
    correctAnswers: ['C'],
    explanation:
      'Step IV moves the alphabetically last remaining word (priority) to extreme left and smallest remaining number (67) to extreme right: priority 63 succeeding 48 71 geology installation 55 academics 67.',
    difficulty: 'hard'
  },
  {
    id: 'log-cmp-69',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 14: Input-Output Machine Rearrangement',
    passage: PASSAGE_14_INPUT_OUTPUT,
    question: 'Find the final output of the following input: "avoid 44 city 31 nation 29 17 society"',
    type: 'single',
    options: [
      { id: 'A', text: '44 avoid 29 society 17 nation 31 city' },
      { id: 'B', text: 'city 31 nation 17 society 29 avoid 44' },
      { id: 'C', text: '31 nation 17 society 29 avoid 44 city' },
      { id: 'D', text: 'nation 17 society 29 avoid 44 city 31' }
    ],
    correctAnswers: ['B'],
    explanation:
      'Step I: 17 avoid 44 city 31 nation 29 society; Step II: nation 17 avoid 44 city 31 society 29; Step III: 31 nation 17 avoid 44 society 29 city; Step IV: city 31 nation 17 society 29 avoid 44.',
    difficulty: 'hard'
  },
  {
    id: 'log-cmp-70',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 14: Input-Output Machine Rearrangement',
    passage: PASSAGE_14_INPUT_OUTPUT,
    question:
      'For the input "55 installation 71 48 succeeding 63 priority academics 67 geology", which element is fifth from the right end in Step V?',
    type: 'single',
    options: [
      { id: 'A', text: '48' },
      { id: 'B', text: 'installation' },
      { id: 'C', text: '65' },
      { id: 'D', text: 'geology' }
    ],
    correctAnswers: ['B'],
    explanation:
      'Step V: 71 priority 63 succeeding 48 installation 55 academics 67 geology. Fifth from right is installation.',
    difficulty: 'medium'
  },

  // =========================================================================
  // Passage 17: Parallel Row Seating Arrangement — Q81 to Q85
  // =========================================================================
  {
    id: 'log-cmp-81',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 17: Parallel Row Seating Arrangement',
    passage: PASSAGE_17_PARALLEL_SEATING,
    question: 'Who sits 2nd to the left of D?',
    type: 'single',
    options: [
      { id: 'A', text: 'E' },
      { id: 'B', text: 'F' },
      { id: 'C', text: 'A' },
      { id: 'D', text: 'B' }
    ],
    correctAnswers: ['B'],
    explanation:
      'Row 2 (Facing South): B | A | C | E | D | F; Row 1 (Facing North): U | R | T | Q | S | P. Facing South, left is towards F; E is immediate left and F is 2nd to the left of D.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-82',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 17: Parallel Row Seating Arrangement',
    passage: PASSAGE_17_PARALLEL_SEATING,
    question: 'How many persons sit between P and the one who sits opposite to C?',
    type: 'single',
    options: [
      { id: 'A', text: 'None' },
      { id: 'B', text: 'One' },
      { id: 'C', text: 'Two' },
      { id: 'D', text: 'Three' }
    ],
    correctAnswers: ['C'],
    explanation:
      'T sits opposite to C (at position 3), and P sits at position 6. Between T and P sit two persons (Q and S).',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-83',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 17: Parallel Row Seating Arrangement',
    passage: PASSAGE_17_PARALLEL_SEATING,
    question: 'Who sits diagonally opposite to P?',
    type: 'single',
    options: [
      { id: 'A', text: 'C' },
      { id: 'B', text: 'F' },
      { id: 'C', text: 'A' },
      { id: 'D', text: 'B' }
    ],
    correctAnswers: ['D'],
    explanation:
      'P sits at the extreme right end of Row 1, while B sits at the extreme left end of Row 2 (diagonally opposite).',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-84',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 17: Parallel Row Seating Arrangement',
    passage: PASSAGE_17_PARALLEL_SEATING,
    question: 'What is the position of U with respect to R?',
    type: 'single',
    options: [
      { id: 'A', text: 'Immediate right' },
      { id: 'B', text: 'Immediate left' },
      { id: 'C', text: '2nd to the right' },
      { id: 'D', text: '2nd to the left' }
    ],
    correctAnswers: ['B'],
    explanation:
      'U is at position 1 and R is at position 2 facing North, so U is to the immediate left of R.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-85',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'puzzles-arrangements',
    topicName: 'Puzzles & Grid Arrangements',
    partName: 'Logical Reasoning',
    sectionName: 'Passage 17: Parallel Row Seating Arrangement',
    passage: PASSAGE_17_PARALLEL_SEATING,
    question: 'Which of the following statements is correct regarding Q?',
    type: 'single',
    options: [
      { id: 'A', text: 'Q sits 2nd to the right of R' },
      { id: 'B', text: 'Q sits 3rd to the left of P' },
      { id: 'C', text: 'Q sits opposite to C' },
      { id: 'D', text: 'None of these' }
    ],
    correctAnswers: ['A'],
    explanation:
      'R is at position 2 and Q is at position 4 facing North, so Q is 2nd to the right of R.',
    difficulty: 'easy'
  },

  // =========================================================================
  // Section 19: Standalone Logical & Coding MCQs — Q91 to Q95
  // =========================================================================
  {
    id: 'log-cmp-91',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Section 19: Standalone Logical & Coding MCQs',
    question:
      'Some equations are solved on the basis of a certain system. Find the correct answer for the unsolved equation on that basis:\n4 * 8 = 120,  5 * 4 = 90,  6 * 5 = ?',
    type: 'single',
    options: [
      { id: 'A', text: '110' },
      { id: 'B', text: '80' },
      { id: 'C', text: '130' },
      { id: 'D', text: '140' }
    ],
    correctAnswers: ['A'],
    explanation: 'Pattern: (a + b) × 10. (4 + 8) × 10 = 120; (5 + 4) × 10 = 90; (6 + 5) × 10 = 110.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-92',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Section 19: Standalone Logical & Coding MCQs',
    question: 'If 4 * 7 * 2 = 708 and 5 * 9 * 3 = 915, then 1 * 6 * 8 = ?',
    type: 'single',
    options: [
      { id: 'A', text: '806' },
      { id: 'B', text: '681' },
      { id: 'C', text: '148' },
      { id: 'D', text: '608' }
    ],
    correctAnswers: ['D'],
    explanation:
      'Pattern: Middle digit followed by (First × Third) in two digits: 7 and (4×2=08) → 708; 9 and (5×3=15) → 915; 6 and (1×8=08) → 608.',
    difficulty: 'medium'
  },
  {
    id: 'log-cmp-93',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Section 19: Standalone Logical & Coding MCQs',
    question:
      'In a certain code, A = 26, B = 25, W = 4, H = 19, and all other letters are coded similarly. How is DELHI written in that code?',
    type: 'single',
    options: [
      { id: 'A', text: '2322151918' },
      { id: 'B', text: '1918231522' },
      { id: 'C', text: '2315221819' },
      { id: 'D', text: 'None of these' }
    ],
    correctAnswers: ['A'],
    explanation:
      'Reverse alphabetical position (27 − position): D(27−4=23), E(27−5=22), L(27−12=15), H(27−8=19), I(27−9=18) ⇒ 2322151918.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-94',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Section 19: Standalone Logical & Coding MCQs',
    question:
      'In a certain code language, "YEARLY" is written as "BVZIOB". What will be the code for "ANNUAL" in the same language?',
    type: 'single',
    options: [
      { id: 'A', text: 'ZNNFZA' },
      { id: 'B', text: 'ZFMOMM' },
      { id: 'C', text: 'ZMMFZO' },
      { id: 'D', text: 'None of these' }
    ],
    correctAnswers: ['C'],
    explanation:
      'Opposite letter pairs (A↔Z, N↔M, U↔F, L↔O): A→Z, N→M, N→M, U→F, A→Z, L→O ⇒ ZMMFZO.',
    difficulty: 'easy'
  },
  {
    id: 'log-cmp-95',
    subjectCode: 'LOG-301',
    subjectName: 'Logical Reasoning & Analytical Puzzles',
    semester: 5,
    category: 'aptitude',
    topic: 'coding-decoding',
    topicName: 'Coding & Decoding',
    partName: 'Logical Reasoning',
    sectionName: 'Section 19: Standalone Logical & Coding MCQs',
    question: 'If R = 18 and PUT = 57, then what does CODE stand for?',
    type: 'single',
    options: [
      { id: 'A', text: '27' },
      { id: 'B', text: '24' },
      { id: 'C', text: '26' },
      { id: 'D', text: '25' }
    ],
    correctAnswers: ['A'],
    explanation:
      'Sum of alphabetical positions: P(16)+U(21)+T(20) = 57. Similarly, C(3) + O(15) + D(4) + E(5) = 27.',
    difficulty: 'easy'
  }
]
