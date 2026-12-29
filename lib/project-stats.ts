import { personalProjects } from '@/lib/profile'
import { getSelfPingArr } from '@/lib/selfping-arr'

export type ProjectStatDetails = { label: string; value?: string }

const newForDays = 90

async function getLifetimeDownloads() {
  const today = new Date().toISOString().slice(0, 10)
  const ranges: string[] = []

  for (let year = 2026; year <= Number(today.slice(0, 4)); year++) {
    const start = year === 2026 ? '2026-03-19' : `${year}-01-01`
    const end = year === Number(today.slice(0, 4)) ? today : `${year}-12-31`
    ranges.push(`${start}:${end}`)
  }

  try {
    const counts = await Promise.all(
      ranges.map(async (range) => {
        const response = await fetch(
          `https://api.npmjs.org/downloads/point/${range}/nextjs-nav-guard`,
          { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) },
        )

        if (!response.ok) throw new Error('Could not fetch npm downloads')

        const data: { downloads?: unknown } = await response.json()
        if (
          typeof data.downloads !== 'number' ||
          !Number.isSafeInteger(data.downloads) ||
          data.downloads < 0
        ) {
          throw new Error('Invalid npm download count')
        }

        return data.downloads
      }),
    )

    return counts.reduce((total, count) => total + count, 0)
  } catch {
    return null
  }
}

function compact(value: number, options?: Intl.NumberFormatOptions) {
  return value.toLocaleString('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
    ...options,
  })
}

export async function getProjectStats() {
  const [lifetimeDownloads, selfPingArr] = await Promise.all([
    getLifetimeDownloads(),
    getSelfPingArr(),
  ])
  const stats = new Map<string, ProjectStatDetails>()
  for (const { name, released } of personalProjects) {
    const age = Date.now() - Date.parse(released ?? '')
    if (age < newForDays * 24 * 60 * 60 * 1000) {
      stats.set(name, { label: 'New' })
    }
  }
  if (selfPingArr !== null) {
    stats.set('SelfPing', {
      value: compact(selfPingArr, {
        style: 'currency',
        currency: 'USD',
        roundingMode: 'floor',
      }),
      label: 'ARR',
    })
  }
  if (lifetimeDownloads !== null) {
    stats.set('nextjs-nav-guard', {
      value: compact(lifetimeDownloads),
      label: 'Downloads',
    })
  }

  return stats
}
