import { celebration, displayName } from '../../data/celebration.config'

const width = 1600
const height = 1080

function loadArtwork(source: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    if (!source) {
      resolve(null)
      return
    }

    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = source
  })
}

function drawCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight)
  const sourceWidth = w / scale
  const sourceHeight = h / scale

  ctx.drawImage(
    image,
    (image.naturalWidth - sourceWidth) / 2,
    (image.naturalHeight - sourceHeight) / 2,
    sourceWidth,
    sourceHeight,
    x, y, w, h,
  )
}

function drawContained(ctx: CanvasRenderingContext2D, image: HTMLImageElement | null, x: number, y: number, w: number, h: number) {
  if (!image) return
  const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight)
  const scaledWidth = image.naturalWidth * scale
  const scaledHeight = image.naturalHeight * scale

  ctx.drawImage(image, x + (w - scaledWidth) / 2, y + h - scaledHeight, scaledWidth, scaledHeight)
}

function star(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(x, y - size)
  ctx.quadraticCurveTo(x + size * .13, y - size * .2, x + size, y)
  ctx.quadraticCurveTo(x + size * .2, y + size * .13, x, y + size)
  ctx.quadraticCurveTo(x - size * .13, y + size * .2, x - size, y)
  ctx.quadraticCurveTo(x - size * .2, y - size * .13, x, y - size)
  ctx.fill()
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = []
  let line = ''

  for (const word of text.trim().split(/\s+/)) {
    const candidate = line ? line + ' ' + word : word
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  }

  if (line) lines.push(line)
  return lines
}

function drawCopy(ctx: CanvasRenderingContext2D) {
  const [first, second] = celebration.friends
  const names = displayName(first) + '  &  ' + displayName(second)
  const headline = celebration.postcardHeadline || 'Hai cô gái nhỏ, một cột mốc thật lớn!'
  const body = '"Nunito Variable", "Segoe UI", sans-serif'
  const handwritten = '"Patrick Hand", "Segoe UI", sans-serif'

  ctx.fillStyle = '#8e405d'
  ctx.font = '800 19px ' + body
  ctx.fillText(celebration.title, 128, 190, 610)
  ctx.strokeStyle = '#d39a9a'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(128, 215)
  ctx.lineTo(244, 215)
  ctx.stroke()

  let headlineSize = 79
  ctx.font = '900 ' + headlineSize + 'px ' + body
  let headlineLines = wrapText(ctx, headline, 625)
  while (headlineLines.length > 4 && headlineSize > 30) {
    headlineSize -= 3
    ctx.font = '900 ' + headlineSize + 'px ' + body
    headlineLines = wrapText(ctx, headline, 625)
  }

  ctx.fillStyle = '#68423e'
  const lineHeight = headlineSize * 1.08
  const startY = 315
  headlineLines.slice(0, 4).forEach((line, index) => {
    const lastVisibleLine = index === 3 && headlineLines.length > 4
    ctx.fillText(lastVisibleLine ? line + '…' : line, 124, startY + index * lineHeight, 625)
  })

  const headlineBottom = startY + (Math.min(headlineLines.length, 4) - 1) * lineHeight
  ctx.fillStyle = '#8e405d'
  ctx.font = '400 44px ' + handwritten
  ctx.fillText(names, 127, headlineBottom + 85, 610)

  ctx.fillStyle = '#604c48'
  ctx.font = '700 25px ' + body
  ctx.fillText('Chúc mừng hai cậu đã bảo vệ đồ án thành công!', 130, headlineBottom + 141, 600)
  if (celebration.celebrationDate) {
    ctx.font = '650 23px ' + body
    ctx.fillText(celebration.celebrationDate, 130, headlineBottom + 183, 600)
  }

  if (celebration.senderSignature) {
    ctx.fillStyle = '#8e405d'
    ctx.font = '400 40px ' + handwritten
    ctx.fillText(celebration.senderSignature, 130, 869, 610)
  }

  ctx.fillStyle = '#6d5550'
  ctx.font = '700 19px ' + body
  ctx.fillText(celebration.postcardFooter, 130, 939, 615)
}

