// Live competitive-programming stats, fetched on the server and refreshed once a day.
// If an API is unreachable, the last known values below are used instead.

export const LEETCODE_HANDLE = "valid_result"
export const CODEFORCES_HANDLE = "valid_result"

const REVALIDATE = 60 * 60 * 24 // seconds

export type LeetCodeStats = {
  solved: number
  easy: number
  medium: number
  hard: number
  ranking: number | null
  contestRating: number | null
}

export type CodeforcesStats = {
  solved: number
  contests: number
}

const LEETCODE_FALLBACK: LeetCodeStats = {
  solved: 920,
  easy: 389,
  medium: 461,
  hard: 70,
  ranking: 47735,
  contestRating: 1522,
}

const CODEFORCES_FALLBACK: CodeforcesStats = { solved: 84, contests: 7 }

async function fetchJson(url: string, init?: RequestInit): Promise<unknown> {
  const res = await fetch(url, {
    ...init,
    next: { revalidate: REVALIDATE },
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`${url} responded ${res.status}`)
  return res.json()
}

export async function getLeetCodeStats(): Promise<LeetCodeStats> {
  try {
    const data = (await fetchJson("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({
        query: `query($u: String!) {
          matchedUser(username: $u) {
            profile { ranking }
            submitStatsGlobal { acSubmissionNum { difficulty count } }
          }
          userContestRanking(username: $u) { rating }
        }`,
        variables: { u: LEETCODE_HANDLE },
      }),
    })) as {
      data?: {
        matchedUser?: {
          profile?: { ranking?: number }
          submitStatsGlobal?: { acSubmissionNum?: { difficulty: string; count: number }[] }
        }
        userContestRanking?: { rating?: number } | null
      }
    }

    const counts = data.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum
    if (!counts) throw new Error("Unexpected LeetCode response")
    const by = (d: string) => counts.find((c) => c.difficulty === d)?.count ?? 0

    return {
      solved: by("All"),
      easy: by("Easy"),
      medium: by("Medium"),
      hard: by("Hard"),
      ranking: data.data?.matchedUser?.profile?.ranking ?? null,
      contestRating: data.data?.userContestRanking?.rating ? Math.round(data.data.userContestRanking.rating) : null,
    }
  } catch (error) {
    console.warn("LeetCode stats unavailable, using fallback:", error instanceof Error ? error.message : error)
    return LEETCODE_FALLBACK
  }
}

export async function getCodeforcesStats(): Promise<CodeforcesStats> {
  try {
    const [rating, status] = (await Promise.all([
      fetchJson(`https://codeforces.com/api/user.rating?handle=${CODEFORCES_HANDLE}`),
      fetchJson(`https://codeforces.com/api/user.status?handle=${CODEFORCES_HANDLE}`),
    ])) as [
      { status: string; result: unknown[] },
      { status: string; result: { verdict?: string; problem: { contestId?: number; index: string } }[] },
    ]
    if (rating.status !== "OK" || status.status !== "OK") throw new Error("Unexpected Codeforces response")

    const solved = new Set(
      status.result.filter((s) => s.verdict === "OK").map((s) => `${s.problem.contestId}-${s.problem.index}`)
    )
    return { solved: solved.size, contests: rating.result.length }
  } catch (error) {
    console.warn("Codeforces stats unavailable, using fallback:", error instanceof Error ? error.message : error)
    return CODEFORCES_FALLBACK
  }
}
