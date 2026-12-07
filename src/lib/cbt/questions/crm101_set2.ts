import type { CbtQuestion } from '../types'

const SUBJECT_CODE = 'CRM-101'
const SUBJECT_NAME = 'Critical Enquiry and Research Methodology'
const SEMESTER = 1
const CATEGORY = 'open-elective' as const

const PASSAGE_1 = `Passage 1 (Questions 41–45)
A researcher studies whether attendance improves university examination performance. The researcher initially assumes that students with high attendance always achieve better marks. After collecting data, the researcher discovers several students with high attendance but low marks and some students with low attendance but high marks. The researcher revises the initial explanation.`

const PASSAGE_2 = `Passage 2 (Questions 46–50)
A researcher wants to investigate the effect of digital payments on small businesses. The researcher searches academic databases, government reports and peer-reviewed journals. During the literature review, the researcher finds that many studies focus on large companies, while limited research exists on small businesses in rural areas.`

const PASSAGE_3 = `Passage 3 (Questions 51–55)
A university researcher conducts interviews with 30 students regarding their experiences with online examinations. Before the interviews, students are informed about the purpose of the study, confidentiality arrangements and their right to withdraw. The researcher obtains their consent and removes names from the transcripts.`

const PASSAGE_4 = `Passage 4 (Questions 56–60)
A researcher investigates the satisfaction of students with university library services. A questionnaire is prepared containing questions about opening hours, book availability and digital resources. Some questions are negatively worded and others contain two questions together. After pilot testing, the researcher identifies these problems and improves the questionnaire.`

const PASSAGE_5 = `Passage 5 (Questions 61–65)
A researcher observes customer behaviour in a supermarket and records how many customers use digital payment facilities. The researcher also interviews selected customers to understand why they prefer cash or digital payment. Numerical observations and interview transcripts are analysed separately.`

const PASSAGE_6 = `Passage 6 (Questions 66–70)
A researcher collects marks from 10 students: 40, 50, 50, 60, 70, 70, 70, 80, 90 and 100. The researcher calculates the mean, median and mode to summarise the performance of the group. The findings are displayed in a table and bar chart.`

const PASSAGE_7 = `Passage 7 (Questions 71–75)
A student prepares a research report on the impact of artificial intelligence in education. The report contains an abstract, introduction, literature review, methodology, results, discussion, conclusion and references. The student paraphrases several academic articles and acknowledges their authors using an established citation style.`

const PASSAGE_8 = `Passage 8 (Questions 76–80)
A group of researchers develops a low-cost water purification solution after studying water quality problems in villages. They test the solution, discuss findings with residents, present results to local authorities and prepare recommendations. After the project, team members evaluate their strengths and weaknesses and identify new skills to develop.`

type RawCrmItem = [
  string,
  string,
  string,
  string | undefined,
  string,
  [string, string, string, string],
  'A' | 'B' | 'C' | 'D',
  string
]

