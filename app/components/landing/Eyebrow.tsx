export default function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[13px] font-medium text-[#8a8173] ${className ?? ""}`}>{children}</p>;
}
