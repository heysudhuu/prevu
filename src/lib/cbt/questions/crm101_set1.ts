import type { CbtQuestion } from '../types'

const SUBJECT_CODE = 'CRM-101'
const SUBJECT_NAME = 'Critical Enquiry and Research Methodology'
const SEMESTER = 1
const CATEGORY = 'open-elective' as const

const PASSAGE_1 = `Passage 1 (Questions 41–45)
A researcher believes that online learning is always more effective than classroom learning. To investigate this belief, the researcher collects responses from 200 students. However, the researcher only includes students who already prefer online education. The results show that most participants favour online learning. The researcher concludes that online learning is superior in all situations.`

const PASSAGE_2 = `Passage 2 (Questions 46–50)
A student plans to research the impact of social media on academic performance. Before beginning, the student searches Google Scholar, reads peer-reviewed articles, identifies gaps in previous studies and formulates a research question. The student uses keywords and Boolean operators to improve search results.`

const PASSAGE_3 = `Passage 3 (Questions 51–55)
A researcher wants to understand the experiences of students facing examination stress. The researcher conducts semi-structured interviews with 25 students, records their responses with permission, transcribes the interviews and identifies recurring themes such as time management, anxiety and family expectations.`

const PASSAGE_4 = `Passage 4 (Questions 56–60)
A university researcher wants to study student satisfaction. The researcher prepares a questionnaire containing both closed-ended and open-ended questions. Before distributing it to 500 students, the researcher tests it on 15 students and identifies confusing questions. The questionnaire is then revised.`

const PASSAGE_5 = `Passage 5 (Questions 61–65)
A research team investigates the relationship between daily study hours and examination scores. It collects data from 100 students. The team records the number of study hours and marks obtained by each student. The results are entered into a spreadsheet and analysed using averages and frequency distributions.`

const PASSAGE_6 = `Passage 6 (Questions 66–70)
A student downloads paragraphs from multiple websites and includes them in a research report without mentioning the original authors. The student also invents interview responses to make the findings appear more convincing. The supervisor identifies these practices during evaluation.`

const PASSAGE_7 = `Passage 7 (Questions 71–75)
After completing a research project, a student prepares a report containing an introduction, objectives, methodology, findings, discussion and conclusion. The student includes tables and charts to explain results and uses APA referencing to acknowledge sources.`

const PASSAGE_8 = `Passage 8 (Questions 76–80)
A research scholar studies the problem of plastic waste in a local community. After analysing the findings, the scholar shares recommendations with local authorities and residents. The scholar also reflects on the limitations of the study and prepares a personal development plan to improve future research skills.`

type RawCrmItem = [
  string,
  string, // topic
  string, // topicName
  string | undefined, // passage
  string, // question
  [string, string, string, string],
  'A' | 'B' | 'C' | 'D',
  string // explanation
]

