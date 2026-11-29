import type { CbtQuestion } from '../types'

const SUBJECT_CODE = 'GPB-502'
const SUBJECT_NAME = 'Introduction to Management (PRDV221)'
const SEMESTER = 5
const CATEGORY = 'core' as const

const PASSAGE_1 = `[PASSAGE 1 • FROM INDIVIDUAL STAR TO FIRST-TIME MANAGER]
When Elena was promoted from senior software engineer to engineering team lead at Veridian Cloud Systems, she assumed her primary value lay in writing the cleanest, fastest code on the team. During her first month, whenever a junior developer encountered a complex bug, Elena took over the keyboard and fixed it herself within minutes. While her personal output remained impressive, project milestones began slipping, junior engineers grew hesitant to attempt difficult modules, and Elena found herself working twelve-hour days without completing her quarterly roadmap. Only after her director pointed out that her role had fundamentally shifted did Elena realize that management is not about being the best individual player—it is about multiplying the capability of the entire team through coaching, delegation, and clear expectations.`

const PASSAGE_2 = `[PASSAGE 2 • EFFICIENCY VS. EFFECTIVENESS AT APEX LOGISTICS]
Apex Regional Logistics prides itself on operating the lowest-cost warehousing network in the Midwest. Last year, Operations Director Marcus implemented an automated routing algorithm that cut fuel consumption by 18% and reduced warehouse labor overtime by 22%. On paper, every cost-per-mile metric looked extraordinary. However, the new routing system prioritized full truckloads over delivery windows, causing 35% of Apex's retail clients to receive seasonal merchandise two weeks late. By year-end, three major retail accounts canceled their contracts, resulting in a 14% drop in total revenue. The board reminded Marcus that minimizing resource waste means very little if the organization fails to fulfill its core customer promise.`

const PASSAGE_3 = `[PASSAGE 3 • MINTZBERG'S MANAGERIAL ROLES IN ACTION DURING A SUPPLY CRISIS]
When a severe winter storm closed two major highway corridors in northern Europe, Regional Supply Manager Henrik faced an immediate crisis at Nordic MedTech. At 6:00 a.m., he reviewed satellite weather feeds and carrier delay logs to assess the scope of the disruption. By 7:30 a.m., he convened an emergency briefing to share verified inventory numbers with his warehouse leads and reallocated emergency air-freight funds from the Q2 marketing reserve. Before noon, Henrik contacted a rival medical distributor to arrange a temporary shared charter flight and issued a formal statement to hospital procurement officers detailing revised arrival times.`

const PASSAGE_4 = `[PASSAGE 4 • THE POLC CYCLE IN A COMMUNITY HOSPITAL]
Faced with rising patient wait times in its outpatient clinic, St. Jude Community Health initiated a structured turnaround. First, Clinic Director Dr. Priya Nair established a clear target: reduce average patient check-in-to-consultation wait times from 48 minutes to under 20 minutes within six months. Next, she redesigned clinic workflows, created dedicated triage nurse stations, and clarified reporting lines between intake clerks and physicians. Throughout the rollout, Dr. Nair held weekly huddles to inspire staff, recognize collaborative problem-solving, and address burnout concerns. Finally, she installed a real-time digital dashboard tracking daily wait times, adjusting nurse shift schedules whenever afternoon bottlenecks appeared.`

const PASSAGE_5 = `[PASSAGE 5 • EMOTIONAL INTELLIGENCE UNDER PRESSURE]
During a tense quarterly product review, Marketing Manager Devon noticed his heart racing when the VP of Sales publicly blamed Devon's team for sluggish enterprise leads. Rather than snapping back defensively in front of twenty colleagues, Devon took a slow breath, acknowledged the sales team's pressure, and asked to review the lead-qualification data together after the meeting. Later that afternoon, Devon met privately with the VP, listened carefully to the field reps' frustrations, and uncovered a misalignment in how both departments defined a "qualified lead." By remaining composed and seeking to understand the other perspective, Devon turned a potential departmental feud into a joint pipeline overhaul.`

const PASSAGE_6 = `[PASSAGE 6 • HERZBERG'S MOTIVATION THEORY IN A CUSTOMER SUPPORT CENTER]
ClearWave Telecom experienced 45% annual turnover among its technical support specialists. Assuming money was the sole issue, management raised base pay by 12%, upgraded office chairs, and installed free espresso machines. Within three months, complaints about office comfort disappeared, yet voluntary resignations remained stubbornly high. Exit interviews revealed that specialists felt trapped in rigid scripts, had zero authority to issue even minor $15 billing credits without supervisor sign-off, and saw no pathway for skill growth. Management subsequently empowered specialists to resolve routine credits independently, created peer-mentoring badges, and introduced career progression tiers—cutting turnover in half within eight months.`

