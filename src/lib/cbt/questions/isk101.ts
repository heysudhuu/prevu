import type { CbtQuestion } from '../types'
import { ISK101_PART1_QUESTIONS } from './isk101_part1'
import { ISK101_PART2_QUESTIONS } from './isk101_part2'
import { ISK101_PASSAGE_QUESTIONS } from './isk101_passages'

export const ISK101_QUESTIONS: CbtQuestion[] = [
  ...ISK101_PART1_QUESTIONS,
  ...ISK101_PART2_QUESTIONS,
  ...ISK101_PASSAGE_QUESTIONS
]
