import type { CbtQuestion } from '../types'
import { GP102_PART1_QUESTIONS } from './gp102_part1'
import { GP102_PART2_QUESTIONS } from './gp102_part2'

export const GP102_QUESTIONS: CbtQuestion[] = [
  ...GP102_PART1_QUESTIONS,
  ...GP102_PART2_QUESTIONS,
]
