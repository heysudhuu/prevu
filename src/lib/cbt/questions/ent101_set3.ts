import { CbtQuestion } from '../types'

/**
 * ENTREPRENEURSHIP (ENT-101) — Set 3: Complete Practice Sheet
 * 144 Unique Deduplicated Questions (66 Objective MCQs + 78 Passage MCQs across 17 Passages)
 * Deduplicated against Set 1, Set 2, and internal repeats.
 */

type RawEnt3Item = [
  string, // id suffix
  string, // topic
  string, // topicName
  string, // sectionName
  string, // question
  [string, string, string, string], // options A, B, C, D
  'A' | 'B' | 'C' | 'D',
  string? // optional passage
]

const P1 = 'Passage 1: Shivi (Food Joint Venture)\nContext: Shivi, a dropout who started a small food joint offering unique culinary dishes…'
const P2 = 'Passage 2: Financial Ratios of A Ltd.\nContext: Following is the given information of A Ltd. Inventory in the beginning 50,000…'
const P3 = 'Passage 3: Mr. Santosh Kumar Sahoo (Cuttack, Odisha)\nContext: Mr. Santosh Kumar Sahoo, a budding entrepreneur from Cuttack, Odisha is a disciplined…'
const P4 = 'Passage 4: Ardeshir H. Bhiwandiwala v. State of Bombay (AIR 1962 S.C. 29)\nContext: The Supreme Court in Ardeshir H. Bhiwandiwala v. State of Bombay, AIR 1962 S.C. 29…'
const P5 = 'Passage 5: Sangeeta Shah and Neela Chitre\nContext: Sangeeta Shah and Neela Chitre were very close friends since school days, accompanying each…'
const P6 = 'Passage 6: International Capital Structure & Financial Leverage\nContext: International capital structure is just as important as any capital structure that is domestic…'
const P7 = 'Passage 7: Essar Bakery\nContext: Case study on Essar Bakery competitive landscape.'
const P8 = 'Passage 8: J.K. Industries Limited v. The Chief Inspector of Factories and Boilers & Ors.\nContext: J.K. Industries Limited versus The Chief Inspector of Factories and Boilers & Ors. SLP…'
const P9 = 'Passage 9: Karan (Rural Agricultural Entrepreneur)\nContext: Karan, a rural boy who transformed farming practices in his village…'
const P11 = 'Passage 11: Contractor & Payment of Wages / Minimum Wages Act\nContext: A Contractor worked from December 2005 to Aug 2009. Every month while receiving the payment he…'
const P12 = 'Passage 12: Charles Best & DonorsChoose.org\nContext: In 2000, Charles Best (Yale College ’98), a social studies teacher at an…'
const P13 = 'Passage 13: Mrs. Renu Gupta (Women Entrepreneur)\nContext: Mrs. Renu Gupta was an intelligent, creative and energetic woman. In spite of being an M.Sc. in chemistry…'
const P14 = 'Passage 14: Vasantha R. v. Union of India (2001) 1 LLJ 843 Mad\nContext: The Madras High Court in the case of Vasantha R. v. Union of India (2001) 1 LLJ 843 Mad, struck down…'
const P15 = 'Passage 15: Working Capital & Liquidity Particulars\nContext: Following are the particulars… expenses 5,000…'
const P16 = 'Passage 16: Pramila (Women Entrepreneurship Case)\nContext: Case study on Pramila, a woman entrepreneur.'
const P17 = 'Passage 17: Nilam Patnekar\nContext: Nilam Patnekar is one of the many women who own their own businesses and her experience is not very different from others…'
const P18 = 'Passage 18: Karsan Bhai Patel (Nirma)\nContext: Karsan Bhai Patel, founder of Nirma detergent powder…'

