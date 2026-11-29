import type { CbtQuestion } from '../types'
import { GPB310_PART1_QUESTIONS } from './gpb310_part1'
import { GPB310_PART2_QUESTIONS } from './gpb310_part2'
import { GPB310_PASSAGE_QUESTIONS } from './gpb310_passages'

export const GPB310_QUESTIONS: CbtQuestion[] = [
  ...GPB310_PART1_QUESTIONS,
  ...GPB310_PART2_QUESTIONS,
  ...GPB310_PASSAGE_QUESTIONS
]
