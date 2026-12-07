export interface FriendProfile {
  id: 'strawberry' | 'lavender'
  name: string
  fallbackName: string
  nickname: string
  description: string
  themeColor: string
  characterAsset: string
  portraitAsset: string
  portraitPlaceholder: string
  dialogue: string[]
  letter: string[]
}

export interface MemoryPhoto {
  id: string
  src: string
  caption?: string
  date?: string
  category?: string
  visible: boolean
  placeholder: boolean
  recipient?: FriendProfile['id']
  order?: number
  aspectRatio?: string
}

export type SceneId = 'opening' | 'celebration' | 'cozy' | 'memories' | 'letters' | 'finale'
export type SoundCue = 'spark' | 'pop' | 'jump' | 'dance' | 'shutter' | 'clap' | 'sip' | 'bite' | 'sleepy' | 'meow' | 'paper' | 'fireworks'

export interface SceneProps {
  active: boolean
  reducedMotion: boolean
  effectsEnabled: boolean
  volume: number
  goTo: (scene: SceneId) => void
  playSound: (cue: SoundCue) => void
}

export interface AssetEntry {
  id: string
  path: string
  type: 'portrait' | 'memory' | 'finale' | 'character' | 'mascot' | 'illustration' | 'sticker' | 'background' | 'audio'
  scene: SceneId
  ratio: string
  dimensions: string
  placeholder: boolean
  instructions: string
}
