import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { basename, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs, promisify } from 'node:util'
import { format } from 'prettier'
import sharp from 'sharp'
import { readPhotoMetadata } from './photo-metadata.mjs'

const run = promisify(execFile)
const photosDirectory = fileURLToPath(
  new URL('../public/drone', import.meta.url),
)
const locationsFile = fileURLToPath(
  new URL('../lib/photo-locations.json', import.meta.url),
)
const supported = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif']
const usage =
  'Usage: pnpm add-photos <photos...> --location "Kyoto, Japan" [--date 2026-05-03]'

function readArguments() {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2).filter((argument) => argument !== '--'),
    allowPositionals: true,
    options: { location: { type: 'string' }, date: { type: 'string' } },
  })
  const location = values.location?.trim()

  if (positionals.length === 0 || !location) throw new Error(usage)

  if (values.date) {
    const parsed = new Date(`${values.date}T00:00:00Z`)
    const isRealDate =
      !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().slice(0, 10) === values.date
    if (!isRealDate) throw new Error('--date must look like 2026-05-03')
  }

  return { files: positionals, location, date: values.date }
}

function getFilename(file, dateTaken) {
  const name = basename(file, extname(file))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${dateTaken}-${name || 'photo'}.jpg`
}

async function preparePhoto(file, date, temporaryDirectory, index) {
  const extension = extname(file).toLowerCase()
  if (!existsSync(file)) throw new Error('file not found')
  if (!supported.includes(extension)) throw new Error('not a supported photo')

  let source = file
  if (extension === '.heic' || extension === '.heif') {
    source = join(temporaryDirectory, `${index}.jpg`)
    await run('sips', [
      ...['-s', 'format', 'jpeg', '-s', 'formatOptions', '100'],
      ...[file, '--out', source],
    ])
  }

  const dateTaken = date ?? (await readPhotoMetadata(source)).dateTaken
  if (!dateTaken) throw new Error('no date in the photo, add --date 2026-05-03')

  const exifDate = `${dateTaken.replaceAll('-', ':')} 00:00:00`
  const output = await sharp(source)
    .rotate()
    .resize(2400, 2400, { fit: 'inside', withoutEnlargement: true })
    .flatten({ background: '#fff' })
    .jpeg({ quality: 85, mozjpeg: true })
    .withExif({ IFD2: { DateTimeOriginal: exifDate } })
    .toBuffer()

  const saved = await readPhotoMetadata(output)
  if (saved.hasGps || saved.dateTaken !== dateTaken) {
    throw new Error('metadata was not cleaned correctly')
  }

  return { filename: getFilename(file, dateTaken), output }
}

async function saveLocations(location, filenames) {
  const locations = JSON.parse(await readFile(locationsFile, 'utf8'))
  const existing =
    Object.keys(locations).find(
      (name) => name.toLowerCase() === location.toLowerCase(),
    ) ?? location
  locations[existing] = [
    ...new Set([...(locations[existing] ?? []), ...filenames]),
  ]
  await writeFile(
    locationsFile,
    await format(JSON.stringify(locations), { parser: 'json' }),
  )

  return existing
}

async function main() {
  const { files, location, date } = readArguments()
  const temporaryDirectory = await mkdtemp(join(tmpdir(), 'add-photos-'))

  try {
    const photos = []
    const problems = []

    for (const [index, file] of files.entries()) {
      try {
        const photo = await preparePhoto(file, date, temporaryDirectory, index)
        if (
          existsSync(join(photosDirectory, photo.filename)) ||
          photos.some(({ filename }) => filename === photo.filename)
        ) {
          throw new Error(`${photo.filename} already exists`)
        }
        photos.push(photo)
      } catch (error) {
        problems.push(`  ${file}: ${error.message}`)
      }
    }

    if (problems.length > 0) {
      throw new Error(`Nothing was added.\n${problems.join('\n')}`)
    }

    for (const { filename, output } of photos) {
      await writeFile(join(photosDirectory, filename), output, { flag: 'wx' })
      console.log(`Added ${filename} (${Math.round(output.length / 1024)} KB)`)
    }
    const savedLocation = await saveLocations(
      location,
      photos.map(({ filename }) => filename),
    )
    console.log(`Location: ${savedLocation}`)
  } finally {
    await rm(temporaryDirectory, { recursive: true, force: true })
  }
}

try {
  await main()
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
