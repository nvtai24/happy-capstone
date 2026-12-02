import { useEffect, useRef, useState } from 'react'
import type { SoundCue } from '../data/types'

interface EffectPlayer {
  context: AudioContext
  volume: GainNode
  sounds: Map<string, Promise<AudioBuffer>>
  source?: AudioBufferSourceNode
}

export function useSoundEffects(paths: Partial<Record<SoundCue, string>>, volume: number, onError: () => void) {
  const [on, setOn] = useState(false)
  const enabled = useRef(false)
  const player = useRef<EffectPlayer | null>(null)
  const request = useRef(0)

  useEffect(() => {
    if (player.current) player.current.volume.gain.value = volume / 100 * .65
  }, [volume])

  useEffect(() => () => {
    const current = player.current
    enabled.current = false
    request.current += 1
    player.current = null
    void current?.context.close().catch(() => {})
  }, [])

  function toggle() {
    if (enabled.current) {
      enabled.current = false
      request.current += 1
      player.current?.source?.stop()
      setOn(false)
      return
    }
    try {
      if (!player.current) {
        const context = new AudioContext()
        const gain = context.createGain()
        gain.gain.value = volume / 100 * .65
        gain.connect(context.destination)
        player.current = { context, volume: gain, sounds: new Map() }
      }
      enabled.current = true
      setOn(true)
      const id = request.current
      void player.current.context.resume().catch(() => {
        if (!enabled.current || request.current !== id) return
        enabled.current = false
        setOn(false)
        onError()
      })
    } catch {
      onError()
    }
  }

  async function play(cue: SoundCue) {
    const current = player.current
    const path = paths[cue]
    if (!enabled.current || !current || !path) return
    const id = ++request.current
    const { context, sounds } = current
    try {
      let sound = sounds.get(path)
      if (!sound) {
        sound = fetch(path).then((response) => {
          if (!response.ok) throw new Error('Sound unavailable')
          return response.arrayBuffer()
        }).then((bytes) => context.decodeAudioData(bytes))
        sounds.set(path, sound)
      }
      const buffer = await sound
      if (context.state === 'suspended' && enabled.current && id === request.current) await context.resume()
      if (!enabled.current || id !== request.current) return
      current.source?.stop()
      const source = context.createBufferSource()
      source.buffer = buffer
      source.connect(current.volume)
      source.onended = () => {
        source.disconnect()
        if (current.source === source) current.source = undefined
      }
      current.source = source
      source.start()
    } catch {
      sounds.delete(path)
      if (enabled.current && id === request.current) onError()
    }
  }

  return { on, toggle, play }
}
