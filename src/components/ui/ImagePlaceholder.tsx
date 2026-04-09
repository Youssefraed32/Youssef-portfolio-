interface ImagePlaceholderProps {
  label?: string
  ratio?: string
  className?: string
}

export default function ImagePlaceholder({
  label = 'Photo',
  ratio = '4/3',
  className = '',
}: ImagePlaceholderProps) {
  return (
    <div
      className={`relative w-full bg-[#141414] border border-white/[0.06]
                  flex items-center justify-center overflow-hidden ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <span className="text-label tracking-widest text-white/20 uppercase">
        {label}
      </span>
    </div>
  )
}
