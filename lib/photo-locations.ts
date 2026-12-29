const photosByLocation: Record<string, string[]> = {
  'Bora Bora': [
    '0009',
    '0010',
    '0011',
    '0014',
    '0019',
    '0021',
    '0023',
    '0027',
    '0032',
    '0036',
    '0040',
    '0044',
    '0046',
  ],
  Anguilla: [
    '0048',
    '0049',
    '0051',
    '0052',
    '0055',
    '0057',
    '0058',
    '0060',
    '0061',
    '0072',
    '0075',
  ],
  'Palos Verdes, CA': ['0078', '0080', '0081', '0082', '0087'],
  'Boulder, CO': ['0088', '0089', '0090', '0091', '0092', '0100', '0102'],
  'Eleuthera, Bahamas': [
    '0107',
    '0108',
    '0110',
    '0111',
    '0112',
    '0114',
    '0116',
    '0117',
    '0120',
    '0123',
    '0125',
    '0127',
    '0128',
  ],
  'Vatnajökull, Iceland': [
    '0129',
    '0130',
    '0132',
    '0134',
    '0135',
    '0138',
    '0139',
    '0140',
    '0141',
    '0142',
    '0143',
  ],
  'Vík, Iceland': ['0148', '0151'],
  'South Iceland': ['0153', '0155', '0157'],
}

const locationByPhoto = new Map<string, string>(
  Object.entries(photosByLocation).flatMap(([location, photos]) =>
    photos.map((photo) => [`DJI_${photo}.JPG`, location] as const),
  ),
)

export function getPhotoLocation(filename: string) {
  return locationByPhoto.get(filename) ?? null
}
