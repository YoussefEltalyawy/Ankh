import type { ReactNode } from "react";
import { AnkhMark } from "./LineArt";

interface BrowserFrameProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export default function BrowserFrame({ children, title = "Ankh — Dashboard", className }: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-[14px] border border-black/[0.08] bg-white shadow-[0_40px_120px_-30px_rgba(60,40,10,0.35),0_12px_30px_-12px_rgba(60,40,10,0.18)] sm:rounded-[20px] ${className ?? ""}`}
    >
      <div className="flex h-8 items-center gap-3 border-b border-black/[0.06] bg-[#f7f5f1] px-3 sm:h-10 sm:px-4">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-[#3b352c] shadow-sm ring-1 ring-black/[0.05] sm:text-xs">
          <AnkhMark className="h-3 w-3 text-[#C0A062]" />
          {title}
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
