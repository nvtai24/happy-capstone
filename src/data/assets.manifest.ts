import type { AssetEntry, MemoryPhoto, SoundCue } from './types'

const previewCaptions = [
  'Một góc quán nhỏ', 'Chiếc máy ảnh bỏ túi', 'Bóng bay trên đồi',
  'Cuốn sổ bên cửa sổ', 'Một buổi dã ngoại', 'Nhặt nhạnh những điều dễ thương',
  'Có bánh ngọt nè', 'Chụp một tấm nhé', 'Một chậu hoa bé xíu', 'Cuộn phim màu',
]
const previewCategories = ['Những khoảnh khắc của hai cậu', 'Những ngày tháng sinh viên', 'Những lần đi chơi']

export const initialMemories: MemoryPhoto[] = Array.from({ length: 30 }, (_, index) => {
  const id = 'memory-' + String(index + 1).padStart(2, '0')
  return {
    id,
    src: '/assets/photos/memories/' + id + '.svg',
    caption: previewCaptions[index % previewCaptions.length],
    date: '',
    category: previewCategories[Math.floor(index / 10)],
    visible: true,
    placeholder: true,
    order: index + 1,
    aspectRatio: '4 / 3',
  }
})

export const effectPaths: Record<SoundCue, string> = {
  spark: '/assets/audio/effects/spark.mp3',
  pop: '/assets/audio/effects/pop.mp3',
  jump: '/assets/audio/effects/jump.mp3',
  dance: '/assets/audio/effects/dance.mp3',
  shutter: '/assets/audio/effects/shutter.mp3',
  clap: '/assets/audio/effects/clap.mp3',
  sip: '/assets/audio/effects/sip.mp3',
  bite: '/assets/audio/effects/bite.mp3',
  sleepy: '/assets/audio/effects/sleepy.mp3',
  meow: '/assets/audio/effects/meow.mp3',
  paper: '/assets/audio/effects/paper.mp3',
  fireworks: '/assets/audio/effects/fireworks.mp3',
}

const effectScenes: Record<SoundCue, AssetEntry['scene']> = {
  spark: 'opening', pop: 'opening', jump: 'celebration', dance: 'celebration',
  shutter: 'celebration', clap: 'celebration', sip: 'cozy', bite: 'cozy',
  sleepy: 'cozy', meow: 'cozy', paper: 'letters', fireworks: 'finale',
}

export const curtainSoundPath = '/assets/audio/effects/curtain.wav'
export const openingSoundPath = '/assets/audio/effects/opening.wav'

export const assets: AssetEntry[] = [
  {
    id: 'little-stars-music-box', path: '/assets/audio/little-stars-music-box.mp3', type: 'audio', scene: 'opening',
    ratio: '—', dimensions: 'Khoảng 13 giây · mono', placeholder: true,
    instructions: 'Đoạn nhạc hộp demo tự tạo. Có thể thay đường dẫn audio.music bằng nhạc của bạn.',
  },
  {
    id: 'effect-curtain', path: curtainSoundPath, type: 'audio', scene: 'opening',
    ratio: '—', dimensions: 'WAV mono, dưới 1 giây', placeholder: false,
    instructions: 'Tiếng chuông ngân khi rèm mở. Có thể đổi bằng đường dẫn audio.curtain.',
  },
  {
    id: 'effect-opening', path: openingSoundPath, type: 'audio', scene: 'opening',
    ratio: '—', dimensions: 'WAV mono, khoảng 2 giây', placeholder: false,
    instructions: 'Âm thanh đồng bộ với hoạt ảnh toàn màn hình. Thay đường dẫn audio.opening để đổi bản phối.',
  },
  ...Object.entries(effectPaths).map(([cue, path]): AssetEntry => ({
    id: 'effect-' + cue, path, type: 'audio', scene: effectScenes[cue as SoundCue],
    ratio: '—', dimensions: 'MP3 mono, dưới 1 giây', placeholder: false,
    instructions: 'Hiệu ứng tự tạo. Có thể ghi đè đường dẫn tương ứng trong audio.effects.',
  })),
  ...initialMemories.map(({ id, src }): AssetEntry => ({
    id, path: src, type: 'memory', scene: 'memories', ratio: '4:3',
    dimensions: '1200 × 900 px', placeholder: true,
    instructions: 'Đặt ảnh thật trong public/assets/photos/memories/, sửa src đúng đuôi ảnh, điền caption, đặt placeholder: false và visible: true.',
  })),
  ...[1, 2].map((number): AssetEntry => ({
    id: 'portrait-0' + number, path: '/assets/photos/portraits/friend-0' + number + '.svg',
    type: 'portrait', scene: 'celebration', ratio: '4:5', dimensions: '800 × 1000 px', placeholder: true,
    instructions: 'Đặt ảnh thật trong public/assets/photos/portraits/ và cập nhật portraitAsset của bạn tương ứng.',
  })),
  {
    id: 'final-group', path: '/assets/photos/finale/group-photo.svg', type: 'finale',
    scene: 'finale', ratio: '4:3', dimensions: '1200 × 900 px', placeholder: true,
    instructions: 'Đặt ảnh nhóm trong public/assets/photos/finale/ và cập nhật đường dẫn ảnh nhóm trong cấu hình.',
  },
  ...[1, 2].map((number): AssetEntry => ({
    id: 'friend-0' + number, path: '/assets/characters/friend-0' + number + '.svg',
    type: 'character', scene: 'celebration', ratio: '240:285', dimensions: '240 × 285 đơn vị SVG',
    placeholder: false, instructions: 'Giữ nét viền nâu, màu và tỷ lệ nhận diện khi thay hình nhân vật.',
  })),
  ...([
    ['mochi-cat', 'cozy'],
    ['bubu-bunny', 'letters'],
    ['pipi-star', 'opening'],
    ['momo-bear', 'celebration'],
  ] as const).map(([id, scene]): AssetEntry => ({
    id, scene, path: '/assets/mascots/' + id + '.svg', type: 'mascot',
    ratio: '160:145', dimensions: '160 × 145 đơn vị SVG', placeholder: false,
    instructions: 'Đồng bộ biểu cảm và màu với thiết kế gốc khi thay minh hoạ.',
  })),
  {
    id: 'site-star', path: '/favicon.svg', type: 'sticker', scene: 'opening', ratio: '1:1', dimensions: '56 × 56 đơn vị SVG',
    placeholder: false, instructions: 'Giữ hình vuông và kiểm tra nhận diện ở kích cỡ favicon.',
  },
  {
    id: 'letter-garden', path: '/assets/illustrations/letters/letter-garden.svg', type: 'background', scene: 'letters', ratio: '140:51', dimensions: '1400 × 510 đơn vị SVG',
    placeholder: false, instructions: 'Giữ khoảng trống giữa vườn cho hai phong thư và minh hoạ nhân vật.',
  },
  {
    id: 'flower-hill', path: '/assets/illustrations/finale/flower-hill.svg', type: 'background', scene: 'finale', ratio: '140:47', dimensions: '1400 × 470 đơn vị SVG',
    placeholder: false, instructions: 'Giữ phần đồi ở chân hình để chuyển tiếp với bầu trời và nhân vật.',
  },
  {
    id: 'postcard-bouquet', path: '/assets/illustrations/finale/bouquet.svg', type: 'illustration', scene: 'finale', ratio: '40:31', dimensions: '200 × 155 đơn vị SVG',
    placeholder: false, instructions: 'Giữ nền trong suốt cho bố cục tấm thiệp PNG.',
  },
]
