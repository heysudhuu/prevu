import { CbtSubject, CbtQuestion, CbtSubjectOverride, CbtQuestionOverride, CbtSubjectTopic } from './types'
import { FSO307_QUESTIONS } from './questions/fso307'
import { APT301_QUESTIONS, LOG301_QUESTIONS } from './questions/apt301'
import { ACP101_QUESTIONS } from './questions/acp101'
import { UHV101_QUESTIONS } from './questions/uhv101'
import { UHV1_QUESTIONS } from './questions/uhv1'
import { ENT101_QUESTIONS } from './questions/ent101'
import { COA201_QUESTIONS } from './questions/coa201'
import { CPE301_QUESTIONS } from './questions/cpe301'
import { GP101_QUESTIONS } from './questions/gp101'
import { TSK201_QUESTIONS } from './questions/tsk201'
import { PSY101_QUESTIONS } from './questions/psy101'
import { GP102_QUESTIONS } from './questions/gp102'
import { TMP201_QUESTIONS } from './questions/tmp201'
import { SDG101_QUESTIONS } from './questions/sdg101'
import { ISK101_QUESTIONS } from './questions/isk101'
import { GPB310_QUESTIONS } from './questions/gpb310'
import { GPB502_QUESTIONS } from './questions/gpb502'
import { FIN301_QUESTIONS } from './questions/fin301'
import { CRM101_QUESTIONS } from './questions/crm101'
import { UCT294_QUESTIONS } from './questions/uct294'
import { GEE101_QUESTIONS } from './questions/gee101'
import { AAO260_QUESTIONS } from './questions/aao260'
import { AEO381_QUESTIONS } from './questions/aeo381'
import { AEO382_QUESTIONS } from './questions/aeo382'
import { AGO217_QUESTIONS } from './questions/ago217'
import { AGO218_QUESTIONS } from './questions/ago218'
import { AGO219_QUESTIONS } from './questions/ago219'
import { AGO220_QUESTIONS } from './questions/ago220'
import { AGO221_QUESTIONS } from './questions/ago221'
import { AGO223_QUESTIONS } from './questions/ago223'
import { AGO224_QUESTIONS } from './questions/ago224'
import { ANO441_QUESTIONS } from './questions/ano441'

const REMOTE_CBT_DATA_SLUGS = new Set([
  'ano443', 'ano444', 'aro220', 'aro221', 'aso321', 'aso322', 'aso422', 'aso423',
  'bbo307', 'bbo309', 'beo452', 'blo104', 'blo201', 'blo202', 'blo203', 'blo204',
  'blo205', 'blo206', 'blo207', 'blo208', 'blo209', 'blo210', 'blo211', 'blo212',
  'blo213', 'blo215', 'blo216', 'blo217', 'blo218',
  'blo219', 'blo220', 'blo221', 'blo222', 'blo223', 'blo224', 'blo225', 'blo226',
  'blo227', 'blo228', 'blo229', 'blo230', 'blo231', 'blo232', 'blo233', 'blo234',
  'blo235', 'blo236', 'blo237', 'blo238', 'blo239', 'blo240', 'blo241', 'blo242',
  'blo243', 'blo244', 'blo245', 'blo246', 'blo247', 'blo248', 'blo249', 'blo250',
  'blo251'
])

const remoteQuestionCache = new Map<string, CbtQuestion[]>()

export async function ensureSubjectQuestionsLoaded(subjectCode: string): Promise<void> {
  const slug = subjectCode.toLowerCase().replace(/[^a-z0-9]/g, '')
  if (!REMOTE_CBT_DATA_SLUGS.has(slug) || remoteQuestionCache.has(slug)) return
  if (typeof window === 'undefined') return
  try {
    const res = await fetch(`/cbt-data/${slug}.json`)
    if (!res.ok) return
    const data = (await res.json()) as CbtQuestion[]
    if (Array.isArray(data)) {
      remoteQuestionCache.set(slug, data)
    }
  } catch (err) {
    console.warn(`Failed to load CBT question bank /cbt-data/${slug}.json:`, err)
  }
}