const RAW_SET1: RawCrmItem[] = [
  ['s1-q1', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Critical thinking primarily involves:', ['Memorising information', 'Analysing and evaluating information', 'Accepting all arguments', 'Avoiding questions'], 'B', 'Critical thinking focuses on analysing and evaluating evidence objectively before forming a judgement.'],
  ['s1-q2', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A bias is best described as:', ['An objective conclusion', 'A systematic tendency to favour a particular perspective', 'A scientific observation', 'A research objective'], 'B', 'Bias is a systematic inclination or prejudice towards one perspective over others.'],
  ['s1-q3', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Confirmation bias occurs when a researcher:', ['Rejects all evidence', 'Seeks information supporting existing beliefs', 'Uses random sampling', 'Reviews opposing arguments equally'], 'B', 'Confirmation bias is the tendency to search for or interpret evidence in a way that confirms pre-existing beliefs.'],
  ['s1-q4', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'An assumption is:', ['A proven scientific fact', 'Something accepted as true without sufficient verification', 'A research finding', 'A statistical calculation'], 'B', 'An assumption is a premise or belief accepted as true without full empirical proof.'],
  ['s1-q5', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Deductive reasoning moves from:', ['Specific observations to general conclusions', 'General principles to specific conclusions', 'Examples to hypotheses only', 'Data to opinions'], 'B', 'Deductive reasoning applies general rules or theories to arrive at specific conclusions.'],
  ['s1-q6', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Inductive reasoning is based on:', ['General rules only', 'Specific observations', 'Previously proven laws only', 'Personal beliefs'], 'B', 'Inductive reasoning builds generalisations or theories from specific observations.'],
  ['s1-q7', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Which is an example of abductive reasoning?', ['Applying a mathematical formula', 'Selecting the most plausible explanation for an observation', 'Memorising a definition', 'Repeating an experiment'], 'B', 'Abductive reasoning infers the best or most plausible explanation given incomplete observations.'],
  ['s1-q8', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'The main purpose of evaluating academic resources is to:', ['Increase the number of references', 'Check credibility, relevance and accuracy', 'Avoid reading research papers', 'Collect only opinions'], 'B', 'Evaluating sources ensures they are credible, accurate, and relevant to the research question.'],
  ['s1-q9', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Which source is generally most suitable for academic research?', ['Anonymous social media post', 'Peer-reviewed journal article', 'Unverified blog', 'Advertising material'], 'B', 'Peer-reviewed journal articles undergo rigorous expert evaluation before publication.'],
  ['s1-q10', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Research methodology refers to:', ['Only data collection', 'The systematic approach and rationale behind research methods', 'Only report writing', 'Only statistical analysis'], 'B', 'Methodology explains the overall systematic framework and justification for chosen methods.'],
  ['s1-q11', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Research ethics primarily ensures:', ['Faster publication', 'Responsible and honest research practices', 'Higher sample size', 'Guaranteed positive results'], 'B', 'Research ethics protects participants and upholds integrity, honesty, and responsibility.'],
  ['s1-q12', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Plagiarism means:', ['Citing sources correctly', "Presenting another person's work as one's own", 'Collecting primary data', 'Conducting interviews'], 'B', 'Plagiarism is using someone else’s ideas, words, or work without proper attribution.'],
  ['s1-q13', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Informed consent means:', ['Participants are forced to participate', 'Participants voluntarily agree after receiving relevant information', 'Researchers conceal all information', 'Participants cannot withdraw'], 'B', 'Informed consent requires participants to understand the study and join voluntarily.'],
  ['s1-q14', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Which is the correct first step in a typical research process?', ['Writing conclusions', 'Identifying a research problem', 'Publishing findings', 'Preparing references'], 'B', 'Research begins by identifying and defining a clear research problem.'],
  ['s1-q15', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A good research question should be:', ['Vague and broad', 'Clear, focused and researchable', 'Based entirely on assumptions', 'Impossible to investigate'], 'B', 'A strong research question is specific, focused, and feasible to investigate.'],
  ['s1-q16', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Brainstorming is primarily used to:', ['Generate multiple ideas', 'Calculate averages', 'Verify citations', 'Analyse numerical data'], 'A', 'Brainstorming encourages generating a wide range of ideas before narrowing focus.'],
  ['s1-q17', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A research hypothesis is:', ['A final conclusion', 'A testable statement or prediction', 'A bibliography', 'A research limitation'], 'B', 'A hypothesis is a specific, testable prediction about the relationship between variables.'],
  ['s1-q18', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A null hypothesis generally states:', ['There is a significant relationship', 'There is no effect or relationship', 'The research is complete', 'The sample is biased'], 'B', 'The null hypothesis (H0) assumes no significant effect or difference exists.'],
  ['s1-q19', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A literature review helps researchers to:', ['Avoid previous studies', 'Identify existing knowledge and research gaps', 'Replace primary research', 'Guarantee results'], 'B', 'Literature reviews synthesize prior work and reveal unanswered research gaps.'],
  ['s1-q20', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Which is an effective academic search strategy?', ['Searching random words', 'Using relevant keywords and Boolean operators', 'Using only social media', 'Avoiding databases'], 'B', 'Combining targeted keywords with Boolean operators (AND, OR, NOT) refines academic searches.'],
  ['s1-q21', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'The Boolean operator AND generally:', ['Broadens a search', 'Narrows a search by requiring both terms', 'Excludes both terms', 'Searches only titles'], 'B', 'AND requires every linked term to appear in the results, narrowing the search.'],
  ['s1-q22', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Which research method involves collecting information through direct observation?', ['Observation method', 'Literature review', 'Citation analysis', 'Hypothesis formulation'], 'A', 'The observation method gathers data by directly watching behaviours or events.'],
  ['s1-q23', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'An interview is a method of:', ['Data collection', 'Data deletion', 'Citation formatting', 'Data encryption'], 'A', 'Interviews are used to collect qualitative or structured data directly from participants.'],
  ['s1-q24', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A structured interview uses:', ['Completely random questions', 'Predetermined questions in a consistent format', 'No questions', 'Only informal conversations'], 'B', 'Structured interviews ask every respondent the exact same set of predetermined questions.'],
  ['s1-q25', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'An open-ended question allows respondents to:', ['Select only yes or no', 'Provide answers in their own words', 'Avoid responding', 'Choose only predefined numbers'], 'B', 'Open-ended questions invite free-form responses in the participant’s own words.'],
  ['s1-q26', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A leading question is problematic because it:', ['Encourages neutral thinking', 'Influences or prompts a particular answer', 'Improves data validity', 'Eliminates researcher bias'], 'B', 'Leading questions nudge respondents toward a desired answer, introducing bias.'],
  ['s1-q27', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A questionnaire is:', ['A collection of questions designed to obtain information', 'A research conclusion', 'A reference list', 'A statistical formula'], 'A', 'A questionnaire is a structured instrument of questions used to gather respondent data.'],
  ['s1-q28', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Qualitative research mainly focuses on:', ['Numerical measurements only', 'Experiences, meanings and descriptions', 'Mathematical equations', 'Financial calculations only'], 'B', 'Qualitative research explores lived experiences, meanings, and rich descriptions.'],
  ['s1-q29', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Thematic analysis is used to:', ['Identify recurring patterns and themes in qualitative data', 'Calculate compound interest', 'Determine sample size only', 'Format references'], 'A', 'Thematic analysis systematically identifies and organises recurring themes in qualitative text.'],
  ['s1-q30', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Primary data refers to:', ['Data collected first-hand for a particular study', 'Data copied from old books', 'Previously published statistics only', 'Data from historical reports only'], 'A', 'Primary data is original data collected directly by the researcher for their study.'],
  ['s1-q31', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Secondary data refers to:', ['Data collected directly through a new interview', 'Existing data collected or published by others', 'Data without any source', 'Data collected through new experiments only'], 'B', 'Secondary data is pre-existing data gathered by other researchers or organisations.'],
  ['s1-q32', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Quantitative data is typically expressed in:', ['Numerical form', 'Personal opinions only', 'Narrative stories only', 'Unstructured sketches only'], 'A', 'Quantitative data consists of numerical values that can be measured and analysed statistically.'],
  ['s1-q33', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Which statistical measure represents the arithmetic average?', ['Median', 'Mode', 'Mean', 'Range'], 'C', 'The mean is the sum of all values divided by the total count of values.'],
  ['s1-q34', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'The median represents:', ['The most frequent value', 'The middle value in an ordered dataset', 'The difference between maximum and minimum', 'The sum of all observations'], 'B', 'The median is the central value when data is arranged in ascending or descending order.'],
  ['s1-q35', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'A research report generally begins with:', ['References', 'Title and introductory information', 'Appendices only', 'Statistical tables only'], 'B', 'A standard research report opens with the title, abstract, and introduction.'],
  ['s1-q36', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'The bibliography or reference list provides:', ['Personal opinions', 'Details of sources used in research', 'Only research limitations', 'Interview responses'], 'B', 'A reference list documents full bibliographic details of all cited sources.'],
  ['s1-q37', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'APA is an example of:', ['A data collection method', 'An academic referencing style', 'A sampling technique', 'A qualitative analysis method'], 'B', 'APA (American Psychological Association) is a widely used academic citation style.'],
  ['s1-q38', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Reflective practice involves:', ['Ignoring previous experiences', "Reviewing one's actions to improve future performance", "Copying another researcher's work", 'Avoiding feedback'], 'B', 'Reflective practice evaluates past actions and outcomes to improve future work.'],
  ['s1-q39', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Research for impact aims to:', ['Produce findings with practical or societal value', 'Avoid public engagement', 'Increase paperwork only', 'Eliminate innovation'], 'A', 'Research for impact focuses on generating real-world social, economic, or practical benefits.'],
  ['s1-q40', 'set1-independent', 'Set 1: Independent MCQs', undefined, 'Public engagement in research means:', ['Keeping all findings secret', 'Communicating and interacting with wider society', 'Avoiding stakeholders', 'Publishing without explanation'], 'B', 'Public engagement shares research and collaborates with communities outside academia.'],

  // Section B — Paragraph-Based MCQs (Passages 1–8)
  ['s1-q41', 'set1-passages', 'Set 1: Passage 1', PASSAGE_1, 'Which bias is most clearly demonstrated?', ['Selection bias', 'Publication bias', 'Recall bias', 'Observer effect'], 'A', 'Only surveying students who already prefer online learning creates selection bias.'],
  ['s1-q42', 'set1-passages', 'Set 1: Passage 1', PASSAGE_1, "The researcher's pre-existing belief may cause:", ['Confirmation bias', 'Random sampling', 'Neutrality', 'Data encryption'], 'A', 'Seeking results that validate an existing belief leads to confirmation bias.'],
  ['s1-q43', 'set1-passages', 'Set 1: Passage 1', PASSAGE_1, 'Which is the biggest weakness in the conclusion?', ['It is based on an unrepresentative sample', 'It uses numerical data', 'It includes 200 students', 'It studies online learning'], 'A', 'An unrepresentative sample prevents valid generalisation to all students.'],
  ['s1-q44', 'set1-passages', 'Set 1: Passage 1', PASSAGE_1, 'Which sampling method would improve the study?', ['Selecting only online-learning supporters', 'Randomly selecting students with different learning preferences', 'Selecting only friends', 'Selecting only high-performing students'], 'B', 'Random sampling across diverse learning preferences reduces selection bias.'],
  ['s1-q45', 'set1-passages', 'Set 1: Passage 1', PASSAGE_1, 'The researcher should primarily:', ['Ignore opposing evidence', 'Evaluate alternative explanations and limitations', 'Remove all negative responses', 'Publish immediately'], 'B', 'Objective research requires examining alternative explanations and acknowledging limitations.'],

  ['s1-q46', 'set1-passages', 'Set 1: Passage 2', PASSAGE_2, 'The activity of examining previous studies is called:', ['Data coding', 'Literature review', 'Observation', 'Sampling'], 'B', 'Reviewing existing peer-reviewed studies is a literature review.'],
  ['s1-q47', 'set1-passages', 'Set 1: Passage 2', PASSAGE_2, 'Google Scholar is primarily useful for:', ['Finding academic literature', 'Conducting interviews', 'Calculating mean', 'Obtaining informed consent'], 'A', 'Google Scholar indexes scholarly articles, theses, and academic books.'],
  ['s1-q48', 'set1-passages', 'Set 1: Passage 2', PASSAGE_2, 'Identifying gaps in previous research helps to:', ['Duplicate existing work', 'Establish the need for new research', 'Avoid research questions', 'Eliminate literature reviews'], 'B', 'Research gaps justify why a new study is needed.'],
  ['s1-q49', 'set1-passages', 'Set 1: Passage 2', PASSAGE_2, 'Which Boolean operator retrieves results containing either of two terms?', ['AND', 'NOT', 'OR', 'NEAR'], 'C', 'OR broadens a search by matching records containing either term.'],
  ['s1-q50', 'set1-passages', 'Set 1: Passage 2', PASSAGE_2, 'Which is the most focused research question?', ['How does daily social media usage relate to academic performance among university students?', 'Is social media good?', 'Why is technology everywhere?', 'Is education important?'], 'A', 'It specifies variables (daily social media usage, academic performance) and population (university students).'],

  ['s1-q51', 'set1-passages', 'Set 1: Passage 3', PASSAGE_3, 'Which research approach is primarily being used?', ['Qualitative', 'Quantitative', 'Experimental only', 'Mathematical modelling'], 'A', 'Interviews and thematic analysis of experiences are qualitative methods.'],
  ['s1-q52', 'set1-passages', 'Set 1: Passage 3', PASSAGE_3, 'Semi-structured interviews contain:', ['No predetermined questions', 'Predetermined questions with flexibility for follow-up', 'Only multiple-choice questions', 'Only numerical questions'], 'B', 'Semi-structured interviews combine a core question guide with open follow-up probes.'],
  ['s1-q53', 'set1-passages', 'Set 1: Passage 3', PASSAGE_3, 'Identifying recurring themes is an example of:', ['Thematic analysis', 'Random sampling', 'Citation formatting', 'Statistical forecasting'], 'A', 'Extracting recurring patterns from transcripts is thematic analysis.'],
  ['s1-q54', 'set1-passages', 'Set 1: Passage 3', PASSAGE_3, 'Recording responses only after obtaining permission demonstrates:', ['Research ethics', 'Data fabrication', 'Selection bias', 'Plagiarism'], 'A', 'Respecting participant consent before recording upholds research ethics.'],
  ['s1-q55', 'set1-passages', 'Set 1: Passage 3', PASSAGE_3, 'The purpose of transcription is to:', ['Convert spoken responses into written text for analysis', "Remove participants' opinions", 'Calculate the median', 'Publish the final report'], 'A', 'Transcription turns audio recordings into text so they can be coded and analysed.'],

  ['s1-q56', 'set1-passages', 'Set 1: Passage 4', PASSAGE_4, 'Testing the questionnaire before the main study is called:', ['Pilot testing', 'Final reporting', 'Data fabrication', 'Citation analysis'], 'A', 'Pilot testing trials an instrument on a small group to catch issues early.'],
  ['s1-q57', 'set1-passages', 'Set 1: Passage 4', PASSAGE_4, 'A closed-ended question generally provides:', ['Unlimited descriptive responses', 'Predefined answer options', 'No response choices', 'Only interview transcripts'], 'B', 'Closed-ended items restrict answers to predefined choices.'],
  ['s1-q58', 'set1-passages', 'Set 1: Passage 4', PASSAGE_4, 'Open-ended questions are useful for collecting:', ['Detailed opinions and explanations', 'Only fixed numerical responses', 'Only demographic codes', 'Only yes/no responses'], 'A', 'Open-ended questions capture detailed reasoning and nuances.'],
  ['s1-q59', 'set1-passages', 'Set 1: Passage 4', PASSAGE_4, 'The main purpose of revising confusing questions is to improve:', ['Questionnaire clarity', 'Research plagiarism', 'Research secrecy', 'Sample duplication'], 'A', 'Revising unclear items improves clarity and measurement accuracy.'],
  ['s1-q60', 'set1-passages', 'Set 1: Passage 4', PASSAGE_4, 'Which is the most suitable next step?', ['Distribute the revised questionnaire to the selected sample', 'Delete all responses', 'Write conclusions without data', 'Change the research topic randomly'], 'A', 'After pilot revision, the refined questionnaire is administered to the full sample.'],

  ['s1-q61', 'set1-passages', 'Set 1: Passage 5', PASSAGE_5, 'Study hours and examination scores are examples of:', ['Quantitative data', 'Qualitative descriptions only', 'Literature sources', 'Research ethics'], 'A', 'Hours and scores are numerical quantities (quantitative data).'],
  ['s1-q62', 'set1-passages', 'Set 1: Passage 5', PASSAGE_5, 'The data collected directly from students is:', ['Secondary data', 'Primary data', 'Historical data only', 'Published data'], 'B', 'Data gathered firsthand by the research team is primary data.'],
  ['s1-q63', 'set1-passages', 'Set 1: Passage 5', PASSAGE_5, 'Which tool is suitable for basic data organisation?', ['Spreadsheet', 'Word processor only', 'Presentation software only', 'Social media'], 'A', 'Spreadsheets are designed for tabular data entry, averages, and frequency distributions.'],
  ['s1-q64', 'set1-passages', 'Set 1: Passage 5', PASSAGE_5, 'The arithmetic average of examination scores is called:', ['Mode', 'Median', 'Mean', 'Range'], 'C', 'The mean is the arithmetic average.'],
  ['s1-q65', 'set1-passages', 'Set 1: Passage 5', PASSAGE_5, 'A frequency distribution shows:', ['How often values occur', 'Only research objectives', 'Only participant identities', "The researcher's assumptions"], 'A', 'A frequency distribution summarizes how frequently each value or interval appears.'],

  ['s1-q66', 'set1-passages', 'Set 1: Passage 6', PASSAGE_6, "Using others' work without proper acknowledgement is:", ['Plagiarism', 'Referencing', 'Observation', 'Peer review'], 'A', 'Copying unattributed text is plagiarism.'],
  ['s1-q67', 'set1-passages', 'Set 1: Passage 6', PASSAGE_6, 'Inventing interview responses is:', ['Citation', 'Fabrication', 'Reflection', 'Sampling'], 'B', 'Making up data or interview responses is data fabrication.'],
  ['s1-q68', 'set1-passages', 'Set 1: Passage 6', PASSAGE_6, 'Which action demonstrates academic integrity?', ['Hiding sources', 'Properly acknowledging all sources', 'Inventing results', 'Altering responses'], 'B', 'Properly citing and acknowledging all sources upholds academic integrity.'],
  ['s1-q69', 'set1-passages', 'Set 1: Passage 6', PASSAGE_6, 'Which practice helps avoid plagiarism?', ['Copy-pasting without citation', 'Paraphrasing appropriately and citing the original source', 'Removing author names', 'Avoiding references'], 'B', 'Paraphrasing in your own words while citing the source prevents plagiarism.'],
  ['s1-q70', 'set1-passages', 'Set 1: Passage 6', PASSAGE_6, 'Research misconduct can damage:', ["Only the report's formatting", 'The credibility of research and researcher', 'Only the questionnaire', 'Only the sample size'], 'B', 'Misconduct undermines trust in both the findings and the researcher.'],

  ['s1-q71', 'set1-passages', 'Set 1: Passage 7', PASSAGE_7, 'The methodology section explains:', ['How the research was conducted', 'Only the final result', "Only the researcher's biography", 'Only acknowledgements'], 'A', 'Methodology details the design, sampling, tools, and procedures used.'],
  ['s1-q72', 'set1-passages', 'Set 1: Passage 7', PASSAGE_7, 'Tables and charts are mainly used to:', ['Present data clearly', 'Hide findings', 'Replace research objectives', 'Eliminate references'], 'A', 'Tables and charts make numerical findings easier to read and interpret.'],
  ['s1-q73', 'set1-passages', 'Set 1: Passage 7', PASSAGE_7, 'The discussion section generally:', ['Interprets findings in relation to the research objectives and literature', 'Lists only participant names', 'Contains only the title', 'Repeats the bibliography'], 'A', 'Discussion connects the results back to the research questions and prior literature.'],
  ['s1-q74', 'set1-passages', 'Set 1: Passage 7', PASSAGE_7, 'APA is associated with:', ['Referencing and academic writing conventions', 'Interview sampling', 'Experimental equipment', 'Data collection software'], 'A', 'APA defines citation and academic formatting standards.'],
  ['s1-q75', 'set1-passages', 'Set 1: Passage 7', PASSAGE_7, 'A research conclusion should be based on:', ['Personal assumptions alone', 'Evidence and research findings', 'Unrelated opinions', 'Advertisements'], 'B', 'Conclusions must be grounded in the study’s actual evidence and findings.'],

  ['s1-q76', 'set1-passages', 'Set 1: Passage 8', PASSAGE_8, 'Sharing research recommendations with local authorities is an example of:', ['Public engagement', 'Data fabrication', 'Plagiarism', 'Sampling error'], 'A', 'Communicating findings to communities and authorities is public engagement.'],
  ['s1-q77', 'set1-passages', 'Set 1: Passage 8', PASSAGE_8, 'Research intended to address a real-world issue is related to:', ['Research for impact', 'Random guessing', 'Data duplication', 'Citation formatting'], 'A', 'Solving real-world community problems is research for impact.'],
  ['s1-q78', 'set1-passages', 'Set 1: Passage 8', PASSAGE_8, 'Reflecting on limitations helps researchers to:', ['Understand weaknesses and improve future studies', 'Hide research errors', 'Avoid accountability', 'Change results dishonestly'], 'A', 'Acknowledging limitations identifies weaknesses and guides stronger future studies.'],
  ['s1-q79', 'set1-passages', 'Set 1: Passage 8', PASSAGE_8, 'A personal development plan is used to:', ['Set goals for improving knowledge and skills', 'Replace research methodology', 'Delete research data', 'Avoid learning'], 'A', 'Personal development plans outline concrete goals and actions for skill growth.'],
  ['s1-q80', 'set1-passages', 'Set 1: Passage 8', PASSAGE_8, 'Research innovation primarily involves:', ['Developing new ideas, approaches or solutions', 'Copying existing findings', 'Avoiding practical applications', 'Rejecting all new methods'], 'A', 'Innovation creates novel ideas, methods, or practical solutions.'],
]

export const CRM101_SET1: CbtQuestion[] = RAW_SET1.map(
  ([id, topic, topicName, passage, question, opts, ans, explanation]) => ({
    id: `${SUBJECT_CODE}-${id}`,
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic,
    topicName,
    partName: 'Set 1 (Moderate Conceptual)',
    sectionName: passage ? 'Section B: Paragraph-Based MCQs' : 'Section A: Independent MCQs',
    passage,
    question,
    type: 'single',
    options: [
      { id: 'A', text: opts[0] },
      { id: 'B', text: opts[1] },
      { id: 'C', text: opts[2] },
      { id: 'D', text: opts[3] },
    ],
    correctAnswers: [ans],
    explanation,
    difficulty: 'medium',
    status: 'approved',
  })
)
