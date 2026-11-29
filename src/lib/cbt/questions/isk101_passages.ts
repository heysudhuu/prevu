import type { CbtQuestion } from '../types'

const SUBJECT_CODE = 'ISK-101'
const SUBJECT_NAME = 'Interpersonal Skills with Cultural Knowledge & Intrapersonal Awareness'
const SEMESTER = 1
const CATEGORY = 'core' as const

const PASSAGE_1 = `[PASSAGE 1 • PERCEPTION AS LIVED REALITY IN MODERN ORGANIZATIONS]
In any diverse workplace, two colleagues can sit through the exact same meeting and walk away with fundamentally different interpretations of what occurred. One participant may experience a brisk, debate-heavy brainstorming session as energizing and meritocratic, while another—perhaps someone whose ideas were repeatedly interrupted or who comes from a culture valuing reflective consensus—experiences the same room as dismissive and exclusionary. Behavioral researchers refer to this phenomenon as subjective construal: people do not respond directly to objective reality, but rather to their constructed perception of that reality. Intrapersonal awareness begins when professionals pause to examine the mental filters—upbringing, social identity, past workplace trauma, and power position—that shape their interpretations. Rather than dismissing a colleague's reaction as "overly sensitive," inclusive communicators treat differing perceptions as vital data that reveal blind spots in team norms.`

const PASSAGE_2 = `[PASSAGE 2 • INDIVIDUALIZING RELATIONSHIPS BEYOND ONE-SIZE-FITS-ALL MANAGEMENT]
For decades, workplace advice centered on consistency—treating every teammate in the exact same manner to ensure fairness. Yet contemporary inclusion research demonstrates that uniform treatment often masks inequity, because colleagues bring distinct communication preferences, neurocognitive profiles, caregiving responsibilities, and cultural backgrounds. Individualizing workplace relationships does not mean playing favorites; rather, it means replacing assumptions with explicit dialogue about how each person thrives. A manager or peer might ask: "Do you prefer direct real-time critique or written notes you can process first? What kind of recognition feels meaningful to you?" By co-designing working agreements at the individual level, professionals move beyond the Golden Rule—treating others how we wish to be treated—toward the Platinum Rule: supporting each colleague in the manner that best honors their needs and strengths.`

const PASSAGE_3 = `[PASSAGE 3 • THE DISCIPLINE OF DEEP LISTENING]
Most professionals overestimate their listening ability, confusing passive silence with genuine comprehension. In high-pressure work environments, what passes for listening is frequently "rehearsing"—waiting for a pause in the speaker's sentence to insert our own solution, counterargument, or parallel anecdote. Deep listening requires a deliberate cognitive shift: quieting internal chatter, suspending premature judgment, and attending simultaneously to spoken words, emotional subtext, and body language. Crucially, deep listeners resist the urge to jump immediately into "fix-it mode" when a colleague shares a challenge. Instead, they validate the speaker's experience, ask open-ended clarifying questions, and paraphrase key points to verify accuracy. When practiced consistently, deep listening builds relational equity, uncovers root causes of friction, and signals to underrepresented voices that their perspectives truly carry weight.`

const PASSAGE_4 = `[PASSAGE 4 • NAVIGATING DISAGREEMENT WITHOUT DESTROYING TRUST]
Inclusive workplaces are not conflict-free zones; rather, they are environments where disagreement is surfaced early and navigated constructively. When teams prize superficial politeness over candor, critical risks go unspoken and minority viewpoints are quietly suppressed. Productive disagreement hinges on separating intellectual critique from personal attack. Practitioners achieve this by anchoring discussions in shared goals, framing dissent with curiosity rather than certainty, and practicing "steel-manning"—articulating the strongest version of a colleague's rationale before offering an alternative view. Equally important is emotional regulation: when stakes rise, recognizing physiological signs of defensiveness allows participants to pause, breathe, and ask clarifying questions. By treating disagreement as collaborative problem-solving rather than a zero-sum battle to win, teams harness cognitive diversity without eroding psychological safety.`

const PASSAGE_5 = `[PASSAGE 5 • ROUTINES AND RITUALS AS ANCHORS OF BELONGING]
While organizations often invest heavily in annual diversity conferences or off-site retreats, everyday culture is forged in small, repeatable routines and rituals. A routine is a functional habit—such as sharing agendas twenty-four hours before a meeting or rotating note-taking duties—while a ritual infuses a routine with shared meaning and human connection, such as opening a weekly sync with peer gratitude shout-outs or welcoming new hires with a personalized team storytelling lunch. Anthropological research on workplace cohesion shows that predictable rituals lower social anxiety, especially for newcomers and colleagues from underrepresented groups who may otherwise feel like outsiders decoding unwritten rules. When teams intentionally audit their rituals to ensure accessibility across time zones, dietary needs, and caregiving schedules, ordinary workflows become powerful engines of inclusion.`

const PASSAGE_6 = `[PASSAGE 6 • CULTURAL HUMILITY VERSUS CULTURAL COMPETENCE]
Traditional cross-cultural training often aimed for "cultural competence"—treating culture as a static checklist of customs, etiquette rules, and generalizations that one could master after studying a manual. While well-intentioned, this approach risks reinforcing stereotypes by assuming every individual from a given heritage behaves identically. In contrast, the framework of "cultural humility," originally developed in healthcare by Melanie Tervalon and Jann Murray-García, reframes cross-cultural engagement as a lifelong process of self-critique, openness, and learning. Cultural humility requires acknowledging that we will never know everything about another person's lived experience, recognizing power imbalances in interactions, and approaching each colleague as the expert on their own identity. Rather than asking "What do people from this group do?", cultural humility asks "How does this specific colleague experience our workplace, and how can I adapt?"`

