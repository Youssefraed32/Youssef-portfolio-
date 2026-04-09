export default function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span className="text-label uppercase tracking-[0.18em] text-gray-500 font-light">
        {children}
      </span>
      <div className="h-px w-8 bg-white/20" />
    </div>
  )
}
