const YOUTUBE_PLAYLIST_VIDEO_MAP: Record<string, string> = {
  'PLT2W8LJyBI8SontmbXL2lyU45uwpZJDjI': 'ec-Cd4jKFWc',
  'PLxCzCOWd7aiHanm1nA5_fMwbx5dCNFkDX': 'B3Vxj1VT9-g',
  'PLtu3KXlx8rK467pxfh0dECoAQbDOzDiVZ': 'YmugJ2SLA5g',
  'PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p': 'bkSWJJZNgf8',
  'PLCvVUrjAcmYei6KFidQoXaImDwhhbOaHZ': 'HgcRWYXMT94',
  'PLCvVUrjAcmYdW8O1ufRR2YQ0R08GiVBsX': '1lnF-3DRq3k',
  'PLCvVUrjAcmYfaiZ7EHdbzSPGMjhn3mM4E': 'XuedEoZSYKI',
  'PLCvVUrjAcmYd2gyQWs2PWYdp_bD69fxmO': 'j_cqrQNgHNE',
  'PLCvVUrjAcmYfWUJPITdhrQTgf6TkJnVdc': 'cUJ8cY3Qs88',
  'PLCvVUrjAcmYcJDlMvwEHoUuyk6132hWRV': 'DF43qSdT_ro',
  'PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y': 'kBdlM6hNDAE',
  'PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_': 'JFF2vJaN0Cw',
  'PLxCzCOWd7aiHMonh3G6QNKq53C6oNXGrX': 'L9X7XXfHYdU',
  'PLxCzCOWd7aiHcmS4i14bI0VrMbZTUvlTa': 'u8JZ9gU5o4g',
  'PLxCzCOWd7aiFM9Lj5G9G_76adtyb4ef7i': 'XslI8h7cGDs',
  'PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3': 'YBb2oYIzXK0',
  'PLxCzCOWd7aiEed7SKZBnC6ypFDWYLRvB2': 'uJpQlyT_CK4',
  'PLxCzCOWd7aiEKtKSIHYusizkESC42diyc': 'XUsw5igq4DM',
  'PLxCzCOWd7aiHGhOHV-nwb0HR5US5GFKFI': 'uB3i-qV6VdM',
  'PLxCzCOWd7aiGnXrHnMcFFPM4lUwQlR7ZT': 'DjrbxmXwbBc',
  'PLxCzCOWd7aiGmXGb0t8YXtWl7qAe6hk25': '4j4boKE0kVM',
  'PLxCzCOWd7aiFrimXKU1C_y8CZUhDnwxu5': 'gm5DcqzZ3f4',
  'PLxCzCOWd7aiH2neELedJ9eXc8iR49oNVV': 'wibh3x3h03I',
  'PL3qvHcrYGy1uLZuwWQ0HPasewGgOTgzBz': 'y0aLD7PVMHo',
  'PL3qvHcrYGy1saw_q7qOzruUbeDzGuabZ0': 'xq_UhWRSMtY',
  'PL3qvHcrYGy1sihJ6-xK8uHoWTN6W6PK9I': '908joR8WZA8',
  'PL3qvHcrYGy1sU_1nMMVrfFEhYROpQtVXV': 'wMb-CQSKLiA',
  'PLxCzCOWd7aiEXg5BV10k9THtjnS48yI-T': 'fmxmNwAB0_Y',
  'PL3qvHcrYGy1u2egw2tipHWODV6elVC2Gg': 'MtpxOdtS9KU',
  'PLxCzCOWd7aiES5siGGceXXpS5nDLjztW1': 'tAveGoghups',
}

/**
 * Extracts a reliable YouTube thumbnail URL for both video/shorts links and playlist links.
 */
export function getYouTubeThumbnailUrl(url?: string | null): string | null {
  if (!url) return null

  const directMatch =
    url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
  if (directMatch?.[1]) {
    return `https://i.ytimg.com/vi/${directMatch[1]}/hqdefault.jpg`
  }

  const listMatch = url.match(/[?&]list=([A-Za-z0-9_-]+)/)
  if (listMatch?.[1]) {
    const mappedVideoId = YOUTUBE_PLAYLIST_VIDEO_MAP[listMatch[1]]
    if (mappedVideoId) {
      return `https://i.ytimg.com/vi/${mappedVideoId}/hqdefault.jpg`
    }
  }

  return null
}