const PASSAGE_7 = `[PASSAGE 7 • DESIGNING EQUITABLE GROUP CONVERSATIONS]
Group meetings are microcosms of organizational power. Without deliberate facilitation, airtime typically gravitates toward those with higher formal rank, dominant cultural backgrounds, or extroverted verbal styles. Research on conversational dynamics shows that women and underrepresented minorities are interrupted more frequently and are less likely to receive credit when their suggestions are later adopted by a peer. Inclusive facilitators counteract these patterns through structural design and real-time intervention. Structural design includes circulating prompts ahead of time, using round-robin check-ins, and pairing silent brainstorming with group synthesis. Real-time intervention involves "amplification"—explicitly crediting the originator of an idea—and gently redirecting dominant speakers so quieter voices can contribute without having to fight for floor time.`

const PASSAGE_8 = `[PASSAGE 8 • STRATEGIC RELATIONSHIP MAPPING ACROSS DIFFERENCES]
Human beings naturally gravitate toward similarity—a tendency sociologists call homophily. Left unchecked in the workplace, homophily leads professionals to build tight-knit networks composed almost exclusively of peers who share their department, tenure, demographic background, or communication style. While comfortable, homogeneous networks limit empathy, restrict access to diverse insights, and perpetuate unequal sponsorship for underrepresented staff. Deliberate relationship prioritization invites employees to map their current professional circle and identify "missing bridges." This includes cultivating cross-functional allies, mentoring across lines of difference, and investing time in colleagues whose daily work or lived realities differ from our own. Intentional network building transforms inclusion from an abstract aspiration into a concrete web of mutual support.`

const PASSAGE_9 = `[PASSAGE 9 • HIGH-CONTEXT AND LOW-CONTEXT COMMUNICATION ACROSS CULTURES]
In global and multicultural teams, friction frequently arises not from ill intent, but from clashing communication norms. Anthropologist Edward T. Hall distinguished between "low-context" and "high-context" communication styles. In low-context cultures—such as Germany, the Netherlands, and the United States—effective communication is expected to be explicit, direct, and self-explanatory; the burden of clarity rests on the speaker or writer. In high-context cultures—such as Japan, India, and many Latin American and Middle Eastern societies—meaning is embedded in shared context, relational history, tone, and subtle cues; listeners are expected to "read the air." When a low-context manager gives blunt, unvarnished feedback to a high-context colleague, it may feel humiliating; conversely, when a high-context colleague offers gentle indirect hesitation, a low-context peer may misread it as full agreement. Cultural awareness bridges this gap through explicit meta-communication—discussing how we communicate, not just what we communicate.`

const PASSAGE_10 = `[PASSAGE 10 • MICROAFFIRMATIONS AND EVERYDAY ACCOUNTABILITY]
While organizations rightly establish policies to prohibit overt harassment and discrimination, the daily emotional climate of a workplace is shaped far more by subtle, recurring micro-behaviors. Microaggressions—brief, often unintentional slights such as mispronouncing a colleague's name repeatedly, questioning someone's credentials, or assuming a minority team member holds a junior role—gradually erode morale and cognitive bandwidth. Counteracting these harms requires practicing "microaffirmations": small, intentional gestures of respect, inclusion, and validation. Microaffirmations include pronouncing names with care, citing a colleague's expertise in front of stakeholders, checking in after a tough meeting, and stepping in as an active bystander when bias surfaces. Because every employee shapes the interpersonal environment around them, building an inclusive workplace is not a top-down mandate reserved for executives; it is a shared daily practice accessible to everyone.`

