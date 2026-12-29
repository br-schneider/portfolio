const passMs = 2000
const framesPerSecond = 23

const freezes = [
  [
    { at: 520, lasts: 200 },
    { at: 1050, lasts: 616 },
  ],
  [
    { at: 380, lasts: 140 },
    { at: 700, lasts: 350 },
    { at: 1400, lasts: 240 },
  ],
]

const passes = freezes.length
const frozenMs = freezes.flat().reduce((total, { lasts }) => total + lasts, 0)
const movingFrames =
  (framesPerSecond * passMs * passes) / 1000 - freezes.flat().length
const frameMs = (passMs * passes - frozenMs) / movingFrames

const frames = freezes.flatMap((pass, passIndex) => {
  const starts: number[] = []
  let time = 0

  for (const { at, lasts } of [...pass, { at: passMs, lasts: 0 }]) {
    const count = Math.round((at - time) / frameMs)
    for (let index = 0; index < count; index++) {
      starts.push(time + (index * (at - time)) / count)
    }
    if (lasts > 0) starts.push(at)
    time = at + lasts
  }

  return starts.map((start) => ({
    start: passIndex * passMs + start,
    position: start / passMs,
  }))
})

function percent(time: number) {
  return `${((time / (passMs * passes)) * 100).toFixed(3)}%`
}

export const stutterEasing = `linear(${frames
  .map(({ start, position }, index) => {
    const end = frames[index + 1]?.start ?? passMs * passes
    return `${position.toFixed(4)} ${percent(start)} ${percent(end)}`
  })
  .join(', ')})`
