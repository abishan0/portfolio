interface Props {
  text: string;
}

export default function FloatingBadge({ text }: Props) {
  return (
    <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 backdrop-blur-xl">
      {text}
    </div>
  );
}
