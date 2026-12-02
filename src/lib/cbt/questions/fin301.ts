import type { CbtQuestion } from '../types'
import { FIN301_PART1_QUESTIONS } from './fin301_part1'
import { FIN301_PASSAGE_QUESTIONS } from './fin301_passages'

export const FIN301_QUESTIONS: CbtQuestion[] = [
  ...FIN301_PART1_QUESTIONS,
  ...FIN301_PASSAGE_QUESTIONS
]
