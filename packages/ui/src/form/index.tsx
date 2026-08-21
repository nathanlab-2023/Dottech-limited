export function Input({ label, placeholder, type = 'text' }: { label: string; placeholder?: string; type?: string }) {
  return (
    <label className="grid gap-2 text-sm text-white/70">
      <span>{label}</span>
      <input type={type} placeholder={placeholder} className="h-12 rounded-dot-md border border-white/10 bg-white/[.04] px-4 text-white placeholder:text-white/30 outline-none focus:border-dot-green/60 focus:ring-2 focus:ring-dot-green/10" />
    </label>
  );
}