function drawScenery(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#fff8e9'
  ctx.fillRect(0, 0, width, height)
  ctx.strokeStyle = '#b77f75'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(42, 42, width - 84, height - 84, 45)
  ctx.stroke()
  ctx.strokeStyle = '#d6a798'
  ctx.lineWidth = 2
  ctx.setLineDash([5, 8])
  ctx.beginPath()
  ctx.roundRect(60, 60, width - 120, height - 120, 32)
  ctx.stroke()
  ctx.setLineDash([])

  ctx.fillStyle = '#f1dfec'
  ctx.beginPath()
  ctx.ellipse(1138, 536, 348, 386, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#f8ebd7'
  ctx.beginPath()
  ctx.ellipse(1193, 446, 233, 267, Math.PI * .14, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#d6dfbd'
  ctx.beginPath()
  ctx.moveTo(810, 664)
  ctx.quadraticCurveTo(1080, 558, 1456, 665)
  ctx.bezierCurveTo(1410, 912, 988, 1008, 810, 664)
  ctx.fill()

  star(ctx, 865, 351, 25, '#e4b775')
  star(ctx, 1380, 272, 31, '#e7b87c')
  star(ctx, 1455, 430, 16, '#c587a2')
  star(ctx, 1042, 245, 16, '#c587a2')
  star(ctx, 1265, 204, 13, '#e4b775')
  star(ctx, 778, 792, 18, '#dfaf77')
  star(ctx, 95, 109, 16, '#d795a2')
  star(ctx, 1506, 969, 16, '#d795a2')

  ctx.strokeStyle = '#a2ae89'
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  for (const [x, y] of [[924, 769], [1300, 761], [810, 699], [1398, 730], [1108, 869]]) {
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x, y - 12, x - 7, y - 15)
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + 5, y - 14, x + 12, y - 15)
    ctx.stroke()
  }
}

export async function downloadPostcard() {
  const [first, second] = celebration.friends
  const [firstArtwork, secondArtwork, bouquet, photo] = await Promise.all([
    loadArtwork(first.characterAsset).then((artwork) => artwork || loadArtwork('/assets/characters/friend-01.svg')),
    loadArtwork(second.characterAsset).then((artwork) => artwork || loadArtwork('/assets/characters/friend-02.svg')),
    loadArtwork('/assets/illustrations/finale/bouquet.svg'),
    loadArtwork(celebration.finalGroupPhoto),
    document.fonts?.load('900 79px "Nunito Variable"', 'Hai cô gái nhỏ, một cột mốc thật lớn!').catch(() => []),
    document.fonts?.load('400 44px "Patrick Hand"', 'Chúc mừng hai cậu luôn tỏa sáng!').catch(() => []),
  ])

  if (!firstArtwork || !secondArtwork) throw new Error('Postcard artwork unavailable')

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')

  drawScenery(ctx)
  const characterTop = photo ? 261 : 291
  const characterHeight = photo ? 424 : 484
  drawContained(ctx, firstArtwork, 847, characterTop, 310, characterHeight)
  drawContained(ctx, secondArtwork, 1127, characterTop, 310, characterHeight)
  drawContained(ctx, bouquet, 776, 650, 166, 155)
  drawContained(ctx, bouquet, 1332, 650, 167, 155)

  if (photo) {
    ctx.save()
    ctx.translate(1142, 781)
    ctx.rotate(-.05)
    ctx.shadowColor = '#5a47494a'
    ctx.shadowBlur = 18
    ctx.shadowOffsetY = 9
    ctx.fillStyle = '#fffaf2'
    ctx.fillRect(-155, -103, 310, 226)
    ctx.shadowColor = 'transparent'
    drawCover(ctx, photo, -143, -91, 286, 185)
    ctx.fillStyle = '#f1c2cbcc'
    ctx.fillRect(-46, -115, 92, 23)
    ctx.restore()
  } else {
    drawContained(ctx, bouquet, 1026, 736, 242, 170)
  }

  drawCopy(ctx)

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('PNG export unavailable')

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'hai-ngoi-sao-nho-toa-sang.png'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
}
