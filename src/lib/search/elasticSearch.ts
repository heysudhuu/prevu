/**
 * Elastic Fuzzy Search Engine for Prevu
 * Fast multi-token, typo-tolerant (Damerau-Levenshtein), acronym-aware,
 * and hyphen-normalized scoring for study papers, courses, and CBT subjects.
 */

export interface ElasticField {
  value: string
  weight?: number
}

export interface ElasticHit<T> {
  item: T
  score: number
  matchedTokens: string[]
}

const STOP_WORDS = new Set(['and', 'for', 'the', 'with', 'in', 'of', 'to', 'a', 'an', 'on', 'by'])

/**
 * Normalize text for fast elastic comparison (lowercase, strip punctuation except spaces/alphanumerics)
 */
export function normalizeElasticText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[_/\\]+/g, ' ')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Compact alphanumeric form (e.g. "23CSH-242" -> "23csh242", "FIN-301" -> "fin301")
 */
export function compactAlnum(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]/g, '')
}

/**
 * Tokenize query into meaningful search terms
 */
export function tokenizeElasticQuery(query: string): string[] {
  const norm = normalizeElasticText(query)
  if (!norm) return []
  const raw = norm.split(/\s+/).filter(Boolean)
  const filtered = raw.filter(t => t.length >= 2 && !STOP_WORDS.has(t))
  return filtered.length > 0 ? filtered : raw
}

/**
 * Bounded Damerau-Levenshtein edit distance (supports adjacent transpositions like "os" / "operting" -> "operating")
 */
export function boundedEditDistance(a: string, b: string, maxDist: number = 2): number {
  const la = a.length
  const lb = b.length
  if (Math.abs(la - lb) > maxDist) return maxDist + 1
  if (a === b) return 0

  const dp: number[][] = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0))
  for (let i = 0; i <= la; i++) dp[i][0] = i
  for (let j = 0; j <= lb; j++) dp[0][j] = j

  for (let i = 1; i <= la; i++) {
    let rowMin = maxDist + 1
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      let val = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1)
      }
      dp[i][j] = val
      if (val < rowMin) rowMin = val
    }
    if (rowMin > maxDist) return maxDist + 1
  }
  return dp[la][lb]
}

/**
 * Build initials acronym from multi-word text (e.g. "Operating System" -> "os", "Computer Organization Architecture" -> "coa")
 */
function buildAcronym(text: string): string {
  const words = normalizeElasticText(text)
    .split(/\s+/)
    .filter(w => w.length > 0 && !STOP_WORDS.has(w))
  if (words.length < 2) return ''
  return words.map(w => w[0]).join('')
}

/**
 * Score a single token against a target string
 */
function scoreTokenAgainstField(token: string, fieldText: string): number {
  if (!fieldText || !token) return 0
  const normField = normalizeElasticText(fieldText)
  const compactField = compactAlnum(fieldText)
  const compactToken = compactAlnum(token)

  if (!normField) return 0

  // 1. Exact full match or exact compact code match (e.g. 23csh242 === 23csh-242)
  if (normField === token || (compactToken.length >= 3 && compactField === compactToken)) {
    return 100
  }

  // 2. Compact code prefix/substring (e.g. "23csh242" in "23csh242_os_est.pdf")
  if (compactToken.length >= 3 && compactField.includes(compactToken)) {
    return compactField.startsWith(compactToken) ? 88 : 72
  }

  // 3. Word-level scoring
  const words = normField.split(/[\s-]+/).filter(Boolean)
  let bestWordScore = 0
  for (const w of words) {
    if (w === token) {
      bestWordScore = Math.max(bestWordScore, 92)
    } else if (w.startsWith(token)) {
      bestWordScore = Math.max(bestWordScore, 76)
    } else if (token.length >= 3 && w.includes(token)) {
      bestWordScore = Math.max(bestWordScore, 58)
    } else if (token.length >= 4 && w.length >= 4) {
      const allowedDist = token.length >= 7 ? 2 : 1
      const dist = boundedEditDistance(token, w, allowedDist)
      if (dist <= allowedDist) {
        bestWordScore = Math.max(bestWordScore, dist === 1 ? 52 : 38)
      } else if (w.length > token.length + 1) {
        // Typo-tolerant prefix check (e.g. "operatng" vs "operating")
        const prefixSlice = w.slice(0, token.length)
        const pDist = boundedEditDistance(token, prefixSlice, 1)
        if (pDist <= 1) {
          bestWordScore = Math.max(bestWordScore, 46)
        }
      }
    }
  }
  if (bestWordScore > 0) return bestWordScore

  // 4. Acronym match (e.g. "os", "dbms", "coa", "daa", "pdc")
  if (token.length >= 2 && token.length <= 6) {
    const acronym = buildAcronym(fieldText)
    if (acronym && acronym === token) return 82
    if (acronym && acronym.startsWith(token) && token.length >= 2) return 54
  }

  return 0
}