const PASSAGE_7 = `[PASSAGE 7 • OVERCOMING GROUPTHINK AT HORIZON AEROSPACE]
During design reviews for a lightweight drone battery housing, Horizon Aerospace's twelve-person engineering committee rapidly converged on a single composite alloy championed by the committee's charismatic chair. Junior engineers noticed potential thermal stress vulnerabilities during high-altitude testing, yet stayed silent so as not to disrupt the team's enthusiastic consensus. Recognizing the danger of premature agreement, Project Director Sonia restructured the next review: she withheld her own opinion until the end, split the committee into two independent sub-teams to critique the design, and formally appointed a rotating "devil's advocate" to test worst-case failure scenarios. The sub-teams uncovered a critical thermal expansion flaw before expensive tooling began.`

const PASSAGE_8 = `[PASSAGE 8 • ETHICAL LEADERSHIP AND STAKEHOLDER TRUST]
Two weeks before launching its flagship organic snack bar, Meadowbrook Foods discovered that a third-party oat supplier had experienced trace cross-contamination with non-organic grain. Because the contamination posed no health hazard and was undetectable without specialized laboratory testing, a junior brand manager suggested launching on schedule and quietly switching suppliers for the second batch. CEO Hannah Patel rejected the proposal immediately. She delayed the launch by three weeks, notified retail partners transparently, and destroyed the affected packaging—absorbing a $180,000 short-term loss. Within six months, Meadowbrook's transparent honesty earned national press praise and boosted retail shelf orders by 40%.`

const PASSAGE_9 = `[PASSAGE 9 • CONTINGENCY MANAGEMENT ACROSS GLOBAL TEAMS]
When Global Operations VP Samir took over software delivery teams in Munich, Bangalore, and Austin, he initially mandated a single daily stand-up meeting at 8:00 a.m. U.S. Central Time and standardized all feedback into blunt, direct written critiques. Within weeks, engagement fell across two offices: Bangalore engineers struggled with late-night call fatigue, while Munich engineers felt the lack of structured architectural documentation created ambiguity. Samir abandoned his rigid one-size-fits-all mandate, instituted rotating meeting windows, paired concise written specs with collaborative design reviews, and adapted his communication style to each team's workflow norms. Sprint velocity climbed 28% across all three hubs.`

const PASSAGE_10 = `[PASSAGE 10 • LEADING ORGANIZATIONAL CHANGE THROUGH LEWIN'S MODEL]
For fifteen years, Crestview Insurance processed claims using legacy paper folders, resulting in an average 21-day payout cycle. When Chief Operating Officer Rachel announced a shift to a cloud-based digital claims platform, veteran adjusters feared job cuts and resisted the transition. Rather than forcing the software overnight, Rachel first shared transparent customer-loss data showing why the 21-day cycle threatened company survival and guaranteed zero layoffs during the transition. Next, she trained peer "change champions" in every unit, rolled out the software in manageable phases, and offered hands-on coaching. Once adjusters mastered the system and payout times dropped to four days, Rachel updated performance metrics and celebrated team milestones to solidify the new workflow.`

