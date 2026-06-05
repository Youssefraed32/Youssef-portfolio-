export const inputClass =
  'bg-transparent border border-white/10 text-[#f5f5f0] text-[15px] font-light ' +
  'px-4 py-3 outline-none focus:border-white/40 transition-colors duration-200 ' +
  'placeholder:text-white/20 w-full'

export const selectClass =
  'bg-[#111] border border-white/10 text-[#f5f5f0] text-[15px] font-light ' +
  'px-4 py-3 outline-none focus:border-white/40 transition-colors duration-200 w-full'

export function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[12px] tracking-[0.15em] uppercase text-white/40 font-light">
        {label}
      </label>
      {children}
    </div>
  )
}

export function SaveButton({ saving }: { saving: boolean }) {
  return (
    <button
      type="submit"
      disabled={saving}
      className="mt-2 px-6 py-3 border border-white/30 text-[12px] tracking-[0.18em]
                 uppercase text-white font-light hover:bg-white hover:text-black
                 transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed w-fit"
    >
      {saving ? 'Saving…' : 'Save →'}
    </button>
  )
}

export function StatusMessage({
  success,
  error,
}: {
  success: string | null
  error: string | null
}) {
  if (success) {
    return (
      <p className="text-[13px] text-green-400/80 font-light">{success}</p>
    )
  }
  if (error) {
    return (
      <p className="text-[13px] text-red-400/80 font-light">{error}</p>
    )
  }
  return null
}
