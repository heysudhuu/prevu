import type { CbtQuestion } from '../types'

const SUBJECT_CODE = 'FIN-301'
const SUBJECT_NAME = 'Financial Management Specialization'
const SEMESTER = 5
const CATEGORY = 'open-elective' as const

const PASSAGE_1 = `[PASSAGE 1 • APEX PRECISION COMPONENTS — VALUE CREATION & ECONOMIC SPREAD (COURSE 1)]
Apex Precision Components manufactures industrial valves and operates two divisions: the Legacy Castings Division and the Smart Automation Division. Across the entire firm, total Invested Capital is $50 million and the Weighted Average Cost of Capital (WACC) is 10%. In the latest fiscal year, Legacy Castings held $30 million of invested capital and generated $2.4 million in Net Operating Profit After Tax (NOPAT), whereas Smart Automation held $20 million of invested capital and generated $3.6 million in NOPAT. Despite Smart Automation's superior profitability, Apex's executive committee historically allocated 75% of annual capital expenditures to Legacy Castings simply because it generated higher top-line revenue. Management is now redesigning its capital allocation strategy around the Four Cornerstones of Value Creation.`

const PASSAGE_2 = `[PASSAGE 2 • NOVARETAIL CORP — WORKING CAPITAL & CASH CONVERSION CYCLE (COURSE 2)]
NovaRetail Corp reported annual Revenue of $3,650,000 and Cost of Goods Sold (COGS) of $2,190,000 (assuming a 365-day year). On its Balance Sheet, Average Inventory stood at $360,000, Average Accounts Receivable stood at $450,000, and Average Accounts Payable stood at $240,000. During the year, NovaRetail generated $310,000 in Operating Cash Flow and spent $135,000 on Capital Expenditures (CapEx). The CFO has launched a working capital optimization program aimed at reducing Days Inventory Outstanding (DIO) by 10 days and Days Sales Outstanding (DSO) by 5 days while keeping Days Payables Outstanding (DPO) unchanged.`

const PASSAGE_3 = `[PASSAGE 3 • MERIDIAN LOGISTICS — DUPONT ANALYSIS & BALANCE SHEET STRATEGY (COURSE 3)]
Meridian Logistics is comparing its financial performance against its closest competitor, SwiftFreight. Both companies operate in the regional cold-chain transport sector and achieved identical Return on Equity (ROE) of 18.0% last year. However, a DuPont decomposition reveals stark structural differences: Meridian reported Net Sales of $12.0 million, Net Income of $1.08 million, Average Total Assets of $10.0 million, and Average Shareholders' Equity of $6.0 million. In contrast, SwiftFreight achieved its 18.0% ROE with a Net Profit Margin of 4.5%, Asset Turnover of 1.60x, and an Equity Multiplier of 2.50x.`

const PASSAGE_4 = `[PASSAGE 4 • CLOUDPULSE SAAS — EXECUTIVE BUSINESS CASE EVALUATION (COURSE 3)]
CloudPulse's product team has submitted a business case to launch an AI-powered analytics add-on module. Last month, the company spent $40,000 on an external market-feasibility survey (already paid). Launching the module requires an immediate software engineering and server investment of $300,000 (Year 0). Over its 3-year commercial life, the add-on is projected to generate $220,000 per year in new subscription revenue and $70,000 per year in direct cloud hosting and support expenses. However, finance analysts estimate that 15% of customers adopting the add-on will downgrade from an existing legacy plan, causing $20,000 per year in lost legacy contribution margin. CloudPulse's corporate tax rate is 25%, and the $300,000 investment is depreciated straight-line over 3 years ($100,000/year) to zero salvage value.`

const PASSAGE_5 = `[PASSAGE 5 • HELIOS RENEWABLES — CAPM, BETA & COST OF CAPITAL (COURSE 4)]
Helios Renewables is raising capital to fund a regional solar microgrid expansion. Currently, the yield on 10-year government treasury bonds (risk-free rate) is 4.5%, and the expected return on the broad equity market portfolio is 10.5% (implying an equity market risk premium of 6.0%). Helios's common stock has an estimated equity beta (β) of 1.30. On the debt side, Helios can issue 10-year corporate bonds at a pre-tax yield to maturity of 7.0%. The company's target capital structure consists of 70% common equity and 30% debt, and its marginal corporate tax rate is 25%.`

const PASSAGE_6 = `[PASSAGE 6 • EUROMED INSTRUMENTS — FINANCIAL RISK MITIGATION (COURSE 4)]
EuroMed Instruments, a US-based medical device manufacturer reporting in US Dollars ($), has just signed a binding contract to deliver diagnostic scanners to a European hospital group in 6 months for a fixed invoice price of €2,000,000. At the current spot exchange rate of $1.10/€, the receivable is worth $2,200,000, which yields a healthy profit margin over EuroMed's $1,850,000 manufacturing cost. However, the CFO is concerned that if the Euro weakens to $1.00/€ over the next 6 months, the receivable would convert into only $2,000,000, wiping out most of the profit. Meanwhile, EuroMed also faces credit risk on an emerging-market distributor and commodity price volatility in surgical-grade titanium.`

