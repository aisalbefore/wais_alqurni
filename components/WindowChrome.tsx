import React from "react";

interface WindowChromeProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function WindowChrome({
  title,
  children,
  className = "",
  bodyClassName = "p-5",
}: WindowChromeProps) {
  return (
    <div
      className={`rounded-[18px] bg-white shadow-[0_16px_40px_rgba(0,0,0,0.2)] overflow-hidden ${className}`}
    >
      <div className="flex items-center gap-2 px-[18px] h-[45px] bg-window-chrome">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="w-3.5 h-3.5 rounded-full bg-[#FF5F57] inline-block" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#FEBC2E] inline-block" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#28C840] inline-block" />
        </div>
        <span className="ml-1 text-sm font-medium text-ink-muted truncate">
          {title}
        </span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
