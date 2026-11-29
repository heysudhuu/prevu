import type { CbtQuestion } from '../types'
import { GPB502_PART1_QUESTIONS } from './gpb502_part1'
import { GPB502_PART2_QUESTIONS } from './gpb502_part2'
import { GPB502_PASSAGE_QUESTIONS } from './gpb502_passages'

export const GPB502_QUESTIONS: CbtQuestion[] = [
  ...GPB502_PART1_QUESTIONS,
  ...GPB502_PART2_QUESTIONS,
  ...GPB502_PASSAGE_QUESTIONS
]
