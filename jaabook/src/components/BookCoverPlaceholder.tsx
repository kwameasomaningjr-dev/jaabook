interface BookCoverPlaceholderProps {
  title: string;
  author: string;
  category?: "business" | "gospel" | "children";
  variantIndex?: number;
  compact?: boolean;
}

const MATTE_PALETTES = [
  { bg: "bg-[#1D4634]", text: "text-[#F6F2EA]", sub: "text-[#F6F2EA]/75" },
  { bg: "bg-[#7C2D23]", text: "text-[#F6F2EA]", sub: "text-[#F6F2EA]/75" },
  { bg: "bg-[#224870]", text: "text-[#F6F2EA]", sub: "text-[#F6F2EA]/75" },
  { bg: "bg-[#D9C598]", text: "text-[#1A1917]", sub: "text-[#1A1917]/75" },
  { bg: "bg-[#2C2A4A]", text: "text-[#F6F2EA]", sub: "text-[#F6F2EA]/75" },
];

export function BookCoverPlaceholder({
  title,
  author,
  variantIndex = 0,
  compact = false,
}: BookCoverPlaceholderProps) {
  const palette = MATTE_PALETTES[variantIndex % MATTE_PALETTES.length];

  if (compact) {
    return (
      <div className={`w-full h-full ${palette.bg} ${palette.text} flex flex-col justify-between p-2 text-left`}>
        <span className={`text-[8px] uppercase tracking-wider ${palette.sub} line-clamp-1`}>
          {author}
        </span>
        <span className="font-heading text-[10px] font-bold leading-tight line-clamp-3">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full ${palette.bg} ${palette.text} p-4 sm:p-5 flex flex-col justify-between select-none`}>
      <span className={`text-[10px] font-medium uppercase tracking-[0.14em] ${palette.sub}`}>
        {author}
      </span>

      <p className="font-heading font-bold text-lg sm:text-xl leading-snug line-clamp-3">
        {title}
      </p>
    </div>
  );
}
