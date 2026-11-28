import type { CbtQuestion } from '../types'
import { TMP201_PART1_QUESTIONS } from './tmp201_part1'
import { TMP201_PART2_QUESTIONS } from './tmp201_part2'
import { TMP201_PART3_QUESTIONS } from './tmp201_part3'

export const TMP201_QUESTIONS: CbtQuestion[] = [
  ...TMP201_PART1_QUESTIONS,
  ...TMP201_PART2_QUESTIONS,
  ...TMP201_PART3_QUESTIONS,
]
