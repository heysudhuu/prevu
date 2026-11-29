import type { CbtQuestion } from '../types'

const SUBJECT_CODE = 'GPB-310'
const SUBJECT_NAME = 'Entrepreneurship Strategy: From Ideation to Exit'
const SEMESTER = 5
const CATEGORY = 'core' as const

const PASSAGE_1 = `[PASSAGE 1 • ESCAPING THE SELF-EMPLOYED TRAP ON THE CASH FLOW QUADRANT]
Many skilled professionals leave corporate employment seeking autonomy, only to discover they have migrated from the Employee (E) quadrant into the Self-Employed (S) quadrant rather than the Business Owner (B) quadrant. In the S quadrant, the founder is the indispensable technician: every client deliverable, sales call, and operational decision passes through their hands. While initial income may rise and flexible scheduling provides relief from rigid office routines, true freedom remains elusive because revenue halts the moment the founder steps away. Transitioning to the B quadrant requires codifying repeatable processes, delegating execution to a capable team, and building systems that generate value independently of the founder's hourly labor.`

const PASSAGE_2 = `[PASSAGE 2 • DESIGN THINKING AND THE POWER OF EXTREME USERS]
Traditional market research often relies on surveying average consumers, which frequently yields incremental feature requests rather than breakthrough insights. Design thinking reverses this approach by immersing innovators in the daily reality of the user—"living like the customer"—and deliberately studying extreme users. When luggage designers shadow airline flight attendants or pilots, they observe acute pain points such as worn wheel bearings, awkward overhead bin dimensions, and rapid zipper fatigue that an occasional vacationer would scarcely notice. Solving the intense challenges of extreme users produces durable, intuitive innovations that subsequently delight mainstream travelers.`

const PASSAGE_3 = `[PASSAGE 3 • NAVIGATING THE INNOVATION S-CURVE AND SINGULARITY]
Every technology evolves along an S-Curve plotting perceived quality against time. In its infancy, progress appears slow as engineers wrestle with foundational hurdles; once resolved, perceived quality accelerates steeply before eventually flattening as physical or architectural limits are reached. Established incumbents invest heavily near the top of the mature S-Curve, chasing marginal refinements for their most demanding clients. Meanwhile, agile startups introduce a simpler, lower-cost alternative on a new S-Curve. The optimal moment for disruption occurs not when the new product is objectively superior on every metric, but when it becomes "good enough" for mainstream customers. Because technological Singularity is compressing innovation cycles, the intervals between successive S-Curves are shrinking rapidly.`

const PASSAGE_4 = `[PASSAGE 4 • BOOTSTRAPPING VERSUS EXTERNAL VENTURE CAPITAL]
Popular startup media often celebrates multi-million-dollar funding announcements as the ultimate badge of entrepreneurial success. Yet raising outside capital is a financing tool, not an achievement in itself. Before pitching investors, founders must ask a fundamental question: must we raise money at all? Raising equity capital before validating customer demand forces founders to surrender large ownership stakes at low pre-money valuations—such as giving away 75% of a venture to raise $3M on a $1M pre-money valuation. By contrast, bootstrapping through customer pre-orders, lean co-working spaces, and phased product launches preserves equity, enforces capital discipline, and strengthens negotiating leverage if growth capital is later sought.`

const PASSAGE_5 = `[PASSAGE 5 • WHY CASH FLOW OUTRANKS PROFIT FOR STARTUP SURVIVAL]
A young enterprise can report healthy accounting profits on its Profit & Loss statement and still collapse from insolvency within months. This paradox arises because accounting revenue is recognized when contracts are billed, whereas payroll, rent, and supplier obligations must be settled in actual cash. Consequently, the Cash Flow Statement is the entrepreneur's most vital financial instrument. Day-to-day liquidity discipline requires tracking three distinct milestones: Booking (signed customer commitments), Billing (invoices issued), and Cash In (cleared funds received in the bank). By monitoring this pipeline alongside the survival rate—the exact number of months the firm can survive without new revenue—founders prevent sudden cash crunches.`

const PASSAGE_6 = `[PASSAGE 6 • VALUE-ADDED PRICING AND FOUNDER-LED SALES]
First-time founders frequently underprice innovative products, assuming a rock-bottom price will accelerate adoption. In practice, cost-plus or artificially low pricing erodes gross margins and signals inferior quality to discerning buyers. Disruptive offerings should instead be priced on value added—anchoring the price to the measurable economic gain or time saved for the customer. Equally important, founders cannot delegate early sales to external agencies or junior hires; the founder must be the first salesperson. Leveraging personal networking to secure initial meetings and uncovering each prospect's personal values, goals, and intrinsic motivations allows founders to refine their pitch before scaling a lightweight Sales Force Automation (SFA) system.`

