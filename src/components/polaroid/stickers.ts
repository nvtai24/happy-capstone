const shapes = {
  star: new Path2D('M0-24 7-8 24-7 11 4 14 22 0 13-14 22-11 4-24-7-7-8Z'),
  heart: new Path2D('M0 20C-4 17-23 4-23-7-23-20-8-23 0-12 8-23 23-20 23-7 23 4 4 17 0 20Z'),
  flower: new Path2D('M0-13C-14-33-30-10-15-3-36 6-18 27-6 13-2 34 25 26 15 9 36 7 28-19 12-13 12-31-4-32 0-13Z'),
  berry: new Path2D('M0-15C-16-25-25-12-20 1-16 10-5 23 0 24 6 23 16 10 20 1 25-12 16-25 0-15Z'),
  cloud: new Path2D('M-14 14C-32 13-29-8-15-8-12-25 10-24 15-9 30-11 34 12 18 14Z'),
  moon: new Path2D('M11-23C-7-27-24-15-24 2-24 17-11 26 3 24 14 22 22 15 24 5 8 13-8 1 11-23Z'),
  sparkle: new Path2D('M0-25Q4-4 23 0 4 4 0 25-4 4-23 0-4-4 0-25Z'),
  leaf: new Path2D('M-21 16C-22-7-9-23 23-20 23 7 9 24-21 16Z'),
}

type Shape = keyof typeof shapes
type Sticker = [Shape, x: number, y: number, size: number, tilt: number, color: string]
export type StickerTheme = {
  hero: Shape
  shapes: readonly [Shape, ...Shape[]]
  colors: readonly [string, ...string[]]
}

const stickers: Sticker[] = [
  ['flower', 254, 57, 32, -.24, '#ff9bc6'], ['star', 322, 94, 22, .28, '#ffd15d'],
  ['heart', 324, 43, 26, -.30, '#ff8bb4'], ['star', 353, 112, 23, .14, '#ba9bee'],
  ['flower', 854, 108, 26, .33, '#93e5c4'], ['heart', 854, 53, 28, .24, '#ff9b89'],
  ['star', 902, 88, 22, -.23, '#faafcf'], ['star', 967, 53, 33, -.13, '#ffcb66'],
  ['heart', 38, 224, 29, -.28, '#ff91bc'], ['star', 59, 328, 22, .4, '#ffc45d'],
  ['flower', 36, 491, 28, -.25, '#b7a1ef'], ['heart', 50, 639, 23, .28, '#ffad98'],
  ['star', 37, 789, 27, -.22, '#7dddc1'], ['flower', 80, 1070, 33, .24, '#ff95b3'],
  ['star', 142, 1083, 21, -.22, '#c5abff'], ['heart', 30, 1097, 19, -.24, '#faaf9d'],
  ['flower', 1160, 231, 30, -.22, '#ffbb86'], ['heart', 1139, 353, 25, .22, '#f9aade'],
  ['star', 1166, 528, 26, -.27, '#bca0f0'], ['flower', 1146, 679, 25, -.4, '#89e1c2'],
  ['heart', 1165, 800, 29, .25, '#ff9fbb'], ['star', 1167, 1057, 24, .22, '#ffcb66'],
  ['heart', 1068, 1090, 24, .23, '#ff91bc'],
  ['flower', 255, 1040, 34, -.30, '#93e5c4'], ['star', 361, 1079, 26, .29, '#ffd15d'],
  ['heart', 469, 1034, 31, -.20, '#ffa3ba'], ['star', 600, 1061, 41, .18, '#ba9bee'],
  ['flower', 730, 1034, 33, .25, '#ffbb86'], ['heart', 839, 1079, 26, .29, '#ff91bc'],
  ['star', 949, 1040, 31, -.25, '#7dddc1'],
]

