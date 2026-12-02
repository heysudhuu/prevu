import type { CbtQuestion } from '../types'

const SUBJECT_CODE = 'FIN-301'
const SUBJECT_NAME = 'Financial Management Specialization'
const SEMESTER = 5
const CATEGORY = 'open-elective' as const

type RawFinItem = [
  number,
  string, // topic
  string, // topicName
  string, // sectionName
  string, // question
  [string, string, string, string],
  'A' | 'B' | 'C' | 'D',
  string // explanation
]

const RAW_FIN301_PART1: RawFinItem[] = [
  // =========================================================================
  // Course 1: Business Value Creation (Q1 – Q12)
  // =========================================================================
  [
    1,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    '[GRADED QUIZ] According to the Four Cornerstones of Value Creation framework, when does a business genuinely create economic value?',
    [
      'Whenever accounting net profit is greater than zero',
      'When Return on Invested Capital (ROIC) exceeds the Weighted Average Cost of Capital (WACC)',
      'Whenever total revenue grows faster than industry inflation',
      'When the firm holds zero long-term debt'
    ],
    'B',
    'Economic value is created only when Return on Invested Capital (ROIC) exceeds the firm’s Weighted Average Cost of Capital (WACC), generating a positive economic spread.'
  ],
  [
    2,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    '[GRADED QUIZ] Which of the following are the Four Cornerstones of Value Creation taught in Course 1?',
    [
      'Positive spread, healthy cash flows, meeting/exceeding investor expectations, and sustaining competitive advantage',
      'High leverage, tax avoidance, aggressive M&A, and share buybacks',
      'Advertising spend, headcount growth, patent filing, and export volume',
      'Fixed asset expansion, dividend payout, inventory hoarding, and price discounting'
    ],
    'A',
    'The Four Cornerstones are: generating a positive ROIC–WACC spread, producing healthy Free Cash Flows, meeting/exceeding investor expectations, and sustaining competitive advantage.'
  ],
  [
    3,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    '[GRADED QUIZ] A firm generates an ROIC of 14% while its WACC is 9%, and invests $10 million in capital. What is its annual Economic Profit (Economic Value Added)?',
    ['$1.40 million', '$0.90 million', '$0.50 million', '$2.30 million'],
    'C',
    'Economic Profit (EVA) = (ROIC − WACC) × Invested Capital = (14% − 9%) × $10M = 5% × $10M = $0.50 million.'
  ],
  [
    4,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    '[GRADED QUIZ] Why can rapid revenue growth actually destroy shareholder value in a company?',
    [
      'Because growth always increases corporate income tax rates',
      "When new capital is invested at an ROIC below the firm's WACC (negative economic spread)",
      'Because higher sales reduce asset turnover automatically',
      'Because revenue growth lowers operating cash flow in all industries'
    ],
    'B',
    'Growth destroys value when new projects earn an ROIC lower than WACC—investing more capital at a negative spread compounds economic losses.'
  ],
  [
    5,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    'Which four operational levers represent the Key Value Drivers that managers influence directly to enhance firm value?',
    [
      'Revenue growth, cost efficiency (operating margin), asset utilization (capital efficiency), and capital allocation',
      'Stock splits, dividend yield, credit rating, and board size',
      'Inflation rate, central bank interest rate, GDP growth, and exchange rate',
      'Depreciation method, fiscal year-end, audit firm, and par value of shares'
    ],
    'A',
    'Managers directly drive intrinsic value through revenue growth, operating margins, capital/asset efficiency, and disciplined capital allocation.'
  ],
  [
    6,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    '[GRADED QUIZ] Why is stock price performance driven primarily by beating investor expectations rather than merely reporting high historical profits?',
    [
      'Because current stock prices already reflect consensus market expectations of future cash flows',
      'Because historical profits are excluded from audited financial statements',
      'Because investors ignore return on invested capital',
      'Because stock prices are fixed by regulatory authorities'
    ],
    'A',
    'Equity prices already bake in consensus future expectations; outperformance comes from beating expectations on growth, ROIC, and cash flows.'
  ],
  [
    7,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    'Sustaining a competitive advantage (an economic moat) protects long-term value creation by:',
    [
      'Preventing competitors from eroding positive ROIC–WACC spreads over time',
      'Eliminating all fixed operating expenses',
      'Guaranteeing zero systematic market risk',
      'Allowing a firm to ignore customer preferences'
    ],
    'A',
    'Competitive advantages (moats) defend pricing power and efficiency, keeping ROIC above WACC for longer periods.'
  ],
  [
    8,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    'Which of the following best defines "Economic Spread" in value-based financial management?',
    [
      'Gross Profit minus Selling, General & Administrative expenses',
      'Return on Invested Capital (ROIC) minus Weighted Average Cost of Capital (WACC)',
      'Current Assets minus Current Liabilities',
      'Market Capitalization minus Book Value of Equity'
    ],
    'B',
    'Economic Spread = ROIC − WACC, measuring percentage value created per dollar of invested capital above its opportunity cost.'
  ],
  [
    9,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    'If two companies have identical ROIC (16%) and WACC (10%), which company creates more total dollar value?',
    [
      'The company with higher dividend payout ratio',
      'The company that can deploy a larger base of invested capital at that positive 6% spread',
      'The company with higher short-term debt',
      'Both create identical dollar value regardless of size'
    ],
    'B',
    'Total Economic Profit = (ROIC − WACC) × Invested Capital; with identical positive spreads, deploying a larger capital base creates more total dollar value.'
  ],
  [
    10,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    'Improving asset utilization (generating more revenue per dollar of invested capital) directly increases value by:',
    [
      'Raising capital turnover and boosting ROIC',
      'Increasing the cost of debt',
      'Reducing gross profit margin',
      'Increasing working capital lock-up'
    ],
    'A',
    'ROIC = Operating Margin (NOPAT/Sales) × Capital Turnover (Sales/Invested Capital). Higher asset utilization raises capital turnover and ROIC.'
  ],
  [
    11,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    'In strategic capital allocation, what should management do with a business unit whose long-term ROIC consistently remains below WACC with no turnaround path?',
    [
      'Double capital expenditure to gain market share',
      'Restructure, harvest cash, or divest the unit and reallocate capital to positive-spread opportunities',
      'Issue high-yield debt to subsidize its losses',
      'Ignore its performance as long as top-line revenue grows'
    ],
    'B',
    'Persistent negative-spread units destroy shareholder wealth; management should restructure, harvest, or divest them and redeploy capital where ROIC > WACC.'
  ],
  [
    12,
    'business-value-creation',
    'Course 1: Business Value Creation',
    'Course 1: Business Value Creation (Q1 – Q12)',
    'Which metric bridges accounting profitability and capital efficiency in evaluating operational performance?',
    [
      'Net Operating Profit After Tax (NOPAT) divided by Invested Capital (ROIC)',
      'Price-to-Earnings (P/E) ratio',
      'Quick Ratio',
      'Times Interest Earned'
    ],
    'A',
    'ROIC = NOPAT / Invested Capital connects after-tax operating profit directly to the capital invested to generate it.'
  ],

  // =========================================================================
  // Course 2: Cash Flow Management (Q13 – Q24)
  // =========================================================================
  [
    13,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    '[GRADED QUIZ] How is Free Cash Flow (FCF) calculated from Operating Cash Flow (OCF)?',
    [
      'FCF = Operating Cash Flow + Dividends Paid',
      'FCF = Operating Cash Flow − Capital Expenditures (CapEx)',
      'FCF = Net Income + Depreciation − Taxes',
      'FCF = EBIT − Interest Expense'
    ],
    'B',
    'Free Cash Flow = Operating Cash Flow − Capital Expenditures (CapEx).'
  ],
  [
    14,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    '[GRADED QUIZ] Which formula accurately defines the Cash Conversion Cycle (CCC)?',
    ['DIO + DSO − DPO', 'DSO − DIO + DPO', 'DIO + DPO − DSO', 'DPO − DIO − DSO'],
    'A',
    'Cash Conversion Cycle (CCC) = Days Inventory Outstanding (DIO) + Days Sales Outstanding (DSO) − Days Payables Outstanding (DPO).'
  ],
  [
    15,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    '[GRADED QUIZ] A company has Days Inventory Outstanding (DIO) = 45 days, Days Sales Outstanding (DSO) = 35 days, and Days Payables Outstanding (DPO) = 30 days. What is its Cash Conversion Cycle?',
    ['110 days', '50 days', '40 days', '20 days'],
    'B',
    'CCC = DIO + DSO − DPO = 45 + 35 − 30 = 50 days.'
  ],
  [
    16,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    '[GRADED QUIZ] What does a negative Cash Conversion Cycle (such as in major e-commerce or subscription businesses) indicate?',
    [
      'The company is insolvent and running out of cash',
      'The company collects cash from customers before it has to pay its suppliers',
      'Inventory is obsolete and unsellable',
      'Accounts receivable are overdue by more than a year'
    ],
    'B',
    'A negative CCC means customer cash inflows arrive before supplier invoices come due, creating supplier-financed negative working capital.'
  ],
  [
    17,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    'Why can a profitable company reporting strong Net Income still face a severe cash crunch?',
    [
      'Because non-cash depreciation is added back to Net Income',
      'Because cash is tied up in rapidly growing accounts receivable, excess inventory, or heavy capital expenditures',
      'Because Net Income excludes all operating expenses',
      'Because taxes are never paid in cash'
    ],
    'B',
    'Accrual Net Income does not track working-capital cash lockups (rising receivables/inventory) or capital expenditures, which can drain actual cash.'
  ],
  [
    18,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    'How is Net Operating Profit After Tax (NOPAT) computed?',
    [
      'EBIT × (1 − Effective Tax Rate)',
      'Net Income × (1 − Tax Rate)',
      'EBITDA − Capital Expenditures',
      'Gross Profit − Interest Expense'
    ],
    'A',
    'NOPAT = EBIT × (1 − Effective Tax Rate), representing unlevered after-tax operating profit.'
  ],
  [
    19,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    'Which operational action directly shortens Days Sales Outstanding (DSO) and accelerates cash inflow?',
    [
      'Extending customer credit terms from 30 to 90 days',
      'Offering early-payment discounts and automating invoice follow-ups',
      'Increasing safety stock in regional warehouses',
      'Paying suppliers before invoice due dates'
    ],
    'B',
    'Early-payment incentives and prompt automated invoicing speed up customer collections, reducing DSO.'
  ],
  [
    20,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    'In Free Cash Flow analysis, an increase in Net Working Capital (NWC) from one year to the next represents:',
    [
      'A cash inflow that boosts Free Cash Flow',
      'A cash outflow (investment in operations) that reduces Free Cash Flow',
      'A non-cash accounting adjustment with zero cash effect',
      'An increase in long-term debt'
    ],
    'B',
    'Higher NWC absorbs additional cash into receivables or inventory faster than payables grow, reducing Free Cash Flow.'
  ],
  [
    21,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    'Free Cash Flow (FCF) represents the cash available to be distributed to:',
    [
      'Trade suppliers only',
      'Both debt holders (interest/principal) and equity holders (dividends/buybacks) after funding operations and CapEx',
      'Tax authorities exclusively',
      'Employees as statutory bonuses'
    ],
    'B',
    'Unlevered Free Cash Flow (FCFF) is the cash remaining after taxes, working capital, and CapEx to service all capital providers (debt and equity).'
  ],
  [
    22,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    'If annual Cost of Goods Sold is $730,000 and Average Inventory is $146,000, what is Days Inventory Outstanding (DIO) using a 365-day year?',
    ['36.5 days', '50 days', '73 days', '90 days'],
    'C',
    'DIO = (Average Inventory / COGS) × 365 = ($146,000 / $730,000) × 365 = 0.2 × 365 = 73 days.'
  ],
  [
    23,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    'Extending Days Payables Outstanding (DPO) improves short-term cash flow, provided the firm avoids:',
    [
      'Collecting customer receivables on time',
      'Late-payment penalties, damaged supplier relationships, or losing lucrative early-payment discounts',
      'Reducing excess inventory',
      'Earning positive ROIC'
    ],
    'B',
    'Stretching payables beyond agreed terms can incur late fees, supply disruptions, or loss of valuable supplier discounts.'
  ],
  [
    24,
    'cash-flow-management',
    'Course 2: Cash Flow Management',
    'Course 2: Cash Flow Management (Q13 – Q24)',
    'Which relationship correctly expresses Free Cash Flow using NOPAT?',
    [
      'FCF = NOPAT + Depreciation & Amortization − CapEx − Increase in Net Working Capital',
      'FCF = NOPAT − Depreciation + CapEx + Increase in NWC',
      'FCF = NOPAT − Interest Expense − Dividends',
      'FCF = Revenue − COGS − CapEx'
    ],
    'A',
    'Adding back non-cash D&A to NOPAT and subtracting CapEx and incremental Net Working Capital investment yields Unlevered Free Cash Flow.'
  ],

  // =========================================================================
  // Course 3: Balance Sheet and Business Cases (Q25 – Q36)
  // =========================================================================
  [
    25,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    '[GRADED QUIZ] In the DuPont Analysis framework, Return on Equity (ROE) is decomposed into which three multiplicative components?',
    [
      'Net Profit Margin × Asset Turnover × Equity Multiplier (Financial Leverage)',
      'Gross Margin × Current Ratio × Debt-to-Equity Ratio',
      'Operating Margin × Quick Ratio × Dividend Payout Ratio',
      'ROIC × WACC × Tax Rate'
    ],
    'A',
    'Three-step DuPont ROE = (Net Income / Sales) × (Sales / Assets) × (Assets / Equity) = Net Profit Margin × Asset Turnover × Equity Multiplier.'
  ],
  [
    26,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    '[GRADED QUIZ] What is the fundamental accounting identity of the Balance Sheet?',
    [
      "Assets = Liabilities − Shareholders' Equity",
      "Assets = Liabilities + Shareholders' Equity",
      'Revenue = Expenses + Net Income',
      'Operating Cash Flow = Investing Cash Flow + Financing Cash Flow'
    ],
    'B',
    "The Balance Sheet always balances on Assets = Liabilities + Shareholders' Equity."
  ],
  [
    27,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    '[GRADED QUIZ] How is Invested Capital defined from a financing perspective on the Balance Sheet?',
    [
      'Total Assets minus Cash only',
      "Total Interest-Bearing Debt + Shareholders' Equity (minus non-operating excess cash)",
      'Current Assets + Current Liabilities',
      'Retained Earnings + Accounts Payable'
    ],
    'B',
    "From the financing approach, Invested Capital = Total Interest-Bearing Debt + Shareholders' Equity (net of non-operating excess cash)."
  ],
  [
    28,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    '[GRADED QUIZ] When building a persuasive executive business case for a new capital project, which combination of elements is essential?',
    [
      'Strategic alignment, quantified cash flow & NPV/ROI justification, key risks/mitigation, and implementation milestones',
      'Only qualitative marketing slogans without financial projections',
      'Historical balance sheets from ten years ago without forward estimates',
      'Sunk costs incurred prior to project evaluation'
    ],
    'A',
    'Executive business cases pair strategic fit with quantified cash-flow/NPV justification, explicit risks & mitigations, and delivery milestones.'
  ],
  [
    29,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    'If a company has Net Profit Margin of 8%, Asset Turnover of 1.5x, and an Equity Multiplier (Assets / Equity) of 2.0x, what is its Return on Equity (ROE)?',
    ['11.5%', '12.0%', '24.0%', '30.0%'],
    'C',
    'By DuPont identity: ROE = 8% × 1.5 × 2.0 = 24.0%.'
  ],
  [
    30,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    'Why are "sunk costs" excluded from incremental cash flows in a business case analysis?',
    [
      'Because they are tax-exempt',
      'Because they have already been incurred and cannot be recovered regardless of whether the project is accepted or rejected',
      'Because they belong on the Income Statement rather than the Balance Sheet',
      'Because they are always covered by insurance'
    ],
    'B',
    'Sunk costs are past, irrecoverable expenditures unaffected by future go/no-go project decisions.'
  ],
  [
    31,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    'Which of the following is classified as a non-current (long-term) intangible asset on a corporate Balance Sheet?',
    [
      'Accounts Receivable',
      'Prepaid Insurance',
      'Acquired Patents and Goodwill',
      'Accrued Wages Payable'
    ],
    'C',
    'Acquired patents, trademarks, and goodwill are long-term non-physical assets classified under non-current intangible assets.'
  ],
  [
    32,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    '"Opportunity cost" in a business case—such as using a company-owned warehouse that could otherwise be rented out for $120,000/year—should be treated as:',
    [
      'Zero cost because no cash leaves the bank account',
      "A relevant incremental cash outflow (net of tax) in the project's evaluation",
      'A sunk cost to be ignored',
      'A financing cash inflow'
    ],
    'B',
    'Foregone rental income is a real opportunity cost of dedicating the asset to the project and must be included as a relevant cash outflow.'
  ],
  [
    33,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    'Operating Working Capital (OWC) is most accurately calculated as:',
    [
      'Total Current Assets − Total Current Liabilities',
      '(Current Assets excluding excess cash) − (Non-interest-bearing Current Liabilities such as accounts payable and accruals)',
      'Fixed Assets − Long-Term Debt',
      'Cash + Marketable Securities'
    ],
    'B',
    'Operating Working Capital isolates day-to-day operational capital by excluding excess cash and short-term interest-bearing debt.'
  ],
  [
    34,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    'If a company issues $5 million in new bonds and uses the proceeds to repurchase $5 million of its own common stock, what happens to Total Assets and the Equity Multiplier?',
    [
      'Total Assets stay unchanged; Equity Multiplier increases (higher financial leverage)',
      'Total Assets increase by $5 million; Equity Multiplier decreases',
      'Both Total Assets and Equity Multiplier decrease',
      'Neither Total Assets nor Equity Multiplier changes'
    ],
    'A',
    'Cash raised from bonds leaves immediately for the share buyback, so Total Assets stay constant while Equity falls, raising Assets/Equity (Equity Multiplier).'
  ],
  [
    35,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    '"Cannibalization" in a new product business case refers to:',
    [
      'Acquiring a smaller competitor in the same industry',
      'Lost sales and cash flows of existing company products caused by introducing the new product',
      'Liquidating fixed assets at salvage value',
      'Writing off uncollectible customer receivables'
    ],
    'B',
    'Cannibalization captures side-effect revenue/margin losses on existing company products shifted to the new launch and must be deducted from incremental cash flows.'
  ],
  [
    36,
    'balance-sheet-business-cases',
    'Course 3: Balance Sheet & Business Cases',
    'Course 3: Balance Sheet and Business Cases (Q25 – Q36)',
    'Which financial metric measures how efficiently a company uses its total asset base to generate sales revenue?',
    [
      'Total Asset Turnover (Revenue / Average Total Assets)',
      'Debt-to-Equity Ratio',
      'Interest Coverage Ratio',
      'Gross Profit Margin'
    ],
    'A',
    'Total Asset Turnover = Revenue / Average Total Assets measures sales generated per dollar of assets.'
  ],

  // =========================================================================
  // Course 4: Risk Management and Financial Theory (Q37 – Q48)
  // =========================================================================
  [
    37,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    '[GRADED QUIZ] According to the Capital Asset Pricing Model (CAPM), how is the expected return on equity (cost of equity, Re) calculated?',
    [
      'Re = Rf + β × (Rm − Rf)',
      'Re = Rm + β × Rf',
      'Re = Rf − β × (Rm + Rf)',
      'Re = (Rm − Rf) / β'
    ],
    'A',
    'CAPM formula: Cost of Equity Re = Risk-Free Rate (Rf) + Beta (β) × Equity Market Risk Premium (Rm − Rf).'
  ],
  [
    38,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    '[GRADED QUIZ] If the risk-free rate is 4%, the expected market return is 10%, and a company\'s equity beta (β) is 1.25, what is its cost of equity using CAPM?',
    ['10.0%', '11.5%', '12.5%', '16.5%'],
    'B',
    'Using CAPM: Re = 4% + 1.25 × (10% − 4%) = 4% + 1.25 × 6% = 4% + 7.5% = 11.5%.'
  ],
  [
    39,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    '[GRADED QUIZ] Which type of risk CANNOT be eliminated through portfolio diversification and is therefore rewarded with a risk premium in CAPM?',
    [
      'Firm-specific (unsystematic) risk',
      'Market-wide (systematic) risk',
      'Product recall risk of a single firm',
      'Factory strike risk at one supplier'
    ],
    'B',
    'Diversification removes firm-specific (unsystematic) risk, leaving only non-diversifiable systematic market risk priced by Beta.'
  ],
  [
    40,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    '[GRADED QUIZ] Why is the after-tax cost of debt lower than the pre-tax interest rate on corporate bonds?',
    [
      "Because bondholders pay the company's corporate taxes",
      'Because interest expense is generally tax-deductible, creating a valuable interest tax shield: Kd(after-tax) = Kd × (1 − T)',
      'Because debt has higher risk than common equity',
      'Because debt principal is never repaid'
    ],
    'B',
    'Interest deductibility lowers taxable income, making effective after-tax borrowing cost equal to Kd × (1 − Tax Rate).'
  ],
  [
    41,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    'A stock with a Beta (β) of 1.5 implies that:',
    [
      'Its returns are completely uncorrelated with the stock market',
      'When the overall market rises or falls by 10%, the stock tends to move by approximately 15% in the same direction',
      'It is a risk-free government security',
      'Its dividend yield is 1.5%'
    ],
    'B',
    'Beta measures sensitivity to market movements: β = 1.5 implies 1.5× the market move (e.g., ±15% for a ±10% market swing).'
  ],
  [
    42,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    'A firm is financed with 60% equity (cost = 12%) and 40% debt (pre-tax cost = 7.5%, corporate tax rate = 20%). What is its WACC?',
    ['10.2%', '9.6%', '8.4%', '11.1%'],
    'B',
    'After-tax Kd = 7.5% × (1 − 0.20) = 6.0%. WACC = (0.60 × 12%) + (0.40 × 6.0%) = 7.2% + 2.4% = 9.6%.'
  ],
  [
    43,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    'In enterprise risk management, which strategy involves transferring financial loss exposure to a third party in exchange for a known fee or premium?',
    [
      'Risk retention (self-insurance)',
      'Risk transfer (insurance, hedging derivatives, or fixed-price contracts)',
      'Risk avoidance',
      'Risk concentration'
    ],
    'B',
    'Risk transfer shifts defined loss exposure to insurers or derivative counterparties for a known premium or contract price.'
  ],
  [
    44,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    'What is "Credit Risk" in corporate financial management?',
    [
      'The risk that interest rates fall below zero',
      'The risk of financial loss resulting from a borrower or trade customer failing to meet contractual payment obligations',
      'The risk of currency appreciation',
      'The risk of employee turnover'
    ],
    'B',
    'Credit risk is default or non-payment risk when counterparties fail to settle contractual obligations.'
  ],
  [
    45,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    'Sensitivity analysis in financial risk modeling helps decision-makers by:',
    [
      "Measuring how much a project's NPV changes when one key input assumption (e.g., unit price or sales volume) varies while holding others constant",
      'Eliminating all uncertainty from future cash flows',
      'Replacing discounted cash flow valuation with historical cost',
      'Guaranteeing positive project returns'
    ],
    'A',
    'Sensitivity analysis isolates one variable at a time (ceteris paribus) to pinpoint which value drivers carry the highest NPV impact.'
  ],
  [
    46,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    'Why should a multi-division conglomerate use division-specific hurdle rates (WACC) rather than a single company-wide WACC when evaluating projects?',
    [
      'Because using one average WACC causes the firm to reject safe low-risk projects and accept overly risky projects',
      'Because tax laws prohibit a single corporate WACC',
      'Because all divisions have identical betas',
      'Because debt cannot be allocated to divisions'
    ],
    'A',
    'Discount rates must match each project’s systematic risk; a single corporate WACC under-prices risky divisions and over-charges safe divisions.'
  ],
  [
    47,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    'Foreign exchange transaction exposure can be mitigated by an exporter expecting €1 million in 90 days by:',
    [
      'Entering into a 90-day forward contract to sell Euros at a locked-in exchange rate',
      'Ignoring currency fluctuations until settlement',
      'Borrowing in domestic currency without hedging',
      'Increasing inventory holding period'
    ],
    'A',
    'A 90-day FX forward contract locks in the conversion rate for the known €1 million receivable, eliminating downside currency volatility.'
  ],
  [
    48,
    'risk-management-theory',
    'Course 4: Risk Management & Financial Theory',
    'Course 4: Risk Management and Financial Theory (Q37 – Q48)',
    'Scenario analysis differs from sensitivity analysis because scenario analysis:',
    [
      'Evaluates the impact of changing multiple interrelated variables simultaneously under coherent states (e.g., Base, Best, and Worst cases)',
      'Ignores the time value of money',
      'Changes only one variable by 1% at a time',
      'Uses accounting profit instead of cash flow'
    ],
    'A',
    'Scenario analysis bundles consistent simultaneous shifts across multiple correlated drivers (e.g., recession vs. boom cases).'
  ],

  // =========================================================================
  // Course 5: Investment Evaluation (Q49 – Q60)
  // =========================================================================
  [
    49,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    '[GRADED QUIZ] What is the core principle of the Time Value of Money (TVM)?',
    [
      'A dollar received today is worth more than a dollar received in the future because of its earning potential, inflation, and risk',
      'Future cash flows should never be discounted',
      'Cash flows in Year 5 have the same purchasing power as cash flows today',
      'Interest rates have no impact on present value'
    ],
    'A',
    'Money available today can earn returns immediately and carries less inflation/default uncertainty than future dollars.'
  ],
  [
    50,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    '[GRADED QUIZ] What is the Net Present Value (NPV) decision rule for independent capital investments?',
    [
      'Accept all projects with NPV > 0; reject projects with NPV < 0',
      'Accept projects only when NPV equals zero',
      'Accept projects with the shortest accounting payback regardless of NPV',
      'Reject all projects whose NPV is less than initial outlay'
    ],
    'A',
    'Positive NPV adds wealth above the WACC hurdle rate, so all independent projects with NPV > 0 should be accepted.'
  ],
  [
    51,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    "[GRADED QUIZ] A project requires an initial investment of $100,000 and generates a single cash inflow of $121,000 in Year 2. If the discount rate (WACC) is 10%, what is the project's NPV?",
    ['+$21,000', '+$10,000', '$0 (Breakeven in PV terms)', '−$10,000'],
    'C',
    'PV of Year 2 inflow = $121,000 / (1.10)^2 = $121,000 / 1.21 = $100,000. NPV = $100,000 − $100,000 = $0.'
  ],
  [
    52,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    '[GRADED QUIZ] How is the Internal Rate of Return (IRR) defined?',
    [
      'The discount rate at which the Net Present Value (NPV) of a project equals zero',
      'The average annual accounting profit divided by initial book value',
      'The risk-free treasury yield plus inflation',
      'The ratio of total undiscounted cash inflows to initial cost'
    ],
    'A',
    'IRR is the discount rate that sets the present value of future cash inflows equal to initial investment (NPV = 0).'
  ],
  [
    53,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    'When evaluating two mutually exclusive projects of different scales or cash flow timing where NPV and IRR give conflicting rankings, which criterion should management follow?',
    [
      'Choose the project with the higher IRR',
      'Choose the project with the higher positive NPV, as NPV directly measures dollar wealth added to the firm',
      'Choose the project with the shorter simple payback period',
      'Average the two IRRs'
    ],
    'B',
    'When mutually exclusive rankings conflict due to scale or timing differences, always choose the higher NPV because it maximizes dollar shareholder value.'
  ],
  [
    54,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    'A company has Fixed Costs of $240,000, a Selling Price of $80 per unit, and Variable Cost of $50 per unit. What is the accounting breakeven sales volume in units?',
    ['3,000 units', '4,800 units', '8,000 units', '12,000 units'],
    'C',
    'Contribution margin = $80 − $50 = $30/unit. Breakeven units = Fixed Costs / CM per unit = $240,000 / $30 = 8,000 units.'
  ],
  [
    55,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    'What are the two major limitations of the traditional Payback Period method?',
    [
      'It ignores the time value of money and ignores all cash flows occurring after the payback cutoff date',
      'It requires complex Monte Carlo simulation and ignores initial outlay',
      'It overvalues distant cash flows and uses WACC twice',
      'It can only be used for government bonds'
    ],
    'A',
    'Simple payback ignores both discounting (TVM) and long-term cash flows earned after initial cost recovery.'
  ],
  [
    56,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    'What is the Present Value of a perpetuity paying $5,000 annually forever if the required discount rate is 8%?',
    ['$40,000', '$50,000', '$62,500', '$125,000'],
    'C',
    'PV of a perpetuity = Cash Flow / r = $5,000 / 0.08 = $62,500.'
  ],
  [
    57,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    "If a project's Profitability Index (PI = PV of Future Cash Flows / Initial Investment) is 1.18, this indicates that:",
    [
      "The project's NPV is negative",
      "The project's NPV is positive and creates $0.18 of present value per $1.00 invested",
      "The project's IRR is below WACC",
      'The project breaks even in 1.18 years'
    ],
    'B',
    'PI > 1.0 corresponds directly to positive NPV: PI = 1.18 means $1.18 of PV per $1.00 invested ($0.18 net value added per dollar).'
  ],
  [
    58,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    'How does Financial (NPV) Breakeven differ from Accounting (EBIT = 0) Breakeven?',
    [
      'Financial breakeven requires higher sales volume because it covers the opportunity cost of capital (discounting) in addition to depreciation and fixed costs',
      'Financial breakeven is always lower than accounting breakeven',
      'Both yield identical unit volumes',
      'Accounting breakeven includes WACC'
    ],
    'A',
    'Financial breakeven sets NPV = 0, requiring higher operating cash flows to compensate investors for the time value of money (WACC).'
  ],
  [
    59,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    'An annuity due differs from an ordinary annuity because its cash flows occur:',
    [
      'At the beginning of each period rather than at the end of each period',
      'Only once every five years',
      'In perpetuity without end',
      'After tax credits are refunded'
    ],
    'A',
    'An annuity due pays/receives cash flows at the start of each period (t = 0, 1, ..., n−1), giving a higher PV by factor (1 + r).'
  ],
  [
    60,
    'investment-evaluation',
    'Course 5: Investment Evaluation (TVM, NPV & IRR)',
    'Course 5: Investment Evaluation (Q49 – Q60)',
    'When a project has non-conventional cash flows (e.g., negative cash flow at Year 0, positive inflows in Years 1–4, and a large decommissioning outflow in Year 5), IRR analysis may suffer from:',
    [
      'Multiple IRRs or no real IRR, making NPV the reliable decision metric',
      'Zero discount rate bias',
      'Automatic acceptance under all hurdle rates',
      'Understatement of initial capital outlay'
    ],
    'A',
    'More than one sign change in cash flows can produce multiple IRRs or none at all; NPV remains unambiguous.'
  ],

  // =========================================================================
  // Course 6: Financial Statements (Q61 – Q70)
  // =========================================================================
  [
    61,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    "[GRADED QUIZ] Which financial statement reports a company's revenues, expenses, and net profitability over a specific period of time (such as a quarter or fiscal year)?",
    [
      'Balance Sheet (Statement of Financial Position)',
      'Income Statement (Profit & Loss Statement)',
      "Statement of Shareholders' Equity",
      'Notes on Contingent Liabilities'
    ],
    'B',
    'The Income Statement (P&L) measures revenues, expenses, and profitability across an accounting period, whereas the Balance Sheet is a point-in-time snapshot.'
  ],
  [
    62,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    '[GRADED QUIZ] How do the three core financial statements link together at the end of an accounting period?',
    [
      'Net Income (less dividends) flows into Retained Earnings on the Balance Sheet, while ending cash on the Cash Flow Statement equals Cash on the Balance Sheet',
      'Gross Revenue flows directly into Long-Term Debt',
      'Depreciation is added to Accounts Payable on the Balance Sheet',
      'Operating Cash Flow equals Net Revenue on the Income Statement'
    ],
    'A',
    'Net Income minus dividends updates Retained Earnings, and net cash change from the Cash Flow Statement reconciles beginning-to-ending Cash on the Balance Sheet.'
  ],
  [
    63,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    '[GRADED QUIZ] Under accrual accounting, revenue is recognized on the Income Statement when:',
    [
      'Cash is physically deposited into the bank',
      'Goods or services are delivered/earned and performance obligations are satisfied, regardless of when cash is collected',
      'A customer requests a price quote',
      'Raw materials are ordered from suppliers'
    ],
    'B',
    'Accrual accounting matches revenue recognition to performance obligation satisfaction rather than cash receipt timing.'
  ],
  [
    64,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    'On the Statement of Cash Flows, issuing new common shares or paying cash dividends to shareholders is classified under:',
    [
      'Cash Flows from Operating Activities',
      'Cash Flows from Investing Activities',
      'Cash Flows from Financing Activities',
      'Non-Cash Supplemental Disclosures'
    ],
    'C',
    'Raising equity/debt capital, repaying principal, and paying dividends belong to Cash Flows from Financing Activities.'
  ],
  [
    65,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    'Why is Depreciation added back to Net Income in the Operating Activities section of an indirect Cash Flow Statement?',
    [
      'Because depreciation generates physical cash inflows from customers',
      'Because depreciation is a non-cash accounting expense that reduced Net Income without reducing cash',
      'Because depreciation is a financing activity',
      'Because depreciation increases inventory valuation'
    ],
    'B',
    'Depreciation lowers Net Income on paper without any current-period cash outflow, so the indirect method adds it back to compute Operating Cash Flow.'
  ],
  [
    66,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    "Which financial ratio measures a company's ability to pay its annual interest obligations from operating earnings?",
    [
      'Interest Coverage Ratio (EBIT / Interest Expense)',
      'Acid-Test (Quick) Ratio',
      'Price-to-Book Ratio',
      'Dividend Yield'
    ],
    'A',
    'Interest Coverage = EBIT / Interest Expense indicates how many times operating earnings cover contractual interest.'
  ],
  [
    67,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    'What does EBITDA stand for, and why do financial analysts frequently track it?',
    [
      'Earnings Before Interest, Taxes, Depreciation, and Amortization — used as a proxy for core operating cash-generating performance across firms with different capital structures',
      'Equity Balance Including Total Debt and Assets — used to measure solvency',
      'Earnings Before Inventory, Trade Discounts, and Allowances — used for retail markup',
      'Expected Business Income After Tax and Dividends — used for dividend forecasting'
    ],
    'A',
    'EBITDA strips out financing (interest), tax regimes, and non-cash D&A to compare core operating earnings across peers.'
  ],
  [
    68,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    'Purchasing new manufacturing equipment for $500,000 cash appears on the Statement of Cash Flows as:',
    [
      'An operating cash outflow',
      'An investing cash outflow',
      'A financing cash outflow',
      'An operating cash inflow'
    ],
    'B',
    'Capital expenditures on property, plant, and equipment (PP&E) are recorded as Cash Flows from Investing Activities.'
  ],
  [
    69,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    'Common-size financial statement analysis expresses every line item on the Income Statement as a percentage of:',
    [
      'Total Assets',
      'Net Sales (Revenue)',
      "Total Shareholders' Equity",
      'Operating Cash Flow'
    ],
    'B',
    'Vertical common-size Income Statements standardize each expense and profit line as a percentage of Net Sales.'
  ],
  [
    70,
    'financial-statements',
    'Course 6: Financial Statements & Ratio Linkages',
    'Course 6: Financial Statements (Q61 – Q70)',
    "If a firm's Current Ratio is 1.8x while its Quick Ratio is 0.6x, what does the large gap between the two ratios indicate?",
    [
      'The company holds almost no inventory',
      'A substantial proportion of current assets is tied up in inventory, which is less liquid than cash and receivables',
      'Current liabilities exceed total assets',
      'The company has zero accounts payable'
    ],
    'B',
    'Quick Ratio excludes inventory (and prepaids) from Current Assets; a sharp drop from 1.8x to 0.6x signals heavy inventory concentration.'
  ],

  // =========================================================================
  // Course 7: Business Impact (Q71 – Q80)
  // =========================================================================
  [
    71,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    '[GRADED QUIZ] How can non-financial managers (in operations, marketing, HR, or IT) create measurable financial business impact?',
    [
      'By linking daily operational decisions to revenue growth, operating margin expansion, capital efficiency, and Free Cash Flow',
      'By focusing exclusively on departmental budgets without considering company-wide ROIC',
      'By delaying supplier payments indefinitely regardless of terms',
      'By avoiding all capital expenditure proposals'
    ],
    'A',
    'Non-financial managers drive firm value when operational initiatives improve sales growth, operating margins, capital turnover, and Free Cash Flow.'
  ],
  [
    72,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    '[GRADED QUIZ] When a company generates surplus Free Cash Flow beyond all positive-NPV internal investment opportunities, how should it deploy that cash to maximize shareholder value?',
    [
      'Acquire unrelated businesses at high premiums regardless of synergy',
      'Return cash to shareholders via dividends or share repurchases, or pay down high-cost debt',
      'Hold idle cash earning 0% indefinitely',
      'Fund negative-NPV prestige projects'
    ],
    'B',
    'Once all positive-NPV projects are funded, excess cash should be returned via dividends/buybacks or used to retire high-cost debt rather than wasted on negative-NPV investments.'
  ],
  [
    73,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    '[GRADED QUIZ] A marketing manager proposes a $200,000 promotional campaign expected to generate $600,000 in incremental sales with a 40% contribution margin. What is the net pre-tax operating profit impact of the campaign?',
    ['+$400,000', '+$40,000', '−$40,000', '+$240,000'],
    'B',
    'Incremental contribution margin = $600,000 × 40% = $240,000. Net pre-tax impact = $240,000 − $200,000 campaign cost = +$40,000.'
  ],
  [
    74,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    'Why is Total Shareholder Return (TSR = Capital Appreciation + Dividends) considered an external market scorecard of business impact?',
    [
      'Because it captures both share price gains driven by value creation and direct cash distributions to shareholders',
      'Because it ignores dividend payments',
      'Because it measures only short-term inventory turnover',
      'Because it is calculated solely from historical book value'
    ],
    'A',
    'TSR measures combined capital gains and dividends, reflecting total realized market return to shareholders.'
  ],
  [
    75,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    'In capital rationing—when a firm has a limited capital budget and multiple positive-NPV projects—projects should be ranked and selected using:',
    [
      'Profitability Index (PI) or NPV per dollar of constrained capital to maximize total NPV within the budget',
      'Alphabetical order of department names',
      'Lowest initial cost regardless of return',
      'Longest payback period'
    ],
    'A',
    'Under capital rationing, ranking by NPV per dollar invested (PI) maximizes total dollar NPV generated from the scarce budget.'
  ],
  [
    76,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    'What is the financial business impact of a supply-chain lean initiative that reduces average inventory by $2 million without hurting sales?',
    [
      'It releases $2 million of one-time Free Cash Flow and increases ROIC by lowering Invested Capital',
      'It reduces Net Income by $2 million',
      'It increases WACC by 2%',
      'It reduces Gross Profit Margin'
    ],
    'A',
    'Reducing working capital releases cash ($2M one-time FCF) and shrinks Invested Capital, structurally lifting ROIC.'
  ],
  [
    77,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    '"Short-termism"—such as slashing essential R&D or preventive maintenance just to meet quarterly EPS targets—harms long-term business impact because it:',
    [
      'Erodes sustainable competitive advantage and future Free Cash Flows',
      'Permanently lowers the corporate tax rate',
      'Increases Free Cash Flow over a 10-year horizon',
      'Eliminates systematic risk'
    ],
    'A',
    'Artificially inflating near-term EPS by starving R&D or maintenance weakens moats and impairs long-run Free Cash Flows.'
  ],
  [
    78,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    'A SaaS software firm shifts from upfront perpetual licenses to annual subscriptions. In Year 1, accounting revenue appears lower, yet firm valuation rises because:',
    [
      'Recurring cash flows become more predictable (lowering risk) and customer lifetime value (LTV) increases',
      'Subscription revenue is exempt from corporate taxes',
      'Working capital becomes permanently negative in every industry',
      'Depreciation expenses disappear'
    ],
    'A',
    'Subscription models improve revenue predictability (lower risk/discount rate) and expand multi-year LTV and Free Cash Flow durability.'
  ],
  [
    79,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    'Post-implementation audits of approved capital projects create organizational accountability by:',
    [
      'Comparing actual cash flows and ROIC against original business case forecasts to improve future capital allocation discipline',
      'Punishing managers for uncontrollable macroeconomic shifts',
      'Eliminating the need for NPV calculations',
      'Increasing sunk costs'
    ],
    'A',
    'Post-audits benchmark realized outcomes against forecasts, reducing optimism bias and sharpening future investment decisions.'
  ],
  [
    80,
    'business-impact',
    'Course 7: Business Impact & Capital Allocation',
    'Course 7: Business Impact (Q71 – Q80)',
    'Synthesizing all 7 courses of the Financial Management Specialization, sustainable corporate success is best summarized as:',
    [
      'Generating superior, risk-adjusted Free Cash Flows by deploying capital at an ROIC consistently above WACC',
      'Maximizing accounting revenue regardless of cash collection or capital cost',
      'Minimizing debt to zero in all economic environments',
      'Focusing solely on short-term stock buybacks'
    ],
    'A',
    'Across all 7 courses, enduring shareholder value stems from risk-adjusted Free Cash Flow generation with ROIC > WACC.'
  ]
]

export const FIN301_PART1_QUESTIONS: CbtQuestion[] = RAW_FIN301_PART1.map(
  ([qNum, topic, topicName, sectionName, question, opts, ans, explanation]) => ({
    id: `fin301-q${qNum}`,
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic,
    topicName,
    partName: 'Part I: Graded Assessment & Course Concept MCQs',
    sectionName,
    question,
    type: 'single',
    options: [
      { id: 'A', text: opts[0] },
      { id: 'B', text: opts[1] },
      { id: 'C', text: opts[2] },
      { id: 'D', text: opts[3] }
    ],
    correctAnswers: [ans],
    explanation,
    difficulty: 'medium',
    status: 'approved'
  })
)
