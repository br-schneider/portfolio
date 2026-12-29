import { glob } from 'fast-glob'
import { open } from 'node:fs/promises'
import { getPhotoLocation } from './photo-locations'

export interface Photo {
  title: string
  description: string
  source: string
  width: number
  height: number
}

export interface PhotoWithSlug extends Photo {
  slug: string
}

// async function importPhoto(photoFilename: string): Promise<PhotoWithSlug> {
//   const { photo } = (await import(`../images/drone/${photoFilename}`)) as {
//     default: React.ComponentType
//     photo: Photo
//   }

//   return {
//     slug: photoFilename.replace(/\.jpg$/, ''),
//     ...photo,
//   }
// }

async function getDateTaken(filename: string) {
  const file = await open(`./public/drone/${filename}`)

  try {
    const { buffer, bytesRead } = await file.read(
      Buffer.alloc(65536),
      0,
      65536,
      0,
    )
    const match = buffer
      .toString('latin1', 0, bytesRead)
      .match(/(20\d\d):(\d\d):(\d\d) \d\d:\d\d:\d\d/)

    return match ? `${match[1]}-${match[2]}-${match[3]}` : null
  } finally {
    await file.close()
  }
}

export async function getAllPhotos() {
  const photoFilenames = await glob('*', {
    cwd: './public/drone',
  })

  // const photos = await Promise.all(photoFilenames.map(importPhoto))

  const photos = await Promise.all(
    photoFilenames.map(async (filename) => ({
      filename,
      dateTaken: await getDateTaken(filename),
      location: getPhotoLocation(filename),
    })),
  )

  return photos.sort(
    (a, b) =>
      (a.dateTaken ?? '').localeCompare(b.dateTaken ?? '') ||
      a.filename.localeCompare(b.filename),
  )
}