const RAW_SET2: RawCrmItem[] = [
  ['s2-q1', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'A researcher rejects information that contradicts their beliefs. This is:', ['Confirmation bias', 'Random error', 'Deductive reasoning', 'Neutral observation'], 'A', 'Dismissing contradictory evidence in favour of existing beliefs is confirmation bias.'],
  ['s2-q2', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which reasoning approach generates a general theory from repeated observations?', ['Deductive', 'Inductive', 'Circular', 'Analogical only'], 'B', 'Inductive reasoning moves from repeated specific observations to general theory.'],
  ['s2-q3', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'A conclusion that does not logically follow from its premises represents a:', ['Valid reasoning', 'Logical fallacy', 'Research hypothesis', 'Literature review'], 'B', 'A logical fallacy is an error in reasoning where the conclusion fails to follow from the premises.'],
  ['s2-q4', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which is the best way to reduce researcher bias?', ['Select only supporting evidence', 'Consider alternative explanations and systematic methods', 'Avoid peer review', 'Ignore contradictory data'], 'B', 'Systematic methods and evaluating alternative explanations minimise bias.'],
  ['s2-q5', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'An unverified assumption in research should be addressed by:', ['Hiding it from readers', 'Explicitly stating and testing it', 'Treating it as proven fact', 'Discarding all evidence'], 'B', 'Good research explicitly states assumptions and tests them where possible.'],
  ['s2-q6', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which source generally provides the strongest academic evidence?', ['Peer-reviewed systematic review', 'Anonymous online comment', 'Promotional advertisement', 'Personal social media post'], 'A', 'Peer-reviewed systematic reviews synthesize vetted studies using transparent criteria.'],
  ['s2-q7', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'The credibility of an academic source can be evaluated through:', ['Author expertise and publication quality', 'Font size', 'Number of images', 'Website colour'], 'A', 'Author credentials, peer review, and publication reputation determine source credibility.'],
  ['s2-q8', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Research methodology primarily explains:', ['Why and how particular research methods are selected', 'Only the final conclusion', 'Only the title', 'Only the reference list'], 'A', 'Methodology justifies why specific methods were chosen and how they are applied.'],
  ['s2-q9', 'set2-independent', 'Set 2: Independent MCQs', undefined, "Which ethical principle protects participants' personal information?", ['Confidentiality', 'Generalisation', 'Randomisation', 'Replication'], 'A', 'Confidentiality safeguards participants’ personal and identifiable information.'],
  ['s2-q10', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Fabrication in research means:', ['Correcting grammatical errors', 'Making up data or results', 'Citing a source', 'Reviewing literature'], 'B', 'Fabrication is inventing data, observations, or results that never occurred.'],
  ['s2-q11', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Falsification involves:', ['Manipulating research materials, processes or data', 'Properly recording observations', 'Collecting genuine responses', 'Acknowledging sources'], 'A', 'Falsification is altering or omitting data/processes so the research is misrepresented.'],
  ['s2-q12', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which is an example of voluntary participation?', ['Participants are threatened', 'Participants freely decide whether to join', 'Participants are forced by supervisors', 'Participation is compulsory without consent'], 'B', 'Voluntary participation means individuals freely choose to participate without coercion.'],
  ['s2-q13', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'The first major task in developing a research project is usually:', ['Identifying the research problem', 'Publishing results', 'Preparing appendices', 'Writing recommendations'], 'A', 'Defining the research problem establishes the direction for the entire project.'],
  ['s2-q14', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'A research objective should be:', ['Specific and achievable', 'Unclear and unlimited', 'Unrelated to the problem', 'Based on an unsupported conclusion'], 'A', 'Clear objectives are specific, measurable, and achievable within the study scope.'],
  ['s2-q15', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which research question is most focused?', ['Is technology useful?', 'How does smartphone usage affect sleep duration among university students?', 'Why does society exist?', 'Is science important?'], 'B', 'It clearly defines the independent variable, dependent variable, and target group.'],
  ['s2-q16', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'A research proposition is:', ['A statement expressing a relationship or idea to be explored', 'A completed bibliography', 'A statistical table', 'A final publication'], 'A', 'A proposition expresses a conceptual relationship between constructs to explore.'],
  ['s2-q17', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'A hypothesis must generally be:', ['Testable', 'Impossible to investigate', 'Based only on emotion', 'Free from variables'], 'A', 'A scientific hypothesis must be empirically testable and falsifiable.'],
  ['s2-q18', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'A research gap refers to:', ['An unanswered or insufficiently explored area in existing knowledge', 'A missing page in a report', 'An incorrect reference format', 'A rejected questionnaire'], 'A', 'A research gap is an area where existing literature lacks sufficient evidence or answers.'],
  ['s2-q19', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which search strategy retrieves an exact phrase?', ['Using quotation marks around the phrase', 'Using unrelated keywords', 'Removing all search terms', 'Using only OR'], 'A', 'Quotation marks ("...") tell databases to match the exact word sequence.'],
  ['s2-q20', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'The Boolean operator NOT is used to:', ['Include every possible result', 'Exclude specified terms', 'Combine two mandatory terms', 'Search only images'], 'B', 'NOT filters out results containing the excluded term.'],
  ['s2-q21', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'A systematic literature review differs from an informal review because it:', ['Uses a planned and transparent search and selection process', 'Uses only personal opinions', 'Avoids research databases', 'Excludes all published studies'], 'A', 'Systematic reviews follow explicit, reproducible search and inclusion protocols.'],
  ['s2-q22', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which method is most suitable for studying natural behaviour in real settings?', ['Observation', 'Citation analysis', 'Bibliography preparation', 'Hypothesis writing'], 'A', 'Observation captures natural behaviour directly in real-world contexts.'],
  ['s2-q23', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'In participant observation, the researcher:', ['Participates in the setting while observing', 'Only reads published books', 'Avoids the research setting', 'Collects only numerical data'], 'A', 'Participant observers immerse themselves in the group/setting while recording observations.'],
  ['s2-q24', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'An interview with flexible follow-up questions is:', ['Semi-structured interview', 'Completely structured survey', 'Laboratory experiment', 'Secondary data review'], 'A', 'Semi-structured interviews allow follow-up questions based on participant replies.'],
  ['s2-q25', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which questionnaire item is least likely to introduce bias?', ["Don't you agree that online classes are better?", 'Why do you dislike traditional education?', 'How would you describe your experience with online classes?', 'Online classes are obviously useful, correct?'], 'C', 'Neutral, open phrasing avoids steering the respondent in a particular direction.'],
  ['s2-q26', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Double-barrelled questions are problematic because they:', ['Ask two different things in one question', 'Provide only one variable', 'Are always open-ended', 'Eliminate ambiguity'], 'A', 'Double-barrelled items ask about two separate issues at once, making answers ambiguous.'],
  ['s2-q27', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Reliability refers to:', ['Consistency of measurement', 'Accuracy of the conclusion alone', 'Research popularity', 'Sample size only'], 'A', 'Reliability is the consistency and repeatability of a measurement instrument.'],
  ['s2-q28', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Validity refers to:', ['Whether a tool measures what it is intended to measure', 'Whether a questionnaire is lengthy', 'Whether all answers are identical', 'Whether a study has many references'], 'A', 'Validity assesses whether an instrument actually measures the target construct.'],
  ['s2-q29', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Qualitative data analysis commonly involves:', ['Coding and theme development', 'Calculating only the mean', 'Measuring only percentages', 'Randomly deleting responses'], 'A', 'Qualitative analysis codes text segments and groups them into themes.'],
  ['s2-q30', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Coding qualitative data means:', ['Assigning labels to meaningful segments of data', 'Encrypting the entire research report', 'Removing all observations', 'Converting every answer into a percentage'], 'A', 'Coding tags meaningful excerpts with descriptive labels for pattern analysis.'],
  ['s2-q31', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which is a secondary data source?', ['Previously published government report', 'A new interview conducted by the researcher', 'Fresh observations', 'A newly administered questionnaire'], 'A', 'Government reports published earlier are pre-existing secondary data.'],
  ['s2-q32', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which is an example of primary quantitative data?', ['Marks collected directly from 100 students', 'An old published report', 'A textbook chapter', 'A previously published journal article'], 'A', 'Marks collected firsthand are primary quantitative data.'],
  ['s2-q33', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which measure is least affected by extreme values?', ['Mean', 'Median', 'Sum', 'Range'], 'B', 'The median depends only on the middle rank, making it resistant to outliers.'],
  ['s2-q34', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'The mode is:', ['The most frequently occurring value', 'The middle value', 'The average value', 'The difference between two values'], 'A', 'The mode is the value that appears most often in a dataset.'],
  ['s2-q35', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'The range is calculated by:', ['Maximum value minus minimum value', 'Sum divided by number of values', 'Middle value divided by two', 'Frequency multiplied by mean'], 'A', 'Range = Max − Min.'],
  ['s2-q36', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Which section of a research report explains the interpretation of results?', ['Discussion', 'Title page', 'Acknowledgement', 'Cover page'], 'A', 'The Discussion section interprets the meaning and implications of the results.'],
  ['s2-q37', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'In-text citation is used to:', ['Acknowledge the source within the text', 'Replace the research question', 'Display raw data only', 'Identify interview participants'], 'A', 'In-text citations credit sources directly where ideas or quotes are used.'],
  ['s2-q38', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Reflective practice is most useful for:', ['Continuous professional and personal improvement', 'Avoiding responsibility', 'Hiding mistakes', 'Repeating ineffective practices'], 'A', 'Reflective practice drives ongoing learning and professional growth.'],
  ['s2-q39', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'Research, innovation and public engagement are connected because:', ['Research findings can be transformed into useful solutions and communicated to society', 'Research must remain inaccessible', 'Innovation avoids evidence', 'Public engagement prevents research'], 'A', 'Together they turn evidence into real-world solutions shared with the public.'],
  ['s2-q40', 'set2-independent', 'Set 2: Independent MCQs', undefined, 'A personal development plan should contain:', ['Goals, actions and methods of evaluating progress', 'Only personal opinions', 'Unrelated references', 'Only previous examination marks'], 'A', 'An effective PDP defines clear goals, action steps, and progress indicators.'],

  // Section B — Paragraph-Based MCQs (Passages 1–8)
  ['s2-q41', 'set2-passages', 'Set 2: Passage 1', PASSAGE_1, 'The initial belief represents:', ['An assumption', 'A verified conclusion', 'A reference', 'A bibliography'], 'A', 'Assuming high attendance always yields higher marks before testing is an assumption.'],
  ['s2-q42', 'set2-passages', 'Set 2: Passage 1', PASSAGE_1, 'Revising the explanation after examining contradictory evidence demonstrates:', ['Critical thinking and objectivity', 'Confirmation bias', 'Data fabrication', 'Plagiarism'], 'A', 'Updating conclusions when evidence contradicts assumptions shows critical thinking.'],
  ['s2-q43', 'set2-passages', 'Set 2: Passage 1', PASSAGE_1, 'Moving from observed student data to a general conclusion involves:', ['Deductive reasoning', 'Inductive reasoning', 'Circular reasoning', 'No reasoning'], 'B', 'Drawing a general conclusion from observed student cases is inductive reasoning.'],
  ['s2-q44', 'set2-passages', 'Set 2: Passage 1', PASSAGE_1, 'Which additional variable could help explain examination performance?', ['Study hours', 'Page colour', 'Report font', 'Classroom wall colour'], 'A', 'Study hours directly influence exam preparation and performance.'],
  ['s2-q45', 'set2-passages', 'Set 2: Passage 1', PASSAGE_1, 'The strongest conclusion should:', ['Consider multiple factors and available evidence', 'Claim attendance guarantees high marks', 'Ignore contradictory cases', 'Depend only on assumptions'], 'A', 'Evidence-based conclusions account for multiple factors and exceptions.'],

  ['s2-q46', 'set2-passages', 'Set 2: Passage 2', PASSAGE_2, 'The limited research on rural small businesses represents a:', ['Research gap', 'Research conclusion', 'Research misconduct', 'Data fabrication'], 'A', 'An under-explored area in existing literature is a research gap.'],
  ['s2-q47', 'set2-passages', 'Set 2: Passage 2', PASSAGE_2, 'Government reports are generally examples of:', ['Potential secondary data sources', 'Fresh interview responses', 'Primary observations only', 'Experimental results collected by the researcher'], 'A', 'Published government statistics and reports are secondary data sources.'],
  ['s2-q48', 'set2-passages', 'Set 2: Passage 2', PASSAGE_2, 'The researcher should next:', ['Define a focused research problem', 'Publish without investigation', 'Ignore existing studies', 'Copy a previous report'], 'A', 'After identifying the gap, the researcher formulates a focused research problem.'],
  ['s2-q49', 'set2-passages', 'Set 2: Passage 2', PASSAGE_2, 'Which is the most appropriate objective?', ['To understand everything about money', 'To examine the adoption and challenges of digital payments among rural small businesses', 'To prove digital payments are always successful', 'To collect unrelated information'], 'B', 'It is specific, unbiased, and directly addresses the rural small-business gap.'],
  ['s2-q50', 'set2-passages', 'Set 2: Passage 2', PASSAGE_2, 'A good literature review should:', ['Critically compare and synthesise relevant studies', 'List random website links', 'Include only favourable findings', 'Avoid identifying research gaps'], 'A', 'Strong literature reviews synthesize and critically compare prior studies.'],

  ['s2-q51', 'set2-passages', 'Set 2: Passage 3', PASSAGE_3, 'Explaining the study before participation supports:', ['Informed consent', 'Data falsification', 'Selection bias', 'Citation analysis'], 'A', 'Informing participants of purpose, risks, and rights enables informed consent.'],
  ['s2-q52', 'set2-passages', 'Set 2: Passage 3', PASSAGE_3, 'Removing names from transcripts protects:', ['Privacy and anonymity', 'Sample size', 'Citation accuracy', 'Statistical range'], 'A', 'Anonymizing transcripts protects participant privacy.'],
  ['s2-q53', 'set2-passages', 'Set 2: Passage 3', PASSAGE_3, 'Allowing participants the right to withdraw demonstrates:', ['Voluntary participation', 'Data fabrication', 'Sampling bias', 'Coercive research'], 'A', 'Freedom to withdraw at any time is core to voluntary participation.'],
  ['s2-q54', 'set2-passages', 'Set 2: Passage 3', PASSAGE_3, 'The research approach is most likely:', ['Qualitative', 'Purely quantitative', 'Experimental physics', 'Mathematical simulation'], 'A', 'Interviews exploring student experiences represent qualitative research.'],
  ['s2-q55', 'set2-passages', 'Set 2: Passage 3', PASSAGE_3, 'The researcher should store identifiable information:', ['Securely with appropriate access controls', 'Publicly without restrictions', 'On public social media', 'In an openly shared document'], 'A', 'Identifiable participant data must be stored securely with restricted access.'],

  ['s2-q56', 'set2-passages', 'Set 2: Passage 4', PASSAGE_4, 'Asking about opening hours, books and digital resources helps measure:', ['Different dimensions of satisfaction', 'Only academic grades', 'Research ethics', 'Literature gaps'], 'A', 'Multiple aspects capture distinct dimensions of library satisfaction.'],
  ['s2-q57', 'set2-passages', 'Set 2: Passage 4', PASSAGE_4, 'A question asking whether library hours and book availability are satisfactory is:', ['Double-barrelled', 'Neutral and focused', 'Completely open-ended', 'A hypothesis'], 'A', 'Combining two separate topics (hours and book availability) in one item is double-barrelled.'],
  ['s2-q58', 'set2-passages', 'Set 2: Passage 4', PASSAGE_4, 'Pilot testing is conducted to:', ['Identify problems before the main data collection', 'Guarantee a particular result', 'Eliminate the need for analysis', 'Replace the research report'], 'A', 'Pilot testing detects confusing or flawed questions before full rollout.'],
  ['s2-q59', 'set2-passages', 'Set 2: Passage 4', PASSAGE_4, 'Which is the best questionnaire design principle?', ['Use clear, simple and unbiased wording', 'Use confusing terminology', 'Combine unrelated questions', 'Suggest preferred answers'], 'A', 'Clear, simple, unbiased wording ensures valid responses.'],
  ['s2-q60', 'set2-passages', 'Set 2: Passage 4', PASSAGE_4, 'Consistent results when using the same measurement tool relate to:', ['Reliability', 'Research gap', 'Plagiarism', 'Public engagement'], 'A', 'Consistency across repeated uses defines reliability.'],

  ['s2-q61', 'set2-passages', 'Set 2: Passage 5', PASSAGE_5, 'Counting the number of digital payments produces:', ['Quantitative data', 'Qualitative data only', 'Secondary literature', 'Research propositions'], 'A', 'Counts of events are numerical quantitative data.'],
  ['s2-q62', 'set2-passages', 'Set 2: Passage 5', PASSAGE_5, 'Interview transcripts mainly provide:', ['Qualitative data', 'Quantitative data only', 'Numerical frequency alone', 'Experimental constants'], 'A', 'Interview transcripts capture qualitative reasons and perspectives.'],
  ['s2-q63', 'set2-passages', 'Set 2: Passage 5', PASSAGE_5, 'Combining numerical and interview findings represents:', ['Mixed-methods approach', 'Only deductive reasoning', 'Plagiarism', 'Citation formatting'], 'A', 'Integrating quantitative counts with qualitative interviews is a mixed-methods approach.'],
  ['s2-q64', 'set2-passages', 'Set 2: Passage 5', PASSAGE_5, 'Observing customers without interacting with them is an example of:', ['Non-participant observation', 'Participant interview', 'Focus group discussion', 'Literature review'], 'A', 'Watching behaviour without interfering or joining in is non-participant observation.'],
  ['s2-q65', 'set2-passages', 'Set 2: Passage 5', PASSAGE_5, 'The reason for analysing both forms of data is to:', ['Eliminate all research limitations', 'Avoid interpreting evidence', 'Develop a more comprehensive understanding', 'Guarantee the hypothesis'], 'C', 'Mixed methods combine breadth (counts) and depth (reasons) for fuller insight.'],

  ['s2-q66', 'set2-passages', 'Set 2: Passage 6', PASSAGE_6, 'What is the mean score?', ['60', '65', '68', '70'], 'C', 'Sum = 40+50+50+60+70+70+70+80+90+100 = 680; Mean = 680 / 10 = 68.'],
  ['s2-q67', 'set2-passages', 'Set 2: Passage 6', PASSAGE_6, 'What is the median score?', ['60', '65', '70', '80'], 'C', 'With 10 ordered values, the 5th and 6th values are both 70, so Median = 70.'],
  ['s2-q68', 'set2-passages', 'Set 2: Passage 6', PASSAGE_6, 'What is the mode?', ['50', '70', '60', '80'], 'B', '70 appears 3 times (most frequent).'],
  ['s2-q69', 'set2-passages', 'Set 2: Passage 6', PASSAGE_6, 'What is the range?', ['40', '50', '60', '70'], 'C', 'Range = Maximum (100) − Minimum (40) = 60.'],
  ['s2-q70', 'set2-passages', 'Set 2: Passage 6', PASSAGE_6, 'Which measure represents the most frequently occurring score?', ['Mean', 'Median', 'Mode', 'Range'], 'C', 'The mode is the most frequent value in a dataset.'],

  ['s2-q71', 'set2-passages', 'Set 2: Passage 7', PASSAGE_7, 'The abstract provides:', ['A concise overview of the research', 'Only the bibliography', 'Only raw interview data', "Only the author's personal details"], 'A', 'An abstract summarizes the purpose, methods, results, and conclusions concisely.'],
  ['s2-q72', 'set2-passages', 'Set 2: Passage 7', PASSAGE_7, 'The results section generally presents:', ['Findings obtained from data analysis', 'Only future career plans', 'Only acknowledgements', 'Unrelated literature'], 'A', 'The Results section reports the analysed empirical findings.'],
  ['s2-q73', 'set2-passages', 'Set 2: Passage 7', PASSAGE_7, 'Proper paraphrasing requires:', ["Rewriting ideas in one's own words and citing the source", 'Copying paragraphs without attribution', 'Changing only a few words without citation', "Removing the original author's identity"], 'A', 'Good paraphrasing expresses ideas in original wording while still citing the author.'],
  ['s2-q74', 'set2-passages', 'Set 2: Passage 7', PASSAGE_7, 'Which section explains the significance and interpretation of findings?', ['Discussion', 'Title', 'Reference list', 'Acknowledgement'], 'A', 'The Discussion interprets what the findings mean and why they matter.'],
  ['s2-q75', 'set2-passages', 'Set 2: Passage 7', PASSAGE_7, 'References help readers to:', ['Locate and verify the sources used', "Identify the participants' passwords", 'Replace the research findings', 'Avoid academic verification'], 'A', 'References enable readers to trace and verify cited sources.'],

  ['s2-q76', 'set2-passages', 'Set 2: Passage 8', PASSAGE_8, 'Developing a low-cost purification solution demonstrates:', ['Research innovation', 'Research plagiarism', 'Citation bias', 'Data fabrication'], 'A', 'Creating a practical low-cost solution from research is innovation.'],
  ['s2-q77', 'set2-passages', 'Set 2: Passage 8', PASSAGE_8, 'Discussing findings with village residents is an example of:', ['Public engagement', 'Data deletion', 'Research misconduct', 'Random sampling'], 'A', 'Engaging directly with affected communities is public engagement.'],
  ['s2-q78', 'set2-passages', 'Set 2: Passage 8', PASSAGE_8, 'Testing the purification solution helps researchers to:', ['Evaluate its performance using evidence', 'Avoid validation', 'Guarantee success without data', 'Replace the research process'], 'A', 'Empirical testing validates how well the solution actually works.'],
  ['s2-q79', 'set2-passages', 'Set 2: Passage 8', PASSAGE_8, 'Evaluating strengths and weaknesses after the project is:', ['Reflective practice', 'Data falsification', 'Random sampling', 'Plagiarism'], 'A', 'Self-evaluating strengths and weaknesses after a project is reflective practice.'],
  ['s2-q80', 'set2-passages', 'Set 2: Passage 8', PASSAGE_8, 'Identifying skills to develop in future is part of:', ['Personal development planning', 'Data collection', 'Literature duplication', 'Research falsification'], 'A', 'Planning future skill growth is personal development planning.'],
]

export const CRM101_SET2: CbtQuestion[] = RAW_SET2.map(
  ([id, topic, topicName, passage, question, opts, ans, explanation]) => ({
    id: `${SUBJECT_CODE}-${id}`,
    subjectCode: SUBJECT_CODE,
    subjectName: SUBJECT_NAME,
    semester: SEMESTER,
    category: CATEGORY,
    topic,
    topicName,
    partName: 'Set 2 (Moderate-Hard Application)',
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
    difficulty: 'hard',
    status: 'approved',
  })
)
