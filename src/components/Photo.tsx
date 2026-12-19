import type { PhotoData } from '@/data/photos'

interface PhotoProps {
  photo: PhotoData
  className?: string
  sizes?: string
  priority?: boolean
}

export function Photo({ photo, className = '', sizes = '(max-width: 700px) 100vw, 50vw', priority = false }: PhotoProps) {
  return (
    <figure className={`photograph ${className}`}>
      <img
        src={`/photos/${photo.id}-1280.webp`}
        srcSet={[640, 1280, 2400].map(width => `/photos/${photo.id}-${width}.webp ${width}w`).join(', ')}
        sizes={sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        style={{ objectPosition: photo.position }}
      />
      <figcaption className="photo-credit">
        Photo by <a href={photo.source} target="_blank" rel="noopener noreferrer" tabIndex={0}>{photo.credit}</a> / Pexels
      </figcaption>
    </figure>
  )
}
