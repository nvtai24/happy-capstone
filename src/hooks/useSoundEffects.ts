import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import type { SoundCue } from '../data/types'

interface EffectPlayer {
  context: AudioContext
  volume: GainNode
  sounds: Map<string, Promise<AudioBuffer>>
  source?: AudioBufferSourceNode
}

export function useSoundEffects(
  paths: Partial<Record<SoundCue, string>>,
  enabled: boolean,
  volume: number,
  onError: () => void,
) {
  const settings = useRef({ enabled, volume })
  const player = useRef<EffectPlayer | null>(null)
  const request = useRef(0)
  const audible = enabled && volume > 0

  useLayoutEffect(() => {
    settings.current = { enabled, volume }
    const current = player.current
    if (!current) return
    current.volume.gain.value = volume / 100 * .65
    if (!audible) {
      request.current += 1
      current.source?.stop()
    }
  }, [audible, enabled, volume])

  useEffect(() => () => {
    const current = player.current
    request.current += 1
    player.current = null
    void current?.context.close().catch(() => {})
  }, [])

  const getPlayer = useCallback(() => {
    if (!player.current) {
      const context = new AudioContext()
      const gain = context.createGain()
      gain.gain.value = settings.current.volume / 100 * .65
      gain.connect(context.destination)
      player.current = { context, volume: gain, sounds: new Map() }
    }
    return player.current
  }, [])

  useEffect(() => {
    if (!audible || player.current?.context.state === 'running') return

    function stopListening() {
      window.removeEventListener('click', unlock, true)
      window.removeEventListener('keydown', unlock, true)
    }

    function unlock() {
      try {
        const { context } = getPlayer()
        if (context.state === 'running') stopListening()
        else void context.resume().then(stopListening).catch(() => {})
      } catch {
        stopListening()
      }
    }

    window.addEventListener('click', unlock, true)
    window.addEventListener('keydown', unlock, true)
    return stopListening
  }, [audible, getPlayer])

  async function play(cue: SoundCue) {
    const path = paths[cue]
    if (!settings.current.enabled || settings.current.volume === 0 || !path) return
    const id = ++request.current
    let current: EffectPlayer | undefined
    try {
      current = getPlayer()
      const { context, sounds } = current
      const ready = context.state === 'running' ? undefined : context.resume()
      let sound = sounds.get(path)
      if (!sound) {
        sound = fetch(path).then((response) => {
          if (!response.ok) throw new Error('Sound unavailable')
          return response.arrayBuffer()
        }).then((bytes) => context.decodeAudioData(bytes))
        sounds.set(path, sound)
      }
      const [buffer] = await Promise.all([sound, ready])
      if (id !== request.current) return
      current.source?.stop()
      const source = context.createBufferSource()
      source.buffer = buffer
      source.connect(current.volume)
      const playback = current
      source.onended = () => {
        source.disconnect()
        if (playback.source === source) playback.source = undefined
      }
      current.source = source
      source.start()
    } catch {
      current?.sounds.delete(path)
      if (id === request.current) onError()
    }
  }

  return { play }
}