function makeOpenElectiveSubject(
  code: string,
  name: string,
  semester: number,
  year: number,
  questionsOrCounts: CbtQuestion[] | { total: number; core: number; passage: number },
  badgeColor: string,
  description: string
): CbtSubject {
  const isArr = Array.isArray(questionsOrCounts)
  const totalCount = isArr ? questionsOrCounts.length : questionsOrCounts.total
  const coreCount = isArr ? questionsOrCounts.filter(q => q.topic === 'core-syllabus').length : questionsOrCounts.core
  const passageCount = isArr ? questionsOrCounts.filter(q => q.topic === 'unseen-passages').length : questionsOrCounts.passage
  return {
    code,
    name,
    semester,
    year,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: totalCount,
    description,
    topics: [
      'Core Syllabus & Coursera Graded MCQs',
      'Unseen Case-Study Passages (10 Cases)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: totalCount,
        description: `Complete ${totalCount}-question bank across Coursera Graded MCQs and Unseen Case-Study Passages`
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: coreCount,
        description: `${coreCount} Coursera Graded Quizzes & Core Syllabus MCQs`
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: passageCount,
        description: `${passageCount} scenario-based MCQs across 10 Unseen Case-Study Passages`
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor
  }
}

/**
 * Registry of available CBT Mock Test subjects in Prevu
 */
export const CBT_SUBJECTS: CbtSubject[] = [
  {
    code: 'ACP-101',
    name: 'Academic Career and Pathway Planning',
    semester: 1,
    year: 1,
    category: 'core',
    categoryLabel: 'Career & Life Skills (CBT)',
    totalQuestions: ACP101_QUESTIONS.length,
    description: '160 official syllabus-based CBT practice questions across 2 complete sets. Features direct MCQs and passage case studies on self-discovery, academic ethics, career pathways, personal branding, and growth resilience.',
    topics: [
      'Self-Discovery & Academic Readiness',
      'Academic Integrity & Ethics',
      'Career Awareness & Planning',
      'Professional Brand & Communication',
      'Growth Mindset, Resilience & Wellness'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Topics & Case Studies (Mix Practice)',
        count: ACP101_QUESTIONS.length,
        description: 'Complete 160-question CBT exam bank covering all direct MCQs and case-study passages across Set 1 & Set 2'
      },
      {
        id: 'self-discovery',
        name: 'Self-Discovery & Academic Readiness',
        count: ACP101_QUESTIONS.filter(q => q.topic === 'self-discovery').length,
        description: 'Strengths, values, learning styles, active recall, spaced repetition, study habits and academic readiness'
      },
      {
        id: 'academic-integrity',
        name: 'Academic Integrity & Ethics',
        count: ACP101_QUESTIONS.filter(q => q.topic === 'academic-integrity').length,
        description: 'Plagiarism prevention, ethical source attribution, data integrity, and responsible collaborative teamwork'
      },
      {
        id: 'career-planning',
        name: 'Career Awareness & Planning',
        count: ACP101_QUESTIONS.filter(q => q.topic === 'career-planning').length,
        description: 'Career pathway exploration, informational interviews, transferable skills, internships, and 4-year roadmaps'
      },
      {
        id: 'communication-branding',
        name: 'Professional Brand & Communication',
        count: ACP101_QUESTIONS.filter(q => q.topic === 'communication-branding').length,
        description: 'Personal branding, LinkedIn networking, resume presentation, interview skills, and active listening'
      },
      {
        id: 'growth-resilience',
        name: 'Growth Mindset, Resilience & Wellness',
        count: ACP101_QUESTIONS.filter(q => q.topic === 'growth-resilience').length,
        description: 'SMART goals, constructive response to failure, academic wellness, stress management, and mentorship'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-emerald-600 to-teal-600'
  },
  {
    code: 'ENT-101',
    name: 'Entrepreneurship Mindset',
    semester: 1,
    year: 1,
    category: 'core',
    categoryLabel: 'Career & Life Skills (CBT)',
    totalQuestions: ENT101_QUESTIONS.length,
    description: `${ENT101_QUESTIONS.length} complete practice MCQs across Set 1, Set 2 & Set 3 covering opportunity discovery, personas, digital branding, Canva, pricing, responsible AI, capital structure, labour/factories laws, and 33 case-study passages.`,
    topics: [
      'Opportunity, Validation & Personas',
      'Digital Branding, Content & Canva',
      'Revenue, Pricing, Leads & Responsible AI',
      'Customer Feedback, Support & Brand Trust',
      'Finance, Contracts, Growth & Pitching',
      'Entrepreneurship Fundamentals & Business Plans',
      'Capital Structure, Debentures & Finance',
      'Factories Act, Wages & Bonus Laws',
      'Case-Study Passages (Set 3)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Topics & Case Studies (Mix Practice)',
        count: ENT101_QUESTIONS.length,
        description: `Complete ${ENT101_QUESTIONS.length}-question CBT exam bank across Set 1, Set 2, and Set 3`
      },
      {
        id: 'opportunity-personas',
        name: 'Opportunity, Validation & Personas',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'opportunity-personas').length,
        description: 'NEP 2020 context, problem discovery, user interviews, idea validation, customer personas, pain points, and value propositions'
      },
      {
        id: 'digital-branding-content',
        name: 'Digital Branding, Content & Canva',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'digital-branding-content').length,
        description: 'Instagram/YouTube/LinkedIn profiles, bios, taglines, reels, hooks, storyboards, CTAs, Canva visual consistency, and content calendars'
      },
      {
        id: 'revenue-pricing-ai',
        name: 'Revenue, Pricing, Leads & Responsible AI',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'revenue-pricing-ai').length,
        description: 'Advertising, digital products, service revenue models, pricing basics, leads & conversions, and human-reviewed AI workflows'
      },
      {
        id: 'customer-trust-feedback',
        name: 'Customer Feedback, Support & Brand Trust',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'customer-trust-feedback').length,
        description: 'Feedback forms, consent-based testimonials, private order resolution, professional query handling, and brand trust'
      },
      {
        id: 'finance-contracts-scaling',
        name: 'Finance, Contracts, Growth & Pitching',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'finance-contracts-scaling').length,
        description: 'Revenue, operating expenses, profit/loss, basic contracts, funding sources, influencer/referral growth, and pitch decks'
      },
      {
        id: 'entrepreneurship-fundamentals',
        name: 'Entrepreneurship Fundamentals & Business Plans',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'entrepreneurship-fundamentals').length,
        description: 'Entrepreneurial qualities, EDP phases, intrapreneurship, idea generation, project formulation, and government schemes'
      },
      {
        id: 'capital-structure-finance',
        name: 'Capital Structure, Debentures & Finance',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'capital-structure-finance').length,
        description: 'Modigliani-Miller proposition, WACC, levered firms, debentures, factoring, hire purchase, and working capital'
      },
      {
        id: 'labour-industrial-laws',
        name: 'Factories Act, Wages & Bonus Laws',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'labour-industrial-laws').length,
        description: 'Factories Act 1948, Payment of Wages Act 1936, Bonus Act rules, employer duties, and statutory limits'
      },
      {
        id: 'unseen-passages',
        name: 'Case-Study Passages (Set 3 • 17 Passages)',
        count: ENT101_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: `${ENT101_QUESTIONS.filter(q => q.topic === 'unseen-passages').length} scenario & legal case-study MCQs across 17 passages (Shivi, A Ltd., Factories Act cases, Nirma, DonorsChoose, etc.)`
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-violet-600 to-indigo-600'
  },
  {
    code: 'FSO-307',
    name: 'Digital Cyber Forensics & Mobile Device Security',
    semester: 7,
    year: 4,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: FSO307_QUESTIONS.length,
    description: 'Complete 162-question CBT bank covering Digital Cyber Forensics, 10 Unseen Case Study Passages (50 MCQs), Application of AI in Cyber Security, and Mobile Application & Device Security.',
    topics: [
      'Digital Cyber Forensics',
      'Unseen Case Study Passages',
      'Cyber Security: Application of AI',
      'Mobile Application & Device Security',
      'Network & Memory Forensics',
      'Device Integrity & Cryptography'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: FSO307_QUESTIONS.length,
        description: 'Complete 162-question CBT bank across Digital Forensics, Unseen Case Passages, AI Security, and Mobile Device Security'
      },
      {
        id: 'digital-forensics',
        name: 'Digital Cyber Forensics',
        count: FSO307_QUESTIONS.filter(q => q.topic === 'digital-forensics').length,
        description: 'Metadata, chain of custody, hashing (SHA-256), disk imaging (dd, FTK Imager), Volatility memory forensics, and file carving'
      },
      {
        id: 'unseen-passages',
        name: 'Unseen Case Study Passages (10 Cases • 50 MCQs)',
        count: FSO307_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '10 scenario-based unseen case studies (5 sequential MCQs each) covering Digital Forensics, AI Security, and Mobile Forensics'
      },
      {
        id: 'ai-cybersecurity',
        name: 'Cyber Security: Application of AI',
        count: FSO307_QUESTIONS.filter(q => q.topic === 'ai-cybersecurity').length,
        description: 'Supervised & reinforcement learning, anomaly detection, NLP phishing defense, behavioral analytics, and AI ethics'
      },
      {
        id: 'mobile-device-security',
        name: 'Mobile Application & Device Security',
        count: FSO307_QUESTIONS.filter(q => q.topic === 'mobile-device-security').length,
        description: 'Mobile app risks, sandboxing, biometrics, integrity & code signing, TLS communications, and anti-reverse engineering'
      }
    ],
    credits: 3,
    isReady: true,
    badgeColor: 'from-purple-600 to-indigo-600'
  },
  {
    code: 'APT-301',
    name: 'Quantitative Aptitude (Placements)',
    semester: 5,
    year: 3,
    category: 'aptitude',
    categoryLabel: 'Quantitative Aptitude',
    totalQuestions: APT301_QUESTIONS.length,
    description: 'High-frequency quantitative aptitude MCQs for top tech placement drives: Percentages, Ratios, Ages, Profit/Loss, Time & Work, Speed & Distance, Geometry, and Probability.',
    topics: [
      'Percentages',
      'Ratio & Proportion',
      'Problems on Ages',
      'Variation',
      'Profit, Loss & Discount',
      'Simple & Compound Interest',
      'Averages',
      'Mixtures & Alligation',
      'Time, Work & Wages',
      'Pipes & Cisterns',
      'Speed, Time & Distance',
      'Number Theory & Operations',
      'Geometry & Mensuration',
      'Permutations, Combinations & Probability',
      'Data Sufficiency',
      'Data Interpretation & Successive %',
      'Vedic Math & Speed Calculations',
      'Commercial Mathematics & Sets',
      'Mixed Aptitude & Series'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Quant Topics (Mix Practice)',
        count: APT301_QUESTIONS.length,
        description: 'Complete Quantitative Aptitude placement bank across all 19 mathematical modules'
      },
      {
        id: 'percentages',
        name: 'Percentages',
        count: APT301_QUESTIONS.filter(q => q.topic === 'percentages').length,
        description: 'Conversion fractions, price/consumption balance, error percentage, successive change, voters and election ratios'
      },
      {
        id: 'ratio-proportion',
        name: 'Ratio & Proportion',
        count: APT301_QUESTIONS.filter(q => q.topic === 'ratio-proportion').length,
        description: 'Simplifying ratios, division of amounts, compound ratio a:c, and mean proportionals'
      },
      {
        id: 'problems-on-ages',
        name: 'Problems on Ages',
        count: APT301_QUESTIONS.filter(q => q.topic === 'problems-on-ages').length,
        description: 'Linear age systems, mother-daughter ratios, family age differences, and forward time projections'
      },
      {
        id: 'variation',
        name: 'Direct & Inverse Variation',
        count: APT301_QUESTIONS.filter(q => q.topic === 'variation').length,
        description: 'Direct proportionality, inverse proportionality constants, and worker-day variations'
      },
      {
        id: 'profit-loss-discount',
        name: 'Profit, Loss & Discount',
        count: APT301_QUESTIONS.filter(q => q.topic === 'profit-loss-discount').length,
        description: 'Cost price, selling price, successive discounts, and dishonest dealer fraud'
      },
      {
        id: 'commercial-math',
        name: 'Commercial Mathematics & Sets',
        count: APT301_QUESTIONS.filter(q => q.topic === 'commercial-math').length,
        description: 'Venn diagrams overlap, income expenditure savings, margin adjustments, and mark-up over CP'
      },
      {
        id: 'interest',
        name: 'Simple & Compound Interest',
        count: APT301_QUESTIONS.filter(q => q.topic === 'interest').length,
        description: 'Simple interest time and rate formulas, compound amount, and annual compounding'
      },
      {
        id: 'averages',
        name: 'Averages',
        count: APT301_QUESTIONS.filter(q => q.topic === 'averages').length,
        description: 'Arithmetic mean, replacement deviations, and consecutive integer series'
      },
      {
        id: 'mixtures-alligation',
        name: 'Mixtures & Alligation',
        count: APT301_QUESTIONS.filter(q => q.topic === 'mixtures-alligation').length,
        description: 'Acid solution percentages, alligation rule mixing, and repeated milk withdrawal dilution'
      },
      {
        id: 'time-work',
        name: 'Time, Work & Wages',
        count: APT301_QUESTIONS.filter(q => q.topic === 'time-work').length,
        description: 'Combined worker rates, fraction completion, wage distribution, and alternate day schedules'
      },
      {
        id: 'pipes-cisterns',
        name: 'Pipes & Cisterns',
        count: APT301_QUESTIONS.filter(q => q.topic === 'pipes-cisterns').length,
        description: 'Inlet filling rates, drain leaks, and combined multi-hour tank fractions'
      },
      {
        id: 'speed-distance-time',
        name: 'Speed, Time & Distance',
        count: APT301_QUESTIONS.filter(q => q.topic === 'speed-distance-time').length,
        description: 'km/h to m/s conversions, train pole crossing, and harmonic mean average speeds'
      },
      {
        id: 'number-theory',
        name: 'Number Theory & Operations',
        count: APT301_QUESTIONS.filter(q => q.topic === 'number-theory').length,
        description: 'Modulo remainders, prime factorization, cyclicity units digits, and sum of odd integers'
      },
      {
        id: 'geometry-mensuration',
        name: 'Geometry & Mensuration',
        count: APT301_QUESTIONS.filter(q => q.topic === 'geometry-mensuration').length,
        description: 'Regular polygons, interior angles of decagon, triangle inequality, and tethered goat grazing'
      },
      {
        id: 'pnc-probability',
        name: 'PnC & Probability',
        count: APT301_QUESTIONS.filter(q => q.topic === 'pnc-probability').length,
        description: 'Permutations, combinations without repetition, dice sum probabilities, and handshakes'
      },
      {
        id: 'data-sufficiency',
        name: 'Data Sufficiency',
        count: APT301_QUESTIONS.filter(q => q.topic === 'data-sufficiency').length,
        description: 'Train speeds and work rate evaluation from statements I & II'
      },
      {
        id: 'mixed-aptitude',
        name: 'Mixed Aptitude & Series',
        count: APT301_QUESTIONS.filter(q => q.topic === 'mixed-aptitude').length,
        description: 'LCM, 9-sided polygon angle sums, ball draw probability, machine-time scaling, and round-trip speed'
      },
      {
        id: 'vedic-math',
        name: 'Vedic Math & Speed Calculations',
        count: APT301_QUESTIONS.filter(q => q.topic === 'vedic-math').length,
        description: 'Nikhilam, Ekadhikena Purvena, duplex squares, cubes, roots, digit-sum checks, and approximations'
      },
      {
        id: 'data-interpretation',
        name: 'Data Interpretation & Successive %',
        count: APT301_QUESTIONS.filter(q => q.topic === 'data-interpretation').length,
        description: 'Tabular unit sales DI, percentage growth/decline, and successive discount/increase chains'
      }
    ],
    credits: 0,
    isReady: true,
    badgeColor: 'from-emerald-600 to-teal-600'
  },
  {
    code: 'LOG-301',
    name: 'Aptitude',
    semester: 5,
    year: 3,
    category: 'aptitude',
    categoryLabel: 'Aptitude',
    totalQuestions: LOG301_QUESTIONS.length,
    description: 'Dedicated logical reasoning and spatial orientation bank for campus placements: Blood Relations, Direction Sense, Cubes & Dice, Coding-Decoding, Syllogisms, and Analytical Grids.',
    topics: [
      'Blood Relations',
      'Direction & Distance',
      'Cube Slicing & Dice Reasoning',
      'Coding & Decoding',
      'Syllogisms & Deductions',
      'Puzzles & Grid Arrangements',
      'Odd One Out & Analogy'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Logical Topics (Mix Practice)',
        count: LOG301_QUESTIONS.length,
        description: 'Complete Logical Reasoning bank across all 7 analytical & spatial reasoning modules'
      },
      {
        id: 'blood-relations',
        name: 'Blood Relations',
        count: LOG301_QUESTIONS.filter(q => q.topic === 'blood-relations').length,
        description: 'Single-line riddles, maternal uncles, paternal grandmothers, and family tree deductions'
      },
      {
        id: 'direction-distance',
        name: 'Direction & Distance',
        count: LOG301_QUESTIONS.filter(q => q.topic === 'direction-distance').length,
        description: 'Pythagorean displacement, cardinal turns, and relative coordinate positions'
      },
      {
        id: 'cube-dice',
        name: 'Cube Slicing & Dice Reasoning',
        count: LOG301_QUESTIONS.filter(q => q.topic === 'cube-dice').length,
        description: 'Painted 4x4x4 cubes, cuboid painted faces, standard dice opposite face rules, and vertex adjacency'
      },
      {
        id: 'coding-decoding',
        name: 'Coding & Decoding',
        count: LOG301_QUESTIONS.filter(q => q.topic === 'coding-decoding').length,
        description: 'Letter shifts, reverse alphabetical rank values, shared word mapping, and custom arithmetic operators'
      },
      {
        id: 'syllogisms',
        name: 'Syllogisms & Deductions',
        count: LOG301_QUESTIONS.filter(q => q.topic === 'syllogisms').length,
        description: 'Logical deduction, universal affirmative premises, and negative transitivity rules'
      },
      {
        id: 'puzzles-arrangements',
        name: 'Puzzles & Grid Arrangements',
        count: LOG301_QUESTIONS.filter(q => q.topic === 'puzzles-arrangements').length,
        description: 'Linear seating orders, race rankings, box-color matching, and production scheduling'
      },
      {
        id: 'odd-one-out-analogy',
        name: 'Odd One Out & Analogy',
        count: LOG301_QUESTIONS.filter(q => q.topic === 'odd-one-out-analogy').length,
        description: 'Number/alphabet/word classification, verbal/non-verbal analogies, and 180-degree figure rotations'
      }
    ],
    credits: 0,
    isReady: true,
    badgeColor: 'from-amber-500 to-orange-600'
  },
  {
    code: 'UHV-101',
    name: 'Universal Human Values, Ethics and Life Skills-2',
    semester: 1,
    year: 1,
    category: 'uhv',
    categoryLabel: 'UHV (Mandatory CBT)',
    totalQuestions: UHV101_QUESTIONS.length,
    description: 'Complete 165-MCQ CBT bank aligned to Units 1–3: Personal & Professional Values, Social Values, Environmental & Existential Values, and Integrated Case Applications.',
    topics: [
      'Value Education',
      'Character Formation',
      'Power of Mind & Therapeutic Methods',
      'Positive Attitude',
      'Professional Values & Ethics',
      'Right Conduct',
      'Valuing Traditions',
      'Collaboration & Tolerance',
      'Appreciating Diversity',
      'Nurturing Peace',
      'Nature and Nurture',
      'Protection and Conservation',
      'Sustainability in Life',
      'Secured Future',
      'Youth for Climate Regulation',
      'Integrated Application & Case Studies'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All UHV Topics (Units 1–3)',
        count: UHV101_QUESTIONS.length,
        description: 'Complete 165-question CBT exam bank across all 15 syllabus topics and integrated case applications'
      },
      {
        id: 'value-education',
        name: 'Value Education',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'value-education').length,
        description: 'Holistic human competence, self-exploration, Viveka, and harmony in Self, family, society, and nature'
      },
      {
        id: 'character-formation',
        name: 'Character Formation',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'character-formation').length,
        description: 'Samskaras, integrity, Indriya Nigraha, moral courage, self-accountability, and habit reinforcement'
      },
      {
        id: 'power-of-mind',
        name: 'Power of Mind & Therapeutic Methods',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'power-of-mind').length,
        description: 'Mindfulness, Chitta Vritti Nirodha, Pranayama, cognitive reframing, Yoga Nidra, and emotional regulation'
      },
      {
        id: 'positive-attitude',
        name: 'Positive Attitude',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'positive-attitude').length,
        description: 'Growth mindset, proactivity, resilience, learned optimism, Circle of Influence, and avoiding toxic positivity'
      },
      {
        id: 'professional-ethics',
        name: 'Professional Values & Ethics',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'professional-ethics').length,
        description: 'Conflict of interest, whistleblowing, confidentiality, intellectual honesty, CSR, fiduciary duty, and work-life balance'
      },
      {
        id: 'right-conduct',
        name: 'Right Conduct',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'right-conduct').length,
        description: 'Dharma, Ahimsa, Satya, Asteya, Aparigraha, empathy, civic sense, and responsible digital citizenship'
      },
      {
        id: 'valuing-traditions',
        name: 'Valuing Traditions',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'valuing-traditions').length,
        description: 'Atithi Devo Bhava, Vasudhaiva Kutumbakam, Intangible Cultural Heritage, and reform of regressive customs'
      },
      {
        id: 'collaboration-tolerance',
        name: 'Collaboration & Tolerance',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'collaboration-tolerance').length,
        description: 'Synergy, active listening, Paradox of Tolerance, constructive disagreement, and Win-Win conflict resolution'
      },
      {
        id: 'appreciating-diversity',
        name: 'Appreciating Diversity',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'appreciating-diversity').length,
        description: 'Inclusion, equity vs equality, unconscious bias, cognitive diversity, universal design, and cultural competence'
      },
      {
        id: 'nurturing-peace',
        name: 'Nurturing Peace',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'nurturing-peace').length,
        description: 'Positive Peace, Satyagraha, Nonviolent Communication (NVC), restorative justice, and interfaith dialogue'
      },
      {
        id: 'nature-and-nurture',
        name: 'Nature and Nurture',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'nature-and-nurture').length,
        description: 'Four orders of Nature, Biophilia, Deep Ecology, Bhoomi Mata, ecosystem services, and existential responsibility'
      },
      {
        id: 'protection-conservation',
        name: 'Protection and Conservation',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'protection-conservation').length,
        description: 'Preservation vs conservation, Chipko Movement, in-situ conservation, Article 51A(g), Sacred Groves, and Ramsar wetlands'
      },
      {
        id: 'sustainability-in-life',
        name: 'Sustainability in Life',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'sustainability-in-life').length,
        description: 'Triple Bottom Line, 5Rs waste hierarchy, Circular Economy, Ecological Footprint, Mission LiFE, and greenwashing'
      },
      {
        id: 'secured-future',
        name: 'Secured Future',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'secured-future').length,
        description: 'Intergenerational justice, Precautionary Principle, UN SDGs, DRR, Planetary Boundaries, and ethical AI/biotech'
      },
      {
        id: 'youth-climate-regulation',
        name: 'Youth for Climate Regulation',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'youth-climate-regulation').length,
        description: 'Paris Agreement, Carbon Footprint, Climate Justice, green entrepreneurship, Miyawaki forests, and Net-Zero'
      },
      {
        id: 'integrated-case-applications',
        name: 'Integrated Application & Case Studies',
        count: UHV101_QUESTIONS.filter(q => q.topic === 'integrated-case-applications').length,
        description: 'Applied ethical, social, and environmental case scenarios across Units 1–3'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-amber-600 to-orange-600'
  },
  {
    code: 'UHV-1',
    name: 'Universal Human Values 1 (UHV-1)',
    semester: 1,
    year: 1,
    category: 'uhv',
    categoryLabel: 'UHV (Mandatory CBT)',
    totalQuestions: UHV1_QUESTIONS.length,
    description:
      'Complete 120-MCQ CBT bank for UHV-1 across Part I: Core Concepts & Foundations (46 MCQs), Part II: Environment, Ethics & Social Harmony (33 MCQs), and Part III: Reading Comprehension Passages & Case Studies (Passages 1–17, 41 MCQs).',
    topics: [
      'Part I: Core Concepts & Foundations',
      'Part II: Environment, Ethics & Social Harmony',
      'Part III: Reading Comprehension Passages & Case Studies'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All UHV-1 Sections (Mix Practice)',
        count: UHV1_QUESTIONS.length,
        description: 'Complete 120-question UHV-1 CBT bank across Parts I, II, and III (Passages 1–17)'
      },
      {
        id: 'part-1-core-concepts',
        name: 'Part I: Core Concepts & Foundations',
        count: UHV1_QUESTIONS.filter(q => q.topic === 'part-1-core-concepts').length,
        description: 'Peace education, Gandhi & Aurobindo, Patanjali Yoga Sutras, Right Conduct, 4Rs, and diversity foundations (MCQs 1–46)'
      },
      {
        id: 'part-2-environment-ethics',
        name: 'Part II: Environment, Ethics & Social Harmony',
        count: UHV1_QUESTIONS.filter(q => q.topic === 'part-2-environment-ethics').length,
        description: 'Environmental protection, climate change, conservation, traditions, self-confidence, and social harmony (MCQs 47–79)'
      },
      {
        id: 'part-3-reading-passages',
        name: 'Part III: Reading Passages & Case Studies (1–17)',
        count: UHV1_QUESTIONS.filter(q => q.topic === 'part-3-reading-passages').length,
        description: '17 full comprehension passages & ethical case studies with 41 verified MCQs (MCQs 80–120)'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-teal-600 to-emerald-600'
  },
  {
    code: 'GEE-101',
    name: 'Gender Equity and Empowerment',
    semester: 1,
    year: 1,
    category: 'uhv',
    categoryLabel: 'UHV & Social Equity (CBT)',
    totalQuestions: GEE101_QUESTIONS.length,
    description:
      'Complete 170-question CBT study compendium across Unit 1: Gender, Patriarchy, Unconscious Bias & LGBTQ+ Rights (45 MCQs), Unit 2: Status of Women, Workplace Strategies, Honor Killings & POSH Act (45 MCQs), Unit 3: Women\'s Right to Health, Digital Dignity & Leadership (30 MCQs), and 10 Unseen Comprehension Passages (50 MCQs).',
    topics: [
      'Unit 1: Gender, Patriarchy, Unconscious Bias & LGBTQ+ Rights',
      'Unit 2: Status of Women, Workplace Strategies, Honor Killings & POSH',
      'Unit 3: Women\'s Right to Health, Digital Dignity & Leadership',
      'Part II: Unseen Comprehension Passages (Passages 1–10)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Units & Passages (Mix Practice)',
        count: GEE101_QUESTIONS.length,
        description: 'Complete 170-question Gender Equity and Empowerment CBT bank across Units 1–3 and Passages 1–10'
      },
      {
        id: 'unit-1-gender-bias',
        name: 'Unit 1: Gender, Patriarchy, Unconscious Bias & LGBTQ+ Rights',
        count: GEE101_QUESTIONS.filter(q => q.topic === 'unit-1-gender-bias').length,
        description: 'Sex vs gender, patriarchy, unconscious/affinity/attribution bias, intersectionality, NALSA & Section 377 (MCQs 1–45)'
      },
      {
        id: 'unit-2-women-society',
        name: 'Unit 2: Status of Women, Workplace Strategies, Honor Killings & POSH',
        count: GEE101_QUESTIONS.filter(q => q.topic === 'unit-2-women-society').length,
        description: 'CEDAW, POSH Act 2013, honor killings, Shakti Vahini, PWDVA 2005, maternity benefit, mentorship vs sponsorship (MCQs 46–90)'
      },
      {
        id: 'unit-3-health-digital-leadership',
        name: 'Unit 3: Women\'s Right to Health, Digital Dignity & Leadership',
        count: GEE101_QUESTIONS.filter(q => q.topic === 'unit-3-health-digital-leadership').length,
        description: 'Bodily autonomy, period poverty, PCPNDT, MTP Act, digital dignity, doxxing, IT Act, EQ & inclusive leadership (MCQs 91–120)'
      },
      {
        id: 'unseen-passages',
        name: 'Part II: Unseen Comprehension Passages (1–10)',
        count: GEE101_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '10 full comprehension passages with 50 verified MCQs across all three curriculum units (MCQs 121–170)'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-rose-600 to-fuchsia-600'
  },
  {
    code: '23CSH-242',
    name: 'Operating System (MST CBT Practice)',
    semester: 3,
    year: 2,
    category: 'core',
    categoryLabel: 'Core Technical CBT',
    totalQuestions: 0,
    description: 'Practice questions for CU MST Computer Based Testing on CPU scheduling, Deadlocks, Semaphores, and Paging.',
    topics: ['Processes & Threads', 'CPU Scheduling', 'Deadlocks & Bankers', 'Virtual Memory'],
    credits: 4,
    isReady: false,
    badgeColor: 'from-cyan-600 to-blue-600'
  },
  {
    code: '23CSH-243',
    name: 'Database Management System (MST CBT)',
    semester: 3,
    year: 2,
    category: 'core',
    categoryLabel: 'Core Technical CBT',
    totalQuestions: 0,
    description: 'High-yield MCQs for Database systems covering Normalization (1NF to BCNF), ER models, Relational Algebra, and SQL.',
    topics: ['ER Models & Relational Schema', 'SQL Queries & Joins', 'Normalization (1NF-BCNF)', 'Transactions & ACID'],
    credits: 4,
    isReady: false,
    badgeColor: 'from-fuchsia-600 to-pink-600'
  },
  {
    code: 'COA-201',
    name: 'Computer Organization & Architecture',
    semester: 3,
    year: 2,
    category: 'core',
    categoryLabel: 'Core Technical CBT',
    totalQuestions: COA201_QUESTIONS.length,
    description: '162 comprehensive MCQs covering Unit-1 (Data Representation, ISA & Computer Arithmetic), Unit-2 (CPU Control Unit & Memory Organization), and Unit-3 (Peripheral I/O, Processes & Parallel Processors).',
    topics: [
      'Data Representation & Functional Blocks',
      'ISA & Computer Arithmetic',
      'CPU Control Unit Design',
      'Memory System Design & Organization',
      'Peripheral Devices & I/O',
      'Processes & Parallel Processors'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Units & Chapters (Mix Practice)',
        count: COA201_QUESTIONS.length,
        description: 'Complete 162-question CBT bank covering Unit-1, Unit-2, and Unit-3'
      },
      {
        id: 'data-representation',
        name: 'Data Representation & Functional Blocks',
        count: COA201_QUESTIONS.filter(q => q.topic === 'data-representation').length,
        description: 'Number systems, 1s/2s complement, fixed/floating-point, ASCII/EBCDIC/Unicode, and Von Neumann blocks'
      },
      {
        id: 'isa-arithmetic',
        name: 'ISA & Computer Arithmetic',
        count: COA201_QUESTIONS.filter(q => q.topic === 'isa-arithmetic').length,
        description: 'CPU registers, RTL, addressing modes, Booth algorithm, BCD/CLA adders, IEEE 754, and division'
      },
      {
        id: 'control-unit',
        name: 'CPU Control Unit Design',
        count: COA201_QUESTIONS.filter(q => q.topic === 'control-unit').length,
        description: 'Hardwired vs micro-programmed control, horizontal vs vertical microprogramming, SC, and mapping'
      },
      {
        id: 'memory-organization',
        name: 'Memory System Design & Organization',
        count: COA201_QUESTIONS.filter(q => q.topic === 'memory-organization').length,
        description: 'Memory hierarchy, locality, cache mapping/replacement/write policies, MESI, virtual memory, and TLB'
      },
      {
        id: 'peripheral-io',
        name: 'Peripheral Devices & I/O',
        count: COA201_QUESTIONS.filter(q => q.topic === 'peripheral-io').length,
        description: 'Memory-mapped vs isolated I/O, programmed/interrupt I/O, DMA, traps, exceptions, and IVT'
      },
      {
        id: 'processes-parallel',
        name: 'Processes & Parallel Processors',
        count: COA201_QUESTIONS.filter(q => q.topic === 'processes-parallel').length,
        description: 'Process states, SCSI, USB, instruction/arithmetic pipelining, hazards, RISC vs CISC, and Flynn classification'
      }
    ],
    credits: 4,
    isReady: true,
    badgeColor: 'from-sky-600 to-indigo-600'
  },
  {
    code: 'CPE-301',
    name: 'Cleaner Production & Circular Economy',
    semester: 7,
    year: 4,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: CPE301_QUESTIONS.length,
    description: '160 practice MCQs (105 direct + 11 case-study passages / 55 MCQs) covering Sustainability & Circular Economy, Sustainable Materials Management, and Sustainable Construction.',
    topics: [
      'Course 1: Sustainability & Circular Economy',
      'Course 2: Sustainable Materials Management',
      'Course 3: Sustainable Construction',
      'Paragraph-Based Passage MCQs'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Courses & Passages (Mix Practice)',
        count: CPE301_QUESTIONS.length,
        description: 'Complete 160-question CBT bank across Section A (Direct MCQs) and Section B (11 Passages)'
      },
      {
        id: 'course-1-sustainability',
        name: 'Course 1: Sustainability & Circular Economy',
        count: CPE301_QUESTIONS.filter(q => q.topic === 'course-1-sustainability').length,
        description: 'Planetary Boundaries, IPAT, Keeling Curve, GWP, Doughnut Economics, Butterfly Diagram, and UN SDGs'
      },
      {
        id: 'course-2-materials',
        name: 'Course 2: Sustainable Materials Management',
        count: CPE301_QUESTIONS.filter(q => q.topic === 'course-2-materials').length,
        description: 'Slowing/narrowing/closing loops, LCA phases, material criticality, PaaS, EPR, PESTEL, and ecodesign'
      },
      {
        id: 'course-3-construction',
        name: 'Course 3: Sustainable Construction',
        count: CPE301_QUESTIONS.filter(q => q.topic === 'course-3-construction').length,
        description: 'Site safety, SDS/PPE, IAQ plans, urban mining, 15-minute cities, systems thinking, and silvopasture'
      },
      {
        id: 'unseen-passages',
        name: 'Paragraph-Based Passage MCQs (11 Passages • 55 MCQs)',
        count: CPE301_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: 'All 11 scenario passages across Courses 1, 2, and 3 (Q106–Q160)'
      }
    ],
    credits: 3,
    isReady: true,
    badgeColor: 'from-emerald-600 to-lime-600'
  },
  {
    code: 'GP-101',
    name: 'GP – The Science of Well-Being',
    semester: 2,
    year: 1,
    category: 'uhv',
    categoryLabel: 'GP & Well-Being (CBT)',
    totalQuestions: GP101_QUESTIONS.length,
    description: '160 verified MCQs covering Savoring, Gratitude & Kindness, Cognitive Biases & Mindsets, Sleep/Exercise/Meditation Habits, and Decision-Making & Goal Setting (WOOP, PERMA, Flow).',
    topics: [
      'Savoring, Gratitude & Kindness',
      'Cognitive Biases & Mindsets',
      'Sleep, Exercise, Meditation & Habits',
      'Decision-Making & Goal Setting'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Topics (Mix Practice)',
        count: GP101_QUESTIONS.length,
        description: 'Complete 160-question CBT bank across Part I, Part II, and Part III'
      },
      {
        id: 'savoring-gratitude',
        name: 'Savoring, Gratitude & Kindness',
        count: GP101_QUESTIONS.filter(q => q.topic === 'savoring-gratitude').length,
        description: 'Savoring techniques, gratitude letters/journaling, prosocial spending, self-compassion, and awe'
      },
      {
        id: 'biases-mindsets',
        name: 'Cognitive Biases & Mindsets',
        count: GP101_QUESTIONS.filter(q => q.topic === 'biases-mindsets').length,
        description: 'G.I. Joe fallacy, miswanting, hedonic adaptation, impact bias, focalism, reference points, and growth mindset'
      },
      {
        id: 'habits-health',
        name: 'Sleep, Exercise, Meditation & Habits',
        count: GP101_QUESTIONS.filter(q => q.topic === 'habits-health').length,
        description: 'Sleep hygiene, aerobic exercise, DMN & Metta meditation, social connections, and situation support'
      },
      {
        id: 'decision-making',
        name: 'Decision-Making & Goal Setting',
        count: GP101_QUESTIONS.filter(q => q.topic === 'decision-making').length,
        description: 'WOOP, mental contrasting, satisficing vs maximizing, SWOT, Delphi, PERMA, and Flow'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-teal-500 to-cyan-600'
  },
  {
    code: 'TSK-201',
    name: 'Team Skills & Professional Communication',
    semester: 3,
    year: 2,
    category: 'core',
    categoryLabel: 'Career & Life Skills (CBT)',
    totalQuestions: TSK201_QUESTIONS.length,
    description: '326 verified MCQs across 11 modules covering Business Emails, Active Listening, Building Trust in Teams, Presentation Design & Delivery, Teamwork Foundations, Empathy, Cognitive Flexibility, and Critical Thinking / SIT.',
    topics: [
      'Module 1: Business Emails',
      'Modules 2–3: Active & Effective Listening',
      'Module 4: Building Trust in Teams',
      'Modules 5–8: Presentations & Executive Presence',
      'Modules 9–10: Teamwork, Empathy & Flexible Thinking',
      'Module 11: Critical Thinking, Problem Solving & SIT'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All 11 Modules (Mix Practice)',
        count: TSK201_QUESTIONS.length,
        description: 'Complete 326-question CBT bank across all 11 modules'
      },
      {
        id: 'business-emails',
        name: 'Module 1: Business Emails',
        count: TSK201_QUESTIONS.filter(q => q.topic === 'business-emails').length,
        description: 'Email tone, subject lines, proofreading, attachments, and clear business correspondence'
      },
      {
        id: 'listening-skills',
        name: 'Modules 2–3: Active & Effective Listening',
        count: TSK201_QUESTIONS.filter(q => q.topic === 'listening-skills').length,
        description: 'High-stakes conversations, paraphrasing, subtle cues, avoiding multitasking, and honoring silence'
      },
      {
        id: 'building-trust',
        name: 'Module 4: Building Trust in Teams',
        count: TSK201_QUESTIONS.filter(q => q.topic === 'building-trust').length,
        description: 'Trust drivers, remote & hybrid teams, authenticity, "3 then me", and repairing trust'
      },
      {
        id: 'presentations-presence',
        name: 'Modules 5–8: Presentations & Executive Presence',
        count: TSK201_QUESTIONS.filter(q => q.topic === 'presentations-presence').length,
        description: 'Moodboards, Rule of Thirds, typography, breathing, executive presence, room setup, and Q&A'
      },
      {
        id: 'teamwork-empathy',
        name: 'Modules 9–10: Teamwork, Empathy & Flexible Thinking',
        count: TSK201_QUESTIONS.filter(q => q.topic === 'teamwork-empathy').length,
        description: 'Team roles, Johari Window, Questioning Funnel, cognitive empathy, and cognitive flexibility'
      },
      {
        id: 'critical-thinking-sit',
        name: 'Module 11: Critical Thinking, Problem Solving & SIT',
        count: TSK201_QUESTIONS.filter(q => q.topic === 'critical-thinking-sit').length,
        description: 'PERT, logical fallacies, Systematic Inventive Thinking (SIT), AAR, LESCANT, and RACI'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-rose-600 to-amber-600'
  },
  {
    code: 'PSY-101',
    name: 'Foundations of Psychology',
    semester: 1,
    year: 1,
    category: 'uhv',
    categoryLabel: 'Psychology & Well-Being (CBT)',
    totalQuestions: PSY101_QUESTIONS.length,
    description:
      '80 verified MCQs across Part I (Direct & Conceptual) and Part II (Passages 1–8) covering schools of psychology, Freud, Horney, Bandura, classical conditioning, emotion theories, intelligence, and memory.',
    topics: [
      'Schools, Goals & Foundations',
      'Personality, Psychoanalysis & Learning',
      'Emotion, Intelligence & Memory',
      'Passage-Based MCQs (Passages 1–8)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Topics (Mix Practice)',
        count: PSY101_QUESTIONS.length,
        description: 'Complete 80-question CBT bank across Part I and Part II (Passages 1–8)'
      },
      {
        id: 'schools-foundations',
        name: 'Schools, Goals & Foundations',
        count: PSY101_QUESTIONS.filter(q => q.topic === 'schools-foundations').length,
        description: 'Greek roots, assumptions of science, research goals, structuralism, behaviorism, Gestalt, and developmental psychology'
      },
      {
        id: 'personality-learning',
        name: 'Personality, Psychoanalysis & Learning',
        count: PSY101_QUESTIONS.filter(q => q.topic === 'personality-learning').length,
        description: 'Freud (Id/Ego/Superego, psychosexual stages), Horney, Adler, Big Five, reinforcement schedules, and Bandura'
      },
      {
        id: 'emotion-intelligence-memory',
        name: 'Emotion, Intelligence & Memory',
        count: PSY101_QUESTIONS.filter(q => q.topic === 'emotion-intelligence-memory').length,
        description: 'James-Lange, Cannon-Bard, Ekman, Goleman EQ, fluid vs crystallized intelligence, Binet IQ, and memory stages'
      },
      {
        id: 'unseen-passages',
        name: 'Passage-Based MCQs (Passages 1–8)',
        count: PSY101_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '8 comprehension passages covering Wundt introspection, Pavlovian conditioning, emotion, intelligence, and memory'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-indigo-600 to-purple-600'
  },
  {
    code: 'GP-102',
    name: 'Microsoft 365 & Excel',
    semester: 1,
    year: 1,
    category: 'core',
    categoryLabel: 'General Proficiency (CBT)',
    totalQuestions: GP102_QUESTIONS.length,
    description:
      '160 verified MCQs covering Microsoft 365 Fundamentals, Excel Worksheets & Charts, Formulas & Error Auditing, Office Productivity, and Advanced Functions & PivotTables.',
    topics: [
      'Microsoft 365 & Office Productivity',
      'Excel Worksheets, Data Management & Charts',
      'Excel Formulas, Functions & Error Auditing',
      'Advanced Excel Functions, PivotTables & Data Analysis'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Parts (Mix Practice)',
        count: GP102_QUESTIONS.length,
        description: 'Complete 160-question CBT bank across Parts I–V'
      },
      {
        id: 'm365-fundamentals',
        name: 'Microsoft 365 & Office Productivity',
        count: GP102_QUESTIONS.filter(q => q.topic === 'm365-fundamentals').length,
        description: 'Backstage view, OneDrive/SharePoint, co-authoring, Word, PowerPoint, Teams, Loop, and shortcuts'
      },
      {
        id: 'excel-worksheets-charts',
        name: 'Excel Worksheets, Data Management & Charts',
        count: GP102_QUESTIONS.filter(q => q.topic === 'excel-worksheets-charts').length,
        description: 'Freeze Panes, AutoSum, sorting, filtering, PivotTable refresh, charts, and workbook sharing'
      },
      {
        id: 'excel-formulas-auditing',
        name: 'Excel Formulas, Functions & Error Auditing',
        count: GP102_QUESTIONS.filter(q => q.topic === 'excel-formulas-auditing').length,
        description: 'Evaluate Formula, Trace Error/Precedents, Flash Fill, Data Validation, named ranges, and COUNTIF'
      },
      {
        id: 'excel-advanced-pivots',
        name: 'Advanced Excel Functions, PivotTables & Data Analysis',
        count: GP102_QUESTIONS.filter(q => q.topic === 'excel-advanced-pivots').length,
        description: 'VLOOKUP/XLOOKUP, INDEX/MATCH, dynamic arrays, PivotTables, Slicers, Power Query, and shortcuts'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-emerald-600 to-green-600'
  },
  {
    code: 'TMP-201',
    name: 'Time Management, Problem Solving & Critical Thinking',
    semester: 3,
    year: 2,
    category: 'core',
    categoryLabel: 'Career & Life Skills (CBT)',
    totalQuestions: TMP201_QUESTIONS.length,
    description:
      '357 verified MCQs across 9 modules covering Root Cause Analysis, Pareto 80/20, Decision Trees, Critical Thinking & Biases, Time Management Tips, Time Styles, and Prioritizing.',
    topics: [
      'Problem Solving, Decision Analysis & Judgment',
      'Questioning, Biases & Critical Thinking',
      'Time Management Tips & Productivity Habits',
      'Time Styles, Prioritizing & Time Fundamentals'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All 9 Modules (Mix Practice)',
        count: TMP201_QUESTIONS.length,
        description: 'Complete 357-question CBT bank across Modules 1–9'
      },
      {
        id: 'problem-solving',
        name: 'Problem Solving, Decision Analysis & Judgment',
        count: TMP201_QUESTIONS.filter(q => q.topic === 'problem-solving').length,
        description: 'Five Whys, Pareto 80/20, Kepner-Tregoe, mind maps, decision trees, expected value, and judgment'
      },
      {
        id: 'critical-thinking',
        name: 'Questioning, Biases & Critical Thinking',
        count: TMP201_QUESTIONS.filter(q => q.topic === 'critical-thinking').length,
        description: 'Questioning techniques, fast/slow thinking, cognitive biases, fallacies, lenses, and 7 So Whats'
      },
      {
        id: 'time-management-tips',
        name: 'Time Management Tips & Productivity Habits',
        count: TMP201_QUESTIONS.filter(q => q.topic === 'time-management-tips').length,
        description: 'Gathering points, calendar blocking, email processing, delegation, and productivity habits'
      },
      {
        id: 'time-styles-prioritizing',
        name: 'Time Styles, Prioritizing & Time Fundamentals',
        count: TMP201_QUESTIONS.filter(q => q.topic === 'time-styles-prioritizing').length,
        description: 'Variety/consistency styles, MVAs, Pomodoro, theming, Inbox Zero, and Eisenhower Matrix'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-sky-600 to-indigo-600'
  },
  {
    code: 'SDG-101',
    name: 'Sustainable Development Goals, Ecology & Environment',
    semester: 1,
    year: 1,
    category: 'uhv',
    categoryLabel: 'Sustainability & Environment (CBT)',
    totalQuestions: SDG101_QUESTIONS.length,
    description:
      '77 verified MCQs across Part I (UN SDGs, ESD, Gender Equality & Environmental Fundamentals) and Part II (6 Comprehension Passages on Sustainability, Air Pollution, Agenda 2030, Ecosystems & Montreal Protocol).',
    topics: [
      'UN SDGs & Education for Sustainable Development',
      'Gender Equality, Social Issues & Environment',
      'Passage-Based MCQs (Passages 1–6)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Topics (Mix Practice)',
        count: SDG101_QUESTIONS.length,
        description: 'Complete 77-question CBT bank across Part I and Part II (Passages 1–6)'
      },
      {
        id: 'sdg-esd',
        name: 'UN SDGs & Education for Sustainable Development',
        count: SDG101_QUESTIONS.filter(q => q.topic === 'sdg-esd').length,
        description: 'UN SDGs 1–17, 2030 Agenda, SDG Index, ESD, and anticipatory competency'
      },
      {
        id: 'gender-environment',
        name: 'Gender Equality, Social Issues & Environment',
        count: SDG101_QUESTIONS.filter(q => q.topic === 'gender-environment').length,
        description: 'Gender roles/norms, World Ozone Day, ecological pyramids, ZSI, and Ernst Haeckel'
      },
      {
        id: 'unseen-passages',
        name: 'Passage-Based MCQs (Passages 1–6)',
        count: SDG101_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '6 passages covering Sustainable Development, Air/Atmosphere, Air Act, Agenda 2030 & Green GDP, Ecosystems, and Montreal Protocol'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-emerald-600 to-teal-600'
  },
  {
    code: '25UCT-294',
    name: 'Environmental Science and Management',
    semester: 2,
    year: 1,
    category: 'uhv',
    categoryLabel: 'Sustainability & Environment (CBT)',
    totalQuestions: UCT294_QUESTIONS.length,
    description:
      '210 verified MCQs across Part I (Units 1–7: Environment & Earth Systems, Biodiversity, International Agreements & SDGs, Indian Environmental Legislation, Pollution, Waste Management, and Disaster Management) and Part II (10 Case-Study & Conceptual Passages).',
    topics: [
      'Introduction to Environment & Earth Systems',
      'Biodiversity, Conservation & Wildlife Treaties',
      'International Agreements, Climate Change & SDGs',
      'Environmental Legislation in India',
      'Water, Land, Air & Noise Pollution',
      'Solid, Hazardous & Biomedical Waste Management',
      'Disaster Management',
      'Case-Study & Conceptual Passages (Passages 1–10)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Units & Passages (Mix Practice)',
        count: UCT294_QUESTIONS.length,
        description: 'Complete 210-question CBT bank across Units 1–7 (160 MCQs) and Passages 1–10 (50 MCQs)'
      },
      {
        id: 'environment-earth-systems',
        name: 'Unit 1: Environment & Earth Systems',
        count: UCT294_QUESTIONS.filter(q => q.topic === 'environment-earth-systems').length,
        description: 'Ecosystem components, trophic levels, abiotic factors, atmospheric layers, and Earth structure'
      },
      {
        id: 'biodiversity-conservation',
        name: 'Unit 2: Biodiversity & Conservation',
        count: UCT294_QUESTIONS.filter(q => q.topic === 'biodiversity-conservation').length,
        description: 'Biodiversity hotspots, IUCN Red Data Book, CITES, and Biological Diversity Act 2002'
      },
      {
        id: 'international-agreements-sdgs',
        name: 'Unit 3: International Agreements & SDGs',
        count: UCT294_QUESTIONS.filter(q => q.topic === 'international-agreements-sdgs').length,
        description: 'Stockholm, Rio, UNFCCC, Kyoto, Paris Agreement, Montreal/Kigali, Basel, Stockholm & 17 SDGs'
      },
      {
        id: 'environmental-legislation',
        name: 'Unit 4: Environmental Legislation in India',
        count: UCT294_QUESTIONS.filter(q => q.topic === 'environmental-legislation').length,
        description: 'Water Act 1974, Air Act 1981, Environment (Protection) Act 1986, EIA 2006 & Noise Rules 2000'
      },
      {
        id: 'pollution-control',
        name: 'Unit 5: Water, Land, Air & Noise Pollution',
        count: UCT294_QUESTIONS.filter(q => q.topic === 'pollution-control').length,
        description: 'Biomagnification, eutrophication, groundwater toxins, NAQI, NCAP, and urban stormwater'
      },
      {
        id: 'waste-management',
        name: 'Unit 6: Solid, Hazardous & Biomedical Waste',
        count: UCT294_QUESTIONS.filter(q => q.topic === 'waste-management').length,
        description: 'ISWM hierarchy, SWM Rules 2016, RDF, pyrolysis, hazardous waste, and BMW Rules 2016'
      },
      {
        id: 'disaster-management',
        name: 'Unit 7: Disaster Management',
        count: UCT294_QUESTIONS.filter(q => q.topic === 'disaster-management').length,
        description: 'Hazard vs disaster, earthquakes, cyclones, GLOFs, droughts, industrial & sociological disasters'
      },
      {
        id: 'case-study-passages',
        name: 'Part II: Case-Study Passages (Passages 1–10)',
        count: UCT294_QUESTIONS.filter(q => q.topic === 'case-study-passages').length,
        description: '10 comprehensive reading passages with 50 passage-based MCQs'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-emerald-600 to-teal-600'
  },
  {
    code: 'ISK-101',
    name: 'Interpersonal Skills with Cultural Knowledge & Intrapersonal Awareness',
    semester: 1,
    year: 1,
    category: 'core',
    categoryLabel: 'Career & Life Skills (CBT)',
    totalQuestions: ISK101_QUESTIONS.length,
    description:
      '210 verified MCQs aligned with Develop Interpersonal Skills for Inclusive Workplaces (Dr. Sarah-SoonLing Blackburn), featuring 160 standalone MCQs across 4 syllabus units and 10 Unseen Reading Passages (50 MCQs).',
    topics: [
      'Self-Awareness & Intrapersonal Foundations',
      'One-on-One Relationships & Deep Listening',
      'Meetings, Group Settings & Relationship Rituals',
      'Cultural Knowledge, Humility & Inclusive Leadership',
      'Unseen Reading Passages (Passages 1–10)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Topics & Passages (Mix Practice)',
        count: ISK101_QUESTIONS.length,
        description: 'Complete 210-question CBT bank across all 4 syllabus units and 10 reading comprehension passages'
      },
      {
        id: 'self-awareness',
        name: 'Self-Awareness & Intrapersonal Foundations',
        count: ISK101_QUESTIONS.filter(q => q.topic === 'self-awareness').length,
        description: 'Perceptions as realities, implicit bias, intent vs. impact, emotional regulation, and inclusive curiosity'
      },
      {
        id: 'one-on-one-listening',
        name: 'One-on-One Relationships & Deep Listening',
        count: ISK101_QUESTIONS.filter(q => q.topic === 'one-on-one-listening').length,
        description: 'Individualizing relationships, deep listening, steel-manning, relational equity, and constructive disagreement'
      },
      {
        id: 'inclusive-meetings',
        name: 'Meetings, Group Settings & Relationship Rituals',
        count: ISK101_QUESTIONS.filter(q => q.topic === 'inclusive-meetings').length,
        description: 'Amplification, hybrid inclusion, psychological safety, rotating roles, and team rituals'
      },
      {
        id: 'cultural-knowledge',
        name: 'Cultural Knowledge, Humility & Inclusive Leadership',
        count: ISK101_QUESTIONS.filter(q => q.topic === 'cultural-knowledge').length,
        description: 'Cultural humility, high/low-context communication, microaffirmations, bystander intervention, and belonging'
      },
      {
        id: 'unseen-passages',
        name: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
        count: ISK101_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '10 reading comprehension passages (5 MCQs each) covering subjective construal, deep listening, cultural humility, and microaffirmations'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-indigo-600 to-cyan-600'
  },
  {
    code: 'GPB-310',
    name: 'Entrepreneurship Strategy: From Ideation to Exit',
    semester: 5,
    year: 3,
    category: 'core',
    categoryLabel: 'Career & Life Skills (CBT)',
    totalQuestions: GPB310_QUESTIONS.length,
    description:
      '210 verified MCQs across 5 core modules (Cash Flow Quadrants, Design Thinking & S-Curve, Valuation & Cash Flow, Pricing & SFA, Leadership & Exit Strategy) plus 10 Unseen Reading Passages (50 MCQs).',
    topics: [
      'Module 1: Entrepreneurial Mindset & Cash Flow Quadrants',
      'Module 2: Ideation, Design Thinking, Disruption & Teams',
      'Module 3: Valuation, Financial Statements & Cash Management',
      'Module 4: Pricing Strategy, SFA & B2B/B2C Selling',
      'Module 5: Leadership, International Expansion & Exit',
      'Unseen Reading Passages (Passages 1–10)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules & Passages (Mix Practice)',
        count: GPB310_QUESTIONS.length,
        description: 'Complete 210-question CBT bank across Modules 1–5 and 10 unseen reading passages'
      },
      {
        id: 'mindset-quadrants',
        name: 'Module 1: Mindset & Cash Flow Quadrants',
        count: GPB310_QUESTIONS.filter(q => q.topic === 'mindset-quadrants').length,
        description: 'Kiyosaki Cash Flow Quadrants, towards/away-from motivation, and founder alignment'
      },
      {
        id: 'ideation-design-thinking',
        name: 'Module 2: Ideation, Design Thinking & Disruption',
        count: GPB310_QUESTIONS.filter(q => q.topic === 'ideation-design-thinking').length,
        description: 'Three Questions Process, extreme users, innovation S-Curve, and founding teams'
      },
      {
        id: 'valuation-cashflow',
        name: 'Module 3: Valuation, Financials & Cash Management',
        count: GPB310_QUESTIONS.filter(q => q.topic === 'valuation-cashflow').length,
        description: 'Pre/post-money valuation, ROI, P&L vs. Cash Flow, Booking/Billing/Cash In, and runway'
      },
      {
        id: 'pricing-sales-sfa',
        name: 'Module 4: Pricing Strategy, SFA & Selling',
        count: GPB310_QUESTIONS.filter(q => q.topic === 'pricing-sales-sfa').length,
        description: 'Value-added pricing, founder-led sales, networking, and SFA pipeline pillars'
      },
      {
        id: 'leadership-expansion-exit',
        name: 'Module 5: Leadership, Expansion & Exit Strategy',
        count: GPB310_QUESTIONS.filter(q => q.topic === 'leadership-expansion-exit').length,
        description: 'Exemplarity/Instantaneity/Factuality, international entry, and M&A exit timing'
      },
      {
        id: 'unseen-passages',
        name: 'Unseen Reading Passages (10 Passages • 50 MCQs)',
        count: GPB310_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '10 scenario-based comprehension passages (5 MCQs each) covering ideation to exit'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-amber-600 to-rose-600'
  },
  {
    code: 'GPB-502',
    name: 'Introduction to Management (PRDV221)',
    semester: 5,
    year: 3,
    category: 'core',
    categoryLabel: 'Career & Life Skills (CBT)',
    totalQuestions: GPB502_QUESTIONS.length,
    description:
      '210 verified MCQs aligned with Saylor PRDV221 covering Management Foundations, POLC, Mintzberg & Katz, Emotional Intelligence, Motivation Theories, Ethics, and 10 Unseen Applied Passages (50 MCQs).',
    topics: [
      'Unit 1: What is Management? Foundations & History',
      'Unit 2: The Role of Managers (POLC, Mintzberg, Katz)',
      'Unit 3: Personal Side of Management (EI, Motivation & Ethics)',
      'Unseen Passages & Applied Comprehension (Passages 1–10)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Units & Passages (Mix Practice)',
        count: GPB502_QUESTIONS.length,
        description: 'Complete 210-question CBT bank across Units 1–3 and 10 applied management passages'
      },
      {
        id: 'management-foundations',
        name: 'Unit 1: Management Foundations & History',
        count: GPB502_QUESTIONS.filter(q => q.topic === 'management-foundations').length,
        description: 'Efficiency vs. effectiveness, managerial levels, Taylor/Fayol/Weber, systems & contingency'
      },
      {
        id: 'role-of-managers',
        name: 'Unit 2: Role of Managers (POLC & Decisions)',
        count: GPB502_QUESTIONS.filter(q => q.topic === 'role-of-managers').length,
        description: 'POLC framework, Mintzberg 10 roles, Katz skills, bounded rationality, and controls'
      },
      {
        id: 'personal-side-management',
        name: 'Unit 3: Personal Side (EI, Motivation & Ethics)',
        count: GPB502_QUESTIONS.filter(q => q.topic === 'personal-side-management').length,
        description: 'Emotional Intelligence, Maslow/Herzberg/McGregor, Tuckman, groupthink, CSR & Lewin'
      },
      {
        id: 'unseen-passages',
        name: 'Unseen Applied Passages (10 Passages • 50 MCQs)',
        count: GPB502_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '10 workplace case passages (5 MCQs each) on management, leadership, and change'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-violet-600 to-cyan-600'
  },
  {
    code: 'FIN-301',
    name: 'Financial Management Specialization',
    semester: 5,
    year: 3,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: FIN301_QUESTIONS.length,
    description: `${FIN301_QUESTIONS.length} verified MCQs (80 graded & concept MCQs across all 7 specialization courses + 10 case-study passages / 50 MCQs) covering Value Creation, Cash Flow & CCC, DuPont ROE, CAPM/WACC, NPV/IRR, Financial Statements, and Business Impact.`,
    topics: [
      'Course 1: Business Value Creation',
      'Course 2: Cash Flow Management',
      'Course 3: Balance Sheet & Business Cases',
      'Course 4: Risk Management & Financial Theory',
      'Course 5: Investment Evaluation (TVM, NPV & IRR)',
      'Course 6: Financial Statements & Ratio Linkages',
      'Course 7: Business Impact & Capital Allocation',
      'Case-Study Passages (Passages 1–10)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All 7 Courses & Case Studies (Mix Practice)',
        count: FIN301_QUESTIONS.length,
        description: `Complete ${FIN301_QUESTIONS.length}-question CBT bank across all 7 specialization courses and 10 case-study passages`
      },
      {
        id: 'business-value-creation',
        name: 'Course 1: Business Value Creation',
        count: FIN301_QUESTIONS.filter(q => q.topic === 'business-value-creation').length,
        description: 'Four Cornerstones of Value Creation, Positive Spread (ROIC > WACC), Economic Profit (EVA), and Key Value Drivers'
      },
      {
        id: 'cash-flow-management',
        name: 'Course 2: Cash Flow Management',
        count: FIN301_QUESTIONS.filter(q => q.topic === 'cash-flow-management').length,
        description: 'NOPAT, Free Cash Flow (FCF), Net Working Capital, DIO/DSO/DPO, and Cash Conversion Cycle (CCC)'
      },
      {
        id: 'balance-sheet-business-cases',
        name: 'Course 3: Balance Sheet & Business Cases',
        count: FIN301_QUESTIONS.filter(q => q.topic === 'balance-sheet-business-cases').length,
        description: 'Balance Sheet identity, Invested Capital, Operating Working Capital, DuPont ROE decomposition, sunk costs, opportunity cost, and cannibalization'
      },
      {
        id: 'risk-management-theory',
        name: 'Course 4: Risk Management & Financial Theory',
        count: FIN301_QUESTIONS.filter(q => q.topic === 'risk-management-theory').length,
        description: 'Systematic vs. unsystematic risk, CAPM, Beta, after-tax cost of debt, division WACC, FX forwards, credit risk, and scenario/sensitivity analysis'
      },
      {
        id: 'investment-evaluation',
        name: 'Course 5: Investment Evaluation (TVM, NPV & IRR)',
        count: FIN301_QUESTIONS.filter(q => q.topic === 'investment-evaluation').length,
        description: 'Time Value of Money, NPV vs. IRR conflicts, Profitability Index, Payback Period, perpetuity/annuity due, and accounting vs. financial breakeven'
      },
      {
        id: 'financial-statements',
        name: 'Course 6: Financial Statements & Ratio Linkages',
        count: FIN301_QUESTIONS.filter(q => q.topic === 'financial-statements').length,
        description: 'Income Statement, Balance Sheet & Cash Flow linkages, accrual accounting, indirect OCF, EBITDA, Interest Coverage, and Current vs. Quick ratio'
      },
      {
        id: 'business-impact',
        name: 'Course 7: Business Impact & Capital Allocation',
        count: FIN301_QUESTIONS.filter(q => q.topic === 'business-impact').length,
        description: 'Capital allocation under rationing, TSR scorecard, inventory lean impact, SaaS valuation, avoiding short-termism, and post-audits'
      },
      {
        id: 'unseen-passages',
        name: 'Case-Study Passages (10 Cases • 50 MCQs)',
        count: FIN301_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '10 real-world corporate finance case studies (Apex Precision, NovaRetail, Meridian DuPont, CloudPulse, Helios, EuroMed, Titan Robotics, AeroPack, Beacon, Veloce)'
      }
    ],
    credits: 3,
    isReady: true,
    badgeColor: 'from-emerald-600 to-cyan-600'
  },
  {
    code: 'CRM-101',
    name: 'Critical Enquiry and Research Methodology',
    semester: 1,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: CRM101_QUESTIONS.length,
    description: `${CRM101_QUESTIONS.length} EST sample-paper MCQs across 2 complete sets (Set 1 Moderate Conceptual & Set 2 Moderate-Hard Application). Includes 80 independent MCQs + 16 paragraph-based case passages (80 MCQs) with verified answer keys.`,
    topics: [
      'Set 1: Independent MCQs (Q1–Q40)',
      'Set 1: Paragraph-Based Passages (8 Cases)',
      'Set 2: Independent MCQs (Q1–Q40)',
      'Set 2: Paragraph-Based Passages (8 Cases)'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Sets & Passages (Mix Practice)',
        count: CRM101_QUESTIONS.length,
        description: `Complete ${CRM101_QUESTIONS.length}-question EST exam bank covering Set 1 & Set 2 independent and passage-based MCQs`
      },
      {
        id: 'set1-independent',
        name: 'Set 1: Independent MCQs (Q1–Q40)',
        count: CRM101_QUESTIONS.filter(q => q.topic === 'set1-independent').length,
        description: 'Critical thinking, biases, reasoning (deductive/inductive/abductive), ethics, plagiarism, hypotheses, and referencing'
      },
      {
        id: 'set1-passages',
        name: 'Set 1: Paragraph-Based Passages (8 Cases • 40 MCQs)',
        count: CRM101_QUESTIONS.filter(q => q.topic === 'set1-passages').length,
        description: '8 research scenario passages covering sampling bias, literature search, interviews, pilot testing, statistics, misconduct, and impact'
      },
      {
        id: 'set2-independent',
        name: 'Set 2: Independent MCQs (Q1–Q40)',
        count: CRM101_QUESTIONS.filter(q => q.topic === 'set2-independent').length,
        description: 'Application-level MCQs on logical fallacies, falsification, systematic reviews, questionnaire validity/reliability, and PDPs'
      },
      {
        id: 'set2-passages',
        name: 'Set 2: Paragraph-Based Passages (8 Cases • 40 MCQs)',
        count: CRM101_QUESTIONS.filter(q => q.topic === 'set2-passages').length,
        description: '8 application passages including mixed methods, quantitative mean/median/mode/range calculations, ethics, and research innovation'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-indigo-600 to-purple-600'
  },
  {
    code: 'AAO-260',
    name: 'Airport and Ground Staff Operations',
    semester: 2,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AAO260_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (Physical • Block-B2) covering airport landside/airside operations, ICAO/IATA standards, passenger check-in, ramp safety, baggage RFID/PPBM, cargo & dangerous goods, and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'Airport Landside & Airside Operations',
      'ICAO & IATA Standards (AHM, TIMATIC, DCS)',
      'Ramp Safety, FOD & Turnaround Management',
      'Baggage Handling, RFID & PPBM',
      'Aviation Security & Biometric Terminals',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AAO260_QUESTIONS.length,
        description: 'Complete 150-question bank across Section A Core/Graded MCQs and Section B Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Core Syllabus & Graded MCQs',
        count: AAO260_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Core Theory & Aviation Operations Graded Assessment MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AAO260_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Airport & Ground Operations passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-sky-600 to-blue-600'
  },
  {
    code: 'AEO-381',
    name: 'Self-Driving Car Technology',
    semester: 3,
    year: 2,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AEO381_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (MOOCs • Coursera) aligned with Intro to Self-Driving Cars (U of Toronto) & Packt Self-Driving Car Specialization, featuring 100 Coursera Graded/Core MCQs and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'SAE J3016 Automation Levels',
      'Perception (LiDAR, Radar, Camera Fusion)',
      'SLAM, Localization & Path Planning',
      'Vehicle Dynamics & Control (PID, MPC)',
      'Safety Assurance & Edge Cases',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AEO381_QUESTIONS.length,
        description: 'Complete 150-question bank across Coursera Graded MCQs and Unseen Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: AEO381_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Coursera Graded Quizzes & Autonomous Vehicle Core MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AEO381_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Autonomous Driving passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-cyan-600 to-indigo-600'
  },
  {
    code: 'AEO-382',
    name: 'Product Design and Innovation',
    semester: 3,
    year: 2,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AEO382_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (MOOCs • Coursera) aligned with Introduction to Product Design (IIT Guwahati) & Sustainable Product Design Specialization, featuring 100 Coursera Graded/Core MCQs and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'Product Design & Development Process',
      'Design Thinking & User Empathy',
      'DFM, DFA & Rapid Prototyping',
      'Ergonomics, Aesthetics & Lifecycle Design',
      'Intellectual Property & Innovation Strategy',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AEO382_QUESTIONS.length,
        description: 'Complete 150-question bank across Coursera Graded MCQs and Unseen Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: AEO382_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Coursera Graded Quizzes & Product Design Core MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AEO382_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Product Design & Innovation passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-fuchsia-600 to-purple-600'
  },
  {
    code: 'AGO-217',
    name: 'Agroforestry, Ecosystem and Sustainability',
    semester: 2,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AGO217_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (MOOCs • Coursera • Basic Sciences) covering ICRAF agroforestry systems, alley cropping, silvopasture, carbon sequestration, biodiversity corridors, and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'ICRAF Agroforestry Systems',
      'Alley Cropping & Silvopasture',
      'Carbon Sequestration & Soil Health',
      'Ecosystem Services & Watershed Management',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AGO217_QUESTIONS.length,
        description: 'Complete 150-question bank across Coursera Graded MCQs and Unseen Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: AGO217_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Coursera Graded Quizzes & Agroforestry Core MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AGO217_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Agroforestry & Ecosystem passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-emerald-600 to-green-600'
  },
  {
    code: 'AGO-218',
    name: 'Agroprocessing',
    semester: 2,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AGO218_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (MOOCs • Coursera 3 Courses • Basic Sciences) covering primary/secondary agroprocessing, postharvest management, cold chain, food preservation, HACCP, and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'Primary & Secondary Agroprocessing',
      'Postharvest Physiology & Cold Chain',
      'Drying, Milling, Fermentation & Packaging',
      'HACCP & Food Quality Standards',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AGO218_QUESTIONS.length,
        description: 'Complete 150-question bank across Coursera Graded MCQs and Unseen Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: AGO218_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Coursera Graded Quizzes & Agroprocessing Core MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AGO218_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Agroprocessing passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-amber-600 to-orange-600'
  },
  {
    code: 'AGO-219',
    name: 'Sustainable Crop Management',
    semester: 2,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AGO219_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (MOOCs • Coursera 4 Courses • Basic Sciences) covering Integrated Pest Management (IPM), crop rotation, precision nutrient management, biological control, and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'Integrated Pest Management (IPM)',
      'Crop Rotation & Conservation Tillage',
      'Soil Fertility & Precision Nutrient Management',
      'Biological Control & Disease Resistance',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AGO219_QUESTIONS.length,
        description: 'Complete 150-question bank across Coursera Graded MCQs and Unseen Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: AGO219_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Coursera Graded Quizzes & Sustainable Crop Management MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AGO219_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Sustainable Crop Management passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-lime-600 to-emerald-600'
  },
  {
    code: 'AGO-220',
    name: 'Foundations of Ecology, Evolution, and Biodiversity',
    semester: 2,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AGO220_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (MOOCs • Coursera 3 Courses • Basic Sciences) covering trophic levels, natural selection, speciation, population ecology, biodiversity indices, and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'Ecological Organization & Trophic Dynamics',
      'Natural Selection, Adaptation & Speciation',
      'Population & Community Ecology',
      'Biodiversity Conservation & Biomes',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AGO220_QUESTIONS.length,
        description: 'Complete 150-question bank across Coursera Graded MCQs and Unseen Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: AGO220_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Coursera Graded Quizzes & Ecology, Evolution & Biodiversity MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AGO220_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Ecology & Evolution passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-teal-600 to-cyan-600'
  },
  {
    code: 'AGO-221',
    name: 'Integrated Agriculture Systems',
    semester: 2,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AGO221_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (MOOCs • Coursera 4 Courses) covering Integrated Farming Systems (IFS), crop-livestock-aquaculture synergy, food security, soil management, risk mitigation, and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'Integrated Farming Systems (IFS)',
      'Crop-Livestock-Aquaculture Synergy',
      'Food Security & Population Dynamics',
      'Soil Management & Risk Mitigation',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AGO221_QUESTIONS.length,
        description: 'Complete 150-question bank across Coursera Graded MCQs and Unseen Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: AGO221_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Coursera Graded Quizzes & Integrated Agriculture Systems MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AGO221_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Integrated Agriculture passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-green-600 to-teal-600'
  },
  {
    code: 'AGO-223',
    name: 'Hydroponics: Soilless Farming for a Sustainable Future',
    semester: 2,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AGO223_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (Physical • Block-A1 • Basic Sciences) covering NFT, DWC, aeroponics, EC/pH nutrient solution management, controlled-environment agriculture (CEA), and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'NFT, DWC, Ebb-Flow & Aeroponics',
      'EC, pH & Nutrient Solution Chemistry',
      'Inert Substrates (Coco Coir, Rockwool, Perlite)',
      'Controlled-Environment Agriculture (CEA)',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AGO223_QUESTIONS.length,
        description: 'Complete 150-question bank across Section A Core/Graded MCQs and Section B Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Core Syllabus & Graded MCQs',
        count: AGO223_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Core Theory & Controlled-Environment Agriculture MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AGO223_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Hydroponics & Soilless Farming passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-cyan-600 to-emerald-600'
  },
  {
    code: 'AGO-224',
    name: 'Mushroom Farming for Sustainable Livelihoods',
    semester: 2,
    year: 1,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: AGO224_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (Physical • Block-A1 • Basic Sciences) covering Pleurotus, Agaricus & Lentinula cultivation, spawn production, substrate pasteurization, contamination control, agribusiness, and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'Edible Mushroom Biology & Species',
      'Spawn Production & Substrate Pasteurization',
      'Cropping Room Climate & Contamination Control',
      'Postharvest Value Addition & Agribusiness',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: AGO224_QUESTIONS.length,
        description: 'Complete 150-question bank across Section A Core/Graded MCQs and Section B Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Core Syllabus & Graded MCQs',
        count: AGO224_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Core Theory & Applied Mycology Assessment MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: AGO224_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Mushroom Farming passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-yellow-600 to-amber-600'
  },
  {
    code: 'ANO-441',
    name: 'Elements of Animation & Graphic Design',
    semester: 4,
    year: 2,
    category: 'open-elective',
    categoryLabel: 'Open Elective',
    totalQuestions: ANO441_QUESTIONS.length,
    description:
      'Complete 150-question CBT bank (MOOCs • Coursera 2 Courses) covering CRAP layout principles, Gestalt psychology, typography, color theory, raster vs vector, Disney 12 Principles of Animation, and 10 Unseen Case-Study Passages (50 MCQs).',
    topics: [
      'Elements & Principles of Graphic Design (CRAP)',
      'Typography, Color Theory & Grid Systems',
      'Gestalt Psychology & Visual Hierarchy',
      '12 Principles of Animation & Motion Timing',
      'Unseen Case-Study Passages'
    ],
    topicsList: [
      {
        id: 'all',
        name: 'All Modules (Mix Practice)',
        count: ANO441_QUESTIONS.length,
        description: 'Complete 150-question bank across Coursera Graded MCQs and Unseen Case-Study Passages'
      },
      {
        id: 'core-syllabus',
        name: 'Section A: Coursera Graded & Core MCQs',
        count: ANO441_QUESTIONS.filter(q => q.topic === 'core-syllabus').length,
        description: '100 Coursera Graded Quizzes & Graphic Design/Animation MCQs'
      },
      {
        id: 'unseen-passages',
        name: 'Section B: Unseen Case-Study Passages (10 Cases)',
        count: ANO441_QUESTIONS.filter(q => q.topic === 'unseen-passages').length,
        description: '50 scenario-based MCQs across 10 Graphic Design & Animation passages'
      }
    ],
    credits: 2,
    isReady: true,
    badgeColor: 'from-rose-600 to-pink-600'
  },
  makeOpenElectiveSubject('ANO-443', 'Fundamentals of Virtual Reality', 4, 2, { total: 150, core: 100, passage: 50 }, 'from-violet-600 to-purple-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering VR/AR/MR continuum, Presence, 3DoF/6DoF tracking, cybersickness ergonomics, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('ANO-444', 'Principles of Animation', 4, 2, { total: 150, core: 100, passage: 50 }, 'from-fuchsia-600 to-pink-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering Disney 12 Principles of Animation, timing, squash & stretch, rigging, keyframing, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('ARO-220', 'Healthier Materials and Sustainable Building Specialization', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-teal-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering green building materials, VOCs, life-cycle assessment, indoor air quality, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('ARO-221', 'Creative Thinking and Design Innovation', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-amber-500 to-orange-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering design thinking, ideation frameworks, prototyping, user empathy, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('ASO-321', 'Fundamentals of Unmanned Aerial Systems', 3, 2, { total: 150, core: 100, passage: 50 }, 'from-sky-600 to-cyan-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering UAV aerodynamics, flight controllers, telemetry, payloads, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('ASO-322', 'Cockpit Technology', 3, 2, { total: 150, core: 100, passage: 50 }, 'from-blue-600 to-indigo-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering glass cockpits, avionics displays, flight management systems, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('ASO-422', 'Fundamentals of Civil Aviation and Drone Regulations', 4, 2, { total: 150, core: 100, passage: 50 }, 'from-indigo-600 to-blue-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering DGCA/ICAO airspace rules, drone registration, safety compliance, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('ASO-423', 'Foundations of Aviation Maintenance Technology', 4, 2, { total: 150, core: 100, passage: 50 }, 'from-slate-600 to-zinc-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering airframe/powerplant inspection, NDT, airworthiness, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BBO-307', 'Business Environment', 3, 2, { total: 150, core: 100, passage: 50 }, 'from-teal-600 to-emerald-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering macroeconomics, fiscal/monetary policy, regulatory frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BBO-309', 'Consumer Behaviour', 3, 2, { total: 150, core: 100, passage: 50 }, 'from-orange-500 to-amber-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering buyer psychology, perception, decision-making journeys, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BEO-452', 'Healthy and Sustainable Foods', 4, 2, { total: 150, core: 100, passage: 50 }, 'from-lime-600 to-green-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering nutrition science, sustainable diets, food systems, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-104', 'Principles of Logistics & Supply Chain Management', 1, 1, { total: 150, core: 100, passage: 50 }, 'from-cyan-600 to-sky-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering inventory optimization, warehousing, freight logistics, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-201', 'Healthcare Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-red-600 to-rose-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering medical ethics, patient rights, HIPAA/privacy compliance, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-202', 'European Business Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-blue-700 to-indigo-700', 'Complete 150-question CBT bank (MOOCs • Coursera) covering EU treaties, single market freedoms, competition law, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-203', 'International Business Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-indigo-600 to-violet-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering cross-border contracts, WTO trade rules, arbitration, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-204', 'Introduction to Intellectual Property', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-purple-600 to-fuchsia-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering patents, copyrights, trademarks, trade secrets, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-205', 'Cyber Law & Information Security', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-cyan-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering IT Act, cybercrime law, data protection, digital forensics, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-206', 'Corporate Governance & Business Ethics', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-amber-600 to-yellow-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering board accountability, ESG, fiduciary duties, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-207', 'Environmental Law & Sustainability', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-green-600 to-teal-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering environmental treaties, EIA, pollution control laws, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-208', 'Labour & Employment Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-blue-600 to-indigo-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering employment contracts, wage & safety codes, industrial disputes, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-209', 'Alternative Dispute Resolution', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-violet-600 to-purple-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering arbitration, mediation, conciliation, negotiation, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-210', 'Competition & Antitrust Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-red-600 to-rose-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering anti-competitive agreements, abuse of dominance, merger control, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-211', 'Banking & Financial Services Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-green-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering banking regulation, negotiable instruments, fintech compliance, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-212', 'Real Estate & Property Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-orange-600 to-amber-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering property transfers, RERA, leases, mortgages, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-213', 'Taxation & Fiscal Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-cyan-600 to-sky-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering direct and indirect taxation, GST, fiscal policy, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-215', 'Media, Entertainment & Sports Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-pink-600 to-fuchsia-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering broadcasting rights, defamation, sports governance, IP licensing, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-216', 'Air & Space Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-sky-600 to-indigo-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering aviation conventions, airspace sovereignty, outer space treaties, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-217', 'Maritime & Admiralty Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-teal-600 to-cyan-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering UNCLOS, carriage of goods by sea, marine insurance, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-218', 'Insurance & Risk Management Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-slate-600 to-zinc-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering insurable interest, indemnity, subrogation, underwriting risk, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-219', 'Mergers, Acquisitions & Corporate Restructuring', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-teal-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Mergers, Acquisitions & Corporate Restructuring concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-220', 'Corporate Finance & Capital Markets Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-cyan-600 to-sky-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Corporate Finance & Capital Markets Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-221', 'Telecommunications & Media Regulatory Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-amber-600 to-orange-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Telecommunications & Media Regulatory Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-222', 'Energy & Natural Resources Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-teal-600 to-cyan-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Energy & Natural Resources Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-223', 'Artificial Intelligence & Data Governance Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-slate-600 to-zinc-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Artificial Intelligence & Data Governance Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-224', 'Cyber Security, Cyber Crime & Digital Forensics Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-700 to-green-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Cyber Security, Cyber Crime & Digital Forensics Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-225', 'Intellectual Property Rights & Innovation Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-teal-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Intellectual Property Rights & Innovation Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-226', 'International Trade & WTO Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-cyan-600 to-sky-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core International Trade & WTO Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-227', 'Human Rights & International Humanitarian Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-amber-600 to-orange-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Human Rights & International Humanitarian Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-228', 'Health, Medical & Bioethics Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-teal-600 to-cyan-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Health, Medical & Bioethics Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-229', 'Fashion, Luxury & Lifestyle Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-slate-600 to-zinc-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Fashion, Luxury & Lifestyle Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-230', 'Hospitality, Tourism & Aviation Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-700 to-green-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Hospitality, Tourism & Aviation Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-231', 'Real Estate, RERA & Urban Development Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-teal-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Real Estate, RERA & Urban Development Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-232', 'Labour, Industrial Relations & Social Security Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-cyan-600 to-sky-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Labour, Industrial Relations & Social Security Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-233', 'Banking, Fintech & Digital Payments Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-amber-600 to-orange-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Banking, Fintech & Digital Payments Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-234', 'Corporate Governance, Compliance & Ethics', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-teal-600 to-cyan-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Corporate Governance, Compliance & Ethics concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-235', 'Insolvency, Bankruptcy & Restructuring Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-slate-600 to-zinc-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Insolvency, Bankruptcy & Restructuring Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-236', 'Competition, Antitrust & Market Regulation Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-700 to-green-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Competition, Antitrust & Market Regulation Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-237', 'Environmental, Climate Change & Sustainability Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-teal-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Environmental, Climate Change & Sustainability Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-238', 'Taxation, GST & International Fiscal Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-cyan-600 to-sky-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Taxation, GST & International Fiscal Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-239', 'Alternate Dispute Resolution, Arbitration & Mediation', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-amber-600 to-orange-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Alternate Dispute Resolution, Arbitration & Mediation concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-240', 'Sports, Entertainment & Gaming Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-teal-600 to-cyan-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Sports, Entertainment & Gaming Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-241', 'Constitutional, Administrative & Public Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-slate-600 to-zinc-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Constitutional, Administrative & Public Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-242', 'Criminal Law, Justice & Criminology', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-700 to-green-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Criminal Law, Justice & Criminology concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-243', 'Family, Personal & Gender Justice Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-teal-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Family, Personal & Gender Justice Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-244', 'Consumer Protection, Product Liability & E-Commerce Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-cyan-600 to-sky-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Consumer Protection, Product Liability & E-Commerce Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-245', 'Land, Agriculture & Rural Development Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-amber-600 to-orange-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Land, Agriculture & Rural Development Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-246', 'Education, University & Academic Governance Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-teal-600 to-cyan-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Education, University & Academic Governance Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-247', 'Municipal, Local Self-Government & Smart Cities Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-slate-600 to-zinc-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Municipal, Local Self-Government & Smart Cities Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-248', 'Disaster Management, Crisis & Emergency Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-700 to-green-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Disaster Management, Crisis & Emergency Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-249', 'Transportation, Infrastructure & PPP Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-emerald-600 to-teal-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Transportation, Infrastructure & PPP Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-250', 'Defense, National Security & Strategic Affairs Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-cyan-600 to-sky-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Defense, National Security & Strategic Affairs Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.'),
  makeOpenElectiveSubject('BLO-251', 'Election, Democracy & Parliamentary Law', 2, 1, { total: 150, core: 100, passage: 50 }, 'from-amber-600 to-orange-600', 'Complete 150-question CBT bank (MOOCs • Coursera) covering core Election, Democracy & Parliamentary Law concepts, legal frameworks, and 10 Unseen Case-Study Passages.')
]

/**
 * Helper to normalize raw contributed question to CbtQuestion
 */
export function normalizeContributedQuestion(q: any): CbtQuestion {
  let options: { id: string; text: string }[] = []
  if (Array.isArray(q.options_json)) {
    options = q.options_json.map((o: any, i: number) => ({
      id: String(o.id || String.fromCharCode(65 + i)),
      text: String(o.text || '')
    }))
  } else if (q.options_json && typeof q.options_json === 'object') {
    options = Object.entries(q.options_json).map(([k, v]) => ({
      id: k,
      text: String(v)
    }))
  }

  const rawTopic = (q.unit_tag || '').toLowerCase()
  let matchedTopicId = 'all'
  if (rawTopic.includes('ratio')) matchedTopicId = 'ratio-proportion'
  else if (rawTopic.includes('percent')) matchedTopicId = 'percentages'
  else if (rawTopic.includes('age')) matchedTopicId = 'problems-on-ages'
  else if (rawTopic.includes('profit') || rawTopic.includes('discount')) matchedTopicId = 'profit-loss-discount'
  else if (rawTopic.includes('variation')) matchedTopicId = 'variation'
  else if (rawTopic) matchedTopicId = rawTopic.replace(/[^a-z0-9]+/g, '-')

  return {
    id: String(q.id),
    subjectCode: q.subject_code,
    subjectName: q.subject_name,
    semester: q.semester || 1,
    category: q.category || 'aptitude',
    topic: matchedTopicId,
    topicName: q.unit_tag || 'Community Contribution',
    question: q.question,
    type: q.question_type || 'single',
    options,
    correctAnswers: q.correct_answers || ['A'],
    explanation: q.explanation || '',
    status: 'approved',
    submittedBy: q.user_name || q.username
  }
}

/**
 * Returns all questions for a given subject code, optionally filtered by topic
 */
export function getQuestionsForSubject(
  subjectCode: string,
  topicId?: string,
  extraApprovedQuestions: (CbtQuestion | any)[] = []
): CbtQuestion[] {
  const code = subjectCode.trim().toUpperCase()
  let pool: CbtQuestion[] = []
  if (code === 'ACP-101' || code === 'ACP101' || code.includes('ACP')) {
    pool = [...ACP101_QUESTIONS]
  } else if (code === 'FSO-307' || code === 'FSO307') {
    pool = [...FSO307_QUESTIONS]
  } else if (code === 'APT-301' || code === 'APT301') {
    pool = [...APT301_QUESTIONS]
  } else if (code === 'LOG-301' || code === 'LOG301') {
    pool = [...LOG301_QUESTIONS]
  } else if (code === 'UHV-101' || code === 'UHV101') {
    pool = [...UHV101_QUESTIONS]
  } else if (code === 'UHV-1' || code === 'UHV1' || code.includes('UNIVERSAL HUMAN VALUES 1')) {
    pool = [...UHV1_QUESTIONS]
  } else if (code === 'ENT-101' || code === 'ENT101') {
    pool = [...ENT101_QUESTIONS]
  } else if (code === 'COA-201' || code === 'COA201') {
    pool = [...COA201_QUESTIONS]
  } else if (code === 'CPE-301' || code === 'CPE301' || code.includes('CLEANER')) {
    pool = [...CPE301_QUESTIONS]
  } else if (code === 'GP-101' || code === 'GP101' || code.includes('WELL-BEING') || code.includes('SWB')) {
    pool = [...GP101_QUESTIONS]
  } else if (code === 'TSK-201' || code === 'TSK201' || code.includes('TEAM SKILLS')) {
    pool = [...TSK201_QUESTIONS]
  } else if (code === 'PSY-101' || code === 'PSY101' || code.includes('PSYCHOLOGY')) {
    pool = [...PSY101_QUESTIONS]
  } else if (
    code === 'GP-102' ||
    code === 'GP102' ||
    code.includes('MICROSOFT 365') ||
    code.includes('EXCEL') ||
    code.includes('M365')
  ) {
    pool = [...GP102_QUESTIONS]
  } else if (
    code === 'TMP-201' ||
    code === 'TMP201' ||
    code.includes('TIME MANAGEMENT') ||
    code.includes('PROBLEM SOLVING') ||
    code.includes('CRITICAL THINKING')
  ) {
    pool = [...TMP201_QUESTIONS]
  } else if (
    code === 'SDG-101' ||
    code === 'SDG101' ||
    code.includes('SUSTAINABLE DEVELOPMENT GOALS') ||
    code.includes('ECOLOGY & ENVIRONMENT')
  ) {
    pool = [...SDG101_QUESTIONS]
  } else if (
    code === 'ISK-101' ||
    code === 'ISK101' ||
    code.includes('INTERPERSONAL SKILLS') ||
    code.includes('CULTURAL KNOWLEDGE') ||
    code.includes('INTRAPERSONAL AWARENESS')
  ) {
    pool = [...ISK101_QUESTIONS]
  } else if (
    code === 'GPB-310' ||
    code === 'GPB310' ||
    code.includes('ENTREPRENEURSHIP STRATEGY') ||
    code.includes('IDEATION TO EXIT')
  ) {
    pool = [...GPB310_QUESTIONS]
  } else if (
    code === 'GPB-502' ||
    code === 'GPB502' ||
    code === 'PRDV221' ||
    code.includes('INTRODUCTION TO MANAGEMENT')
  ) {
    pool = [...GPB502_QUESTIONS]
  } else if (
    code === 'FIN-301' ||
    code === 'FIN301' ||
    code.includes('FINANCIAL MANAGEMENT')
  ) {
    pool = [...FIN301_QUESTIONS]
  } else if (
    code === 'CRM-101' ||
    code === 'CRM101' ||
    code.includes('CRITICAL ENQUIRY') ||
    code.includes('RESEARCH METHODOLOGY')
  ) {
    pool = [...CRM101_QUESTIONS]
  } else if (
    code === 'GEE-101' ||
    code === 'GEE101' ||
    code.includes('GENDER EQUITY')
  ) {
    pool = [...GEE101_QUESTIONS]
  } else if (
    code === '25UCT-294' ||
    code === '25UCT294' ||
    code === 'UCT-294' ||
    code === 'UCT294' ||
    code.includes('ENVIRONMENTAL SCIENCE')
  ) {
    pool = [...UCT294_QUESTIONS]
  } else if (code === 'AAO-260' || code === 'AAO260' || code.includes('AIRPORT')) {
    pool = [...AAO260_QUESTIONS]
  } else if (code === 'AEO-381' || code === 'AEO381' || code.includes('SELF-DRIVING')) {
    pool = [...AEO381_QUESTIONS]
  } else if (code === 'AEO-382' || code === 'AEO382' || code.includes('PRODUCT DESIGN')) {
    pool = [...AEO382_QUESTIONS]
  } else if (code === 'AGO-217' || code === 'AGO217' || code.includes('AGROFORESTRY')) {
    pool = [...AGO217_QUESTIONS]
  } else if (code === 'AGO-218' || code === 'AGO218' || code.includes('AGROPROCESSING')) {
    pool = [...AGO218_QUESTIONS]
  } else if (code === 'AGO-219' || code === 'AGO219' || code.includes('SUSTAINABLE CROP')) {
    pool = [...AGO219_QUESTIONS]
  } else if (code === 'AGO-220' || code === 'AGO220' || code.includes('ECOLOGY, EVOLUTION')) {
    pool = [...AGO220_QUESTIONS]
  } else if (code === 'AGO-221' || code === 'AGO221' || code.includes('INTEGRATED AGRICULTURE')) {
    pool = [...AGO221_QUESTIONS]
  } else if (code === 'AGO-223' || code === 'AGO223' || code.includes('HYDROPONICS')) {
    pool = [...AGO223_QUESTIONS]
  } else if (code === 'AGO-224' || code === 'AGO224' || code.includes('MUSHROOM')) {
    pool = [...AGO224_QUESTIONS]
  } else if (remoteQuestionCache.has(code.toLowerCase().replace(/[^a-z0-9]/g, ''))) {
    pool = [...(remoteQuestionCache.get(code.toLowerCase().replace(/[^a-z0-9]/g, '')) || [])]
  } else if (code === 'ANO-441' || code === 'ANO441' || code.includes('ANIMATION')) {
    pool = [...ANO441_QUESTIONS]
  }

  if (extraApprovedQuestions && extraApprovedQuestions.length > 0) {
    for (const raw of extraApprovedQuestions) {
      const q = raw.subjectCode ? (raw as CbtQuestion) : normalizeContributedQuestion(raw)
      const qCode = q.subjectCode?.toUpperCase() || ''
      if (qCode === code || qCode.replace(/-/g, '') === code.replace(/-/g, '')) {
        pool.push(q)
      }
    }
  }

  if (topicId && topicId !== 'all') {
    return pool.filter(q => q.topic === topicId)
  }
  return pool
}

/**
 * Merge base + contributed questions with non-destructive admin overrides.
 * Existing base data is never mutated; edits/archiving overlay cleanly by questionId.
 */
export function mergeQuestionsWithOverrides(
  subjectCode: string,
  topicId?: string,
  extraApprovedQuestions: (CbtQuestion | any)[] = [],
  questionOverrides: CbtQuestionOverride[] = [],
  includeArchived: boolean = false
): (CbtQuestion & { isOverridden?: boolean; isCustom?: boolean; isArchived?: boolean })[] {
  const code = subjectCode.toUpperCase()
  const basePool = getQuestionsForSubject(subjectCode, undefined, extraApprovedQuestions)

  const overrideMap = new Map<string, CbtQuestionOverride>()
  for (const ov of questionOverrides || []) {
    overrideMap.set(ov.questionId, ov)
  }

  const merged: (CbtQuestion & { isOverridden?: boolean; isCustom?: boolean; isArchived?: boolean })[] = []
  const seenIds = new Set<string>()

  for (const baseQ of basePool) {
    seenIds.add(baseQ.id)
    const ov = overrideMap.get(baseQ.id)
    if (ov?.isArchived && !includeArchived) continue

    if (ov) {
      merged.push({
        ...baseQ,
        topic: ov.topic ?? baseQ.topic,
        topicName: ov.topicName ?? baseQ.topicName,
        partName: ov.partName ?? baseQ.partName,
        sectionName: ov.sectionName ?? baseQ.sectionName,
        passage: ov.passage === null ? undefined : (ov.passage ?? baseQ.passage),
        question: ov.question ?? baseQ.question,
        type: ov.type ?? baseQ.type,
        options: ov.options && ov.options.length > 0 ? ov.options : baseQ.options,
        correctAnswers: ov.correctAnswers && ov.correctAnswers.length > 0 ? ov.correctAnswers : baseQ.correctAnswers,
        explanation: ov.explanation ?? baseQ.explanation,
        difficulty: ov.difficulty ?? baseQ.difficulty,
        isOverridden: true,
        isCustom: Boolean(ov.isCustom),
        isArchived: Boolean(ov.isArchived)
      })
    } else {
      merged.push({ ...baseQ })
    }
  }

  // Append admin-created custom questions for this subject
  for (const ov of questionOverrides || []) {
    if (!ov.isCustom || seenIds.has(ov.questionId)) continue
    const ovCode = (ov.subjectCode || '').toUpperCase()
    if (ovCode !== code && ovCode.replace(/-/g, '') !== code.replace(/-/g, '')) continue
    if (ov.isArchived && !includeArchived) continue

    merged.push({
      id: ov.questionId,
      subjectCode: ov.subjectCode,
      subjectName: ov.subjectName || ov.subjectCode,
      semester: ov.semester || 1,
      category: ov.category || 'core',
      topic: ov.topic || 'general',
      topicName: ov.topicName || ov.topic || 'General',
      partName: ov.partName || 'Admin Added',
      sectionName: ov.sectionName || 'Custom Question',
      passage: ov.passage || undefined,
      question: ov.question || '',
      type: ov.type || 'single',
      options: ov.options || [],
      correctAnswers: ov.correctAnswers || ['A'],
      explanation: ov.explanation || '',
      difficulty: ov.difficulty || 'easy',
      status: 'approved',
      isOverridden: true,
      isCustom: true,
      isArchived: Boolean(ov.isArchived)
    })
  }

  if (topicId && topicId !== 'all') {
    return merged.filter(q => q.topic === topicId)
  }
  return merged
}

/**
 * Merge static CBT_SUBJECTS with non-destructive admin subject overrides and live question counts.
 */
export function mergeSubjectsWithOverrides(
  subjectOverrides: CbtSubjectOverride[] = [],
  questionOverrides: CbtQuestionOverride[] = [],
  extraApprovedQuestions: (CbtQuestion | any)[] = [],
  includeArchived: boolean = false
): (CbtSubject & { isOverridden?: boolean; isCustom?: boolean; isArchived?: boolean })[] {
  const ovMap = new Map<string, CbtSubjectOverride>()
  for (const ov of subjectOverrides || []) {
    ovMap.set(ov.subjectCode.toUpperCase(), ov)
  }

  const result: (CbtSubject & { isOverridden?: boolean; isCustom?: boolean; isArchived?: boolean })[] = []
  const seenCodes = new Set<string>()

  const applyCounts = (subj: CbtSubject): CbtSubject => {
    const liveQs = mergeQuestionsWithOverrides(subj.code, undefined, extraApprovedQuestions, questionOverrides, false)
    const updatedTopicsList: CbtSubjectTopic[] | undefined = subj.topicsList?.map(t => ({
      ...t,
      count: t.id === 'all' ? liveQs.length : liveQs.filter(q => q.topic === t.id).length
    }))

    // Add any new topic slugs introduced via custom/edited questions
    if (updatedTopicsList) {
      const knownIds = new Set(updatedTopicsList.map(t => t.id))
      for (const q of liveQs) {
        if (q.topic && !knownIds.has(q.topic)) {
          knownIds.add(q.topic)
          updatedTopicsList.push({
            id: q.topic,
            name: q.topicName || q.topic,
            count: liveQs.filter(item => item.topic === q.topic).length,
            description: q.topicName || q.topic
          })
        }
      }
    }

    return {
      ...subj,
      totalQuestions: liveQs.length,
      ...(updatedTopicsList ? { topicsList: updatedTopicsList } : {})
    }
  }

  for (const baseSubj of CBT_SUBJECTS) {
    const code = baseSubj.code.toUpperCase()
    seenCodes.add(code)
    const ov = ovMap.get(code)
    if (ov?.isArchived && !includeArchived) continue

    const mergedSubj: CbtSubject & { isOverridden?: boolean; isCustom?: boolean; isArchived?: boolean } = ov
      ? {
        ...baseSubj,
        name: ov.name ?? baseSubj.name,
        description: ov.description ?? baseSubj.description,
        semester: ov.semester ?? baseSubj.semester,
        year: ov.year ?? baseSubj.year,
        category: ov.category ?? baseSubj.category,
        categoryLabel: ov.categoryLabel ?? baseSubj.categoryLabel,
        credits: ov.credits ?? baseSubj.credits,
        isReady: ov.isReady ?? baseSubj.isReady,
        badgeColor: ov.badgeColor ?? baseSubj.badgeColor,
        isOverridden: true,
        isCustom: Boolean(ov.isCustom),
        isArchived: Boolean(ov.isArchived)
      }
      : { ...baseSubj }

    result.push({
      ...applyCounts(mergedSubj),
      isOverridden: mergedSubj.isOverridden,
      isCustom: mergedSubj.isCustom,
      isArchived: mergedSubj.isArchived
    })
  }

  for (const ov of subjectOverrides || []) {
    const code = ov.subjectCode.toUpperCase()
    if (!ov.isCustom || seenCodes.has(code)) continue
    if (ov.isArchived && !includeArchived) continue

    const customSubj: CbtSubject & { isOverridden?: boolean; isCustom?: boolean; isArchived?: boolean } = {
      code,
      name: ov.name || code,
      semester: ov.semester || 1,
      year: ov.year || 1,
      category: ov.category || 'core',
      categoryLabel: ov.categoryLabel || 'Custom CBT',
      totalQuestions: 0,
      description: ov.description || 'Admin-created CBT practice suite.',
      topics: [],
      topicsList: [
        {
          id: 'all',
          name: 'All Topics (Mix Practice)',
          count: 0,
          description: 'All verified questions in this subject'
        }
      ],
      credits: ov.credits ?? 2,
      isReady: ov.isReady ?? true,
      badgeColor: ov.badgeColor || 'from-cyan-600 to-blue-600',
      isOverridden: true,
      isCustom: true,
      isArchived: Boolean(ov.isArchived)
    }

    result.push({
      ...applyCounts(customSubj),
      isOverridden: true,
      isCustom: true,
      isArchived: Boolean(ov.isArchived)
    })
  }

  return result
}

/**
 * Generates a randomized sample of questions for the test
 */
export function generateTestQuestions(
  subjectCode: string,
  requestedCount: number,
  shuffle: boolean = true,
  topicId?: string,
  extraApprovedQuestions: (CbtQuestion | any)[] = [],
  questionOverrides: CbtQuestionOverride[] = []
): {
  questions: CbtQuestion[]
  totalAvailable: number
  actualCount: number
  notice?: string
} {
  const all = mergeQuestionsWithOverrides(subjectCode, topicId, extraApprovedQuestions, questionOverrides, false)
  const totalAvailable = all.length

  if (totalAvailable === 0) {
    return {
      questions: [],
      totalAvailable: 0,
      actualCount: 0,
      notice: `No questions currently available for subject ${subjectCode}.`
    }
  }

  let notice: string | undefined
  let targetCount = requestedCount

  if (requestedCount > totalAvailable) {
    targetCount = totalAvailable
    notice = `We currently have ${totalAvailable} verified questions for this subject. Your test is set to all ${totalAvailable} questions!`
  } else if (requestedCount <= 0) {
    targetCount = Math.min(25, totalAvailable)
  }

  let selected: CbtQuestion[]
  if (shuffle && topicId !== 'unseen-passages') {
    // Group questions sharing the same `passage` so unseen case study questions stay together in sequence
    const units: CbtQuestion[][] = []
    const passageUnitMap = new Map<string, CbtQuestion[]>()

    for (const q of all) {
      if (q.passage && q.passage.trim().length > 0) {
        const key = q.passage.trim()
        let group = passageUnitMap.get(key)
        if (!group) {
          group = []
          passageUnitMap.set(key, group)
          units.push(group)
        }
        group.push(q)
      } else {
        units.push([q])
      }
    }

    // Fisher-Yates shuffle on units (preserving internal question sequence for each passage)
    for (let i = units.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
        ;[units[i], units[j]] = [units[j], units[i]]
    }

    const flattened = units.flat()
    selected = flattened.slice(0, targetCount)
  } else {
    selected = all.slice(0, targetCount)
  }

  return {
    questions: selected,
    totalAvailable,
    actualCount: targetCount,
    notice
  }
}