/**
 * Compute overall elastic relevance score across weighted fields.
 * Supports partial/multi-token matching with bonus when ALL query tokens match.
 */
export function elasticScore(
  query: string,
  fields: ElasticField[],
  extraPatterns: string[] = []
): { score: number; matchedTokens: string[] } {
  const normQuery = normalizeElasticText(query)
  if (!normQuery) return { score: 0, matchedTokens: [] }

  const tokens = tokenizeElasticQuery(normQuery)
  if (tokens.length === 0) return { score: 0, matchedTokens: [] }

  let totalScore = 0
  const matchedSet = new Set<string>()
  const compactQ = compactAlnum(normQuery)

  // Full phrase / exact code boost
  for (const field of fields) {
    const w = field.weight ?? 1
    const normVal = normalizeElasticText(field.value)
    const compactVal = compactAlnum(field.value)
    if (!normVal) continue

    if (normVal === normQuery || (compactQ.length >= 3 && compactVal === compactQ)) {
      totalScore += 140 * w
    } else if (normVal.startsWith(normQuery)) {
      totalScore += 90 * w
    } else if (normQuery.length >= 3 && normVal.includes(normQuery)) {
      totalScore += 55 * w
    }
  }

  // Per-token fuzzy scoring
  for (const token of tokens) {
    let bestForToken = 0
    for (const field of fields) {
      const w = field.weight ?? 1
      const s = scoreTokenAgainstField(token, field.value) * w
      if (s > bestForToken) bestForToken = s
    }
    if (bestForToken > 0) {
      totalScore += bestForToken
      matchedSet.add(token)
    }
  }

  // Bonus when alias/canonical expansion matches
  if (extraPatterns.length > 0) {
    for (const field of fields) {
      const w = field.weight ?? 1
      const normVal = normalizeElasticText(field.value)
      const compactVal = compactAlnum(field.value)
      for (const pat of extraPatterns) {
        const cleanPat = normalizeElasticText(pat)
        const compactPat = compactAlnum(pat)
        if (!cleanPat) continue
        if (normVal.includes(cleanPat) || (compactPat.length >= 3 && compactVal.includes(compactPat))) {
          totalScore += 32 * w
          break
        }
      }
    }
  }

  // Require at least one token match (or all tokens if query is 2+ tokens and none matched well)
  if (matchedSet.size === 0 && totalScore === 0) {
    return { score: 0, matchedTokens: [] }
  }

  // Multi-token coverage multiplier: matching 2/2 tokens ranks much higher than 1/2
  const coverage = matchedSet.size / tokens.length
  const finalScore = totalScore * (0.45 + 0.55 * coverage)

  return {
    score: Math.round(finalScore),
    matchedTokens: Array.from(matchedSet)
  }
}

/**
 * Filter & sort any list using elastic scoring
 */
export function elasticSearchList<T>(
  items: T[],
  query: string,
  getFields: (item: T) => ElasticField[],
  limit?: number
): ElasticHit<T>[] {
  if (!query.trim()) return []
  const hits: ElasticHit<T>[] = []
  for (const item of items) {
    const { score, matchedTokens } = elasticScore(query, getFields(item))
    if (score >= 28) {
      hits.push({ item, score, matchedTokens })
    }
  }
  hits.sort((a, b) => b.score - a.score)
  return limit ? hits.slice(0, limit) : hits
}