export const GPB502_PASSAGE_QUESTIONS: CbtQuestion[] = [
  // PASSAGE 1 (Q161–Q165)
  {
    id: 'gpb502-p1-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 1: From Individual Star to First-Time Manager',
    passage: PASSAGE_1,
    question: 'What core managerial mistake did Elena make during her first month as team lead?',
    type: 'single',
    options: [
      { id: 'A', text: 'She delegated too many critical tasks to untrained staff' },
      { id: 'B', text: 'She continued operating as an individual contributor instead of developing and empowering her team' },
      { id: 'C', text: 'She refused to assist junior engineers when bugs appeared' },
      { id: 'D', text: 'She spent too much time on long-term strategic planning' }
    ],
    correctAnswers: ['B'],
    explanation: 'Elena fixed bugs herself instead of coaching and delegating to her team.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p1-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 1: From Individual Star to First-Time Manager',
    passage: PASSAGE_1,
    question: "What unintended consequence did Elena's behavior have on her junior developers?",
    type: 'single',
    options: [
      { id: 'A', text: 'They became overconfident and ignored code reviews' },
      { id: 'B', text: 'They grew hesitant to tackle difficult modules independently' },
      { id: 'C', text: 'They requested transfers to the marketing department' },
      { id: 'D', text: 'They finished the quarterly roadmap ahead of schedule' }
    ],
    correctAnswers: ['B'],
    explanation: 'By taking over the keyboard, Elena made junior engineers hesitant to attempt complex tasks.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p1-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 1: From Individual Star to First-Time Manager',
    passage: PASSAGE_1,
    question: "According to the passage, how should a new manager's value be measured?",
    type: 'single',
    options: [
      { id: 'A', text: 'By the volume of solitary technical work the manager personally completes' },
      { id: 'B', text: 'By how effectively the manager multiplies the capability and output of the entire team' },
      { id: 'C', text: 'By the number of hours the manager stays at the office' },
      { id: 'D', text: 'By eliminating all junior positions' }
    ],
    correctAnswers: ['B'],
    explanation: 'Management multiplies the capability of the entire team rather than relying on solo heroics.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p1-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 1: From Individual Star to First-Time Manager',
    passage: PASSAGE_1,
    question: "Which three practices did Elena's director highlight as central to her new leadership role?",
    type: 'single',
    options: [
      { id: 'A', text: 'Coding, auditing, and overtime' },
      { id: 'B', text: 'Coaching, delegation, and clear expectations' },
      { id: 'C', text: 'Micromanagement, secrecy, and competition' },
      { id: 'D', text: 'Budgeting, recruiting, and firing' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage specifies coaching, delegation, and clear expectations.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p1-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 1: From Individual Star to First-Time Manager',
    passage: PASSAGE_1,
    question: "In Robert Katz's managerial skills framework, Elena initially over-relied on her ________ skills while underutilizing her ________ skills.",
    type: 'single',
    options: [
      { id: 'A', text: 'conceptual; technical' },
      { id: 'B', text: 'technical; human' },
      { id: 'C', text: 'financial; clerical' },
      { id: 'D', text: 'interpersonal; mathematical' }
    ],
    correctAnswers: ['B'],
    explanation: 'Elena relied too heavily on her technical coding skills while underutilizing human/coaching skills.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 2 (Q166–Q170)
  {
    id: 'gpb502-p2-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 2: Efficiency vs. Effectiveness at Apex Logistics',
    passage: PASSAGE_2,
    question: "How would management theorists classify Apex Logistics' performance under Marcus's new routing algorithm?",
    type: 'single',
    options: [
      { id: 'A', text: 'High effectiveness, low efficiency' },
      { id: 'B', text: 'High efficiency, low effectiveness' },
      { id: 'C', text: 'Both high efficiency and high effectiveness' },
      { id: 'D', text: 'Neither efficient nor effective' }
    ],
    correctAnswers: ['B'],
    explanation: 'Cutting fuel and overtime achieved high efficiency, while missing delivery windows caused low effectiveness.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p2-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 2: Efficiency vs. Effectiveness at Apex Logistics',
    passage: PASSAGE_2,
    question: 'Which evidence in the passage demonstrates that Marcus achieved high operational efficiency?',
    type: 'single',
    options: [
      { id: 'A', text: 'Three major retail accounts canceled their contracts' },
      { id: 'B', text: 'Fuel consumption fell by 18% and warehouse labor overtime dropped by 22%' },
      { id: 'C', text: '35% of clients received late deliveries' },
      { id: 'D', text: 'Total revenue declined by 14%' }
    ],
    correctAnswers: ['B'],
    explanation: 'The 18% fuel reduction and 22% overtime drop reflect strong resource efficiency.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p2-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 2: Efficiency vs. Effectiveness at Apex Logistics',
    passage: PASSAGE_2,
    question: 'Why did Apex Logistics fail on the dimension of effectiveness?',
    type: 'single',
    options: [
      { id: 'A', text: 'It spent too much money on fuel' },
      { id: 'B', text: 'It failed to achieve the primary organizational goal of timely delivery and customer retention' },
      { id: 'C', text: 'It hired too many warehouse supervisors' },
      { id: 'D', text: 'It refused to use computer software' }
    ],
    correctAnswers: ['B'],
    explanation: 'Late deliveries drove away key retail accounts, failing the core customer goal.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p2-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 2: Efficiency vs. Effectiveness at Apex Logistics',
    passage: PASSAGE_2,
    question: 'What fundamental lesson did the board emphasize to Marcus?',
    type: 'single',
    options: [
      { id: 'A', text: 'Fuel costs should never be tracked' },
      { id: 'B', text: 'Minimizing resource waste cannot compensate for failing to achieve core customer outcomes' },
      { id: 'C', text: 'Retail clients do not care about delivery deadlines' },
      { id: 'D', text: 'Automation should be banned in logistics' }
    ],
    correctAnswers: ['B'],
    explanation: 'Efficiency without effectiveness still fails the organization.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p2-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 2: Efficiency vs. Effectiveness at Apex Logistics',
    passage: PASSAGE_2,
    question: 'To restore balance between efficiency and effectiveness, Marcus should revise the algorithm to:',
    type: 'single',
    options: [
      { id: 'A', text: 'Ignore fuel costs completely' },
      { id: 'B', text: 'Optimize fuel and labor usage within strict constraints that guarantee on-time delivery windows' },
      { id: 'C', text: 'Eliminate all retail clients' },
      { id: 'D', text: 'Double warehouse overtime' }
    ],
    correctAnswers: ['B'],
    explanation: 'Cost optimization must operate inside strict on-time delivery constraints.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 3 (Q171–Q175)
  {
    id: 'gpb502-p3-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 3: Mintzberg's Managerial Roles in Action During a Supply Crisis",
    passage: PASSAGE_3,
    question: 'When Henrik reviewed satellite weather feeds and carrier delay logs at 6:00 a.m., which Mintzberg role was he performing?',
    type: 'single',
    options: [
      { id: 'A', text: 'Figurehead' },
      { id: 'B', text: 'Monitor' },
      { id: 'C', text: 'Spokesperson' },
      { id: 'D', text: 'Negotiator' }
    ],
    correctAnswers: ['B'],
    explanation: 'Scanning weather feeds and delay logs to gather operational intelligence is the Monitor role.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p3-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 3: Mintzberg's Managerial Roles in Action During a Supply Crisis",
    passage: PASSAGE_3,
    question: 'Sharing verified inventory numbers with his internal warehouse leads at 7:30 a.m. illustrates which informational role?',
    type: 'single',
    options: [
      { id: 'A', text: 'Disseminator' },
      { id: 'B', text: 'Spokesperson' },
      { id: 'C', text: 'Figurehead' },
      { id: 'D', text: 'Liaison' }
    ],
    correctAnswers: ['A'],
    explanation: 'Distributing internal intelligence to team leads is the Disseminator role.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p3-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 3: Mintzberg's Managerial Roles in Action During a Supply Crisis",
    passage: PASSAGE_3,
    question: 'Reallocating emergency air-freight funds from the Q2 marketing reserve exemplifies which decisional role?',
    type: 'single',
    options: [
      { id: 'A', text: 'Disturbance Handler' },
      { id: 'B', text: 'Resource Allocator' },
      { id: 'C', text: 'Monitor' },
      { id: 'D', text: 'Figurehead' }
    ],
    correctAnswers: ['B'],
    explanation: 'Shifting budget funds to urgent air freight exemplifies the Resource Allocator role.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p3-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 3: Mintzberg's Managerial Roles in Action During a Supply Crisis",
    passage: PASSAGE_3,
    question: 'Contacting an external distributor to arrange a shared charter flight demonstrates which interpersonal role?',
    type: 'single',
    options: [
      { id: 'A', text: 'Liaison' },
      { id: 'B', text: 'Figurehead' },
      { id: 'C', text: 'Disseminator' },
      { id: 'D', text: 'Spokesperson' }
    ],
    correctAnswers: ['A'],
    explanation: 'Coordinating with external peers/partners is the Liaison role.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p3-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 3: Mintzberg's Managerial Roles in Action During a Supply Crisis",
    passage: PASSAGE_3,
    question: 'Issuing a formal statement to external hospital procurement officers detailing revised arrival times reflects which Mintzberg role?',
    type: 'single',
    options: [
      { id: 'A', text: 'Monitor' },
      { id: 'B', text: 'Spokesperson' },
      { id: 'C', text: 'Entrepreneur' },
      { id: 'D', text: 'Disseminator' }
    ],
    correctAnswers: ['B'],
    explanation: 'Issuing official external updates to clients is the Spokesperson role.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 4 (Q176–Q180)
  {
    id: 'gpb502-p4-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 4: The POLC Cycle in a Community Hospital',
    passage: PASSAGE_4,
    question: 'Setting the target to reduce average wait times from 48 minutes to under 20 minutes within six months represents which management function?',
    type: 'single',
    options: [
      { id: 'A', text: 'Controlling' },
      { id: 'B', text: 'Organizing' },
      { id: 'C', text: 'Planning' },
      { id: 'D', text: 'Leading' }
    ],
    correctAnswers: ['C'],
    explanation: 'Establishing measurable targets and timelines is Planning.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p4-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 4: The POLC Cycle in a Community Hospital',
    passage: PASSAGE_4,
    question: 'Redesigning workflows, creating triage stations, and clarifying reporting lines correspond to which function?',
    type: 'single',
    options: [
      { id: 'A', text: 'Organizing' },
      { id: 'B', text: 'Controlling' },
      { id: 'C', text: 'Leading' },
      { id: 'D', text: 'Forecasting' }
    ],
    correctAnswers: ['A'],
    explanation: 'Structuring workflows, roles, and reporting relationships is Organizing.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p4-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 4: The POLC Cycle in a Community Hospital',
    passage: PASSAGE_4,
    question: 'Holding weekly huddles to inspire staff, recognize collaboration, and address burnout illustrates which POLC function?',
    type: 'single',
    options: [
      { id: 'A', text: 'Planning' },
      { id: 'B', text: 'Leading' },
      { id: 'C', text: 'Controlling' },
      { id: 'D', text: 'Budgeting' }
    ],
    correctAnswers: ['B'],
    explanation: 'Motivating, recognizing, and supporting staff is Leading.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p4-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 4: The POLC Cycle in a Community Hospital',
    passage: PASSAGE_4,
    question: 'Using a real-time digital dashboard to track wait times and adjusting shift schedules when bottlenecks occur demonstrates:',
    type: 'single',
    options: [
      { id: 'A', text: 'Controlling' },
      { id: 'B', text: 'Planning' },
      { id: 'C', text: 'Organizing' },
      { id: 'D', text: 'Outsourcing' }
    ],
    correctAnswers: ['A'],
    explanation: 'Monitoring performance metrics and making adjustments is Controlling.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p4-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 4: The POLC Cycle in a Community Hospital',
    passage: PASSAGE_4,
    question: "What type of control does Dr. Nair's real-time digital dashboard represent when used to adjust schedules during active clinic hours?",
    type: 'single',
    options: [
      { id: 'A', text: 'Feedforward control' },
      { id: 'B', text: 'Concurrent control' },
      { id: 'C', text: 'Post-action feedback control' },
      { id: 'D', text: 'Historical audit control' }
    ],
    correctAnswers: ['B'],
    explanation: 'Adjusting operations in real time while clinic care is underway is concurrent control.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 5 (Q181–Q185)
  {
    id: 'gpb502-p5-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 5: Emotional Intelligence Under Pressure',
    passage: PASSAGE_5,
    question: 'Noticing his own racing heart and defensive impulse during the tense meeting demonstrates which element of Emotional Intelligence?',
    type: 'single',
    options: [
      { id: 'A', text: 'Self-awareness' },
      { id: 'B', text: 'Social loafing' },
      { id: 'C', text: 'Coercive power' },
      { id: 'D', text: 'Groupthink' }
    ],
    correctAnswers: ['A'],
    explanation: 'Recognizing internal physiological and emotional reactions in the moment is self-awareness.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p5-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 5: Emotional Intelligence Under Pressure',
    passage: PASSAGE_5,
    question: 'Choosing to pause and respond calmly instead of snapping back publicly exemplifies:',
    type: 'single',
    options: [
      { id: 'A', text: 'Self-regulation' },
      { id: 'B', text: 'Ethnocentrism' },
      { id: 'C', text: 'Micromanagement' },
      { id: 'D', text: 'Avoidance bias' }
    ],
    correctAnswers: ['A'],
    explanation: 'Pausing to control a defensive impulse is self-regulation.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p5-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 5: Emotional Intelligence Under Pressure',
    passage: PASSAGE_5,
    question: "Listening carefully to the field sales reps' frustrations to understand their perspective reflects:",
    type: 'single',
    options: [
      { id: 'A', text: 'Empathy' },
      { id: 'B', text: 'Autocratic control' },
      { id: 'C', text: 'Escalation of commitment' },
      { id: 'D', text: 'Halo effect' }
    ],
    correctAnswers: ['A'],
    explanation: 'Seeking to understand colleagues’ frustrations and perspectives demonstrates empathy.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p5-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 5: Emotional Intelligence Under Pressure',
    passage: PASSAGE_5,
    question: 'What root cause did Devon uncover by approaching the VP of Sales constructively?',
    type: 'single',
    options: [
      { id: 'A', text: 'The marketing budget had been stolen' },
      { id: 'B', text: 'Both departments used different definitions of a "qualified lead"' },
      { id: 'C', text: 'Enterprise customers no longer existed' },
      { id: 'D', text: 'The VP of Sales was resigning' }
    ],
    correctAnswers: ['B'],
    explanation: 'Constructive dialogue revealed a definitional mismatch around what counted as a "qualified lead."',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p5-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 5: Emotional Intelligence Under Pressure',
    passage: PASSAGE_5,
    question: 'Which conflict-handling style did Devon ultimately apply to achieve a joint pipeline overhaul?',
    type: 'single',
    options: [
      { id: 'A', text: 'Competing' },
      { id: 'B', text: 'Avoiding' },
      { id: 'C', text: 'Collaborating' },
      { id: 'D', text: 'Surrendering' }
    ],
    correctAnswers: ['C'],
    explanation: 'Working jointly with the VP to solve the shared problem exemplifies Collaborating.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 6 (Q186–Q190)
  {
    id: 'gpb502-p6-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 6: Herzberg's Motivation Theory in a Customer Support Center",
    passage: PASSAGE_6,
    question: "In Herzberg's Two-Factor Theory, raising base pay, upgrading chairs, and adding espresso machines addressed which category of factors?",
    type: 'single',
    options: [
      { id: 'A', text: 'Intrinsic motivators' },
      { id: 'B', text: 'Hygiene factors' },
      { id: 'C', text: 'Self-actualization needs' },
      { id: 'D', text: 'Transformational visions' }
    ],
    correctAnswers: ['B'],
    explanation: 'Base pay and physical workplace amenities are hygiene factors.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p6-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 6: Herzberg's Motivation Theory in a Customer Support Center",
    passage: PASSAGE_6,
    question: 'Why did the initial upgrades eliminate comfort complaints without reducing employee turnover?',
    type: 'single',
    options: [
      { id: 'A', text: 'Because base pay was raised too high' },
      { id: 'B', text: 'Because improving hygiene factors prevents dissatisfaction, but true motivation requires intrinsic growth, autonomy, and achievement' },
      { id: 'C', text: 'Because espresso machines caused equipment failures' },
      { id: 'D', text: 'Because employees disliked comfortable chairs' }
    ],
    correctAnswers: ['B'],
    explanation: 'Hygiene factors remove dissatisfaction, whereas motivators drive engagement and retention.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p6-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 6: Herzberg's Motivation Theory in a Customer Support Center",
    passage: PASSAGE_6,
    question: 'Allowing specialists to issue $15 billing credits independently is an example of:',
    type: 'single',
    options: [
      { id: 'A', text: 'Micromanagement' },
      { id: 'B', text: 'Employee empowerment and job enrichment' },
      { id: 'C', text: 'Centralization of authority' },
      { id: 'D', text: 'Coercive control' }
    ],
    correctAnswers: ['B'],
    explanation: 'Granting autonomous problem-solving authority exemplifies empowerment and job enrichment.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p6-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 6: Herzberg's Motivation Theory in a Customer Support Center",
    passage: PASSAGE_6,
    question: "Introducing career progression tiers and peer-mentoring recognition directly activated Herzberg's:",
    type: 'single',
    options: [
      { id: 'A', text: 'Hygiene factors' },
      { id: 'B', text: 'Motivator factors' },
      { id: 'C', text: 'Bureaucratic rules' },
      { id: 'D', text: 'Theory X assumptions' }
    ],
    correctAnswers: ['B'],
    explanation: 'Recognition and career advancement are core Herzberg motivator factors.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p6-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 6: Herzberg's Motivation Theory in a Customer Support Center",
    passage: PASSAGE_6,
    question: "What was the measurable organizational outcome of ClearWave's second intervention?",
    type: 'single',
    options: [
      { id: 'A', text: 'Turnover doubled within six months' },
      { id: 'B', text: 'Employee turnover was cut in half within eight months' },
      { id: 'C', text: 'Customer calls stopped entirely' },
      { id: 'D', text: 'Base salaries were reduced by 20%' }
    ],
    correctAnswers: ['B'],
    explanation: 'Turnover dropped by 50% within eight months of introducing empowerment and growth paths.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 7 (Q191–Q195)
  {
    id: 'gpb502-p7-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 7: Overcoming Groupthink at Horizon Aerospace',
    passage: PASSAGE_7,
    question: "Which group decision-making pathology initially threatened Horizon Aerospace's engineering committee?",
    type: 'single',
    options: [
      { id: 'A', text: 'Social loafing' },
      { id: 'B', text: 'Groupthink' },
      { id: 'C', text: 'Cultural ethnocentrism' },
      { id: 'D', text: 'Role ambiguity' }
    ],
    correctAnswers: ['B'],
    explanation: 'Premature consensus suppressing dissent is groupthink.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p7-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 7: Overcoming Groupthink at Horizon Aerospace',
    passage: PASSAGE_7,
    question: 'Why did junior engineers withhold their concerns about thermal stress during the initial meeting?',
    type: 'single',
    options: [
      { id: 'A', text: 'They lacked technical knowledge of composite alloys' },
      { id: 'B', text: 'They prioritized preserving group harmony and avoiding disagreement with the charismatic chair' },
      { id: 'C', text: 'They wanted the project to fail' },
      { id: 'D', text: 'They were not invited to the meeting' }
    ],
    correctAnswers: ['B'],
    explanation: 'They stayed silent to avoid disrupting enthusiastic consensus around the charismatic chair.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p7-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 7: Overcoming Groupthink at Horizon Aerospace',
    passage: PASSAGE_7,
    question: 'Which three safeguards did Project Director Sonia implement to improve decision quality?',
    type: 'single',
    options: [
      { id: 'A', text: 'Shortening meetings, banning questions, and voting publicly' },
      { id: 'B', text: "Withholding her opinion initially, creating independent sub-teams, and appointing a rotating devil's advocate" },
      { id: 'C', text: 'Replacing all junior engineers, outsourcing testing, and ignoring thermal data' },
      { id: 'D', text: 'Relying solely on intuition' }
    ],
    correctAnswers: ['B'],
    explanation: 'Sonia withheld her view, split into independent sub-teams, and appointed a devil’s advocate.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p7-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 7: Overcoming Groupthink at Horizon Aerospace',
    passage: PASSAGE_7,
    question: "How did Sonia's actions transform conflict within the committee?",
    type: 'single',
    options: [
      { id: 'A', text: 'She created destructive personal hostility' },
      { id: 'B', text: 'She fostered constructive functional conflict that exposed a critical engineering flaw early' },
      { id: 'C', text: 'She eliminated all technical debate' },
      { id: 'D', text: 'She delayed the project indefinitely' }
    ],
    correctAnswers: ['B'],
    explanation: 'Structured critique generated functional conflict that caught the thermal flaw before tooling.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p7-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 7: Overcoming Groupthink at Horizon Aerospace',
    passage: PASSAGE_7,
    question: 'Discovering the thermal expansion flaw before tooling began represents which type of quality control benefit?',
    type: 'single',
    options: [
      { id: 'A', text: 'Feedforward prevention of costly manufacturing defects' },
      { id: 'B', text: 'Post-recall customer compensation' },
      { id: 'C', text: 'Punitive disciplinary action' },
      { id: 'D', text: 'Financial auditing' }
    ],
    correctAnswers: ['A'],
    explanation: 'Catching flaws before manufacturing tooling begins is feedforward prevention.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 8 (Q196–Q200)
  {
    id: 'gpb502-p8-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 8: Ethical Leadership and Stakeholder Trust',
    passage: PASSAGE_8,
    question: 'What ethical dilemma did Meadowbrook Foods face prior to its product launch?',
    type: 'single',
    options: [
      { id: 'A', text: 'Whether to raise retail prices by 50%' },
      { id: 'B', text: 'Whether to launch on time by concealing trace non-organic cross-contamination or delay the launch to uphold product integrity' },
      { id: 'C', text: 'Whether to acquire its third-party oat supplier' },
      { id: 'D', text: 'Whether to lay off factory workers' }
    ],
    correctAnswers: ['B'],
    explanation: 'The dilemma pitted on-time convenience against honest organic product integrity.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p8-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 8: Ethical Leadership and Stakeholder Trust',
    passage: PASSAGE_8,
    question: "Which groups of stakeholders were protected by CEO Hannah Patel's decision?",
    type: 'single',
    options: [
      { id: 'A', text: 'Only short-term day traders' },
      { id: 'B', text: 'Consumers, retail partners, and the long-term reputation of Meadowbrook employees' },
      { id: 'C', text: 'Only the negligent third-party oat supplier' },
      { id: 'D', text: 'Competing snack brands' }
    ],
    correctAnswers: ['B'],
    explanation: 'Transparent action protected consumers, retail partners, and employees’ long-term reputation.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p8-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 8: Ethical Leadership and Stakeholder Trust',
    passage: PASSAGE_8,
    question: "Why was the junior brand manager's proposal ethically unacceptable despite posing no immediate health hazard?",
    type: 'single',
    options: [
      { id: 'A', text: "It would have violated customer trust and misrepresented the product's organic certification" },
      { id: 'B', text: 'It would have saved too much money' },
      { id: 'C', text: 'It required printing new barcodes' },
      { id: 'D', text: 'It slowed down the launch' }
    ],
    correctAnswers: ['A'],
    explanation: 'Shipping contaminated batches as organic would deceive buyers and break trust.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p8-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 8: Ethical Leadership and Stakeholder Trust',
    passage: PASSAGE_8,
    question: "What does Hannah Patel's willingness to absorb a $180,000 short-term loss demonstrate about ethical management?",
    type: 'single',
    options: [
      { id: 'A', text: 'Ethical principles are only followed when they are cost-free' },
      { id: 'B', text: 'Principled leadership prioritizes integrity and stakeholder trust over short-term convenience, often generating stronger long-term value' },
      { id: 'C', text: 'Financial losses always guarantee higher sales' },
      { id: 'D', text: 'Quality testing is unnecessary' }
    ],
    correctAnswers: ['B'],
    explanation: 'Ethical integrity builds lasting stakeholder trust that strengthens long-term business performance.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p8-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 8: Ethical Leadership and Stakeholder Trust',
    passage: PASSAGE_8,
    question: 'Which base of power did Hannah Patel strengthen among her staff and retail partners through her transparent action?',
    type: 'single',
    options: [
      { id: 'A', text: 'Coercive power' },
      { id: 'B', text: 'Referent power' },
      { id: 'C', text: 'Autocratic fear' },
      { id: 'D', text: 'Bureaucratic apathy' }
    ],
    correctAnswers: ['B'],
    explanation: 'Demonstrating courage and integrity earns admiration and respect—Referent power.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 9 (Q201–Q205)
  {
    id: 'gpb502-p9-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 9: Contingency Management Across Global Teams',
    passage: PASSAGE_9,
    question: "Which management perspective best explains why Samir's initial uniform policy failed while his adapted approach succeeded?",
    type: 'single',
    options: [
      { id: 'A', text: 'Scientific Management ("one best way")' },
      { id: 'B', text: 'The Contingency Approach' },
      { id: 'C', text: 'Theory X coercion' },
      { id: 'D', text: 'Classical Bureaucracy' }
    ],
    correctAnswers: ['B'],
    explanation: 'Adapting management practices to each team’s context exemplifies the Contingency Approach.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p9-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 9: Contingency Management Across Global Teams',
    passage: PASSAGE_9,
    question: "What flaw in Samir's initial approach caused fatigue in the Bangalore office?",
    type: 'single',
    options: [
      { id: 'A', text: 'Scheduling all meetings at 8:00 a.m. U.S. Central Time without accounting for global time zones' },
      { id: 'B', text: 'Giving Bangalore engineers too many holidays' },
      { id: 'C', text: 'Requiring handwritten code' },
      { id: 'D', text: 'Eliminating internet access' }
    ],
    correctAnswers: ['A'],
    explanation: 'Fixed 8:00 a.m. U.S. Central stand-ups forced Bangalore engineers onto late-night calls.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p9-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 9: Contingency Management Across Global Teams',
    passage: PASSAGE_9,
    question: 'How did Samir address the operational needs of the Munich engineering team?',
    type: 'single',
    options: [
      { id: 'A', text: 'By eliminating all written documentation' },
      { id: 'B', text: 'By pairing concise written specifications with collaborative design reviews' },
      { id: 'C', text: 'By closing the Munich office' },
      { id: 'D', text: 'By assigning them exclusively to marketing tasks' }
    ],
    correctAnswers: ['B'],
    explanation: 'Providing structured written specs with design reviews resolved Munich’s ambiguity.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p9-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 9: Contingency Management Across Global Teams',
    passage: PASSAGE_9,
    question: "Which managerial skill set was most instrumental in Samir's turnaround across three countries?",
    type: 'single',
    options: [
      { id: 'A', text: 'Cross-cultural competence and situational adaptability' },
      { id: 'B', text: 'Ethnocentric rigidity' },
      { id: 'C', text: 'Strict autocratic enforcement' },
      { id: 'D', text: 'Financial auditing' }
    ],
    correctAnswers: ['A'],
    explanation: 'Cultural awareness and situational flexibility turned performance around across all three hubs.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p9-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: 'Passage 9: Contingency Management Across Global Teams',
    passage: PASSAGE_9,
    question: "What measurable performance gain followed Samir's contingency-based adjustments?",
    type: 'single',
    options: [
      { id: 'A', text: 'Sprint velocity increased by 28% across all three hubs' },
      { id: 'B', text: 'Headcount was reduced by 28%' },
      { id: 'C', text: 'All meetings were permanently canceled' },
      { id: 'D', text: 'Overtime tripled' }
    ],
    correctAnswers: ['A'],
    explanation: 'Sprint velocity rose 28% across Munich, Bangalore, and Austin.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 10 (Q206–Q210)
  {
    id: 'gpb502-p10-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 10: Leading Organizational Change Through Lewin's Model",
    passage: PASSAGE_10,
    question: "Sharing transparent customer-loss data and guaranteeing zero layoffs to overcome initial complacency and fear corresponds to which stage of Kurt Lewin's change model?",
    type: 'single',
    options: [
      { id: 'A', text: 'Refreezing' },
      { id: 'B', text: 'Unfreezing' },
      { id: 'C', text: 'Adjourning' },
      { id: 'D', text: 'Benchmarking' }
    ],
    correctAnswers: ['B'],
    explanation: 'Building urgency and lowering resistance prepares the organization for change—Unfreezing.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p10-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 10: Leading Organizational Change Through Lewin's Model",
    passage: PASSAGE_10,
    question: 'Training peer "change champions," rolling out the platform in phases, and providing hands-on coaching represent which stage of Lewin\'s model?',
    type: 'single',
    options: [
      { id: 'A', text: 'Unfreezing' },
      { id: 'B', text: 'Changing (Moving)' },
      { id: 'C', text: 'Refreezing' },
      { id: 'D', text: 'Downsizing' }
    ],
    correctAnswers: ['B'],
    explanation: 'Implementing new workflows, training champions, and coaching staff constitute Changing (Moving).',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p10-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 10: Leading Organizational Change Through Lewin's Model",
    passage: PASSAGE_10,
    question: 'Updating performance metrics and celebrating team milestones after the four-day payout cycle was achieved represents:',
    type: 'single',
    options: [
      { id: 'A', text: 'Unfreezing' },
      { id: 'B', text: 'Refreezing' },
      { id: 'C', text: 'Storming' },
      { id: 'D', text: 'Satisficing' }
    ],
    correctAnswers: ['B'],
    explanation: 'Reinforcing new metrics and celebrating milestones locks in the new behavior—Refreezing.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p10-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 10: Leading Organizational Change Through Lewin's Model",
    passage: PASSAGE_10,
    question: 'What was the primary reason veteran claims adjusters initially resisted the digital transition?',
    type: 'single',
    options: [
      { id: 'A', text: 'They preferred working longer hours' },
      { id: 'B', text: 'Fear of job cuts and uncertainty surrounding unfamiliar technology' },
      { id: 'C', text: 'They wanted customers to wait 30 days for payouts' },
      { id: 'D', text: 'The cloud platform was slower than paper folders' }
    ],
    correctAnswers: ['B'],
    explanation: 'Adjusters feared layoffs and felt uncertain about unfamiliar digital tools.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb502-p10-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Passages & Applied Comprehension (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Passages & Applied Comprehension',
    sectionName: "Passage 10: Leading Organizational Change Through Lewin's Model",
    passage: PASSAGE_10,
    question: 'By how many days did Crestview Insurance reduce its average claims payout cycle after completing the change process?',
    type: 'single',
    options: [
      { id: 'A', text: '4 days' },
      { id: 'B', text: '17 days (from 21 days down to 4 days)' },
      { id: 'C', text: '21 days' },
      { id: 'D', text: '25 days' }
    ],
    correctAnswers: ['B'],
    explanation: 'The payout cycle dropped from 21 days to 4 days, a reduction of 17 days.',
    difficulty: 'easy',
    status: 'approved'
  }
]