const PASSAGE_7 = `[PASSAGE 7 • TITAN ROBOTICS — NPV, IRR & MUTUALLY EXCLUSIVE PROJECTS (COURSE 5)]
Titan Robotics is evaluating two mutually exclusive warehouse automation upgrades, Project Alpha and Project Beta, both evaluated at a corporate discount rate (WACC) of 10%. Project Alpha requires an initial outlay of $100,000 and generates cash inflows of $70,000 in Year 1 and $60,000 in Year 2 (IRR = 19.4%). Project Beta requires a larger initial outlay of $200,000 and generates cash inflows of $125,000 in Year 1 and $130,000 in Year 2 (IRR = 17.8%). Note: At a 10% discount rate, the present value factor for Year 1 is 0.9091 (1 / 1.10) and for Year 2 is 0.8264 (1 / 1.21).`

const PASSAGE_8 = `[PASSAGE 8 • AEROPACK MANUFACTURING — BREAKEVEN & OPERATING LEVERAGE (COURSE 5)]
AeroPack Manufacturing plans to launch a new line of biodegradable shipping containers. Each container sells for $25.00, while direct materials, direct labor, and variable shipping costs total $15.00 per unit. The facility requires annual cash fixed operating costs of $180,000 plus annual straight-line depreciation of $70,000 on specialized molding machinery (total annual fixed costs = $250,000). Management forecasts Year 1 sales volume of 32,000 units and wants to analyze accounting breakeven, margin of safety, and operating leverage.`

const PASSAGE_9 = `[PASSAGE 9 • BEACON CONSUMER GOODS — FINANCIAL STATEMENT DIAGNOSTICS (COURSE 6)]
An investor reviewing Beacon Consumer Goods' audited financial statements for FY 2025 observes a puzzling divergence: Net Income on the Income Statement rose by 28% from $5.0 million to $6.4 million, yet Cash Flow from Operating Activities on the Statement of Cash Flows fell sharply from $5.8 million to $1.9 million. Inspecting the comparative Balance Sheets reveals that Accounts Receivable jumped by $3.2 million (due to relaxed 90-day credit terms offered in Q4 to boost year-end shipments) and Inventory climbed by $1.8 million, while Accounts Payable increased by only $0.4 million. Depreciation expense was $1.1 million, and Beacon paid $1.5 million in cash dividends.`

const PASSAGE_10 = `[PASSAGE 10 • VELOCE MOBILITY — STRATEGIC CAPITAL ALLOCATION & BUSINESS IMPACT (COURSE 7)]
Veloce Mobility, an urban electric-scooter manufacturer, has accumulated $15 million in surplus cash and faces a capital allocation decision for the upcoming fiscal year. Management has identified three independent positive-NPV internal projects under a $10 million capital expenditure budget: (1) Automated Battery Line — Initial Cost $4.0M, NPV +$1.6M; (2) Fleet Telematics Software — Initial Cost $3.0M, NPV +$1.5M; and (3) Regional Service Hubs — Initial Cost $5.0M, NPV +$1.5M. In addition, the marketing team proposed a $2.0M brand sponsorship with an estimated NPV of −$0.4M. Veloce's WACC is 11%, and management wants to maximize total shareholder value while maintaining disciplined capital allocation.`

type RawPassageItem = [
  string, // id suffix e.g. 'p1-q1'
  string, // sectionName
  string, // passage
  string, // question
  [string, string, string, string],
  'A' | 'B' | 'C' | 'D',
  string // explanation
]

