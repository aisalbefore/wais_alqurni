import React from "react";

interface SelectionTitleProps {
  prefix: string;
  highlighted: string;
  as?: "h1" | "h2";
  className?: string;
  pillClassName?: string;
}

export function SelectionTitle({
  prefix,
  highlighted,
  as = "h2",
  className = "",
  pillClassName = "",
}: SelectionTitleProps) {
  const Tag = as;

  return (
    <div
      className={`inline-flex items-center rounded-[18px] bg-white px-7 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.22)] ${pillClassName}`}
    >
      <Tag
        className={`text-3xl sm:text-[44px] lg:text-[52px] font-bold tracking-[-0.04em] leading-[1.15] text-ink flex flex-wrap items-center gap-x-3.5 ${className}`}
      >
        <span>{prefix}</span>
        <span className="relative inline-block bg-selection-bg px-2 leading-[1.15] text-ink">
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-1 bg-selection-border"
          />
          <span
            aria-hidden="true"
            className="absolute right-0 top-0 bottom-0 w-1 bg-selection-border"
          />
          {highlighted}
          <span
            aria-hidden="true"
            className="absolute -top-2 -left-1.5 w-3.5 h-3.5 rounded-full bg-selection-border"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -right-1.5 w-3.5 h-3.5 rounded-full bg-selection-border"
          />
        </span>
      </Tag>
    </div>
  );
}
