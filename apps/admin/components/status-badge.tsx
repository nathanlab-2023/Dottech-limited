export function StatusBadge({ status }: { status: string }) {
  const tone = /qualified|published|approved|complete|assigned/i.test(status)
    ? 'border-dot-green/25 bg-dot-green/10 text-dot-green'
    : /review|progress|new|draft|awaiting/i.test(status)
      ? 'border-sky-300/20 bg-sky-300/10 text-sky-200'
      : /blocked|failed|attention|unqualified/i.test(status)
        ? 'border-amber-300/20 bg-amber-300/10 text-amber-200'
        : 'border-white/10 bg-white/[0.05] text-white/55';

  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${tone}`}>{status}</span>;
}