const RAW_FIN301_PASSAGES: RawPassageItem[] = [
  // =========================================================================
  // PASSAGE 1: Apex Precision Components (Course 1)
  // =========================================================================
  [
    'p1-q1',
    'Passage 1: Apex Precision Components (Course 1)',
    PASSAGE_1,
    'What is the Return on Invested Capital (ROIC) of the Legacy Castings Division?',
    ['6.0%', '8.0%', '10.0%', '12.0%'],
    'B',
    'ROIC = NOPAT / Invested Capital = $2.4M / $30M = 0.08 = 8.0%.'
  ],
  [
    'p1-q2',
    'Passage 1: Apex Precision Components (Course 1)',
    PASSAGE_1,
    'What is the Return on Invested Capital (ROIC) of the Smart Automation Division?',
    ['12.0%', '15.0%', '18.0%', '20.0%'],
    'C',
    'ROIC = $3.6M / $20M = 0.18 = 18.0%.'
  ],
  [
    'p1-q3',
    'Passage 1: Apex Precision Components (Course 1)',
    PASSAGE_1,
    'How much annual Economic Profit (EVA) does the Legacy Castings Division generate relative to the 10% WACC?',
    ['+$0.60 million', '$0.00 million', '−$0.60 million (value-destroying)', '−$2.40 million'],
    'C',
    'EVA = (ROIC − WACC) × Invested Capital = (8% − 10%) × $30M = −2% × $30M = −$0.60 million.'
  ],
  [
    'p1-q4',
    'Passage 1: Apex Precision Components (Course 1)',
    PASSAGE_1,
    'What is the combined company-wide Economic Profit (EVA) of Apex Precision Components?',
    ['+$1.00 million', '+$1.60 million', '+$2.20 million', '−$0.60 million'],
    'A',
    'Smart Automation EVA = (18% − 10%) × $20M = +$1.60M. Combined EVA = −$0.60M + $1.60M = +$1.00 million (or Total NOPAT $6.0M − 10% × $50M = +$1.00M).'
  ],
  [
    'p1-q5',
    'Passage 1: Apex Precision Components (Course 1)',
    PASSAGE_1,
    'Based on the Four Cornerstones of Value Creation, what capital allocation shift should Apex execute?',
    [
      'Continue funding Legacy Castings at 75% to maximize revenue',
      'Shift growth capital toward Smart Automation (+8% economic spread) while restructuring or harvesting cash from Legacy Castings',
      'Liquidate Smart Automation to pay off debt',
      'Issue high-cost equity to expand Legacy Castings'
    ],
    'B',
    'Capital should flow to high-spread Smart Automation (18% vs 10% WACC) while Legacy Castings (negative −2% spread) is restructured or harvested.'
  ],

  // =========================================================================
  // PASSAGE 2: NovaRetail Corp (Course 2)
  // =========================================================================
  [
    'p2-q1',
    'Passage 2: NovaRetail Corp (Course 2)',
    PASSAGE_2,
    "What is NovaRetail's current Days Inventory Outstanding (DIO)?",
    ['36 days', '45 days', '60 days', '75 days'],
    'C',
    'DIO = ($360,000 / $2,190,000) × 365 = 60 days ($6,000 COGS per day).'
  ],
  [
    'p2-q2',
    'Passage 2: NovaRetail Corp (Course 2)',
    PASSAGE_2,
    "What are NovaRetail's current Days Sales Outstanding (DSO) and Days Payables Outstanding (DPO)?",
    [
      'DSO = 45 days; DPO = 40 days',
      'DSO = 35 days; DPO = 30 days',
      'DSO = 50 days; DPO = 45 days',
      'DSO = 40 days; DPO = 60 days'
    ],
    'A',
    'DSO = ($450,000 / $3,650,000) × 365 = 45 days; DPO = ($240,000 / $2,190,000) × 365 = 40 days.'
  ],
  [
    'p2-q3',
    'Passage 2: NovaRetail Corp (Course 2)',
    PASSAGE_2,
    "What is NovaRetail's current Cash Conversion Cycle (CCC)?",
    ['55 days', '65 days', '85 days', '145 days'],
    'B',
    'CCC = DIO + DSO − DPO = 60 + 45 − 40 = 65 days.'
  ],
  [
    'p2-q4',
    'Passage 2: NovaRetail Corp (Course 2)',
    PASSAGE_2,
    "What is NovaRetail's Free Cash Flow (FCF) for the year?",
    ['$445,000', '$310,000', '$175,000', '$135,000'],
    'C',
    'FCF = Operating Cash Flow − CapEx = $310,000 − $135,000 = $175,000.'
  ],
  [
    'p2-q5',
    'Passage 2: NovaRetail Corp (Course 2)',
    PASSAGE_2,
    'If the CFO achieves the target reductions of 10 days in DIO and 5 days in DSO, how much one-time cash is released from working capital?',
    [
      '$60,000 from inventory + $50,000 from receivables = $110,000 total cash released',
      '$100,000 from inventory + $30,000 from receivables = $130,000 total cash released',
      '$45,000 total cash released',
      '$15,000 total cash released'
    ],
    'A',
    '1 day COGS = $2,190,000/365 = $6,000 -> 10 days = $60,000. 1 day Sales = $3,650,000/365 = $10,000 -> 5 days = $50,000. Total = $110,000.'
  ],

  // =========================================================================
  // PASSAGE 3: Meridian Logistics (Course 3)
  // =========================================================================
  [
    'p3-q1',
    'Passage 3: Meridian Logistics (Course 3)',
    PASSAGE_3,
    "What is Meridian Logistics' Net Profit Margin?",
    ['4.5%', '9.0%', '10.8%', '18.0%'],
    'B',
    'Net Profit Margin = Net Income / Net Sales = $1.08M / $12.0M = 9.0%.'
  ],
  [
    'p3-q2',
    'Passage 3: Meridian Logistics (Course 3)',
    PASSAGE_3,
    "What is Meridian Logistics' Total Asset Turnover?",
    ['0.83x', '1.20x', '1.60x', '2.00x'],
    'B',
    'Total Asset Turnover = Net Sales / Average Total Assets = $12.0M / $10.0M = 1.20x.'
  ],
  [
    'p3-q3',
    'Passage 3: Meridian Logistics (Course 3)',
    PASSAGE_3,
    "What is Meridian Logistics' Equity Multiplier (Average Total Assets / Average Shareholders' Equity)?",
    ['1.25x', '1.50x', '1.67x', '2.50x'],
    'C',
    'Equity Multiplier = $10.0M / $6.0M = 1.67x.'
  ],
  [
    'p3-q4',
    'Passage 3: Meridian Logistics (Course 3)',
    PASSAGE_3,
    'Which company has higher Return on Assets (ROA = Net Profit Margin × Asset Turnover), and by how much?',
    [
      "Meridian has higher ROA (10.8% vs. SwiftFreight's 7.2%)",
      "SwiftFreight has higher ROA (10.8% vs. Meridian's 7.2%)",
      'Both have identical ROA of 18.0%',
      'Both have identical ROA of 9.0%'
    ],
    'A',
    'Meridian ROA = 9.0% × 1.20 = 10.8%; SwiftFreight ROA = 4.5% × 1.60 = 7.2%.'
  ],
  [
    'p3-q5',
    'Passage 3: Meridian Logistics (Course 3)',
    PASSAGE_3,
    'What is the key strategic takeaway from comparing Meridian and SwiftFreight via DuPont analysis?',
    [
      "SwiftFreight relies much more heavily on financial leverage (debt) to match Meridian's ROE, exposing SwiftFreight to greater financial risk",
      'Meridian has higher debt-to-equity than SwiftFreight',
      "SwiftFreight earns double Meridian's profit per dollar of sales",
      'Financial leverage has no impact on ROE'
    ],
    'A',
    'Both report 18% ROE, but Meridian achieves it via superior operational ROA (10.8%) with low leverage (1.67x), whereas SwiftFreight relies heavily on leverage (2.50x).'
  ],

  // =========================================================================
  // PASSAGE 4: CloudPulse SaaS (Course 3)
  // =========================================================================
  [
    'p4-q1',
    'Passage 4: CloudPulse SaaS (Course 3)',
    PASSAGE_4,
    'How should the $40,000 market-feasibility survey spent last month be treated in the business case cash flows?',
    [
      'Added to the Year 0 initial investment ($340,000 total)',
      'Excluded completely because it is a sunk cost',
      'Deducted from Year 1 operating revenue',
      'Amortized as a tax credit in Year 3'
    ],
    'B',
    'The $40,000 survey was already paid prior to the decision and cannot be recovered, making it an irrelevant sunk cost.'
  ],
  [
    'p4-q2',
    'Passage 4: CloudPulse SaaS (Course 3)',
    PASSAGE_4,
    'How should the $20,000 per year in lost legacy contribution margin be treated?',
    [
      'Ignored because it occurs in a different product line',
      'Included as a relevant cannibalization cost reducing incremental annual pre-tax cash flow',
      'Treated as a positive synergy inflow',
      'Added to depreciation expense'
    ],
    'B',
    'Cannibalization is a true incremental side effect of launching the add-on and must be subtracted when calculating incremental cash flows.'
  ],
  [
    'p4-q3',
    'Passage 4: CloudPulse SaaS (Course 3)',
    PASSAGE_4,
    'What is the incremental annual Earnings Before Interest and Taxes (EBIT) of the add-on module after accounting for revenue, direct expenses, cannibalization, and depreciation?',
    ['$150,000', '$130,000', '$50,000', '$30,000'],
    'D',
    'Incremental EBIT = $220,000 − $70,000 − $20,000 − $100,000 depreciation = $30,000.'
  ],
  [
    'p4-q4',
    'Passage 4: CloudPulse SaaS (Course 3)',
    PASSAGE_4,
    'What is the incremental annual Operating Cash Flow (NOPAT + Depreciation) generated in Years 1, 2, and 3?',
    ['$122,500', '$130,000', '$150,000', '$22,500'],
    'A',
    'NOPAT = $30,000 × (1 − 0.25) = $22,500. Operating Cash Flow = NOPAT + Depreciation = $22,500 + $100,000 = $122,500.'
  ],
  [
    'p4-q5',
    'Passage 4: CloudPulse SaaS (Course 3)',
    PASSAGE_4,
    'Which qualitative element should the product team also include in its executive business case to secure CFO approval?',
    [
      'Key risk factors (e.g., customer adoption sensitivity) with mitigation plans and clear post-launch KPI milestones',
      'A guarantee of zero competitive response',
      'Removal of all tax assumptions',
      'Historical stock prices from prior decades'
    ],
    'A',
    'CFOs evaluate risk assumptions, sensitivity downside scenarios, mitigations, and accountable post-launch KPI milestones alongside NPV/OCF.'
  ],

  // =========================================================================
  // PASSAGE 5: Helios Renewables (Course 4)
  // =========================================================================
  [
    'p5-q1',
    'Passage 5: Helios Renewables (Course 4)',
    PASSAGE_5,
    "Using the Capital Asset Pricing Model (CAPM), what is Helios Renewables' cost of equity?",
    ['10.50%', '11.70%', '12.30%', '13.65%'],
    'C',
    'Re = Rf + β × ERP = 4.5% + 1.30 × 6.0% = 4.5% + 7.8% = 12.30%.'
  ],
  [
    'p5-q2',
    'Passage 5: Helios Renewables (Course 4)',
    PASSAGE_5,
    "What is Helios Renewables' after-tax cost of debt?",
    ['7.00%', '5.25%', '4.50%', '1.75%'],
    'B',
    'Kd(after-tax) = 7.0% × (1 − 0.25) = 5.25%.'
  ],
  [
    'p5-q3',
    'Passage 5: Helios Renewables (Course 4)',
    PASSAGE_5,
    "What is Helios Renewables' Weighted Average Cost of Capital (WACC)?",
    ['9.85%', '10.19%', '10.71%', '11.20%'],
    'B',
    'WACC = (0.70 × 12.30%) + (0.30 × 5.25%) = 8.61% + 1.575% = 10.185% ≈ 10.19%.'
  ],
  [
    'p5-q4',
    'Passage 5: Helios Renewables (Course 4)',
    PASSAGE_5,
    'If Helios expands into a much riskier merchant battery-trading venture (asset beta significantly higher than solar microgrids), how should management adjust its evaluation hurdle rate?',
    [
      "Use the existing 10.19% WACC because it reflects the firm's past financing",
      "Use a higher project-specific risk-adjusted discount rate reflecting the battery venture's higher systematic risk",
      'Use the 4.5% risk-free rate',
      'Use the 5.25% after-tax cost of debt'
    ],
    'B',
    'Discount rates must reflect the systematic risk of the new project itself, not the legacy company WACC.'
  ],
  [
    'p5-q5',
    'Passage 5: Helios Renewables (Course 4)',
    PASSAGE_5,
    "What happens to Helios's WACC if the government raises the corporate income tax rate from 25% to 35% (assuming debt yield and equity beta remain constant)?",
    [
      'WACC decreases slightly because the interest tax shield becomes more valuable',
      'WACC increases because the cost of equity doubles',
      'WACC remains completely unchanged',
      'After-tax cost of debt rises to 9.45%'
    ],
    'A',
    'Higher tax rates increase the interest tax shield: after-tax Kd falls from 7%×0.75=5.25% to 7%×0.65=4.55%, lowering WACC.'
  ],

  // =========================================================================
  // PASSAGE 6: EuroMed Instruments (Course 4)
  // =========================================================================
  [
    'p6-q1',
    'Passage 6: EuroMed Instruments (Course 4)',
    PASSAGE_6,
    'Which specific type of foreign exchange exposure does EuroMed face on its €2,000,000 6-month receivable?',
    [
      'Translation (accounting) exposure only',
      'Transaction exposure on a known contractual foreign-currency cash inflow',
      'Sovereign default risk',
      'Interest rate reinvestment risk'
    ],
    'B',
    'A binding future cash invoice denominated in Euros creates short-term FX transaction exposure upon settlement.'
  ],
  [
    'p6-q2',
    'Passage 6: EuroMed Instruments (Course 4)',
    PASSAGE_6,
    'If EuroMed locks in a 6-month forward contract at $1.09/€ to sell €2,000,000, how many US Dollars is EuroMed guaranteed to receive at settlement?',
    ['$2,200,000', '$2,180,000', '$2,000,000', '$1,850,000'],
    'B',
    '€2,000,000 × $1.09/€ = $2,180,000 guaranteed.'
  ],
  [
    'p6-q3',
    'Passage 6: EuroMed Instruments (Course 4)',
    PASSAGE_6,
    'What is the primary trade-off of hedging with a forward contract compared to buying a currency put option?',
    [
      'A forward contract locks in a fixed rate (eliminating both downside loss and upside gain) with no upfront premium, whereas a put option protects against downside while preserving upside for an upfront fee',
      'A forward contract costs more upfront than a put option',
      'A put option obligates EuroMed to sell Euros even if the Euro rises to $1.25/€',
      'Neither instrument reduces currency uncertainty'
    ],
    'A',
    'Forwards eliminate uncertainty symmetrically with $0 premium, while put options give asymmetric floor protection with upside participation for an option premium.'
  ],
  [
    'p6-q4',
    'Passage 6: EuroMed Instruments (Course 4)',
    PASSAGE_6,
    'How can EuroMed best mitigate credit (non-payment) risk from its emerging-market distributor?',
    [
      'Extend open-account credit for 180 days without collateral',
      'Require a confirmed irrevocable Letter of Credit (L/C) from a reputable bank or purchase trade credit insurance',
      'Denominate the invoice in a volatile local currency',
      'Eliminate credit checks to accelerate order volume'
    ],
    'B',
    'Bank-backed confirmed L/Cs and export trade credit insurance shift counterparty default risk away from the exporter.'
  ],
  [
    'p6-q5',
    'Passage 6: EuroMed Instruments (Course 4)',
    PASSAGE_6,
    "Which operational hedging technique naturally reduces EuroMed's long-term currency exposure without using financial derivatives?",
    [
      'Sourcing component parts or locating assembly operations in the Eurozone so Euro outflows match Euro inflows',
      'Holding all cash reserves in domestic treasury bills',
      'Increasing short-term bank overdrafts in US Dollars',
      'Raising US retail prices'
    ],
    'A',
    'Matching Euro revenues with Euro-denominated costs creates a natural operational hedge.'
  ],

  // =========================================================================
  // PASSAGE 7: Titan Robotics (Course 5)
  // =========================================================================
  [
    'p7-q1',
    'Passage 7: Titan Robotics (Course 5)',
    PASSAGE_7,
    'What is the Net Present Value (NPV) of Project Alpha at the 10% discount rate?',
    ['+$13,221', '+$21,074', '+$30,000', '+$19,400'],
    'A',
    'PV = ($70,000 × 0.9091) + ($60,000 × 0.8264) = $63,637 + $49,584 = $113,221. NPV = $113,221 − $100,000 = +$13,221.'
  ],
  [
    'p7-q2',
    'Passage 7: Titan Robotics (Course 5)',
    PASSAGE_7,
    'What is the Net Present Value (NPV) of Project Beta at the 10% discount rate?',
    ['+$13,221', '+$21,070', '+$55,000', '+$17,800'],
    'B',
    'PV = ($125,000 × 0.9091) + ($130,000 × 0.8264) = $113,637.50 + $107,432 = $221,069.50 ≈ $221,070. NPV = $221,070 − $200,000 = +$21,070.'
  ],
  [
    'p7-q3',
    'Passage 7: Titan Robotics (Course 5)',
    PASSAGE_7,
    'Why do NPV and IRR give conflicting signals when comparing Project Alpha and Project Beta?',
    [
      'Because Project Alpha has a negative NPV',
      'Due to the scale difference: Project Beta deploys twice as much capital at a strong return above WACC, creating more total dollar NPV despite a slightly lower percentage IRR',
      'Because Project Beta has a 5-year life',
      'Because WACC exceeds both IRRs'
    ],
    'B',
    'IRR ignores project scale ($100k vs. $200k), whereas NPV measures absolute dollar wealth created above WACC.'
  ],
  [
    'p7-q4',
    'Passage 7: Titan Robotics (Course 5)',
    PASSAGE_7,
    'Assuming Titan Robotics is NOT capital-constrained and the projects are mutually exclusive, which project should management choose?',
    [
      'Project Alpha, because its IRR (19.4%) is higher',
      "Project Beta, because its NPV (+$21,070) exceeds Project Alpha's NPV (+$13,221) by $7,849",
      'Both projects simultaneously',
      'Neither project, because IRR is below 20%'
    ],
    'B',
    'With unrestricted capital and mutually exclusive alternatives, select Project Beta because it adds $7,849 more dollar value.'
  ],
  [
    'p7-q5',
    'Passage 7: Titan Robotics (Course 5)',
    PASSAGE_7,
    'What is the Profitability Index (PI) of Project Alpha?',
    ['1.13', '1.11', '1.30', '0.88'],
    'A',
    'PI = PV of Future Cash Flows / Initial Outlay = $113,221 / $100,000 = 1.13.'
  ],

  // =========================================================================
  // PASSAGE 8: AeroPack Manufacturing (Course 5)
  // =========================================================================
  [
    'p8-q1',
    'Passage 8: AeroPack Manufacturing (Course 5)',
    PASSAGE_8,
    'What is the Contribution Margin per unit and the Contribution Margin Ratio?',
    [
      '$10.00 per unit and 40%',
      '$15.00 per unit and 60%',
      '$25.00 per unit and 100%',
      '$10.00 per unit and 66.7%'
    ],
    'A',
    'Contribution Margin = $25 − $15 = $10/unit. CM Ratio = $10 / $25 = 40%.'
  ],
  [
    'p8-q2',
    'Passage 8: AeroPack Manufacturing (Course 5)',
    PASSAGE_8,
    "What is AeroPack's Accounting (EBIT = 0) Breakeven volume in units and in sales dollars?",
    [
      '18,000 units ($450,000)',
      '25,000 units ($625,000)',
      '32,000 units ($800,000)',
      '10,000 units ($250,000)'
    ],
    'B',
    'Accounting Breakeven = Total Fixed Costs / CM per unit = $250,000 / $10 = 25,000 units (25,000 × $25 = $625,000 sales).'
  ],
  [
    'p8-q3',
    'Passage 8: AeroPack Manufacturing (Course 5)',
    PASSAGE_8,
    "What is AeroPack's Cash Breakeven volume (where EBITDA = 0, excluding non-cash depreciation)?",
    ['7,000 units', '18,000 units', '25,000 units', '28,000 units'],
    'B',
    'Cash Fixed Costs = $180,000. Cash Breakeven = $180,000 / $10 = 18,000 units.'
  ],
  [
    'p8-q4',
    'Passage 8: AeroPack Manufacturing (Course 5)',
    PASSAGE_8,
    "At the forecasted volume of 32,000 units, what is AeroPack's Operating Profit (EBIT)?",
    ['$320,000', '$140,000', '$70,000', '$250,000'],
    'C',
    'Total CM = 32,000 × $10 = $320,000. EBIT = $320,000 − $250,000 fixed costs = $70,000 (or 7,000 units above breakeven × $10 = $70,000).'
  ],
  [
    'p8-q5',
    'Passage 8: AeroPack Manufacturing (Course 5)',
    PASSAGE_8,
    "Why will AeroPack's Financial (NPV) Breakeven volume be higher than 25,000 units?",
    [
      'Because Financial Breakeven must also generate enough cash flow to cover the time value of money (WACC) on the initial machinery investment',
      'Because variable costs rise above 25,000 units',
      'Because depreciation is excluded from tax shields',
      'Because selling price drops automatically at breakeven'
    ],
    'A',
    'Accounting breakeven recovers capital without return, whereas Financial (NPV = 0) breakeven requires extra contribution to earn WACC on capital.'
  ],

  // =========================================================================
  // PASSAGE 9: Beacon Consumer Goods (Course 6)
  // =========================================================================
  [
    'p9-q1',
    'Passage 9: Beacon Consumer Goods (Course 6)',
    PASSAGE_9,
    "What is the primary reason Beacon's Operating Cash Flow ($1.9M) lagged far behind its Net Income ($6.4M)?",
    [
      'High cash dividend payments of $1.5 million',
      'A net working capital cash absorption of $4.6 million ($3.2M increase in receivables + $1.8M increase in inventory − $0.4M increase in payables)',
      'Excessive depreciation expense',
      'Repayment of long-term bonds'
    ],
    'B',
    'Net Working Capital consumed $3.2M + $1.8M − $0.4M = $4.6M of operating cash (dividends are financing outflows, not operating).'
  ],
  [
    'p9-q2',
    'Passage 9: Beacon Consumer Goods (Course 6)',
    PASSAGE_9,
    "Verify Beacon's Operating Cash Flow using the indirect method formula (Net Income + Depreciation − Net Working Capital Increase):",
    [
      '$6.4M + $1.1M − $4.6M = $2.9M (or $1.9M after $1.0M other non-cash items)',
      '$6.4M − $1.1M + $4.6M = $9.9M',
      '$6.4M − $1.5M = $4.9M',
      '$5.8M − $3.2M = $2.6M'
    ],
    'A',
    'Indirect OCF starts with Net Income ($6.4M), adds back Depreciation ($1.1M), and subtracts NWC increase ($4.6M) = $2.9M before other non-cash items ($1.0M).'
  ],
  [
    'p9-q3',
    'Passage 9: Beacon Consumer Goods (Course 6)',
    PASSAGE_9,
    'Where do the $1.5 million in cash dividends paid appear on the Statement of Cash Flows?',
    ['Operating Activities', 'Investing Activities', 'Financing Activities', 'Income Statement'],
    'C',
    'Cash dividends distributed to shareholders are cash outflows under Financing Activities.'
  ],
  [
    'p9-q4',
    'Passage 9: Beacon Consumer Goods (Course 6)',
    PASSAGE_9,
    "By how much did Beacon's Retained Earnings on the Balance Sheet increase during FY 2025 (assuming no prior-period adjustments)?",
    [
      '$6.4 million',
      '$4.9 million ($6.4M Net Income − $1.5M Dividends)',
      '$1.9 million',
      '$0.4 million'
    ],
    'B',
    'Change in Retained Earnings = Net Income ($6.4M) − Dividends Declared/Paid ($1.5M) = $4.9 million.'
  ],
  [
    'p9-q5',
    'Passage 9: Beacon Consumer Goods (Course 6)',
    PASSAGE_9,
    "What earnings-quality warning signal should a financial analyst flag from Beacon's statements?",
    [
      'Channel stuffing / aggressive Q4 credit loosening that inflated accrual revenue without generating cash, raising future bad-debt risk',
      'Excessive cash balance sitting idle',
      'Understatement of Net Income',
      'Over-reliance on equity financing'
    ],
    'A',
    'Relaxed 90-day credit causing surging receivables and weak OCF relative to Net Income is a classic red flag for aggressive revenue recognition.'
  ],

  // =========================================================================
  // PASSAGE 10: Veloce Mobility (Course 7)
  // =========================================================================
  [
    'p10-q1',
    'Passage 10: Veloce Mobility (Course 7)',
    PASSAGE_10,
    'Which proposal should be rejected immediately regardless of budget availability?',
    [
      'Automated Battery Line',
      'Fleet Telematics Software',
      'Regional Service Hubs',
      'The $2.0M brand sponsorship (negative NPV of −$0.4M destroys value)'
    ],
    'D',
    'Negative-NPV proposals fail to earn the 11% WACC and directly destroy shareholder wealth.'
  ],
  [
    'p10-q2',
    'Passage 10: Veloce Mobility (Course 7)',
    PASSAGE_10,
    'Calculate the Profitability Index (PI = 1 + NPV / Initial Cost) for each of the three positive-NPV projects:',
    [
      'Battery Line = 1.40; Telematics = 1.50; Service Hubs = 1.30',
      'Battery Line = 1.60; Telematics = 1.50; Service Hubs = 1.50',
      'Battery Line = 0.40; Telematics = 0.50; Service Hubs = 0.30',
      'All three have PI = 1.35'
    ],
    'A',
    'Battery Line = 1 + 1.6/4.0 = 1.40; Telematics = 1 + 1.5/3.0 = 1.50; Service Hubs = 1 + 1.5/5.0 = 1.30.'
  ],
  [
    'p10-q3',
    'Passage 10: Veloce Mobility (Course 7)',
    PASSAGE_10,
    'Given the $10.0 million capital expenditure budget cap, which combination of projects maximizes total NPV?',
    [
      'Fleet Telematics ($3.0M) + Automated Battery Line ($4.0M) = $7.0M spent, generating +$3.1M total NPV (leaving $3.0M unspent, as Service Hubs require $5.0M)',
      'Regional Service Hubs ($5.0M) + Automated Battery Line ($4.0M) = $9.0M spent, generating +$3.1M total NPV',
      'Both (A) and (B) yield +$3.1M NPV, though (A) requires $2.0M less capital ($7.0M vs. $9.0M)',
      'Fund all three projects for $12.0M'
    ],
    'C',
    'All three cost $12M (over the $10M cap). Pairs (1)+(2) cost $7.0M for +$3.1M NPV; pairs (1)+(3) cost $9.0M for +$3.1M NPV; (2)+(3) cost $8.0M for +$3.0M NPV. Hence (1)+(2) achieves maximum +$3.1M NPV with $2.0M less capital.'
  ],
  [
    'p10-q4',
    'Passage 10: Veloce Mobility (Course 7)',
    PASSAGE_10,
    'If Veloce selects Fleet Telematics ($3.0M) and Automated Battery Line ($4.0M) out of its $15.0M surplus cash and has no other positive-NPV investments, what is the most value-enhancing use of the remaining $8.0M cash?',
    [
      'Fund the −$0.4M NPV sponsorship so the budget is fully spent',
      'Return the excess cash to shareholders through share repurchases or a special dividend',
      'Acquire an unrelated restaurant chain at a premium',
      'Keep it in a 0%-interest checking account'
    ],
    'B',
    'Excess cash without positive-NPV investments should be returned to shareholders via dividends or buybacks rather than diluted on negative-NPV or unrelated projects.'
  ],
  [
    'p10-q5',
    'Passage 10: Veloce Mobility (Course 7)',
    PASSAGE_10,
    "How does disciplined capital allocation across Veloce's value drivers translate into long-term business impact?",
    [
      'It ensures invested capital earns an ROIC strictly above the 11% WACC, compounding Free Cash Flow and Total Shareholder Return',
      'It maximizes accounting assets at the expense of ROIC',
      'It eliminates the need for financial statements',
      'It guarantees zero market volatility'
    ],
    'A',
    'Selecting high-PI, positive-NPV investments sustains ROIC > WACC, compounding Free Cash Flow and long-run Total Shareholder Return.'
  ]
]

export const FIN301_PASSAGE_QUESTIONS: CbtQuestion[] = RAW_FIN301_PASSAGES.map(
  ([suffix, sectionName, passage, question, opts, ans, explanation]) => ({
    id: `fin301-${suffix}`,
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic: 'unseen-passages',
    topicName: 'Case-Study Passages (10 Cases • 50 MCQs)',
    partName: 'Part II: Case-Study Passages (5 MCQs Each)',
    sectionName,
    passage,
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
    difficulty: 'hard',
    status: 'approved'
  })
)
