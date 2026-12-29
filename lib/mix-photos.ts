import { createHash } from 'node:crypto'

type MixablePhoto = { filename: string; location: string | null }

function getShuffleKey(filename: string) {
  return createHash('sha1').update(filename).digest('hex')
}

export function mixPhotos<T extends MixablePhoto>(photos: T[]) {
  const remaining = photos
    .map((photo) => ({ photo, key: getShuffleKey(photo.filename) }))
    .sort((a, b) => a.key.localeCompare(b.key))
    .map(({ photo }) => photo)
  const columnLength = Math.ceil(photos.length / 2)
  const mixed: T[] = []

  while (remaining.length > 0) {
    const index = mixed.length
    const beside = index - columnLength
    const nearby = [
      { photo: mixed[index - 1], penalty: 4 },
      { photo: mixed[index - 2], penalty: 1 },
      ...[beside - 1, beside, beside + 1]
        .filter((position) => position >= 0 && position < columnLength)
        .map((position) => ({ photo: mixed[position], penalty: 1 })),
    ]
    const penalties = remaining.map(({ location }) =>
      nearby.reduce(
        (total, { photo, penalty }) =>
          location && photo?.location === location ? total + penalty : total,
        0,
      ),
    )
    const next = penalties.indexOf(Math.min(...penalties))
    mixed.push(...remaining.splice(next, 1))
  }

  return mixed
}
