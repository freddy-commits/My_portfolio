interface PlaceholderTextProps {
  text: string;
  className?: string;
}

export function isPlaceholder(text: string): boolean {
  return text.includes("[PLACEHOLDER:");
}

export function PlaceholderText({ text, className = "" }: PlaceholderTextProps) {
  if (!isPlaceholder(text)) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      className={`inline-block rounded border border-dashed border-[#d4af37]/50 bg-[#d4af37]/10 px-2 py-0.5 font-mono text-xs text-[#e8c868] ${className}`}
    >
      {text}
    </span>
  );
}
