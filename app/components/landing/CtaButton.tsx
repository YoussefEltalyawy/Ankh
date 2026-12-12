"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { ArrowRight } from "lucide-react";

interface CtaButtonProps {
  isAuthenticated: boolean;
  label?: string;
  variant?: "gold" | "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const VARIANTS = {
  gold: "bg-gradient-to-r from-[#C0A062] to-[#DAA520] text-white shadow-[0_10px_30px_-10px_rgba(192,160,98,0.9)] hover:brightness-105",
  dark: "bg-[#16130f] text-white hover:bg-black",
  light: "bg-white text-[#16130f] ring-1 ring-black/10 shadow-sm hover:ring-black/20",
};

const SIZES = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export default function CtaButton({ isAuthenticated, label, variant = "gold", size = "lg", className }: CtaButtonProps) {
  const text = label ?? (isAuthenticated ? "Open your dashboard" : "Start free with Google");
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0A062] focus-visible:ring-offset-2 ${VARIANTS[variant]} ${SIZES[size]} ${className ?? ""}`;
  const content = (
    <>
      {text}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </>
  );

  if (isAuthenticated) {
    return (
      <Link href="/dashboard" className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
      {content}
    </button>
  );
}
