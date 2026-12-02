import { useEffect, useId, useRef, useState } from 'react'
import { AudioLines, Music2, Volume2, VolumeX } from 'lucide-react'

interface AudioControlsProps {
  music?: { on: boolean; toggle: () => void }
  effects?: { on: boolean; toggle: () => void }
  volume: number
  onVolumeChange: (value: number) => void
}

export function AudioControls({ music, effects, volume, onVolumeChange }: AudioControlsProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const volumeId = useId()
  const on = music?.on || effects?.on
  const audible = on && volume > 0
  const TriggerIcon = audible ? Volume2 : on ? VolumeX : Music2

  useEffect(() => {
    if (!open) return
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  return (
    <div
      className="header-audio"
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        event.stopPropagation()
        setOpen(false)
        trigger.current?.focus()
      }}
    >
      <button
        className="round-control audio-trigger"
        type="button"
        ref={trigger}
        aria-label="Âm thanh"
        aria-controls={panelId}
        aria-expanded={open}
        data-playing={audible}
        onClick={() => setOpen((value) => !value)}
      >
        <TriggerIcon aria-hidden="true" size={18}/>
      </button>
      <div id={panelId} className="audio-panel" hidden={!open}>
        {music && (
          <button className="audio-option" type="button" role="switch" aria-checked={music.on} onClick={music.toggle}>
            <Music2 aria-hidden="true" size={17}/>
            <span>Nhạc nền</span>
            <span className="audio-switch" aria-hidden="true"/>
          </button>
        )}
        {effects && (
          <button className="audio-option" type="button" role="switch" aria-checked={effects.on} onClick={effects.toggle}>
            <AudioLines aria-hidden="true" size={17}/>
            <span>Hiệu ứng</span>
            <span className="audio-switch" aria-hidden="true"/>
          </button>
        )}
        <div className="audio-level">
          <div className="audio-level-heading">
            <label htmlFor={volumeId}>Âm lượng</label>
            <span aria-hidden="true">{volume}%</span>
          </div>
          <div className="audio-slider">
            <VolumeX aria-hidden="true" size={15}/>
            <input
              id={volumeId}
              type="range"
              min="0"
              max="100"
              value={volume}
              aria-valuetext={`${volume}%`}
              onChange={(event) => onVolumeChange(event.currentTarget.valueAsNumber)}
            />
            <Volume2 aria-hidden="true" size={15}/>
          </div>
        </div>
      </div>
    </div>
  )
}
