import { useEffect, useRef, useState } from 'react'
import type { CharacterAction } from '../components/characters/Character'

export function useCartoonActions(active: boolean, reducedMotion: boolean) {
  const [actions, setActions] = useState<[CharacterAction, CharacterAction]>(['idle', 'idle'])
  const [moment, setMoment] = useState(0)
  const timers = useRef<number[]>([])
  function clear() {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }
  function later(ms: number, action: () => void) {
    timers.current.push(window.setTimeout(action, ms))
  }
  function pose(first: CharacterAction, second: CharacterAction = first) {
    setActions([first, second])
    setMoment((value) => value + 1)
  }
  function play(first: CharacterAction, second = first, ms = 1250) {
    clear()
    pose(first, second)
    later(reducedMotion ? 450 : ms, () => pose('idle'))
  }
  useEffect(() => {
    if (!active) clear()
    return clear
  }, [active])
  return { actions, moment, pose, clear, later, play }
}
