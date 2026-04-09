interface ResultCardProps {
  title: string;
  content: string;
}

export default function ResultCard({ title, content }: ResultCardProps) {
  return (
    <div className="rounded-xl bg-surface border border-border p-5">
      <h3 className="text-sm font-semibold text-accent mb-2">{title}</h3>
      <div className="text-sm text-primary leading-relaxed whitespace-pre-line">
        {content}
      </div>
    </div>
  );
}
