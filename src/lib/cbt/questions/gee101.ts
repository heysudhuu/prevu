import type { CbtQuestion } from '../types'
import { GEE101_PART1_QUESTIONS } from './gee101_part1'
import { GEE101_PART2_QUESTIONS } from './gee101_part2'
import { GEE101_PASSAGE_QUESTIONS } from './gee101_passages'

export const GEE101_QUESTIONS: CbtQuestion[] = [
  ...GEE101_PART1_QUESTIONS,
  ...GEE101_PART2_QUESTIONS,
  ...GEE101_PASSAGE_QUESTIONS,
]
