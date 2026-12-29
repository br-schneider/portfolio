import readExif from 'exif-reader'
import sharp from 'sharp'

export async function readPhotoMetadata(input) {
  const { exif, xmp } = await sharp(input).metadata()
  const tags = exif ? readExif(exif) : {}
  const date =
    tags.Photo?.DateTimeOriginal ??
    tags.Photo?.DateTimeDigitized ??
    tags.Image?.DateTime
  const isValidDate = date instanceof Date && !Number.isNaN(date.getTime())

  return {
    dateTaken: isValidDate ? date.toISOString().slice(0, 10) : null,
    hasGps:
      Boolean(tags.GPSInfo) || /gps|geotag/i.test(xmp?.toString('utf8') ?? ''),
  }
}