const PASSAGE_7 = `[PASSAGE 7 • STREAMLINING SALES FORCE AUTOMATION (SFA) FOR STARTUPS]
When adopting a Sales Force Automation (SFA) tool, startups often fall into the trap of buying enterprise suites packed with dozens of complex modules. Rather than boosting sales, bloated software burdens small teams with administrative data entry. An effective early-stage SFA should start with basic functionalities organized around three clear pillars: Prospects (qualified leads), Opportunities (active deals progressing toward closure), and Clients (converted accounts requiring retention and expansion). Keeping operational billing separate in accounting software ensures the sales pipeline remains focused, transparent, and actionable.`

const PASSAGE_8 = `[PASSAGE 8 • THREE PILLARS OF HIGH-PERFORMANCE STARTUP MANAGEMENT]
As a startup grows beyond its founding duo, leadership shifts from individual execution to elevating team performance. Three foundational management rules sustain high standards: Exemplarity, Instantaneity, and Factuality. Exemplarity demands that leaders model the exact discipline and accountability they expect from others. Instantaneity requires delivering praise or corrective feedback immediately after an action occurs rather than waiting for quarterly appraisals. Factuality ensures feedback rests on objective, verifiable facts rather than vague personal judgments. Furthermore, effective leaders praise achievements publicly to inspire the group, while delivering one-minute reprimands strictly in private so dignity is preserved while behavior improves.`

const PASSAGE_9 = `[PASSAGE 9 • DISCIPLINED INTERNATIONAL EXPANSION STRATEGY]
Expanding across borders can unlock massive growth, yet premature internationalization drains cash and fractures leadership focus. Before entering a foreign country, an entrepreneur should first validate repeatable demand within a domestic niche market. Once ready to expand, founders must navigate legal compliance, tax frameworks, and language localization—while recognizing that currency fluctuations can be managed rather than treated as fatal barriers. To establish credible local presence without heavy fixed overhead, smart startups symbolize their arrival by translating their website into the local language, acquiring local mobile numbers, and printing business cards with local contact details before committing to expensive office leases.`

const PASSAGE_10 = `[PASSAGE 10 • ORCHESTRATING A HIGH-VALUE EXIT AND RELATIONSHIP MASTERY]
A successful entrepreneurial exit rarely happens by accident; founders achieve far stronger outcomes when they proactively sell their company rather than passively waiting to be bought out. Timing is decisive: the optimal moment to initiate exit discussions is during peak company momentum, when accelerating revenue and strategic traction command maximum valuation multiples. Throughout negotiations, founders should partner closely with their investors—whose incentives align around maximizing deal value—rather than treating them as adversaries. Ultimately, as an entrepreneur progresses from early founder to senior executive, long-term career success shifts dramatically toward human mastery: 90% relationship skills and 10% technical skills.`

