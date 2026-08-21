export function DotPattern() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-70">
      <div className="absolute -right-24 -top-24 h-[480px] w-[480px] rounded-full border border-dot-green/10 [background-image:radial-gradient(circle_at_center,rgba(5,232,163,.22)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute left-[20%] top-[55%] h-2 w-2 rounded-full bg-dot-green shadow-dot-glow" />
      <div className="absolute left-[20%] top-[55%] h-px w-[42%] origin-left bg-gradient-to-r from-dot-green/40 to-transparent rotate-[12deg]" />
    </div>
  );
}
