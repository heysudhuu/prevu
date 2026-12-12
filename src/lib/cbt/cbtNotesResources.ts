export interface LocalCbtNoteSpec {
  id: string
  code: string
  subjectName: string
  semester: number
  year: number
  filename: string
}

export const LOCAL_CBT_NOTE_SPECS: LocalCbtNoteSpec[] = [
  {
    id: 'cbt-note-aao-260',
    code: 'AAO-260',
    subjectName: 'Airport and Ground Staff Operations',
    semester: 2,
    year: 1,
    filename: 'AAO-260_Airport_and_Ground_Staff_Operations_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-aeo-381',
    code: 'AEO-381',
    subjectName: 'Self-Driving Car Technology',
    semester: 3,
    year: 2,
    filename: 'AEO-381_Self-Driving_Car_Technology_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-aeo-382',
    code: 'AEO-382',
    subjectName: 'Product Design and Innovation',
    semester: 3,
    year: 2,
    filename: 'AEO-382_Product_Design_and_Innovation_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-ago-217',
    code: 'AGO-217',
    subjectName: 'Agroforestry, Ecosystem and Sustainability',
    semester: 2,
    year: 1,
    filename: 'AGO-217_Agroforestry_Ecosystem_and_Sustainability_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-ago-218',
    code: 'AGO-218',
    subjectName: 'Agroprocessing',
    semester: 2,
    year: 1,
    filename: 'AGO-218_Agroprocessing_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-ago-219',
    code: 'AGO-219',
    subjectName: 'Sustainable Crop Management',
    semester: 2,
    year: 1,
    filename: 'AGO-219_Sustainable_Crop_Management_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-ago-220',
    code: 'AGO-220',
    subjectName: 'Foundations of Ecology, Evolution, and Biodiversity',
    semester: 2,
    year: 1,
    filename: 'AGO-220_Foundations_of_Ecology_Evolution_and_Biodiversity_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-ago-221',
    code: 'AGO-221',
    subjectName: 'Integrated Agriculture Systems',
    semester: 2,
    year: 1,
    filename: 'AGO-221_Integrated_Agriculture_Systems_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-ago-223',
    code: 'AGO-223',
    subjectName: 'Hydroponics: Soilless Farming for a Sustainable Future',
    semester: 2,
    year: 1,
    filename: 'AGO-223_Hydroponics_Soilless_Farming_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-ago-224',
    code: 'AGO-224',
    subjectName: 'Mushroom Farming for Sustainable Livelihoods',
    semester: 2,
    year: 1,
    filename: 'AGO-224_Mushroom_Farming_for_Sustainable_Livelihoods_Question_Bank.pdf',
  },
  {
    id: 'cbt-note-ano-441',
    code: 'ANO-441',
    subjectName: 'Elements of Animation & Graphic Design',
    semester: 4,
    year: 2,
    filename: 'ANO-441_Elements_of_Animation_and_Graphic_Design_Question_Bank.pdf',
  },
]

export function getLocalCbtNoteById(id: string): LocalCbtNoteSpec | undefined {
  return LOCAL_CBT_NOTE_SPECS.find(spec => spec.id === id)
}

export const CBT_NOTES_LOCAL_RESOURCES = LOCAL_CBT_NOTE_SPECS.map((spec, idx) => ({
  id: spec.id,
  exam_year: 2026,
  file_path: `/cbt-notes/${spec.filename}`,
  file_type: 'pdf',
  original_filename: spec.filename,
  thumbnail_path: null,
  created_at: '2026-12-12T00:00:00.000Z',
  download_count: 0,
  subject_id: 9000 + idx,
  exam_type_id: 99,
  uploaded_by: 'prevu-system',
  subjects: {
    id: 9000 + idx,
    name: spec.subjectName,
    code: spec.code,
    semester: spec.semester,
    year: spec.year,
    branch_id: 1,
  },
  exam_types: {
    id: 99,
    name: 'Question Bank',
  },
  users: {
    name: 'Prevu Academic Team',
    cu_verified: true,
    username: 'prevu',
    role: 'admin',
  },
}))
