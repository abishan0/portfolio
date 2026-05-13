export default function SectionDivider() {
  return (
    <div className="relative mx-auto my-10 h-px w-[90%] overflow-hidden bg-white/10">
      <div className="absolute left-1/2 top-1/2 h-20 w-40 -translate-x-1/2 -translate-y-1/2 bg-cyan-400/20 blur-3xl" />
    </div>
  );
}
