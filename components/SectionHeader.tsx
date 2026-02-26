interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <header className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && <span className="badge-pill">{eyebrow}</span>}
      <h2 className="text-2xl md:text-3xl font-semibold text-zinc-50">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm text-zinc-400">{description}</p>
      )}
    </header>
  );
}

