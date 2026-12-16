const FORMATS = [
  { ext: 'avif', type: 'image/avif' },
  { ext: 'webp', type: 'image/webp' },
]

const srcSetFor = (image, ext) =>
  image.widths.map((width) => `/images/${image.name}-${width}.${ext} ${width}w`).join(', ')

/**
 * Art-directed responsive image.
 *
 * Accepts either a plain URL string (legacy / external images) or an image
 * descriptor from `resume.js`:
 *
 *   { name: 'edudash1', width: 1917, height: 1078, widths: [640, 1024, 1600] }
 *
 * Descriptors resolve to pre-generated AVIF + WebP variants in `/images/`.
 * The browser picks the smallest file that fits the `sizes` hint, while the
 * intrinsic `width`/`height` reserve layout space before the image arrives.
 */
export default function ResponsiveImage({
  image,
  alt,
  sizes,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  className = '',
  ...rest
}) {
  if (typeof image === 'string') {
    return (
      <img
        src={image}
        alt={alt}
        sizes={sizes}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
        {...rest}
      />
    )
  }

  const { name, width, height, widths } = image
  const fallbackWidth = widths[Math.min(1, widths.length - 1)]

  return (
    <picture className="contents">
      {FORMATS.map(({ ext, type }) => (
        <source key={ext} type={type} srcSet={srcSetFor(image, ext)} sizes={sizes} />
      ))}
      <img
        src={`/images/${name}-${fallbackWidth}.webp`}
        srcSet={srcSetFor(image, 'webp')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
        {...rest}
      />
    </picture>
  )
}
