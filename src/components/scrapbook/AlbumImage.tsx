import { useState } from 'react'
import type { ImgHTMLAttributes } from 'react'

interface AlbumImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  fallback: string
}

export function AlbumImage({ src, fallback, ...props }: AlbumImageProps) {
  const [failedSource, setFailedSource] = useState<string>()
  return (
    <img
      {...props}
      src={failedSource === src || !src ? fallback : src}
      decoding="async"
      onError={() => setFailedSource(src)}
    />
  )
}
