interface BookCoverPlaceholderProps {
  title: string;
  author: string;
  category?: "business" | "gospel" | "children";
  badgeText?: string;
  compact?: boolean;
}

const CATEGORY_LABEL: Record<string, string> = {
  business: "Business & Strategy",
  gospel: "Gospel & Faith",
  children: "Children's Series",
};

export function BookCoverPlaceholder({
  title,
  author,
  category = "business",
  badgeText,
  compact = false,
}: BookCoverPlaceholderProps) {
  if (compact) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-brown via-brown-light to-brown-dark flex flex-col items-center justify-center p-2 text-center text-cream">
        <div className="w-5 h-0.5 bg-baby-blue mb-1.5" aria-hidden="true" />
        <span className="font-heading text-[10px] font-bold leading-tight line-clamp-3">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-brown via-brown-light to-brown-dark p-4 flex flex-col justify-between text-cream select-none">
      <div
        className="absolute inset-2.5 rounded-lg border border-cream/25 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        {badgeText ? (
          <span className="badge badge-digital shadow-xs">{badgeText}</span>
        ) : (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-baby-blue">
            {CATEGORY_LABEL[category] ?? "JAABOOK"}
          </span>
        )}
      </div>

      <div className="relative z-10 my-auto text-center px-2">
        <div className="w-8 h-0.5 bg-baby-blue mx-auto mb-2.5" aria-hidden="true" />
        <p className="font-heading font-bold text-lg sm:text-xl text-cream leading-snug line-clamp-3">
          {title}
        </p>
        <div className="w-8 h-0.5 bg-baby-blue mx-auto mt-2.5" aria-hidden="true" />
      </div>

      <div className="relative z-10 text-center">
        <p className="text-[11px] font-medium tracking-wide text-cream/80 uppercase">
          {author}
        </p>
      </div>
    </div>
  );
}
