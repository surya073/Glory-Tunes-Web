interface PhotoProps {
  /** File name in /public/images, without extension */
  name: string
  alt: string
  /** Sets the size and shape of the frame */
  className?: string
  imgClassName?: string
  focus?: string
  eager?: boolean
}

export function Photo({ name, alt, className = '', imgClassName = '', focus, eager }: PhotoProps) {
  return (
    <div className={`overflow-hidden bg-plum-2 ${className}`}>
      <img
        src={`/images/${name}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
        style={{ objectPosition: focus }} className={`size-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
