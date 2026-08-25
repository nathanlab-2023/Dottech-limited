'use client';

export function QueueToolbar({ search, onSearch, filter, onFilter, filterOptions, selectedCount = 0, actionLabel, onAction }: { search: string; onSearch: (value: string) => void; filter: string; onFilter: (value: string) => void; filterOptions: string[]; selectedCount?: number; actionLabel?: string; onAction?: () => void }) {
  return <div className="flex flex-col gap-3 rounded-[18px] border border-white/10 bg-white/[.025] p-3.5 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
    <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
      <label className="relative min-w-0"><span className="sr-only">Search records</span><input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search records..." className="h-11 w-full rounded-[12px] border border-white/10 bg-[#111313] px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-dot-green/50 focus:ring-2 focus:ring-dot-green/10" /></label>
      <label className="min-w-0"><span className="sr-only">Filter records</span><select value={filter} onChange={(event) => onFilter(event.target.value)} className="h-11 w-full rounded-[12px] border border-white/10 bg-[#111313] px-4 text-sm text-white/70 outline-none focus:border-dot-green/50 sm:w-52">{filterOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
    </div>
    {selectedCount > 0 && actionLabel && <button type="button" onClick={onAction} className="min-h-11 w-full rounded-[12px] bg-dot-green px-4 text-sm font-semibold text-[#111313] sm:w-auto">{actionLabel} ({selectedCount})</button>}
  </div>;
}
