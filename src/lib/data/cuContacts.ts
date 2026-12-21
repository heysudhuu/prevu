export type ContactCategory =
  | 'cumail'
  | 'cse'
  | 'fees'
  | 'authorities'
  | 'support'
  | 'exams'

export interface CuContactItem {
  id: string
  category: ContactCategory
  categoryLabel: string
  role: string
  group?: string
  value: string
  type: 'email' | 'phone'
  note?: string
}

export const CU_CONTACT_CATEGORIES: { id: 'all' | ContactCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cumail', label: 'CU Mail' },
  { id: 'cse', label: 'CSE Dept' },
  { id: 'exams', label: 'Exams' },
  { id: 'fees', label: 'Fees' },
  { id: 'support', label: 'Support' },
  { id: 'authorities', label: 'Authorities' },
]

export const CU_CONTACTS: CuContactItem[] = [
  // CU Mail Login Issues
  {
    id: 'cumail-password',
    category: 'cumail',
    categoryLabel: 'CU Mail',
    role: 'CU Mail Login & Password Reset',
    value: 'password@cumail.in',
    type: 'email',
    note: 'Password reset, account lockouts & login issues',
  },

  // CSE Department - 2nd Year
  {
    id: 'cse-2nd-hod',
    category: 'cse',
    categoryLabel: 'CSE Dept',
    group: '2nd Year',
    role: 'HOD (2nd Year)',
    value: 'batchhead2.cse@cumail.in',
    type: 'email',
  },
  {
    id: 'cse-2nd-ad',
    category: 'cse',
    categoryLabel: 'CSE Dept',
    group: '2nd Year',
    role: 'Associate Dean (2nd Year)',
    value: 'ad.cse@cumail.in',
    type: 'email',
  },

  // CSE Department - 3rd Year
  {
    id: 'cse-3rd-hod',
    category: 'cse',
    categoryLabel: 'CSE Dept',
    group: '3rd Year',
    role: 'HOD (3rd Year)',
    value: 'hod.cse3rdyear@cumail.in',
    type: 'email',
  },
  {
    id: 'cse-3rd-ad',
    category: 'cse',
    categoryLabel: 'CSE Dept',
    group: '3rd Year',
    role: 'Associate Dean (3rd Year)',
    value: 'ad1.cse@cumail.in',
    type: 'email',
  },

  // Accounts & Fees
  {
    id: 'fees-general',
    category: 'fees',
    categoryLabel: 'Fees',
    role: 'General Fee Queries',
    value: 'fees@cumail.in',
    type: 'email',
  },
  {
    id: 'fees-officer',
    category: 'fees',
    categoryLabel: 'Fees',
    role: 'Rajeev Sood (Accounts Officer)',
    value: 'rajeev.sood@cumail.in',
    type: 'email',
  },

  // University Higher Authorities
  {
    id: 'auth-provc',
    category: 'authorities',
    categoryLabel: 'Authorities',
    role: 'Pro Vice Chancellor',
    value: 'provc@cumail.in',
    type: 'email',
  },
  {
    id: 'auth-registrar',
    category: 'authorities',
    categoryLabel: 'Authorities',
    role: 'Registrar',
    value: 'registrar@cumail.in',
    type: 'email',
  },
  {
    id: 'auth-chancellor',
    category: 'authorities',
    categoryLabel: 'Authorities',
    role: 'Chancellor',
    value: 'chancellor@cumail.in',
    type: 'email',
  },
  {
    id: 'auth-egov',
    category: 'authorities',
    categoryLabel: 'Authorities',
    role: 'E-Governance',
    value: 'egov@cumail.in',
    type: 'email',
  },

  // Student Help & Support
  {
    id: 'support-dsw',
    category: 'support',
    categoryLabel: 'Support',
    role: 'Student Welfare (DSW)',
    value: 'dsw@cumail.in',
    type: 'email',
  },
  {
    id: 'support-care',
    category: 'support',
    categoryLabel: 'Support',
    role: 'Student Care',
    value: 'studentcare@cumail.in',
    type: 'email',
  },
  {
    id: 'support-helpline',
    category: 'support',
    categoryLabel: 'Support',
    role: 'Toll-Free Helpline',
    value: '1800-257-1800',
    type: 'phone',
    note: 'Direct phone support for CU students',
  },

  // Examination Queries
  {
    id: 'exam-feedback',
    category: 'exams',
    categoryLabel: 'Exams',
    role: 'Feedback / Concerns',
    value: 'feedback.exam@cumail.in',
    type: 'email',
  },
  {
    id: 'exam-conduct',
    category: 'exams',
    categoryLabel: 'Exams',
    role: 'Exam Conduct',
    value: 'conduct.cuexam@cumail.in',
    type: 'email',
  },
  {
    id: 'exam-coe',
    category: 'exams',
    categoryLabel: 'Exams',
    role: 'Controller of Examinations',
    value: 'coe@cumail.in',
    type: 'email',
  },
  {
    id: 'exam-add-coe',
    category: 'exams',
    categoryLabel: 'Exams',
    role: 'Additional Controller',
    value: 'additionalcontroller.examination@cumail.in',
    type: 'email',
  },
  {
    id: 'exam-dean',
    category: 'exams',
    categoryLabel: 'Exams',
    role: 'Dean Examination',
    value: 'deanexamination@cumail.in',
    type: 'email',
  },
]