export const ISK101_PASSAGE_QUESTIONS: CbtQuestion[] = [
  // =========================================================================
  // PASSAGE 1 (P1.1 – P1.5)
  // =========================================================================
  {
    id: 'isk-p1-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Perception as Lived Reality in Modern Organizations',
    passage: PASSAGE_1,
    question: 'What is the central theme of Passage 1?',
    type: 'single',
    options: [
      { id: 'A', text: 'Brainstorming meetings should be abolished in diverse organizations' },
      { id: 'B', text: 'Individuals interpret identical workplace events differently through personal filters, and recognizing this is essential to inclusion' },
      { id: 'C', text: 'Objective facts are completely irrelevant in business decisions' },
      { id: 'D', text: 'Reflective consensus is always superior to rapid debate' }
    ],
    correctAnswers: ['B'],
    explanation: 'Passage 1 highlights subjective construal—how personal filters shape distinct interpretations of the same event—and treats differing perceptions as valuable data.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p1-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Perception as Lived Reality in Modern Organizations',
    passage: PASSAGE_1,
    question: 'According to the passage, what is "subjective construal"?',
    type: 'single',
    options: [
      { id: 'A', text: 'A legal process for resolving contract disputes' },
      { id: 'B', text: 'The principle that individuals respond to their own constructed perception of reality rather than raw objective events alone' },
      { id: 'C', text: 'A method for measuring meeting duration' },
      { id: 'D', text: 'A personality disorder found in competitive workplaces' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage defines subjective construal as responding to a constructed perception of reality rather than objective reality directly.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p1-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Perception as Lived Reality in Modern Organizations',
    passage: PASSAGE_1,
    question: "Which factors are cited as shaping a person's mental filters?",
    type: 'single',
    options: [
      { id: 'A', text: 'Office furniture, commute time, and software tools' },
      { id: 'B', text: 'Upbringing, social identity, past workplace trauma, and power position' },
      { id: 'C', text: 'Salary band, technical certifications, and typing speed' },
      { id: 'D', text: 'Company stock price and quarterly revenue' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage explicitly lists upbringing, social identity, past workplace trauma, and power position as mental filters.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p1-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Perception as Lived Reality in Modern Organizations',
    passage: PASSAGE_1,
    question: 'How do inclusive communicators respond when a colleague perceives an interaction negatively?',
    type: 'single',
    options: [
      { id: 'A', text: 'By labeling the colleague as overly sensitive' },
      { id: 'B', text: 'By treating the differing perception as valuable information that uncovers blind spots in team norms' },
      { id: 'C', text: 'By avoiding future meetings with that colleague' },
      { id: 'D', text: 'By insisting that majority perception is the only valid truth' }
    ],
    correctAnswers: ['B'],
    explanation: 'Inclusive communicators treat differing perceptions as vital data revealing blind spots in team norms.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p1-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Perception as Lived Reality in Modern Organizations',
    passage: PASSAGE_1,
    question: 'What triggers the start of intrapersonal awareness according to the text?',
    type: 'single',
    options: [
      { id: 'A', text: 'Pausing to examine the internal filters shaping our own interpretations' },
      { id: 'B', text: 'Winning a debate during a fast-paced meeting' },
      { id: 'C', text: 'Enforcing uniform communication rules' },
      { id: 'D', text: 'Ignoring emotional cues in the workplace' }
    ],
    correctAnswers: ['A'],
    explanation: 'Intrapersonal awareness begins when professionals pause to examine their own mental filters.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 2 (P2.1 – P2.5)
  // =========================================================================
  {
    id: 'isk-p2-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Individualizing Relationships Beyond One-Size-Fits-All Management',
    passage: PASSAGE_2,
    question: 'Why does the passage argue that uniform treatment can inadvertently mask inequity?',
    type: 'single',
    options: [
      { id: 'A', text: 'Because managers dislike treating people fairly' },
      { id: 'B', text: 'Because colleagues possess differing communication styles, neurocognitive profiles, life responsibilities, and cultural norms' },
      { id: 'C', text: 'Because written notes are always superior to verbal feedback' },
      { id: 'D', text: 'Because fairness is no longer an organizational goal' }
    ],
    correctAnswers: ['B'],
    explanation: 'Identical treatment ignores diverse communication preferences, neurocognitive profiles, caregiving duties, and cultural backgrounds.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p2-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Individualizing Relationships Beyond One-Size-Fits-All Management',
    passage: PASSAGE_2,
    question: 'How does the author distinguish "individualizing relationships" from "playing favorites"?',
    type: 'single',
    options: [
      { id: 'A', text: 'Individualizing gives unearned promotions to friends' },
      { id: 'B', text: 'Individualizing replaces guesswork with open dialogue about how each colleague does their best work' },
      { id: 'C', text: 'Playing favorites uses written working agreements' },
      { id: 'D', text: 'Individualizing applies only to senior executives' }
    ],
    correctAnswers: ['B'],
    explanation: 'Individualizing is transparent, explicit dialogue about how every colleague thrives rather than biased favoritism.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p2-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Individualizing Relationships Beyond One-Size-Fits-All Management',
    passage: PASSAGE_2,
    question: 'Which transition in ethical approach is highlighted at the end of the passage?',
    type: 'single',
    options: [
      { id: 'A', text: 'Moving from the Platinum Rule to the Golden Rule' },
      { id: 'B', text: 'Moving from the Golden Rule to the Platinum Rule' },
      { id: 'C', text: 'Replacing individual dialogue with automated surveys' },
      { id: 'D', text: 'Eliminating feedback altogether' }
    ],
    correctAnswers: ['B'],
    explanation: 'Co-designing individual agreements shifts practice from the Golden Rule to the Platinum Rule.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p2-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Individualizing Relationships Beyond One-Size-Fits-All Management',
    passage: PASSAGE_2,
    question: 'What action is recommended for co-designing working agreements?',
    type: 'single',
    options: [
      { id: 'A', text: 'Guessing what kind of praise a teammate enjoys' },
      { id: 'B', text: 'Asking direct questions about feedback preferences and meaningful recognition' },
      { id: 'C', text: 'Enforcing identical schedules for all employees' },
      { id: 'D', text: 'Avoiding discussions of personal working styles' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage recommends asking directly about critique formats and meaningful recognition.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p2-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Individualizing Relationships Beyond One-Size-Fits-All Management',
    passage: PASSAGE_2,
    question: 'The word "co-designing" in the passage implies that inclusive working norms should be:',
    type: 'single',
    options: [
      { id: 'A', text: 'Dictated unilaterally by Human Resources' },
      { id: 'B', text: 'Mutually shaped through partnership between colleagues' },
      { id: 'C', text: 'Kept secret from the rest of the team' },
      { id: 'D', text: 'Changed every twenty-four hours' }
    ],
    correctAnswers: ['B'],
    explanation: '"Co-designing" denotes collaborative partnership rather than top-down unilateral rules.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 3 (P3.1 – P3.5)
  // =========================================================================
  {
    id: 'isk-p3-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: The Discipline of Deep Listening',
    passage: PASSAGE_3,
    question: 'What common habit do professionals often mistake for genuine listening?',
    type: 'single',
    options: [
      { id: 'A', text: 'Paraphrasing key points' },
      { id: 'B', text: 'Passive silence and mentally rehearsing their own response while another person speaks' },
      { id: 'C', text: 'Asking open-ended clarifying questions' },
      { id: 'D', text: 'Observing nonverbal cues' }
    ],
    correctAnswers: ['B'],
    explanation: 'Professionals often confuse passive silence and mental "rehearsing" with true comprehension.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p3-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: The Discipline of Deep Listening',
    passage: PASSAGE_3,
    question: "According to the passage, what should a deep listener resist doing immediately when hearing a colleague's problem?",
    type: 'single',
    options: [
      { id: 'A', text: "Validating the speaker's feelings" },
      { id: 'B', text: 'Jumping into "fix-it mode" with unsolicited solutions' },
      { id: 'C', text: 'Quieting internal chatter' },
      { id: 'D', text: 'Checking for understanding' }
    ],
    correctAnswers: ['B'],
    explanation: 'Deep listeners resist the impulse to jump straight into "fix-it mode" before validating and clarifying.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p3-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: The Discipline of Deep Listening',
    passage: PASSAGE_3,
    question: 'Which three elements does a deep listener attend to simultaneously?',
    type: 'single',
    options: [
      { id: 'A', text: 'Emails, chat messages, and calendar alerts' },
      { id: 'B', text: 'Spoken words, emotional subtext, and body language' },
      { id: 'C', text: 'Project budgets, timelines, and headcount' },
      { id: 'D', text: 'Counterarguments, anecdotes, and interruptions' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage specifies attending simultaneously to spoken words, emotional subtext, and body language.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p3-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: The Discipline of Deep Listening',
    passage: PASSAGE_3,
    question: 'What outcome is attributed to consistent deep listening?',
    type: 'single',
    options: [
      { id: 'A', text: 'Shorter meetings with zero debate' },
      { id: 'B', text: 'Building relational equity, uncovering root friction, and validating underrepresented voices' },
      { id: 'C', text: 'Eliminating the need for written documentation' },
      { id: 'D', text: 'Ensuring managers always get their way' }
    ],
    correctAnswers: ['B'],
    explanation: 'Consistent deep listening builds relational equity, uncovers root causes of friction, and signals respect for underrepresented voices.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p3-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: The Discipline of Deep Listening',
    passage: PASSAGE_3,
    question: 'Why does the passage describe deep listening as a "discipline"?',
    type: 'single',
    options: [
      { id: 'A', text: 'Because it requires intentional cognitive effort against natural habits of distraction and self-focus' },
      { id: 'B', text: 'Because employees are punished if they fail to paraphrase' },
      { id: 'C', text: 'Because it can only be learned in military academies' },
      { id: 'D', text: 'Because it forbids asking questions' }
    ],
    correctAnswers: ['A'],
    explanation: 'Deep listening demands a deliberate cognitive shift to quiet internal chatter and suspend premature judgment.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 4 (P4.1 – P4.5)
  // =========================================================================
  {
    id: 'isk-p4-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Navigating Disagreement Without Destroying Trust',
    passage: PASSAGE_4,
    question: 'What happens when a team prioritizes superficial politeness over candor?',
    type: 'single',
    options: [
      { id: 'A', text: 'Innovation accelerates rapidly' },
      { id: 'B', text: 'Critical risks go unspoken and minority viewpoints are quietly suppressed' },
      { id: 'C', text: 'Psychological safety reaches its highest level' },
      { id: 'D', text: 'All disagreements are resolved automatically' }
    ],
    correctAnswers: ['B'],
    explanation: 'Superficial politeness hides critical risks and suppresses minority perspectives.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p4-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Navigating Disagreement Without Destroying Trust',
    passage: PASSAGE_4,
    question: 'How is "steel-manning" defined in the passage?',
    type: 'single',
    options: [
      { id: 'A', text: 'Refusing to compromise during negotiations' },
      { id: 'B', text: "Articulating the strongest version of a colleague's rationale before presenting an alternative perspective" },
      { id: 'C', text: "Criticizing the weakest flaw in an opponent's proposal" },
      { id: 'D', text: 'Delegating conflict resolution to external mediators' }
    ],
    correctAnswers: ['B'],
    explanation: 'Steel-manning means expressing the strongest form of a colleague’s reasoning prior to offering an alternative.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p4-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Navigating Disagreement Without Destroying Trust',
    passage: PASSAGE_4,
    question: 'What role does emotional regulation play during high-stakes disagreements?',
    type: 'single',
    options: [
      { id: 'A', text: 'It suppresses all differing opinions' },
      { id: 'B', text: 'Recognizing physiological signs of defensiveness helps participants pause and respond with clarifying questions' },
      { id: 'C', text: 'It proves one side is morally superior' },
      { id: 'D', text: 'It eliminates the need for shared goals' }
    ],
    correctAnswers: ['B'],
    explanation: 'Noticing bodily signs of defensiveness enables a calm pause, breathing, and clarifying inquiry.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p4-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Navigating Disagreement Without Destroying Trust',
    passage: PASSAGE_4,
    question: 'Productive disagreement reframes conflict from a "zero-sum battle" into:',
    type: 'single',
    options: [
      { id: 'A', text: 'A popularity contest' },
      { id: 'B', text: 'Collaborative problem-solving that leverages cognitive diversity' },
      { id: 'C', text: 'A formal disciplinary review' },
      { id: 'D', text: 'Silent avoidance' }
    ],
    correctAnswers: ['B'],
    explanation: 'Treating disagreement as shared problem-solving harnesses cognitive diversity while protecting psychological safety.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p4-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Navigating Disagreement Without Destroying Trust',
    passage: PASSAGE_4,
    question: 'According to the passage, inclusive workplaces are best characterized as:',
    type: 'single',
    options: [
      { id: 'A', text: 'Completely free of all friction or debate' },
      { id: 'B', text: 'Spaces where disagreement is surfaced early and handled with mutual respect' },
      { id: 'C', text: 'Environments where majority votes silence dissent' },
      { id: 'D', text: 'Places where personal attacks are tolerated if results are good' }
    ],
    correctAnswers: ['B'],
    explanation: 'Inclusive workplaces are not conflict-free; they surface disagreement early and navigate it constructively.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 5 (P5.1 – P5.5)
  // =========================================================================
  {
    id: 'isk-p5-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Routines and Rituals as Anchors of Belonging',
    passage: PASSAGE_5,
    question: 'How does the passage distinguish a "ritual" from a "routine"?',
    type: 'single',
    options: [
      { id: 'A', text: 'Routines happen once a year, while rituals happen every hour' },
      { id: 'B', text: 'A routine is a functional habit, whereas a ritual infuses a habit with shared meaning and human connection' },
      { id: 'C', text: 'Routines are mandatory, while rituals are illegal' },
      { id: 'D', text: 'There is no distinction between the two terms' }
    ],
    correctAnswers: ['B'],
    explanation: 'A routine is functional, while a ritual layers shared meaning and human connection onto repeatable habits.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p5-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Routines and Rituals as Anchors of Belonging',
    passage: PASSAGE_5,
    question: 'Why are predictable rituals especially helpful for newcomers and underrepresented colleagues?',
    type: 'single',
    options: [
      { id: 'A', text: 'They eliminate the need for job training' },
      { id: 'B', text: 'They lower social anxiety and make unwritten social norms transparent and welcoming' },
      { id: 'C', text: 'They guarantee immediate promotion' },
      { id: 'D', text: 'They replace one-on-one supervision' }
    ],
    correctAnswers: ['B'],
    explanation: 'Predictable rituals reduce social anxiety for those who might otherwise feel like outsiders decoding unwritten rules.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p5-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Routines and Rituals as Anchors of Belonging',
    passage: PASSAGE_5,
    question: 'Which of the following is cited in the passage as an example of a functional routine?',
    type: 'single',
    options: [
      { id: 'A', text: 'Hosting an annual off-site retreat' },
      { id: 'B', text: 'Sharing meeting agendas 24 hours in advance or rotating note-taking duties' },
      { id: 'C', text: 'Giving annual performance bonuses' },
      { id: 'D', text: 'Conducting exit interviews' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage cites sharing agendas 24 hours ahead and rotating note-taking as examples of functional routines.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p5-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Routines and Rituals as Anchors of Belonging',
    passage: PASSAGE_5,
    question: 'What should teams examine when auditing their rituals for inclusion?',
    type: 'single',
    options: [
      { id: 'A', text: 'Accessibility across time zones, dietary needs, and caregiving schedules' },
      { id: 'B', text: 'Only the preferences of senior executives' },
      { id: 'C', text: 'How expensive the catering budget is' },
      { id: 'D', text: 'Whether the rituals exclude remote staff' }
    ],
    correctAnswers: ['A'],
    explanation: 'Auditing rituals for time zones, dietary needs, and caregiving schedules turns everyday workflows into engines of inclusion.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p5-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Routines and Rituals as Anchors of Belonging',
    passage: PASSAGE_5,
    question: 'What is the overarching takeaway of Passage 5?',
    type: 'single',
    options: [
      { id: 'A', text: 'Annual conferences are the sole driver of workplace inclusion' },
      { id: 'B', text: 'Small, intentional, and accessible daily rituals embed belonging into everyday work' },
      { id: 'C', text: 'Unwritten rules should remain hidden to test new hires' },
      { id: 'D', text: 'Social connection distracts from productivity' }
    ],
    correctAnswers: ['B'],
    explanation: 'Everyday culture is forged in small, repeatable, accessible routines and rituals rather than occasional grand events.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 6 (P6.1 – P6.5)
  // =========================================================================
  {
    id: 'isk-p6-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Cultural Humility Versus Cultural Competence',
    passage: PASSAGE_6,
    question: 'What is the main flaw of traditional "cultural competence" identified in the passage?',
    type: 'single',
    options: [
      { id: 'A', text: 'It encourages too much self-reflection' },
      { id: 'B', text: 'It treats culture as a static checklist, risking stereotypes by assuming all members of a group behave identically' },
      { id: 'C', text: 'It was developed in the technology sector' },
      { id: 'D', text: 'It focuses too heavily on individual differences' }
    ],
    correctAnswers: ['B'],
    explanation: 'Treating culture as a static checklist of etiquette rules risks stereotyping individuals.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p6-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Cultural Humility Versus Cultural Competence',
    passage: PASSAGE_6,
    question: 'Who originally developed the concept of "cultural humility" according to the text?',
    type: 'single',
    options: [
      { id: 'A', text: 'Sarah-SoonLing Blackburn and Amy Edmondson' },
      { id: 'B', text: 'Melanie Tervalon and Jann Murray-García' },
      { id: 'C', text: 'Kenji Yoshino and Erin Meyer' },
      { id: 'D', text: 'Anonymous corporate consultants' }
    ],
    correctAnswers: ['B'],
    explanation: 'Cultural humility was originally developed in healthcare by Melanie Tervalon and Jann Murray-García.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p6-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Cultural Humility Versus Cultural Competence',
    passage: PASSAGE_6,
    question: 'How does cultural humility view each colleague?',
    type: 'single',
    options: [
      { id: 'A', text: 'As a representative sample of their entire nationality' },
      { id: 'B', text: 'As the primary expert on their own unique lived experience and identity' },
      { id: 'C', text: 'As someone who must assimilate to dominant office norms' },
      { id: 'D', text: 'As identical in values to their manager' }
    ],
    correctAnswers: ['B'],
    explanation: 'Cultural humility approaches each colleague as the expert on their own identity and lived experience.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p6-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Cultural Humility Versus Cultural Competence',
    passage: PASSAGE_6,
    question: 'Which core components define cultural humility?',
    type: 'single',
    options: [
      { id: 'A', text: 'Memorizing etiquette manuals and passing annual quizzes' },
      { id: 'B', text: 'Lifelong self-critique, openness, learning, and recognizing power imbalances' },
      { id: 'C', text: 'Avoiding cross-cultural interactions to prevent mistakes' },
      { id: 'D', text: 'Assuming cultural norms never affect workplace dynamics' }
    ],
    correctAnswers: ['B'],
    explanation: 'Cultural humility is a lifelong process of self-critique, openness, learning, and recognizing power imbalances.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p6-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Cultural Humility Versus Cultural Competence',
    passage: PASSAGE_6,
    question: 'Which question reflects a mindset of cultural humility?',
    type: 'single',
    options: [
      { id: 'A', text: '"What do people from this background always prefer?"' },
      { id: 'B', text: '"How does this specific colleague experience our workplace, and how can I adapt?"' },
      { id: 'C', text: '"Why doesn\'t everyone follow my communication style?"' },
      { id: 'D', text: '"Which etiquette rule guarantees zero conflict?"' }
    ],
    correctAnswers: ['B'],
    explanation: 'Cultural humility focuses on understanding the specific individual’s experience and adapting accordingly.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 7 (P7.1 – P7.5)
  // =========================================================================
  {
    id: 'isk-p7-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Designing Equitable Group Conversations',
    passage: PASSAGE_7,
    question: 'Without intentional facilitation, who tends to dominate group meeting airtime?',
    type: 'single',
    options: [
      { id: 'A', text: 'Newly hired interns and remote workers' },
      { id: 'B', text: 'Individuals with higher formal rank, dominant cultural backgrounds, or extroverted verbal styles' },
      { id: 'C', text: 'Colleagues who prefer written reflection' },
      { id: 'D', text: 'Note-takers and timekeepers' }
    ],
    correctAnswers: ['B'],
    explanation: 'Unfacilitated airtime naturally gravitates toward higher rank, dominant cultural norms, and extroverted styles.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p7-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Designing Equitable Group Conversations',
    passage: PASSAGE_7,
    question: 'What pattern does conversational research reveal regarding women and underrepresented minorities in meetings?',
    type: 'single',
    options: [
      { id: 'A', text: 'They speak twice as long as senior executives' },
      { id: 'B', text: 'They face more frequent interruptions and receive less credit when peers adopt their ideas' },
      { id: 'C', text: 'They never offer strategic suggestions' },
      { id: 'D', text: 'They prefer unstructured open-floor debates' }
    ],
    correctAnswers: ['B'],
    explanation: 'Research shows women and underrepresented minorities are interrupted more often and receive less attribution for adopted ideas.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p7-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Designing Equitable Group Conversations',
    passage: PASSAGE_7,
    question: 'Which of the following is an example of "structural design" for inclusive meetings?',
    type: 'single',
    options: [
      { id: 'A', text: 'Interrupting a dominant talker mid-sentence' },
      { id: 'B', text: 'Circulating prompts in advance and combining silent brainstorming with group synthesis' },
      { id: 'C', text: 'Giving credit to the original speaker in real time' },
      { id: 'D', text: 'Canceling agendas altogether' }
    ],
    correctAnswers: ['B'],
    explanation: 'Advance prompts, round-robin check-ins, and silent brainstorming followed by synthesis are structural design choices.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p7-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Designing Equitable Group Conversations',
    passage: PASSAGE_7,
    question: 'How does "amplification" function as a real-time intervention?',
    type: 'single',
    options: [
      { id: 'A', text: "By repeating an overlooked colleague's idea and explicitly naming them as its originator" },
      { id: 'B', text: "By summarizing only the manager's closing remarks" },
      { id: 'C', text: 'By increasing audio volume on conference calls' },
      { id: 'D', text: 'By assigning extra homework to quiet participants' }
    ],
    correctAnswers: ['A'],
    explanation: 'Amplification explicitly credits the original contributor of an overlooked or interrupted idea.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p7-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Designing Equitable Group Conversations',
    passage: PASSAGE_7,
    question: 'Why does the author call group meetings "microcosms of organizational power"?',
    type: 'single',
    options: [
      { id: 'A', text: 'Because meetings determine company stock prices' },
      { id: 'B', text: 'Because everyday meeting dynamics reflect and reinforce broader patterns of status, voice, and influence within the organization' },
      { id: 'C', text: 'Because only executives attend meetings' },
      { id: 'D', text: 'Because power dynamics disappear inside conference rooms' }
    ],
    correctAnswers: ['B'],
    explanation: 'Meeting airtime and credit mirror wider organizational hierarchies of status and influence.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 8 (P8.1 – P8.5)
  // =========================================================================
  {
    id: 'isk-p8-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Strategic Relationship Mapping Across Differences',
    passage: PASSAGE_8,
    question: 'What does the sociological term "homophily" refer to in the passage?',
    type: 'single',
    options: [
      { id: 'A', text: 'Fear of public speaking in large groups' },
      { id: 'B', text: 'The natural human tendency to gravitate toward and form bonds with similar people' },
      { id: 'C', text: 'Cross-departmental project management' },
      { id: 'D', text: 'Formal mentorship pairings assigned by HR' }
    ],
    correctAnswers: ['B'],
    explanation: 'Homophily is the tendency to form tight-knit bonds with people who share similar traits or backgrounds.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p8-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Strategic Relationship Mapping Across Differences',
    passage: PASSAGE_8,
    question: 'What is a negative consequence of unchecked homogeneous workplace networks?',
    type: 'single',
    options: [
      { id: 'A', text: 'They eliminate departmental silos' },
      { id: 'B', text: 'They limit empathy, narrow access to diverse insights, and perpetuate unequal sponsorship' },
      { id: 'C', text: 'They increase cross-cultural fluency' },
      { id: 'D', text: 'They accelerate onboarding for all new hires' }
    ],
    correctAnswers: ['B'],
    explanation: 'Homogeneous networks restrict diverse insights, reduce empathy, and reinforce unequal sponsorship.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p8-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Strategic Relationship Mapping Across Differences',
    passage: PASSAGE_8,
    question: 'What is meant by identifying "missing bridges" during relationship mapping?',
    type: 'single',
    options: [
      { id: 'A', text: 'Auditing physical building infrastructure' },
      { id: 'B', text: 'Recognizing groups, departments, or identities underrepresented in your current professional network and intentionally building connections there' },
      { id: 'C', text: 'Cutting ties with longtime colleagues' },
      { id: 'D', text: 'Networking exclusively with senior executives' }
    ],
    correctAnswers: ['B'],
    explanation: 'Identifying missing bridges means spotting who is absent from your circle and purposefully connecting across those lines.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p8-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Strategic Relationship Mapping Across Differences',
    passage: PASSAGE_8,
    question: 'Which action is recommended to counteract workplace homophily?',
    type: 'single',
    options: [
      { id: 'A', text: 'Only eating lunch with immediate teammates' },
      { id: 'B', text: 'Cultivating cross-functional allies and mentoring across lines of difference' },
      { id: 'C', text: 'Avoiding colleagues with different communication styles' },
      { id: 'D', text: 'Relying solely on automated chat channels' }
    ],
    correctAnswers: ['B'],
    explanation: 'Building cross-functional allies and mentoring across differences counteracts insular networks.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p8-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Strategic Relationship Mapping Across Differences',
    passage: PASSAGE_8,
    question: 'How does intentional network building affect workplace inclusion?',
    type: 'single',
    options: [
      { id: 'A', text: 'It turns an abstract ideal into a tangible web of mutual support' },
      { id: 'B', text: 'It makes formal policies obsolete' },
      { id: 'C', text: 'It reduces collaboration across teams' },
      { id: 'D', text: 'It benefits only entry-level employees' }
    ],
    correctAnswers: ['A'],
    explanation: 'Intentional network building transforms inclusion from an abstract aspiration into concrete mutual support.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 9 (P9.1 – P9.5)
  // =========================================================================
  {
    id: 'isk-p9-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: High-Context and Low-Context Communication Across Cultures',
    passage: PASSAGE_9,
    question: "According to Edward T. Hall's framework, where does the primary burden of clarity rest in low-context cultures?",
    type: 'single',
    options: [
      { id: 'A', text: 'On the listener to read subtle nonverbal cues' },
      { id: 'B', text: 'On the speaker or writer to be explicit and direct' },
      { id: 'C', text: 'On third-party translators' },
      { id: 'D', text: 'On unspoken historical traditions' }
    ],
    correctAnswers: ['B'],
    explanation: 'In low-context cultures, the speaker or writer bears responsibility for making the message explicit and self-explanatory.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p9-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: High-Context and Low-Context Communication Across Cultures',
    passage: PASSAGE_9,
    question: 'What does "reading the air" imply in high-context communication?',
    type: 'single',
    options: [
      { id: 'A', text: 'Checking office air quality sensors' },
      { id: 'B', text: 'Interpreting implicit meaning through tone, relationship dynamics, and subtle situational cues' },
      { id: 'C', text: 'Reading written transcripts aloud' },
      { id: 'D', text: 'Ignoring nonverbal body language' }
    ],
    correctAnswers: ['B'],
    explanation: 'Listeners in high-context cultures infer meaning from shared context, relational history, tone, and subtle cues.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p9-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: High-Context and Low-Context Communication Across Cultures',
    passage: PASSAGE_9,
    question: 'How might a low-context colleague misinterpret indirect hesitation from a high-context peer?',
    type: 'single',
    options: [
      { id: 'A', text: 'As fierce hostility' },
      { id: 'B', text: 'As full agreement or consent' },
      { id: 'C', text: 'As a request for immediate promotion' },
      { id: 'D', text: 'As technical incompetence' }
    ],
    correctAnswers: ['B'],
    explanation: 'Without explicit "no" wording, a low-context listener may mistake polite indirect hesitation for full agreement.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p9-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: High-Context and Low-Context Communication Across Cultures',
    passage: PASSAGE_9,
    question: 'What solution does the passage propose to bridge high-context and low-context misunderstandings?',
    type: 'single',
    options: [
      { id: 'A', text: 'Forcing all employees to adopt low-context bluntness' },
      { id: 'B', text: 'Explicit meta-communication—openly discussing how team members communicate and interpret cues' },
      { id: 'C', text: 'Separating teams by nationality' },
      { id: 'D', text: 'Eliminating verbal feedback' }
    ],
    correctAnswers: ['B'],
    explanation: 'Meta-communication—talking openly about how we communicate—bridges differing cultural norms.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p9-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: High-Context and Low-Context Communication Across Cultures',
    passage: PASSAGE_9,
    question: 'Which countries are cited as examples of predominantly low-context cultures?',
    type: 'single',
    options: [
      { id: 'A', text: 'Japan and India' },
      { id: 'B', text: 'Germany, the Netherlands, and the United States' },
      { id: 'C', text: 'Brazil and Saudi Arabia' },
      { id: 'D', text: 'South Korea and Mexico' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage cites Germany, the Netherlands, and the United States as examples of low-context cultures.',
    difficulty: 'easy',
    status: 'approved'
  },

  // =========================================================================
  // PASSAGE 10 (P10.1 – P10.5)
  // =========================================================================
  {
    id: 'isk-p10-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Microaffirmations and Everyday Accountability',
    passage: PASSAGE_10,
    question: 'According to the passage, what primarily shapes the daily emotional climate of a workplace?',
    type: 'single',
    options: [
      { id: 'A', text: 'Annual legal compliance binders' },
      { id: 'B', text: 'Subtle, recurring micro-behaviors in everyday interactions' },
      { id: 'C', text: 'Executive town halls held twice a year' },
      { id: 'D', text: 'Office architectural design' }
    ],
    correctAnswers: ['B'],
    explanation: 'Everyday micro-behaviors shape the daily emotional climate far more than formal policies alone.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p10-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Microaffirmations and Everyday Accountability',
    passage: PASSAGE_10,
    question: 'Which of the following is given as an example of a microaggression?',
    type: 'single',
    options: [
      { id: 'A', text: "Citing a colleague's expertise in front of stakeholders" },
      { id: 'B', text: "Repeatedly mispronouncing a colleague's name or assuming a minority member holds a junior role" },
      { id: 'C', text: 'Checking in with a peer after a challenging meeting' },
      { id: 'D', text: 'Asking open-ended questions' }
    ],
    correctAnswers: ['B'],
    explanation: 'Repeatedly mispronouncing names, questioning credentials, or assuming junior status are cited as microaggressions.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p10-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Microaffirmations and Everyday Accountability',
    passage: PASSAGE_10,
    question: 'How does the passage define "microaffirmations"?',
    type: 'single',
    options: [
      { id: 'A', text: 'Large annual salary adjustments' },
      { id: 'B', text: 'Small, intentional gestures of respect, inclusion, and validation' },
      { id: 'C', text: 'Automated software praise badges' },
      { id: 'D', text: 'Formal disciplinary warnings' }
    ],
    correctAnswers: ['B'],
    explanation: 'Microaffirmations are small, intentional daily gestures of respect, inclusion, and validation.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p10-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Microaffirmations and Everyday Accountability',
    passage: PASSAGE_10,
    question: 'What negative impact do unchecked microaggressions have on targets?',
    type: 'single',
    options: [
      { id: 'A', text: 'They improve focus and speed' },
      { id: 'B', text: 'They gradually erode morale and cognitive bandwidth' },
      { id: 'C', text: 'They strengthen team loyalty' },
      { id: 'D', text: 'They have no measurable effect' }
    ],
    correctAnswers: ['B'],
    explanation: 'Unchecked microaggressions steadily drain morale and cognitive bandwidth.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'isk-p10-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Microaffirmations and Everyday Accountability',
    passage: PASSAGE_10,
    question: 'Who holds responsibility for building an inclusive workplace according to the concluding sentence?',
    type: 'single',
    options: [
      { id: 'A', text: 'Exclusively senior executives and HR directors' },
      { id: 'B', text: 'Every employee, through shared daily interpersonal choices' },
      { id: 'C', text: 'External diversity consultants' },
      { id: 'D', text: 'Only newly hired managers' }
    ],
    correctAnswers: ['B'],
    explanation: 'Building an inclusive workplace is a shared daily practice accessible to every employee.',
    difficulty: 'easy',
    status: 'approved'
  }
]