export const GPB310_PASSAGE_QUESTIONS: CbtQuestion[] = [
  // PASSAGE 1 (Q161–Q165)
  {
    id: 'gpb310-p1-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Escaping the Self-Employed Trap on the Cash Flow Quadrant',
    passage: PASSAGE_1,
    question: 'According to Passage 1, why do many professionals fail to achieve true freedom after leaving corporate jobs?',
    type: 'single',
    options: [
      { id: 'A', text: 'They enter the Investor quadrant too quickly.' },
      { id: 'B', text: 'They move into the Self-Employed quadrant where revenue still depends entirely on their personal hourly labor.' },
      { id: 'C', text: 'Corporate laws prevent them from charging clients.' },
      { id: 'D', text: 'They hire too many managers on day one.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Leaving a corporate job often lands professionals in the S quadrant, where revenue still stops if they stop working.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p1-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Escaping the Self-Employed Trap on the Cash Flow Quadrant',
    passage: PASSAGE_1,
    question: 'What happens in the Self-Employed (S) quadrant when the founder takes an extended break?',
    type: 'single',
    options: [
      { id: 'A', text: 'Automated systems double company profits.' },
      { id: 'B', text: 'Revenue stops immediately because the founder is the indispensable technician.' },
      { id: 'C', text: 'Investors inject emergency capital.' },
      { id: 'D', text: 'Operational costs drop to zero while sales continue.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Because every deliverable and decision passes through the founder, stepping away halts revenue.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p1-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Escaping the Self-Employed Trap on the Cash Flow Quadrant',
    passage: PASSAGE_1,
    question: 'Which action is essential for transitioning from the S quadrant to the Business Owner (B) quadrant?',
    type: 'single',
    options: [
      { id: 'A', text: 'Working 100 hours a week personally' },
      { id: 'B', text: 'Codifying repeatable processes, delegating execution, and building independent systems' },
      { id: 'C', text: 'Refusing to hire any team members' },
      { id: 'D', text: 'Returning to a corporate salaried role' }
    ],
    correctAnswers: ['B'],
    explanation: 'Moving to the B quadrant requires repeatable processes, delegation, and systems independent of founder hours.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p1-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Escaping the Self-Employed Trap on the Cash Flow Quadrant',
    passage: PASSAGE_1,
    question: 'What immediate benefit does the passage attribute to flexible scheduling in the S quadrant?',
    type: 'single',
    options: [
      { id: 'A', text: 'Guaranteed passive wealth' },
      { id: 'B', text: 'Relief from rigid corporate office routines' },
      { id: 'C', text: 'Elimination of client deadlines' },
      { id: 'D', text: 'Zero tax liability' }
    ],
    correctAnswers: ['B'],
    explanation: 'Flexible scheduling relieves rigid office routines even though true systemic freedom requires the B quadrant.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p1-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 1: Escaping the Self-Employed Trap on the Cash Flow Quadrant',
    passage: PASSAGE_1,
    question: 'The central theme of Passage 1 is best summarized as:',
    type: 'single',
    options: [
      { id: 'A', text: 'Why corporate employment is always superior to entrepreneurship' },
      { id: 'B', text: 'The structural difference between owning a self-employed job and building a scalable business system' },
      { id: 'C', text: 'How to calculate pre-money startup valuation' },
      { id: 'D', text: 'Legal steps for international subsidiary incorporation' }
    ],
    correctAnswers: ['B'],
    explanation: 'Passage 1 contrasts owning a technician job (S) with building a scalable system (B).',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 2 (Q166–Q170)
  {
    id: 'gpb310-p2-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Design Thinking and the Power of Extreme Users',
    passage: PASSAGE_2,
    question: 'Why does Passage 2 critique traditional market surveys of average consumers?',
    type: 'single',
    options: [
      { id: 'A', text: 'Average consumers refuse to answer surveys.' },
      { id: 'B', text: 'Surveys of average users usually produce incremental tweaks rather than breakthrough insights.' },
      { id: 'C', text: 'Market surveys are prohibited by design schools.' },
      { id: 'D', text: 'Average consumers never purchase luggage.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Average-user surveys tend to yield minor incremental suggestions rather than breakthrough discoveries.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p2-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Design Thinking and the Power of Extreme Users',
    passage: PASSAGE_2,
    question: 'What does "living like the customer" mean in the context of Passage 2?',
    type: 'single',
    options: [
      { id: 'A', text: "Moving into a customer's house permanently" },
      { id: 'B', text: 'Immersing innovators in the real-world daily environment and workflows of users' },
      { id: 'C', text: 'Offering products for free to all consumers' },
      { id: 'D', text: 'Copying competitor marketing brochures' }
    ],
    correctAnswers: ['B'],
    explanation: 'It means observing and experiencing users’ real-world daily routines firsthand.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p2-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Design Thinking and the Power of Extreme Users',
    passage: PASSAGE_2,
    question: 'Which specific pain points do airline flight attendants and pilots reveal to luggage designers?',
    type: 'single',
    options: [
      { id: 'A', text: 'High ticket prices and airport parking fees' },
      { id: 'B', text: 'Worn wheel bearings, awkward overhead bin dimensions, and rapid zipper fatigue' },
      { id: 'C', text: 'Lack of in-flight Wi-Fi' },
      { id: 'D', text: 'Passport renewal delays' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage highlights worn wheel bearings, awkward overhead bin fit, and rapid zipper fatigue.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p2-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Design Thinking and the Power of Extreme Users',
    passage: PASSAGE_2,
    question: 'How do solutions built for extreme users affect the broader mainstream market?',
    type: 'single',
    options: [
      { id: 'A', text: 'They alienate mainstream buyers due to excessive complexity.' },
      { id: 'B', text: 'They result in durable, intuitive innovations that also delight mainstream users.' },
      { id: 'C', text: 'They remain restricted to aviation professionals forever.' },
      { id: 'D', text: 'They increase manufacturing defects.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Solving intense extreme-user pain points yields durable, intuitive products loved by everyday buyers.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p2-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 2: Design Thinking and the Power of Extreme Users',
    passage: PASSAGE_2,
    question: 'Which group functions as an "extreme user" in Passage 2?',
    type: 'single',
    options: [
      { id: 'A', text: 'Occasional holiday vacationers' },
      { id: 'B', text: 'Airline flight attendants and pilots' },
      { id: 'C', text: 'Retail store cashiers' },
      { id: 'D', text: 'Hotel receptionists' }
    ],
    correctAnswers: ['B'],
    explanation: 'Airline flight attendants and pilots serve as extreme luggage users.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 3 (Q171–Q175)
  {
    id: 'gpb310-p3-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: Navigating the Innovation S-Curve and Singularity',
    passage: PASSAGE_3,
    question: 'Which two variables define the axes of the innovation S-Curve described in Passage 3?',
    type: 'single',
    options: [
      { id: 'A', text: 'Revenue and Headcount' },
      { id: 'B', text: 'Perceived quality and Time' },
      { id: 'C', text: 'Debt and Equity' },
      { id: 'D', text: 'Price and Advertising Spend' }
    ],
    correctAnswers: ['B'],
    explanation: 'The S-Curve plots perceived quality against time.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p3-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: Navigating the Innovation S-Curve and Singularity',
    passage: PASSAGE_3,
    question: 'Why does perceived quality flatten near the top of a mature S-Curve?',
    type: 'single',
    options: [
      { id: 'A', text: 'Engineers stop working on the product.' },
      { id: 'B', text: 'The technology approaches its physical or architectural performance limits despite continued investment.' },
      { id: 'C', text: 'Customers stop using technology altogether.' },
      { id: 'D', text: 'Governments cap product quality.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Physical or architectural limits cause diminishing returns near the top of a mature S-Curve.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p3-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: Navigating the Innovation S-Curve and Singularity',
    passage: PASSAGE_3,
    question: 'According to Passage 3, when is the right moment for a startup to disrupt an industry?',
    type: 'single',
    options: [
      { id: 'A', text: 'When the disruptive product surpasses incumbents on every single technical specification' },
      { id: 'B', text: 'When the disruptive product becomes "good enough" to satisfy mainstream customers' },
      { id: 'C', text: 'Only after incumbents declare bankruptcy' },
      { id: 'D', text: 'Twenty years after initial prototype testing' }
    ],
    correctAnswers: ['B'],
    explanation: 'Disruption occurs once the simpler, lower-cost alternative becomes "good enough" for mainstream adoption.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p3-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: Navigating the Innovation S-Curve and Singularity',
    passage: PASSAGE_3,
    question: 'How is technological Singularity impacting S-Curve transitions?',
    type: 'single',
    options: [
      { id: 'A', text: 'It is stretching S-Curves over longer centuries.' },
      { id: 'B', text: 'It is compressing innovation cycles and accelerating the timing of disruptions.' },
      { id: 'C', text: 'It prevents new startups from entering existing markets.' },
      { id: 'D', text: 'It eliminates the need for product quality.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Singularity shrinks the intervals between successive S-Curves.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p3-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 3: Navigating the Innovation S-Curve and Singularity',
    passage: PASSAGE_3,
    question: 'What strategic mistake do incumbents make near the top of their S-Curve?',
    type: 'single',
    options: [
      { id: 'A', text: 'They over-invest in marginal refinements for high-end clients while overlooking simpler disruptive entrants.' },
      { id: 'B', text: 'They cut prices to zero immediately.' },
      { id: 'C', text: 'They abandon their profitable customers prematurely.' },
      { id: 'D', text: 'They refuse to measure perceived quality.' }
    ],
    correctAnswers: ['A'],
    explanation: 'Incumbents focus heavily on demanding high-end clients and miss agile entrants on a new S-Curve.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 4 (Q176–Q180)
  {
    id: 'gpb310-p4-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Bootstrapping Versus External Venture Capital',
    passage: PASSAGE_4,
    question: 'What is the first question Passage 4 advises founders to ask before approaching investors?',
    type: 'single',
    options: [
      { id: 'A', text: 'Which venture fund has the largest office?' },
      { id: 'B', text: 'Whether they actually must raise outside money at all' },
      { id: 'C', text: 'How quickly they can spend $3M on advertising' },
      { id: 'D', text: 'What IPO ticker symbol to reserve' }
    ],
    correctAnswers: ['B'],
    explanation: 'Founders should first ask whether raising external capital is truly necessary.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p4-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Bootstrapping Versus External Venture Capital',
    passage: PASSAGE_4,
    question: 'In the example cited in Passage 4, raising $3M in exchange for 75% equity implies what pre-money valuation?',
    type: 'single',
    options: [
      { id: 'A', text: '$4M' },
      { id: 'B', text: '$3M' },
      { id: 'C', text: '$1M' },
      { id: 'D', text: '$2.25M' }
    ],
    correctAnswers: ['C'],
    explanation: 'The passage explicitly notes giving away 75% to raise $3M on a $1M pre-money valuation.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p4-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Bootstrapping Versus External Venture Capital',
    passage: PASSAGE_4,
    question: 'Which consequence results from raising external equity before validating customer demand?',
    type: 'single',
    options: [
      { id: 'A', text: 'Founders retain 100% ownership.' },
      { id: 'B', text: 'Founders suffer heavy equity dilution at low valuations.' },
      { id: 'C', text: 'Customer acquisition becomes effortless.' },
      { id: 'D', text: 'Operating expenses disappear.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Pre-validation fundraising forces founders to give up large equity stakes at low valuations.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p4-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Bootstrapping Versus External Venture Capital',
    passage: PASSAGE_4,
    question: 'How does bootstrapping benefit an early-stage venture according to Passage 4?',
    type: 'single',
    options: [
      { id: 'A', text: 'It guarantees instant monopoly status.' },
      { id: 'B', text: 'It preserves founder equity, enforces capital discipline, and builds leverage for any future fundraising.' },
      { id: 'C', text: 'It eliminates the need for paying customers.' },
      { id: 'D', text: 'It prevents competitors from launching products.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Bootstrapping protects ownership, enforces discipline, and strengthens later negotiating leverage.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p4-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 4: Bootstrapping Versus External Venture Capital',
    passage: PASSAGE_4,
    question: 'How does Passage 4 characterize raising outside venture capital?',
    type: 'single',
    options: [
      { id: 'A', text: 'As the ultimate proof of product-market fit' },
      { id: 'B', text: 'As a financing tool rather than an achievement in itself' },
      { id: 'C', text: 'As a mandatory legal requirement for all startups' },
      { id: 'D', text: 'As the only way to open a B2C business' }
    ],
    correctAnswers: ['B'],
    explanation: 'The passage states that raising capital is a financing tool, not an achievement in itself.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 5 (Q181–Q185)
  {
    id: 'gpb310-p5-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Why Cash Flow Outranks Profit for Startup Survival',
    passage: PASSAGE_5,
    question: 'Why can a startup with positive accounting profits still go bankrupt according to Passage 5?',
    type: 'single',
    options: [
      { id: 'A', text: 'Accounting profits are taxed at 100%.' },
      { id: 'B', text: 'Revenue is recorded when billed, while operational expenses require actual cleared cash that may not have arrived yet.' },
      { id: 'C', text: 'Profitable companies cannot open bank accounts.' },
      { id: 'D', text: 'Payroll can be paid using uncollected invoices.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Expenses require cleared cash, whereas accounting revenue is booked upon billing.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p5-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Why Cash Flow Outranks Profit for Startup Survival',
    passage: PASSAGE_5,
    question: 'Which financial statement does Passage 5 identify as the most vital for an entrepreneur?',
    type: 'single',
    options: [
      { id: 'A', text: 'Balance Sheet' },
      { id: 'B', text: 'Profit & Loss Statement' },
      { id: 'C', text: 'Cash Flow Statement' },
      { id: 'D', text: 'Statement of Shareholder Equity' }
    ],
    correctAnswers: ['C'],
    explanation: 'The Cash Flow Statement is described as the entrepreneur’s most vital financial instrument.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p5-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Why Cash Flow Outranks Profit for Startup Survival',
    passage: PASSAGE_5,
    question: 'What are the three sequential milestones recommended for daily cash management?',
    type: 'single',
    options: [
      { id: 'A', text: 'Ideation, Prototyping, Exit' },
      { id: 'B', text: 'Booking, Billing, and Cash In' },
      { id: 'C', text: 'Hiring, Training, Reprimanding' },
      { id: 'D', text: 'Borrowing, Spending, Liquidating' }
    ],
    correctAnswers: ['B'],
    explanation: 'Booking, Billing, and Cash In form the daily cash-tracking pipeline.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p5-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Why Cash Flow Outranks Profit for Startup Survival',
    passage: PASSAGE_5,
    question: 'How is a startup’s "survival rate" defined in Passage 5?',
    type: 'single',
    options: [
      { id: 'A', text: 'The percentage of employees retained each year' },
      { id: 'B', text: 'The exact number of months the firm can continue operating without new revenue' },
      { id: 'C', text: 'The ratio of gross profit to net debt' },
      { id: 'D', text: 'The number of competitors exiting the market' }
    ],
    correctAnswers: ['B'],
    explanation: 'Survival rate (runway) is the number of months a firm can operate without new revenue.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p5-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 5: Why Cash Flow Outranks Profit for Startup Survival',
    passage: PASSAGE_5,
    question: "Which milestone represents actual cleared funds available in the company's bank account?",
    type: 'single',
    options: [
      { id: 'A', text: 'Booking' },
      { id: 'B', text: 'Billing' },
      { id: 'C', text: 'Cash In' },
      { id: 'D', text: 'Gross Margin' }
    ],
    correctAnswers: ['C'],
    explanation: 'Cash In represents cleared funds received in the bank.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 6 (Q186–Q190)
  {
    id: 'gpb310-p6-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Value-Added Pricing and Founder-Led Sales',
    passage: PASSAGE_6,
    question: 'What negative consequences arise from setting artificially low prices for innovative products?',
    type: 'single',
    options: [
      { id: 'A', text: 'Excessively high profit margins' },
      { id: 'B', text: 'Eroded gross margins and a perception of inferior quality among buyers' },
      { id: 'C', text: 'Immediate enterprise market dominance' },
      { id: 'D', text: 'Reduced customer support inquiries' }
    ],
    correctAnswers: ['B'],
    explanation: 'Artificially low prices shrink margins and signal poor quality to discerning buyers.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p6-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Value-Added Pricing and Founder-Led Sales',
    passage: PASSAGE_6,
    question: 'How does Value-Added Pricing determine the price of a disruptive product?',
    type: 'single',
    options: [
      { id: 'A', text: 'By adding a fixed 10% markup to server costs' },
      { id: 'B', text: 'By anchoring the price to the measurable economic gain or time saved for the customer' },
      { id: 'C', text: "By copying the cheapest competitor's price" },
      { id: 'D', text: 'By letting customers pay whatever they wish' }
    ],
    correctAnswers: ['B'],
    explanation: 'Value-Added Pricing ties price to quantifiable customer value delivered.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p6-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Value-Added Pricing and Founder-Led Sales',
    passage: PASSAGE_6,
    question: 'Who must serve as the very first salesperson in a startup according to Passage 6?',
    type: 'single',
    options: [
      { id: 'A', text: 'An external marketing agency' },
      { id: 'B', text: 'A junior sales intern' },
      { id: 'C', text: 'The founder' },
      { id: 'D', text: 'An automated chatbot' }
    ],
    correctAnswers: ['C'],
    explanation: 'The founder must be the first salesperson before delegating.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p6-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Value-Added Pricing and Founder-Led Sales',
    passage: PASSAGE_6,
    question: 'Which technique is highlighted as most effective for securing initial sales meetings?',
    type: 'single',
    options: [
      { id: 'A', text: 'Leveraging personal networking' },
      { id: 'B', text: 'Sending unsolicited bulk faxes' },
      { id: 'C', text: 'Buying billboard advertisements' },
      { id: 'D', text: 'Cold-calling random phone directory numbers' }
    ],
    correctAnswers: ['A'],
    explanation: 'Personal networking secures warm, high-trust initial sales meetings.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p6-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 6: Value-Added Pricing and Founder-Led Sales',
    passage: PASSAGE_6,
    question: 'What prospect insights help a founder tailor the product benefit phase of a sales pitch?',
    type: 'single',
    options: [
      { id: 'A', text: 'Personal values, goals, and intrinsic motivations' },
      { id: 'B', text: 'Favorite vacation destinations and hobbies' },
      { id: 'C', text: 'Personal bank account balances' },
      { id: 'D', text: 'High school graduation year' }
    ],
    correctAnswers: ['A'],
    explanation: 'Uncovering personal values, goals, and intrinsic motivations lets founders tailor the benefit pitch.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 7 (Q191–Q195)
  {
    id: 'gpb310-p7-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Streamlining Sales Force Automation (SFA) for Startups',
    passage: PASSAGE_7,
    question: 'Why do enterprise SFA platforms with dozens of complex modules hinder early-stage startups?',
    type: 'single',
    options: [
      { id: 'A', text: 'They cannot store more than ten contacts.' },
      { id: 'B', text: 'They burden small teams with excessive administrative data entry instead of selling.' },
      { id: 'C', text: 'They automatically send invoices to prospects.' },
      { id: 'D', text: 'They are prohibited for B2B companies.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Bloated SFA suites create heavy data-entry overhead that slows down selling.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p7-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Streamlining Sales Force Automation (SFA) for Startups',
    passage: PASSAGE_7,
    question: 'What are the three core pillars of an effective startup SFA system?',
    type: 'single',
    options: [
      { id: 'A', text: 'Bills, Taxes, Payroll' },
      { id: 'B', text: 'Prospects, Opportunities, and Clients' },
      { id: 'C', text: 'Ideation, Prototyping, Patenting' },
      { id: 'D', text: 'Marketing, PR, Legal' }
    ],
    correctAnswers: ['B'],
    explanation: 'Early-stage SFA systems organize around Prospects, Opportunities, and Clients.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p7-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Streamlining Sales Force Automation (SFA) for Startups',
    passage: PASSAGE_7,
    question: 'How does Passage 7 define "Opportunities" within the SFA pipeline?',
    type: 'single',
    options: [
      { id: 'A', text: 'Unqualified cold email lists' },
      { id: 'B', text: 'Active deals progressing toward closure' },
      { id: 'C', text: 'Former clients who canceled subscriptions' },
      { id: 'D', text: 'Unpaid supplier invoices' }
    ],
    correctAnswers: ['B'],
    explanation: 'Opportunities are active deals progressing toward closure.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p7-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Streamlining Sales Force Automation (SFA) for Startups',
    passage: PASSAGE_7,
    question: 'Where should operational billing and invoicing be managed according to Passage 7?',
    type: 'single',
    options: [
      { id: 'A', text: 'Inside the SFA Opportunities tab' },
      { id: 'B', text: 'Separately in dedicated accounting software' },
      { id: 'C', text: 'On handwritten sticky notes' },
      { id: 'D', text: 'Inside the employee recruitment portal' }
    ],
    correctAnswers: ['B'],
    explanation: 'Billing should remain separate in accounting software to keep the CRM pipeline focused.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p7-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 7: Streamlining Sales Force Automation (SFA) for Startups',
    passage: PASSAGE_7,
    question: 'What level of functionality should a startup choose when initially adopting an SFA platform?',
    type: 'single',
    options: [
      { id: 'A', text: 'Maximum enterprise customization' },
      { id: 'B', text: 'Basic functionalities aligned with core pipeline tracking' },
      { id: 'C', text: 'Zero software tools until IPO' },
      { id: 'D', text: 'Full ERP manufacturing modules' }
    ],
    correctAnswers: ['B'],
    explanation: 'Startups should begin with simple, core pipeline tracking functionalities.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 8 (Q196–Q200)
  {
    id: 'gpb310-p8-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Three Pillars of High-Performance Startup Management',
    passage: PASSAGE_8,
    question: 'Which three management rules are highlighted in Passage 8?',
    type: 'single',
    options: [
      { id: 'A', text: 'Secrecy, Authority, Speed' },
      { id: 'B', text: 'Exemplarity, Instantaneity, and Factuality' },
      { id: 'C', text: 'Delegation, Automation, Outsourcing' },
      { id: 'D', text: 'Charisma, Intuition, Aggression' }
    ],
    correctAnswers: ['B'],
    explanation: 'Passage 8 highlights Exemplarity, Instantaneity, and Factuality.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p8-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Three Pillars of High-Performance Startup Management',
    passage: PASSAGE_8,
    question: 'What does "Instantaneity" require when managing team members?',
    type: 'single',
    options: [
      { id: 'A', text: 'Waiting until annual performance reviews to give feedback' },
      { id: 'B', text: 'Delivering praise or corrective feedback immediately after an action takes place' },
      { id: 'C', text: 'Changing project deadlines every morning' },
      { id: 'D', text: 'Replacing employees every quarter' }
    ],
    correctAnswers: ['B'],
    explanation: 'Instantaneity means giving timely praise or correction right after the behavior occurs.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p8-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Three Pillars of High-Performance Startup Management',
    passage: PASSAGE_8,
    question: 'How does "Factuality" improve managerial feedback?',
    type: 'single',
    options: [
      { id: 'A', text: 'By relying on personal rumors and emotional impressions' },
      { id: 'B', text: 'By grounding discussions in objective, verifiable facts rather than vague judgments' },
      { id: 'C', text: 'By avoiding difficult conversations altogether' },
      { id: 'D', text: 'By comparing employees publicly on a leaderboard' }
    ],
    correctAnswers: ['B'],
    explanation: 'Factuality grounds feedback in objective, verifiable facts.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p8-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Three Pillars of High-Performance Startup Management',
    passage: PASSAGE_8,
    question: 'According to Passage 8, where should one-minute reprimands be delivered?',
    type: 'single',
    options: [
      { id: 'A', text: 'In front of the entire company during all-hands meetings' },
      { id: 'B', text: 'Strictly in private to preserve individual dignity while correcting behavior' },
      { id: 'C', text: 'On public social media channels' },
      { id: 'D', text: 'Via group text messages' }
    ],
    correctAnswers: ['B'],
    explanation: 'One-minute reprimands are delivered strictly in private so dignity is preserved.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p8-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 8: Three Pillars of High-Performance Startup Management',
    passage: PASSAGE_8,
    question: 'Why should managers praise employee achievements in public?',
    type: 'single',
    options: [
      { id: 'A', text: 'To embarrass underperforming colleagues' },
      { id: 'B', text: 'To inspire the wider team and reinforce positive performance standards' },
      { id: 'C', text: 'To avoid paying performance bonuses' },
      { id: 'D', text: 'To satisfy external auditors' }
    ],
    correctAnswers: ['B'],
    explanation: 'Public praise inspires the group and sets clear positive benchmarks.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 9 (Q201–Q205)
  {
    id: 'gpb310-p9-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: Disciplined International Expansion Strategy',
    passage: PASSAGE_9,
    question: 'What prerequisite should an entrepreneur achieve before expanding into a foreign country?',
    type: 'single',
    options: [
      { id: 'A', text: 'Opening subsidiaries in ten countries simultaneously' },
      { id: 'B', text: 'Validating repeatable demand within a domestic niche market' },
      { id: 'C', text: 'Exhausting all domestic cash reserves' },
      { id: 'D', text: 'Buying commercial real estate abroad' }
    ],
    correctAnswers: ['B'],
    explanation: 'Founders should first validate repeatable demand in a domestic niche market.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p9-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: Disciplined International Expansion Strategy',
    passage: PASSAGE_9,
    question: "Which three low-cost actions symbolize a company's credible local arrival in a new country?",
    type: 'single',
    options: [
      { id: 'A', text: 'Buying a local skyscraper, hiring 500 staff, and launching TV ads' },
      { id: 'B', text: 'Translating the website into the local language, obtaining local mobile numbers, and printing local business cards' },
      { id: 'C', text: 'Keeping English-only materials and foreign phone numbers' },
      { id: 'D', text: 'Changing the core product features without user testing' }
    ],
    correctAnswers: ['B'],
    explanation: 'Website translation, local mobile numbers, and local business cards create credible local presence.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p9-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: Disciplined International Expansion Strategy',
    passage: PASSAGE_9,
    question: 'Why should startups delay leasing expensive dedicated offices when entering a new foreign market?',
    type: 'single',
    options: [
      { id: 'A', text: 'Foreign companies are barred from signing leases.' },
      { id: 'B', text: 'Avoiding heavy fixed overhead preserves cash while local traction is being established.' },
      { id: 'C', text: 'Local customers refuse to visit offices.' },
      { id: 'D', text: 'Internet access is unavailable in commercial buildings.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Delaying costly leases preserves cash while proving local demand.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p9-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: Disciplined International Expansion Strategy',
    passage: PASSAGE_9,
    question: 'What risks arise from premature international expansion according to Passage 9?',
    type: 'single',
    options: [
      { id: 'A', text: 'Excessive domestic profit margins' },
      { id: 'B', text: 'Cash drain and fractured leadership focus' },
      { id: 'C', text: 'Automatic regulatory exemption' },
      { id: 'D', text: 'Immediate acquisition offers' }
    ],
    correctAnswers: ['B'],
    explanation: 'Premature expansion drains cash and fractures leadership attention.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p9-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 9: Disciplined International Expansion Strategy',
    passage: PASSAGE_9,
    question: 'Which regulatory and operational areas must be addressed when establishing an overseas presence?',
    type: 'single',
    options: [
      { id: 'A', text: 'Legal compliance, tax frameworks, and language localization' },
      { id: 'B', text: 'Strictly local sports sponsorships' },
      { id: 'C', text: 'Domestic agricultural subsidies' },
      { id: 'D', text: 'None of the above' }
    ],
    correctAnswers: ['A'],
    explanation: 'Founders must navigate legal compliance, tax frameworks, and language localization.',
    difficulty: 'easy',
    status: 'approved'
  },

  // PASSAGE 10 (Q206–Q210)
  {
    id: 'gpb310-p10-q1',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Orchestrating a High-Value Exit and Relationship Mastery',
    passage: PASSAGE_10,
    question: 'According to Passage 10, how does proactively selling a company compare to waiting to be bought out?',
    type: 'single',
    options: [
      { id: 'A', text: 'Waiting to be bought out always yields higher multiples.' },
      { id: 'B', text: 'Proactively selling a company produces far stronger strategic and financial outcomes.' },
      { id: 'C', text: 'Both approaches yield identical valuations.' },
      { id: 'D', text: 'Proactively selling is illegal for venture-backed firms.' }
    ],
    correctAnswers: ['B'],
    explanation: 'Proactively managing a sale yields stronger outcomes than passively waiting for inbound offers.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p10-q2',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Orchestrating a High-Value Exit and Relationship Mastery',
    passage: PASSAGE_10,
    question: "When is the optimal moment to trigger a company's exit strategy?",
    type: 'single',
    options: [
      { id: 'A', text: 'After revenue has declined for eight consecutive quarters' },
      { id: 'B', text: 'During peak company momentum when accelerating growth commands maximum valuation multiples' },
      { id: 'C', text: 'Immediately upon incorporating the company' },
      { id: 'D', text: 'When cash reserves reach zero' }
    ],
    correctAnswers: ['B'],
    explanation: 'Peak momentum commands the highest strategic valuation multiples.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p10-q3',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Orchestrating a High-Value Exit and Relationship Mastery',
    passage: PASSAGE_10,
    question: 'How should founders interact with their existing investors during exit negotiations?',
    type: 'single',
    options: [
      { id: 'A', text: 'Exclude investors from all M&A discussions' },
      { id: 'B', text: 'Partner closely with investors to maximize overall deal value' },
      { id: 'C', text: 'Treat investors as hostile competitors' },
      { id: 'D', text: 'Negotiate separate secret discounts with buyers' }
    ],
    correctAnswers: ['B'],
    explanation: 'Founders and investors align around maximizing total deal value.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p10-q4',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Orchestrating a High-Value Exit and Relationship Mastery',
    passage: PASSAGE_10,
    question: 'At senior levels of an entrepreneurial and executive career, what skill ratio drives success?',
    type: 'single',
    options: [
      { id: 'A', text: '90% technical skills and 10% relationship skills' },
      { id: 'B', text: '50% technical skills and 50% relationship skills' },
      { id: 'C', text: '90% relationship skills and 10% technical skills' },
      { id: 'D', text: '100% technical skills and 0% relationship skills' }
    ],
    correctAnswers: ['C'],
    explanation: 'Senior leadership success shifts to 90% relationship mastery and 10% technical skills.',
    difficulty: 'easy',
    status: 'approved'
  },
  {
    id: 'gpb310-p10-q5',
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
    partName: 'Part II: Unseen Reading Comprehension Passages',
    sectionName: 'Passage 10: Orchestrating a High-Value Exit and Relationship Mastery',
    passage: PASSAGE_10,
    question: 'Why do acquirers pay higher valuation multiples during peak company momentum?',
    type: 'single',
    options: [
      { id: 'A', text: 'Accelerating revenue and strategic traction signal strong future upside and lower integration risk.' },
      { id: 'B', text: 'Tax regulations require higher payments during growth phases.' },
      { id: 'C', text: 'Momentum reduces the need for legal contracts.' },
      { id: 'D', text: 'Stagnant companies refuse to sell.' }
    ],
    correctAnswers: ['A'],
    explanation: 'Strong growth momentum demonstrates future upside and reduces buyer risk.',
    difficulty: 'easy',
    status: 'approved'
  }
]
