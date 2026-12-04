import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import { images, type ImageKey } from '@/content/images'

const exists = (src: string) => {
  try {
    // Strip the leading slash. On Linux, path.join treats "/file" as absolute and drops `public`.
    return fs.existsSync(path.join(process.cwd(), 'public', src.replace(/^[/\\]+/, '')))
  } catch {
    return false
  }
}

/**
 * Image with clip-path reveal + parallax. If the file is not in /public yet,
 * renders a labelled placeholder (slot id matches IMAGINI-AI.md).
 */
export function ImgSlot({
  name,
  className = '',
  sizes = '(min-width: 1024px) 45vw, 100vw',
  priority = false,
  reveal = true,
}: {
  name: ImageKey
  className?: string
  sizes?: string
  priority?: boolean
  reveal?: boolean
}) {
  const img = images[name]
  const ready = exists(img.src)

  return (
    <figure className={`img-slot ${className}`} style={{ aspectRatio: img.ratio }} {...(reveal ? { 'data-reveal-image': '' } : {})}>
      <div className="img-slot-inner" data-reveal-inner data-parallax>
        <div className="img-slot-drift" data-parallax-inner>
          {ready ? (
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={sizes}
              priority={priority}
              className="img-slot-img"
              style={img.objectPosition ? { objectPosition: img.objectPosition } : undefined}
            />
          ) : (
            <div className="img-placeholder" role="img" aria-label={img.alt}>
              <span className="img-placeholder-id">IMG · {img.id}</span>
              <span className="img-placeholder-hint">{img.hint}</span>
              <span className="img-placeholder-path">public{img.src}</span>
            </div>
          )}
        </div>
      </div>
    </figure>
  )
}
