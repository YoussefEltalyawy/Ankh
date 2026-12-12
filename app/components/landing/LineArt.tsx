import type { SVGProps } from "react";

export function AnkhMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" aria-hidden {...props}>
      <ellipse cx="12" cy="8" rx="5" ry="6.5" />
      <path d="M3.5 16.5h17M12 15v15" />
    </svg>
  );
}

export function Cloud({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 52" fill="none" aria-hidden className={className} {...props}>
      <path
        d="M14 46c-8 0-11-9-3-12 0-10 13-14 20-8 3-13 23-17 31-5 6-9 25-8 27 6 11-1 17 9 10 15-2 2-4 4-8 4H14Z"
        fill="rgba(255,255,255,0.45)"
        stroke="rgba(255,255,255,0.95)"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Horizon({ className, stroke = "rgba(168,132,63,0.4)" }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 1440 140" preserveAspectRatio="xMidYMax meet" fill="none" aria-hidden className={className}>
      <g stroke={stroke} strokeWidth={1.4} strokeLinejoin="round">
        <path d="M0 132h1440" />
        <path d="M250 132l70-46 70 46" />
        <path d="M1010 132l120-96 120 96M1130 36l-26 96" />
        <path d="M1220 132l78-58 78 58M1298 74l-16 58" />
        <path d="M1350 132l40-28 40 28" />
      </g>
    </svg>
  );
}

export function Sun({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,226,170,0.95),rgba(255,206,140,0.45)_45%,rgba(255,206,140,0)_70%)] ${className ?? ""}`}
    />
  );
}
