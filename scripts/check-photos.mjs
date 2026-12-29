import glob from 'fast-glob'
import { fileURLToPath } from 'node:url'
import { readPhotoMetadata } from './photo-metadata.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const images = await glob(
  '{public,images,app}/**/*.{jpg,jpeg,png,webp,avif,heic,tif,tiff}',
  { cwd: root, absolute: true, caseSensitiveMatch: false },
)

const problems = []
for (const image of images) {
  const name = image.slice(root.length)
  try {
    const { hasGps } = await readPhotoMetadata(image)
    if (hasGps) problems.push(`${name}: contains GPS data`)
  } catch (error) {
    problems.push(`${name}: could not be checked (${error.message})`)
  }
}

if (problems.length > 0) {
  console.error(
    `Remove GPS data before publishing:\n${problems.map((problem) => `  ${problem}`).join('\n')}\n\nFor the photos page, move the file out of public/drone and run pnpm add-photos on it.`,
  )
  process.exit(1)
}

console.log(`No GPS data in ${images.length} images.`)