const RAW_ENT3_QUESTIONS: RawEnt3Item[] = [
  // Part I: Objective MCQs (66 unique questions)
  ['q1', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'From the following which one is the quality of an Entrepreneur?', ['Innovativeness', 'Risk-taking ability', 'Self-confidence', 'All of the above'], 'D'],
  ['q2', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Entrepreneurs skills includes:', ['Technical skills', 'Business management skills', 'Personal entrepreneurial skills', 'All of the above'], 'D'],
  ['q3', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'An entrepreneur into the hosiery business found out the reason his hosiery was not selling was due to its color. What could be the best source of this information?', ['Supplier', 'Retailer', 'Government agency', 'Competitor'], 'B'],
  ['q4', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Personal characteristics to be a successful entrepreneur includes:', ['Initiative & persistence', 'Vision & leadership', 'Adaptability', 'All'], 'D'],
  ['q5', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', "Which is the form of 'Entrepreneurship Development Programme'?", ['Pre-training phase', 'Training phase', 'Post-training phase', 'All'], 'D'],
  ['q6', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Which of the following refers to entrepreneurial activity within an existing organization?', ['Sole proprietorship', 'Intrapreneurship', 'Franchising', 'Joint venture'], 'B'],
  ['q7', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Writing a business plan can ensure that an entrepreneur:', ['Clarifies business objectives', 'Identifies financial needs', 'Evaluates market feasibility', 'All'], 'D'],
  ['q8', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Idea generation is:', ['Coming up with new business ideas', 'Winding up a company', 'Auditing annual accounts', 'Paying statutory taxes'], 'A'],
  ['q9', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'From the following which is not the element of project formulation?', ['Feasibility analysis', 'Techno-economic analysis', 'Input analysis', 'None'], 'D'],
  ['q10', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Which one of the following gives suggestions for new product and also helps to market new products?', ['Distribution Channels', 'Statutory Auditors', 'Tax Consultants', 'Trade Unions'], 'A'],
  ['q11', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Which of the following is not one of perspectives within the balanced scorecard?', ['Financial perspective', 'Customer perspective', 'Internal business process', 'Taxation'], 'D'],
  ['q12', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'A firm should select the capital structure which:', ['Maximize the value of the firm', 'Minimizes total revenue', 'Eliminates equity capital', 'Maximizes tax liability'], 'A'],
  ['q13', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'The level at which an individual is viewed by society is called:', ['Financial leverage', 'Social status', 'Working capital', 'Market share'], 'B'],
  ['q14', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'The Modigliani-Miller Proposition I without taxes states:', ['A firm cannot change its total value by altering capital structure', 'Debt always doubles firm value', 'Equity has zero cost', 'Dividends determine firm value'], 'A'],
  ['q15', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', "The firm's capital structure refers to:", ['The mix of debt and equity financing', 'Short-term cash balances only', 'Inventory valuation methods', 'Employee payroll structure'], 'A'],
  ['q16', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'The unlevered cost of capital is:', ['The cost of capital for an all-equity firm', 'Interest rate on bank overdraft', 'Fixed dividend on preference shares', 'Cost of trade credit'], 'A'],
  ['q17', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'The cost of capital for a firm, WACC, in a zero tax environment is:', ['Independent of capital structure', 'Equal to unlevered cost of capital', 'Unaffected by debt-equity ratio', 'All'], 'D'],
  ['q18', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'A levered firm is a company that:', ['Has no liabilities', 'Has some debt', 'Issues only equity shares', 'Operates without fixed assets'], 'B'],
  ['q19', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Which of the following best describes hire purchase?', ['Differs from leasing in ownership transfer', 'Is identical to equity issue', 'Requires no down payment ever', 'Is a government grant'], 'A'],
  ['q20', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Which of the following is a drawback to a business that issues debentures?', ['Dilution of voting control', 'Fixed interest obligation regardless of profit', 'Loss of patent rights', 'Mandatory public listing'], 'B'],
  ['q21', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Debenture holders:', ['Vote at annual general meetings', 'Receives payments of fixed interest', "Own the company's equity", 'Manage daily operations'], 'B'],
  ['q22', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', "_________ carry a fixed rate of interest and are to be paid off irrespective of the firm's revenues.", ['Equity shares', 'Debentures, Bonds', 'Retained earnings', 'Venture grants'], 'B'],
  ['q23', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', "The term 'redeemable' is used for:", ['Equity shares', 'Preference share', 'Goodwill', 'Land and building'], 'B'],
  ['q24', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Public deposits are the deposits that are raised directly from:', ['Commercial banks', 'Public', 'Reserve Bank of India', 'Foreign institutional investors'], 'B'],
  ['q25', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Under the lease agreement, the lessee gets the right to:', ['Sell the asset permanently', 'Use the asset', "Mortgage the lessor's property", 'Issue shares against the asset'], 'B'],
  ['q26', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'An adult worker can work up to ___ hrs in a day as per Factories Act, 1948.', ['8', '9', '10', '12'], 'B'],
  ['q27', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'If any employee is found guilty of misconduct causing financial loss to the employer, then it is lawful for the employer to deduct the amount of loss from the amount of bonus payable by him to the employee.', ['True', 'False', 'Partly true', 'None of the above'], 'A'],
  ['q28', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'What is the mode of paying bonus to the employees as specified in the Act?', ['Goods in kind', 'Cash', 'Company shares', 'Promissory notes'], 'B'],
  ['q29', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'What is the minimum amount of bonus paid to an employee?', ['5.00%', '8.33%', '10.00%', '20.00%'], 'B'],
  ['q30', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'How many days in advance does the occupier of a factory premises give notice of occupancy to the chief inspector?', ['7 days', '15 days', '30 days', '45 days'], 'B'],
  ['q31', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'The contribution which shall be paid by the employer to the Fund shall be:', ['5%', '8.33%', '10%', '12%'], 'C'],
  ['q32', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'According to the definition of "Week" under the Act, it is a period of 7 days beginning at midnight on:', ['Sunday', 'Monday', 'Friday', 'Saturday'], 'D'],
  ['q33', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'In which year did the Payment of Wages Act come into force?', ['1936', '1937', '1948', '1952'], 'B'],
  ['q34', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'In any factory or industrial establishment where less than 1000 employees are employed, the wages shall be paid before the expiry of the ___ day.', ['5th', '7th', '10th', '15th'], 'B'],
  ['q35', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'Which of these deductions under Section 7 of Payment of Wages Act is not authorised?', ['Fines', 'Deduction for absence from duty', 'Arbitrary deduction without employee consent', 'Deduction for income tax'], 'C'],
  ['q36', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', '"Factory" means any premises including the precincts whereon ___ or more workers are working, or were working on any day of the preceding twelve months, and in any part of which a manufacturing process is being carried on with the aid of power.', ['5', '10', '20', '50'], 'B'],
  ['q37', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'Choose the correct date and year on which Payment of Wages Act was passed?', ['23rd April, 1936', '1st April, 1949', '2nd September, 1965', '15th August, 1947'], 'A'],
  ['q38', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'As per Factories Act, a Factory does not include which among the following? [Sec 2(m)]', ['A mine subject to Mines Act, 1952', 'A mobile unit of armed forces', 'A railway running shed or hotel', 'All'], 'D'],
  ['q39', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Which of the following are the schemes launched by Government of India?', ['Startup India', 'Stand-Up India', 'MUDRA Yojana', 'All'], 'D'],
  ['q40', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'In which year did Factories Act come into force?', ['1st April, 1948', '1st April, 1949', '26th January, 1950', '1st May, 1951'], 'B'],
  ['q41', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'A _________ is a specialized firm that finances young, start-up companies.', ['Venture capital', 'Commercial bank', 'Credit rating agency', 'Clearing house'], 'A'],
  ['q42', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Entrepreneurs attributes includes:', ['Creativity', 'Perseverance', 'Opportunity seeking', 'All'], 'D'],
  ['q43', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Entrepreneurship consists:', ['Innovation', 'Risk bearing', 'Organization building', 'All'], 'D'],
  ['q44', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Which of the following is alternatively called corporate venturing?', ['Intrapreneurship', 'Franchising', 'Outsourcing', 'Liquidation'], 'A'],
  ['q45', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Project performance consists of:', ['Time management', 'Cost control', 'Quality achievement', 'All'], 'D'],
  ['q46', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'A business plan is more likely to secure external funding if it is:', ['Lengthy and theoretical', 'Specific and concise', 'Vague and flexible', 'Written without financial data'], 'B'],
  ['q47', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Refusal to adopt and use opportunities to make changes in production characterizes which type of entrepreneur?', ['Innovative', 'Fabian', 'Drone', 'Imitative'], 'C'],
  ['q48', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', '_________ can be defined as a specifically evolved work plan devised to achieve a specific objective within a specific period of time.', ['Project', 'Memorandum', 'Ledger', 'Dividend'], 'A'],
  ['q51', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'A manager should attempt to maximize the value of the firm by:', ['Increasing cash flows & reducing risk', 'Maximizing short-term debt only', 'Eliminating R&D expenditure', 'Ignoring shareholder wealth'], 'A'],
  ['q53', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Which source of finance below would best be described as loan capital?', ['Equity shares', 'Retained earnings', 'Debentures', 'Preference shares'], 'C'],
  ['q54', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Which of the following is NOT a clear difference between debenture holders and shareholders of a company?', ['Voting rights', 'Fixed vs. variable return', 'Priority in liquidation', "Impact on the company's tax filing status"], 'D'],
  ['q55', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'There must be sufficient finance to pay for the daily running of the business. This money is known as:', ['Fixed capital', 'Working capital', 'Venture capital', 'Seed capital'], 'B'],
  ['q56', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'The capital structure refers to:', ['Long-term debt, preferred stock, and common stock equity', 'Cash and marketable securities', 'Accounts receivable and inventory', 'Trade creditors and bank overdraft'], 'A'],
  ['q57', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', "A general rule for managers to follow is to set the firm's capital structure so that:", ['Firm value maximized', 'Debt is always 100%', 'Equity is always 100%', 'Interest expense is maximized'], 'A'],
  ['q60', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Debentures represent:', ['Long-term loan capital', "Owner's equity", 'Short-term trade credit', 'Government subsidy'], 'A'],
  ['q61', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Under factoring, the factor:', ["Collects the client's debt", 'Manufactures raw materials', 'Audits statutory compliance', 'Issues equity shares'], 'A'],
  ['q62', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'Funds required for purchasing current assets is an example of:', ['Working capital requirement', 'Fixed capital requirement', 'Preliminary expenses', 'Capital reserve'], 'A'],
  ['q63', 'capital-structure-finance', 'Capital Structure, Debentures & Finance', 'Part I: Objective MCQs', 'External sources of finance do not include:', ['Debentures', 'Bank loans', 'Public deposits', 'Retained Earnings'], 'D'],
  ['q64', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'As per the Act, what is the minimum number of days an employee must have worked in an establishment to be eligible for bonus?', ['15 days', '30 days', '60 days', '90 days'], 'B'],
  ['q65', 'entrepreneurship-fundamentals', 'Entrepreneurship Fundamentals & Business Plans', 'Part I: Objective MCQs', 'Core entrepreneurial attributes include:', ['Self-reliance', 'Goal orientation', 'Problem solving', 'All'], 'D'],
  ['q66', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'On what grounds an employee will be disqualified from getting bonus?', ['Fraud', 'Riotous or violent behaviour', 'Theft or misappropriation', 'All'], 'D'],
  ['q67', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'The Factories Act imposes the following obligations upon the employer in regard to his workers [Sec 7A]:', ['Safe plant and systems of work', 'Safe handling and storage of articles', 'Information, instruction and training', 'All'], 'D'],
  ['q69', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'Bonus is an ex-gratia payment.', ['True', 'False', 'Applicable only to managers', "Optional at employer's will"], 'B'],
  ['q70', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'On which date was the Bonus Act implemented by the government?', ['1st April', '15th August', '2nd September', '26th January'], 'C'],
  ['q71', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'The accounts of the Central Board is audited annually by:', ['Reserve Bank of India', 'Comptroller and Auditor-General of India', 'Ministry of Finance', 'Securities and Exchange Board of India'], 'B'],
  ['q73', 'labour-industrial-laws', 'Factories Act, Wages & Bonus Laws', 'Part I: Objective MCQs', 'In which year was the first suggestion for the legislation in the Act made?', ['1919', '1925', '1936', '1948'], 'B'],

  // Part II: Passage-Based MCQs (78 unique questions across Passages 1-18)
  ['p1-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'How did Shivi conceive the idea of opening a food joint?', ['Government tender', 'Personal skills & experience', 'Bank advertisement', 'Inherited franchise'], 'B', P1],
  ['p1-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'What is the uniqueness in her business?', ['Imported machinery', 'Fusion food platter', 'Free home delivery only', 'Packaged beverages'], 'B', P1],
  ['p1-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which entrepreneurial characteristics did she display?', ['Creativity', 'Determination', 'Risk-taking', 'All of the above'], 'D', P1],
  ['p1-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Who is Shivi in this case?', ['Entrepreneur', 'Angel investor', 'Wholesaler', 'Regulator'], 'A', P1],
  ['p1-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'From where was she able to get the funds for opening the small food joint?', ['Public issue', 'Own saving', 'Debenture issue', 'Venture capital'], 'B', P1],

  ['p2-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Calculate liquid ratio from the above given information:', ['0.54:1', '1.25:1', '2.00:1', '3.74:1'], 'A', P2],
  ['p2-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Calculate inventory turnover ratio from the above given information:', ['1.50 times', '2.40 times', '3.74 times', '5.10 times'], 'C', P2],
  ['p2-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which ratio excludes inventory and prepaid expenses from current assets?', ['Current ratio', 'Quick ratio', 'Debt-equity ratio', 'Proprietary ratio'], 'B', P2],
  ['p2-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Compute the profitability percentage from the above given information:', ['25.00%', '33.33%', '41.17%', '54.00%'], 'C', P2],

  ['p3-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Why did he choose this business?', ['Market demand', 'Passion and technical knowledge', 'Both a and b', 'None of the above'], 'C', P3],
  ['p3-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'What type of challenges did Mr. Santosh face?', ['Financial constraints', 'Market competition', 'Operational hurdles', 'All of the above'], 'D', P3],
  ['p3-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which one of the following is the next stage to the Concept Stage of Product Planning and Development Process?', ['Idea Stage', 'Product Development Stage', 'Test Marketing Stage', 'Commercialization Stage'], 'B', P3],
  ['p3-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'What is the impact of his business?', ['Employment generation', 'Local economic growth', 'Value creation for customers', 'All of the above'], 'D', P3],
  ['p3-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which type of entrepreneur is Mr. Santosh?', ['First Generation Entrepreneur', 'Inherited Entrepreneur', 'Drone Entrepreneur', 'Corporate Intrapreneur'], 'A', P3],

  ['p4-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Obligations of Workers under the Factories Act, 1948 was discussed in which section?', ['Section 7A', 'Section 45', 'Section 111', 'Section 118'], 'C', P4],
  ['p4-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'How can you define the word "precincts"?', ['Space enclosed by walls', 'Public highway', 'Residential colony', 'Agricultural field only'], 'A', P4],
  ['p4-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'From the above study we can say that persons working in an open space (such as salt works) will be covered as a factory:', ['True', 'False', 'Only if roofed', 'Not applicable'], 'A', P4],
  ['p4-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'As per Factories Act, a Factory does not include which among the listed exclusions?', ['1 and 2 only', '2 and 3 only', '1, 2, 3 and 4', 'None of these'], 'C', P4],
  ['p4-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'The word "including" in the definition of factory is not a term restricting the meaning of the word "premises" but is a term which enlarges its scope.', ['True', 'False', 'Partly false', 'Obsolete'], 'A', P4],

  ['p5-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'As these two entrepreneurs have identified their business idea, what are the upcoming steps for their business plan?', ['Market analysis', 'Financial projection', 'Operational planning', 'All of the above'], 'D', P5],
  ['p5-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'After recognizing the idea for business, Sangeeta and Neela use a feasibility process covering:', ['Technical feasibility', 'Financial feasibility', 'Market feasibility', 'All of the above'], 'D', P5],
  ['p5-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which part of the business plan explains the process of attracting customers and how appropriate customers are determined?', ['Production plan', 'Market research/analysis', 'Organizational chart', 'Appendix'], 'B', P5],
  ['p5-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'What is the uniqueness in the business idea of Sangeeta and Neela?', ['Standalone pharmacy', 'Fitness Centre, beauty salon and stress management', 'Textile manufacturing', 'Logistics and warehousing'], 'B', P5],
  ['p5-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'From the above case, which form of organization will be most suitable for them?', ['Sole proprietorship', 'Partnership', 'Public limited company', 'Cooperative society'], 'B', P5],

  ['p6-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'In _________ approach, the capital structure decision is relevant to the valuation of the firm.', ['Net income', 'Net operating income', 'Modigliani-Miller (no tax)', 'Residual dividend'], 'A', P6],
  ['p6-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', "A firm's optimal capital structure:", ['Is the debt-equity mix that maximizes firm value', 'Uses zero debt always', 'Uses zero equity always', 'Maximizes WACC'], 'A', P6],
  ['p6-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'In the MM model, MM stands for:', ['Markowitz and Merton', 'Miller and Modigliani', 'Marshall and Malthus', 'Myers and Majluf'], 'B', P6],
  ['p6-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which one of the following statements concerning financial leverage is correct?', ['If a firm employs financial leverage, EPS becomes more sensitive to EBIT', 'Financial leverage eliminates business risk', 'Financial leverage lowers fixed interest costs', 'Unlevered firms have high debt ratios'], 'A', P6],
  ['p6-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', '_________ refers to the amount invested in various components of current assets.', ['Net working capital', 'Gross working capital', 'Fixed capital', 'Equity capital'], 'B', P6],

  ['p7-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Who are the competitors of Essar Bakery?', ['Local bakeries', 'Branded confectionery chains', 'Home bakers', 'All of the above'], 'D', P7],

  ['p8-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'In the case of a company, who shall be deemed to be the occupier?', ['Any one director', 'Factory security officer', 'External auditor', 'Trade union secretary'], 'A', P8],
  ['p8-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', '_________ of a factory means the person who has ultimate control over the affairs of the factory.', ['Occupier', 'Inspector', 'Welfare officer', 'Contractor'], 'A', P8],
  ['p8-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'The occupier shall at least ___ before he begins to occupy or use any premises as a factory, send to the Chief Inspector a written notice.', ['7 days', '15 days', '30 days', '60 days'], 'B', P8],
  ['p8-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Under which section can the government approve the registration of factories?', ['Section 2', 'Section 6', 'Section 11', 'Section 45'], 'B', P8],

  ['p9-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Point out the quality of entrepreneur shown by Karan:', ['Initiative', 'Innovation', 'Persistence', 'All of the above'], 'D', P9],
  ['p9-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Who is Karan?', ['Entrepreneur', 'Government inspector', 'Commission agent', 'Moneylender'], 'A', P9],
  ['p9-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which type of entrepreneur is Karan?', ['Agricultural entrepreneur', 'Industrialist', 'Corporate intrapreneur', 'Drone entrepreneur'], 'A', P9],
  ['p9-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'What is the uniqueness in his business?', ['Chemical-free cultivation', 'Direct farm-to-market organic produce', 'Organic farming (Both a and b)', 'Imported machinery rental'], 'C', P9],

  ['p11-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which of the following problems were faced by the women entrepreneur?', ['Financial hurdles', 'Social and operational barriers', 'Both a and b', 'None of the above'], 'C', P11],
  ['p11-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Wages means:', ['Basic remuneration', 'Allowances payable under employment terms', 'Overtime and bonus entitlements', 'All of the above'], 'D', P11],
  ['p11-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'As per Payment of Wages Act in a factory, _________ shall be liable to pay wages to employees employed.', ['Manager', 'Chief Inspector', 'Labour Commissioner', 'Auditor'], 'A', P11],
  ['p11-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Minority and women entrepreneurship development involves:', ['Skill training', 'Financial support', 'Policy incentives', 'All of the above'], 'D', P11],
  ['p11-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'The Minimum Wages Act, 1948 must be revised at least once in:', ['1 year', '3 years', '5 years', '10 years'], 'C', P11],

  ['p12-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Social entrepreneurship can be defined as which of the following?', ['Solving social problems innovatively', 'Creating sustainable social value', 'Using entrepreneurial principles for social change', 'All of the above'], 'D', P12],
  ['p12-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'How did DonorsChoose.org reach their goal of providing $100 million?', ['Crowdfunding platform', 'Corporate partnerships', 'Grassroots teacher outreach', 'All'], 'D', P12],
  ['p12-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'How did Charles Best get this unique idea of business?', ['Observing classroom resource shortages', 'Talking with fellow teachers', 'Identifying donor willingness', 'All of the above'], 'D', P12],
  ['p12-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which of the following challenges do social entrepreneurs face?', ['Funding sustainability', 'Measuring social impact', 'Scaling operations', 'All'], 'D', P12],
  ['p12-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Who is Charles Best?', ['Social entrepreneur', 'Venture capitalist', 'Commercial banker', 'Tax auditor'], 'A', P12],

  ['p13-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Identify the advantages of Renu Gupta as a woman entrepreneur:', ['Strong academic background', 'Creativity and energy', 'Customer empathy', 'All of the above'], 'D', P13],
  ['p13-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which of the following areas are preferred by women entrepreneurs?', ['Food & catering', 'Garments & handicrafts', 'Beauty, wellness & education', 'All of the above'], 'D', P13],
  ['p13-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', '_________ is the analysis of costs and benefits of a proposed project with the goal of assuming a viable venture.', ['Cost-benefit analysis', 'Ratio analysis', 'Trend analysis', 'Job evaluation'], 'A', P13],
  ['p13-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'What was the business of Renu Gupta?', ['Manufacturing consumer products', 'Specialty chemical/herbal formulations', 'Both of the above', 'Heavy steel fabrication'], 'C', P13],
  ['p13-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Is "think global and act local" statement applicable to this case study?', ['Yes', 'No', 'Only for multinational banks', 'Not applicable'], 'A', P13],

  ['p14-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Who is an adult as per Factories Act, 1948?', ['Who has completed 15 years of age', 'Who has completed 18 years of age', 'Who has completed 21 years of age', 'Who has completed 25 years of age'], 'B', P14],
  ['p14-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'How many weeks are there in maternity leave (as referenced in the passage)?', ['6 weeks', '8 weeks', '12 weeks', '24 weeks'], 'C', P14],
  ['p14-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'In case of miscarriage, a woman worker shall be allowed ___ weeks leave with wages.', ['2 weeks', '4 weeks', '6 weeks', '12 weeks'], 'C', P14],
  ['p14-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'The decision was taken in the favour of women practitioners. Statement is correct or incorrect?', ['True', 'False', 'Dismissed', 'Pending'], 'A', P14],
  ['p14-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'What are the normal daytime timings allowed for women under Factories Act, 1948?', ['6 am – 7 pm', '8 am – 10 pm', '5 am – 9 pm', '9 am – 11 pm'], 'A', P14],

  ['p15-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Calculate current ratio from the above given information:', ['1.5:1', '2.0:1', '2.5:1', '3.0:1'], 'C', P15],
  ['p15-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Working Capital is:', ['Difference between current assets and current liabilities', 'Sum of fixed assets and equity', 'Total long-term debt', 'Gross profit minus tax'], 'A', P15],
  ['p15-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Liquid ratio is calculated by dividing:', ['Quick assets by current liabilities', 'Total assets by total debt', 'Inventory by sales', 'Cash by equity'], 'A', P15],
  ['p15-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Liquid assets do not include:', ['Cash in hand', 'Debtors', 'Marketable securities', 'Inventory'], 'D', P15],

  ['p16-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Who gave the inspiration to Pramila to start up the business?', ['Sister', 'Bank manager', 'College principal', 'Local politician'], 'A', P16],
  ['p16-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which of the following problems were faced by the women entrepreneur?', ['Lack of collateral security', 'Family and societal pressure', 'Both a and b', 'None of the above'], 'C', P16],
  ['p16-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Minority and women entrepreneurship schemes aim to provide:', ['Concessional finance', 'Mentoring', 'Market linkage', 'All of the above'], 'D', P16],
  ['p16-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which of the following qualities describe a successful woman entrepreneur?', ['Self-confidence', 'Leadership', 'Innovation', 'All of the above'], 'D', P16],
  ['p16-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', '_________ implies that women initiate, organize, and operate a business enterprise.', ['Women entrepreneurship', 'Trade unionism', 'Public administration', 'Cooperative banking'], 'A', P16],

  ['p17-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Is the business of Nilam Patnekar of marketing nature?', ['Yes', 'No', 'Heavy mining', 'Aviation'], 'A', P17],
  ['p17-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Women receive the majority of micro-loans. Why do you think this is?', ['High repayment discipline', 'Community self-help group support', 'Focus on household upliftment', 'All of the above'], 'D', P17],
  ['p17-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Basic problems of women entrepreneurs in India:', ['Limited access to finance', 'Lack of mobility and networking', 'Work-life balance challenges', 'All of the above'], 'D', P17],
  ['p17-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Why do many women nowadays prefer to start their own ventures, rather than pursuing traditional career paths?', ['Flexible work schedules', 'Financial independence', 'Creative autonomy', 'All of the above'], 'D', P17],
  ['p17-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Select the options which describe the features of an independent woman entrepreneur with reference to the given case:', ['Decision-making authority', 'Financial self-reliance', 'Risk-bearing capacity', 'All of the above'], 'D', P17],

  ['p18-q1', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Is Karsan Bhai Patel an entrepreneur?', ['Yes', 'No', 'Government auditor', 'Salaried banker'], 'A', P18],
  ['p18-q2', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Which type of entrepreneur is Karsan Bhai Patel?', ['First generation', 'Second generation', 'Drone', 'Fabian'], 'A', P18],
  ['p18-q3', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'How did Karsan Bhai Patel conceive the idea of making washing powder?', ['Analysing the social problem', 'Importing foreign brands', 'Government mandate', 'Inheriting a chemical plant'], 'A', P18],
  ['p18-q4', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'From the above case study, which entrepreneurial skill can be identified?', ['Affordable product innovation', 'Door-to-door marketing grit', 'Both a and b', 'None of the above'], 'C', P18],
  ['p18-q5', 'unseen-passages', 'Case-Study Passages (Set 3)', 'Part II: Passage-Based MCQs', 'Minority and women entrepreneurship initiatives encourage:', ['Inclusive economic growth', 'Self-employment', 'Grassroots innovation', 'All of the above'], 'D', P18]
]

const OPTION_IDS = ['A', 'B', 'C', 'D'] as const

export const ENT101_SET3: CbtQuestion[] = RAW_ENT3_QUESTIONS.map(
  ([idSuffix, topic, topicName, sectionName, question, opts, answer, passage]) => {
    const answerIdx = OPTION_IDS.indexOf(answer)
    const correctText = opts[answerIdx] ?? ''
    return {
      id: `ent-s3-${idSuffix}`,
      subjectCode: 'ENT-101',
      subjectName: 'Entrepreneurship Mindset',
      semester: 1,
      category: 'core',
      topic,
      topicName,
      partName: 'Set 3: Complete Practice Sheet',
      sectionName,
      ...(passage ? { passage } : {}),
      question,
      type: 'single',
      options: OPTION_IDS.map((id, idx) => ({ id, text: opts[idx] })),
      correctAnswers: [answer],
      explanation: `Correct Answer: (${answer}) ${correctText}.`,
      difficulty: 'medium',
      status: 'approved'
    }
  }
)
