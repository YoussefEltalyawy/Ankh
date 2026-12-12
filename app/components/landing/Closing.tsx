import { Check, Github } from "lucide-react";
import CtaButton from "./CtaButton";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import { AnkhMark, Cloud } from "./LineArt";
import { CONTACT_EMAIL, GITHUB_URL } from "./data";

const POINTS = ["Tasks, notes, timer and music in one tab", "Six hand-painted Egyptian themes", "Free and open source"];

const LINKS = [
  {
    title: "Product",
    items: [
      { label: "Features", href: "#inside" },
      { label: "Themes", href: "#places" },
      { label: "How it works", href: "#how" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Project",
    items: [
      { label: "GitHub", href: GITHUB_URL },
      { label: "Report an issue", href: `${GITHUB_URL}/issues` },
      { label: "Contact", href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
];

export default function Closing({ isAuthenticated }: { isAuthenticated: boolean }) {
  return (
    <>
      <section className="px-3 pb-6 sm:px-4">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#c6e2f6_0%,#e9e6e0_55%,#f6e3cf_100%)] px-6 py-16 sm:rounded-[40px] sm:px-14 sm:py-24">
          <Cloud className="pointer-events-none absolute right-[34%] top-8 hidden w-36 lg:block" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <Eyebrow className="!text-[#6b6459]">Get started</Eyebrow>
              <h2 className="mt-4 font-display text-[38px] font-semibold leading-[1] tracking-[-0.04em] text-[#16130f] sm:text-[60px]">
                Get Ankh. Do the work you meant to do.
              </h2>
              <ul className="mt-8 space-y-3">
                {POINTS.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[15px] text-[#4a4338]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/80">
                      <Check className="h-3 w-3 text-[#A8843F]" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[24px] bg-white/75 p-6 shadow-[0_40px_80px_-40px_rgba(60,40,10,0.45)] ring-1 ring-white backdrop-blur-xl sm:p-8">
                <span className="inline-flex rounded-full bg-[#fbf3e3] px-2.5 py-1 text-[12px] font-semibold text-[#A8843F]">Free forever</span>
                <p className="mt-4 text-[20px] font-semibold text-[#16130f]">Open it in your browser.</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#6b6459]">Sign in with Google and your dashboard is ready. No card, no download.</p>
                <CtaButton isAuthenticated={isAuthenticated} label={isAuthenticated ? undefined : "Continue with Google"} className="mt-6 w-full" />
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-[#16130f] ring-1 ring-black/10 transition hover:ring-black/20"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-[#f5f1ea] px-6 pt-12 sm:rounded-[40px] sm:px-14 sm:pt-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#16130f]">
                <AnkhMark className="h-6 w-6 text-[#C0A062]" />
                <span className="font-display text-xl font-semibold tracking-tight">Ankh</span>
              </div>
              <p className="mt-3 max-w-xs text-[14px] text-[#6b6459]">Do deep work, somewhere beautiful.</p>
            </div>
            <div className="flex gap-16">
              {LINKS.map((col) => (
                <div key={col.title}>
                  <p className="text-[13px] font-semibold text-[#16130f]">{col.title}</p>
                  <ul className="mt-4 space-y-2.5">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="text-[14px] text-[#6b6459] transition-colors hover:text-[#16130f]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <p
            aria-hidden
            className="pointer-events-none mt-10 select-none text-center font-display text-[34vw] font-semibold leading-[0.78] tracking-[-0.06em] text-transparent lg:text-[440px]"
            style={{
              backgroundImage: "linear-gradient(180deg,#dccdb1 0%,#ebe2d2 65%,rgba(245,241,234,0) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            Ankh
          </p>
          <p className="absolute bottom-5 left-0 right-0 text-center text-[12px] text-[#8a8173]">© {new Date().getFullYear()} Ankh. Built for solo focus.</p>
        </div>
      </footer>
    </>
  );
}
