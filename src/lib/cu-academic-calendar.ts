export interface CuAcademicEvent {
  id: string
  title: string
  shortName: string
  date: string // ISO string in IST (+05:30)
  dateRangeLabel: string
  category: 'academic' | 'exam' | 'event' | 'result'
  tentative?: boolean
  searchQuery?: string
}

// Chandigarh University Academic Calendar (Odd Sem End 2026 + Even Sem Jan-Jun 2027 + AY 2027-28)
export const CU_ACADEMIC_EVENTS: CuAcademicEvent[] = [
  {
    id: 'odd-sem-end-2026',
    title: 'End of Semester — All Years [All Programs]',
    shortName: 'End of Sem',
    date: '2026-12-19T09:30:00+05:30',
    dateRangeLabel: '19 Dec 2026',
    category: 'academic',
  },
  {
    id: 'even-sem-reg-2026',
    title: 'Start of Registration for Even Semester — All Years [All Programs]',
    shortName: 'Even Sem Reg',
    date: '2026-12-21T09:30:00+05:30',
    dateRangeLabel: '21 Dec 2026 – 03 Jan 2027',
    category: 'academic',
  },
  {
    id: 'odd-results-2027',
    title: 'Announcement of Results (Odd Semester)',
    shortName: 'Results',
    date: '2027-01-02T10:00:00+05:30',
    dateRangeLabel: '02 Jan 2027',
    category: 'result',
  },
  {
    id: 'even-start-2nd-4th-2027',
    title: 'Start of Even Semester — 2nd Year & 4th Year (All Programs)',
    shortName: '2nd/4th Yr Start',
    date: '2027-01-04T09:30:00+05:30',
    dateRangeLabel: '04 Jan 2027',
    category: 'academic',
  },
  {
    id: 'even-start-1st-3rd-5th-2027',
    title: 'Start of Even Semester — 1st, 3rd & 5th Year (All Programs)',
    shortName: '1st/3rd/5th Start',
    date: '2027-01-05T09:30:00+05:30',
    dateRangeLabel: '05 Jan 2027',
    category: 'academic',
  },
  {
    id: 'ist1-even-2027',
    title: 'In Semester Test 1 [IST-1] — All Years [All Programs]',
    shortName: 'IST-1',
    date: '2027-02-08T09:30:00+05:30',
    dateRangeLabel: '08 Feb – 13 Feb 2027',
    category: 'exam',
    searchQuery: 'MST',
  },
  {
    id: 'innovfest-2027',
    title: 'Innovfest 2027',
    shortName: 'Innovfest',
    date: '2027-02-26T09:30:00+05:30',
    dateRangeLabel: '26 Feb – 27 Feb 2027',
    category: 'event',
    tentative: true,
  },
  {
    id: 'vac-week-2027',
    title: 'Value Added Courses (VAC) Week',
    shortName: 'VAC Week',
    date: '2027-03-01T09:30:00+05:30',
    dateRangeLabel: '01 Mar – 05 Mar 2027',
    category: 'academic',
    tentative: true,
  },
  {
    id: 'project-expo-2027',
    title: 'Project Expo 2027',
    shortName: 'Project Expo',
    date: '2027-03-05T09:30:00+05:30',
    dateRangeLabel: '05 Mar – 06 Mar 2027',
    category: 'event',
    tentative: true,
  },
  {
    id: 'practical-ist-2027',
    title: 'Practical IST — All Years [All Programs]',
    shortName: 'Practical IST',
    date: '2027-03-08T09:30:00+05:30',
    dateRangeLabel: '08 Mar – 13 Mar 2027',
    category: 'exam',
    searchQuery: 'Practical',
  },
  {
    id: 'ist2-even-2027',
    title: 'In Semester Test 2 [IST-2] — All Years [All Programs]',
    shortName: 'IST-2',
    date: '2027-03-22T09:30:00+05:30',
    dateRangeLabel: '22 Mar – 27 Mar 2027',
    category: 'exam',
    searchQuery: 'MST',
  },
  {
    id: 'last-teaching-non-uid-2027',
    title: 'Last Teaching Day — All Years [All Programs, Except UID]',
    shortName: 'Last Teaching',
    date: '2027-04-23T09:30:00+05:30',
    dateRangeLabel: '23 Apr 2027',
    category: 'academic',
  },
  {
    id: 'est-practical-non-uid-2027',
    title: 'End Sem. Practical Exams & Project Eval [Except UID]',
    shortName: 'Practical EST',
    date: '2027-04-26T09:30:00+05:30',
    dateRangeLabel: '26 Apr – 30 Apr 2027',
    category: 'exam',
    searchQuery: 'Practical',
  },
  {
    id: 'last-teaching-uid-2027',
    title: 'Last Teaching Day — All Years [All Programs, of UID]',
    shortName: 'Last Day (UID)',
    date: '2027-04-30T09:30:00+05:30',
    dateRangeLabel: '30 Apr 2027',
    category: 'academic',
  },
  {
    id: 'est-theory-non-uid-2027',
    title: 'End Sem. Theory Exams — Regular & Reappear [Except UID]',
    shortName: 'EST Theory',
    date: '2027-05-01T09:30:00+05:30',
    dateRangeLabel: '01 May – 27 May 2027',
    category: 'exam',
    searchQuery: 'EST',
  },
  {
    id: 'est-practical-uid-2027',
    title: 'End Sem. Practical Exams & Project Eval [UID]',
    shortName: 'Practical (UID)',
    date: '2027-05-03T09:30:00+05:30',
    dateRangeLabel: '03 May – 07 May 2027',
    category: 'exam',
  },
  {
    id: 'est-theory-uid-2027',
    title: 'End Sem. Theory Exams — Regular & Reappear [UID]',
    shortName: 'EST Theory (UID)',
    date: '2027-05-08T09:30:00+05:30',
    dateRangeLabel: '08 May – 27 May 2027',
    category: 'exam',
    searchQuery: 'EST',
  },
  {
    id: 'even-sem-end-2027',
    title: 'End of Semester — All Years [All Programs]',
    shortName: 'End of Sem',
    date: '2027-05-27T09:30:00+05:30',
    dateRangeLabel: '27 May 2027',
    category: 'academic',
  },
  {
    id: 'summer-term-2027',
    title: 'Summer Term / Summer Internships / Winning Boot Camp',
    shortName: 'Summer Term',
    date: '2027-06-01T09:30:00+05:30',
    dateRangeLabel: '01 Jun – 30 Jun 2027',
    category: 'event',
    tentative: true,
  },
  {
    id: 'even-results-2027',
    title: 'Announcement of Results (Even Semester)',
    shortName: 'Results',
    date: '2027-06-11T10:00:00+05:30',
    dateRangeLabel: '11 Jun 2027',
    category: 'result',
  },
  {
    id: 'special-reappear-2027',
    title: 'Summer Term and Special Reappear Exams',
    shortName: 'Reappear Exams',
    date: '2027-07-01T09:30:00+05:30',
    dateRangeLabel: '01 Jul – 07 Jul 2027',
    category: 'exam',
  },
  {
    id: 'ay-2027-28-start',
    title: 'Start of Academic Session [AY 2027-28]',
    shortName: 'AY 2027-28 Start',
    date: '2027-07-14T09:30:00+05:30',
    dateRangeLabel: '14 Jul 2027',
    category: 'academic',
  },
  {
    id: 'convocation-2027',
    title: 'Award of Degree — 2027 Pass Outs',
    shortName: 'Convocation',
    date: '2027-10-30T10:00:00+05:30',
    dateRangeLabel: '30 Oct 2027',
    category: 'event',
  },
]

export function getUpcomingCuEvents(nowMs: number = Date.now(), count: number = 2): CuAcademicEvent[] {
  const upcoming = CU_ACADEMIC_EVENTS.filter((event) => new Date(event.date).getTime() > nowMs)
  if (upcoming.length >= count) {
    return upcoming.slice(0, count)
  }
  if (upcoming.length > 0) {
    return upcoming
  }
  return CU_ACADEMIC_EVENTS.slice(-count)
}
