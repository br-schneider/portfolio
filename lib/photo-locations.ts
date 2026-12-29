import photosByLocation from './photo-locations.json'

const locationByPhoto = new Map(
  Object.entries(photosByLocation).flatMap(([location, filenames]) =>
    filenames.map((filename): [string, string] => [filename, location]),
  ),
)

export function getPhotoLocation(filename: string) {
  return locationByPhoto.get(filename) ?? null
}