const sprinkles = [
  [215, 39, -25], [357, 58, 60], [287, 91, 20], [886, 38, -32], [923, 113, 38], [927, 32, 24],
  [25, 158, 48], [38, 276, -45], [27, 410, 32], [45, 563, -26], [27, 720, 25], [26, 862, 42],
  [1174, 158, -29], [1167, 293, 23], [1159, 434, -23], [1169, 606, 22], [1158, 747, -33], [1170, 866, 43],
  [184, 1070, 31], [301, 1081, -28], [524, 1088, 24], [668, 1083, -19], [891, 1031, 29], [1043, 1110, -33], [1131, 1104, 30],
]

function paintSticker(ctx: CanvasRenderingContext2D, [shape, x, y, size, tilt, color]: Sticker) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(tilt)
  ctx.scale(size / 48, size / 48)
  ctx.lineJoin = 'round'
  ctx.lineWidth = 10
  ctx.strokeStyle = '#fffdf8'
  ctx.shadowColor = '#84477955'
  ctx.shadowOffsetY = 2
  ctx.shadowBlur = 4
  ctx.stroke(shapes[shape])
  ctx.shadowColor = 'transparent'
  ctx.fillStyle = color
  ctx.fill(shapes[shape])
  if (shape === 'flower' || shape === 'berry' || shape === 'cloud') {
    ctx.fillStyle = '#fff2a2'
    ctx.beginPath()
    if (shape === 'flower') ctx.arc(0, 0, 7, 0, Math.PI * 2)
    if (shape === 'berry') {
      for (const [sx, sy] of [[-9, -1], [9, -1], [0, 9]]) {
        ctx.moveTo(sx + 1.5, sy)
        ctx.ellipse(sx, sy, 1.5, 2.5, 0, 0, Math.PI * 2)
      }
    }
    if (shape === 'cloud') {
      ctx.fillStyle = '#5c6683'
      ctx.arc(-6, 2, 1.7, 0, Math.PI * 2)
      ctx.moveTo(7.7, 2)
      ctx.arc(6, 2, 1.7, 0, Math.PI * 2)
    }
    ctx.fill()
  }
  if (shape === 'berry') {
    ctx.fillStyle = '#65b688'
    ctx.fill(new Path2D('M0-20-11-24-8-15 0-12 7-15 12-24Z'))
  }
  ctx.restore()
}

export function paintStickers(ctx: CanvasRenderingContext2D, theme?: StickerTheme) {
  const confetti = theme?.colors ?? ['#d77bab', '#a683d9', '#e99c50', '#61bdac']
  sprinkles.forEach(([x, y, angle], i) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle * Math.PI / 180)
    ctx.fillStyle = confetti[i % confetti.length]
    ctx.beginPath()
    ctx.roundRect(-3, -7, 6, 14, 3)
    ctx.fill()
    ctx.restore()
  })

  if (theme) {
    const { hero, shapes: variants, colors } = theme
    stickers.forEach(([, x, y, size, tilt], index) => {
      const centerpiece = x === 600
      paintSticker(ctx, [centerpiece ? hero : variants[index % variants.length], x, y, centerpiece ? 62 : size, tilt, colors[index % colors.length]])
    })
    paintSticker(ctx, [hero, 116, 146, 112, -.27, colors[0]])
    paintSticker(ctx, [variants[1] ?? hero, 195, 94, 46, .25, colors[1] ?? colors[0]])
    return
  }
  stickers.forEach(sticker => paintSticker(ctx, sticker))

  ctx.save()
  ctx.translate(128, 154)
  ctx.rotate(-.2)
  ctx.lineCap = 'round'
  const arcs = ['#fffdf8', '#f984b3', '#ffaf80', '#ffda6b', '#9be0be', '#b5a5f2']
  arcs.forEach((color, i) => {
    ctx.beginPath()
    ctx.arc(0, 0, i === 0 ? 63 : 74 - i * 11, Math.PI, 2 * Math.PI)
    ctx.strokeStyle = color
    ctx.lineWidth = i === 0 ? 23 : 12
    ctx.stroke()
  })
  ctx.fillStyle = '#fffdf8'
  for (const x of [-56, 56]) {
    ctx.beginPath()
    ctx.ellipse(x, 3, 25, 12, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(x - 5, -4, 13, 13, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}
