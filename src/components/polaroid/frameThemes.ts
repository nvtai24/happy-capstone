import type { StickerTheme } from './stickers'

export type FrameTheme = {
  label: string
  paper: readonly [string, string, string]
  edge: string
  outerRadius: number
  photoRadius: number
  stickers?: StickerTheme
}

export const frameThemes: readonly [FrameTheme, ...FrameTheme[]] = [
  {
    label: 'Cầu vồng',
    paper: ['#ffd0e8', '#ffe4bf', '#dfd0fa'],
    edge: '#b7719c',
    outerRadius: 16,
    photoRadius: 21,
  },
  {
    label: 'Vườn dâu',
    paper: ['#ffd7e5', '#fff2e2', '#ffbecf'],
    edge: '#ca7693',
    outerRadius: 74,
    photoRadius: 92,
    stickers: { hero: 'berry', shapes: ['berry', 'heart', 'flower'], colors: ['#f4739d', '#e94b76', '#86c99f', '#ffd484'] },
  },
  {
    label: 'Mây kẹo',
    paper: ['#d8f2ff', '#eef1ff', '#fbd6ee'],
    edge: '#8ba9d1',
    outerRadius: 91,
    photoRadius: 124,
    stickers: { hero: 'cloud', shapes: ['cloud', 'star', 'heart'], colors: ['#a7dafa', '#ef91c7', '#b4a3ee', '#fff2a0'] },
  },
  {
    label: 'Đêm sao',
    paper: ['#e8e3ff', '#e0ddfb', '#aba9ed'],
    edge: '#867dce',
    outerRadius: 48,
    photoRadius: 72,
    stickers: { hero: 'moon', shapes: ['moon', 'star', 'sparkle'], colors: ['#ffdd79', '#a98deb', '#ffd0f0', '#91cbef'] },
  },
  {
    label: 'Vườn hoa',
    paper: ['#ddf4dc', '#fff4d4', '#c2e9db'],
    edge: '#7baa94',
    outerRadius: 62,
    photoRadius: 98,
    stickers: { hero: 'flower', shapes: ['flower', 'leaf', 'heart'], colors: ['#f796b5', '#72bb94', '#ffca69', '#bd9ce8'] },
  },
]
