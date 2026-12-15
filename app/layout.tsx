import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { SessionProvider } from "next-auth/react";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ankh",
  description:
    "Ankh: Boost your productivity with our all-in-one app. Seamlessly manage tasks, take notes, and track time in a sleek, intuitive interface. Streamline your workflow today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${bricolage.variable} font-manrope`}
      suppressHydrationWarning
    >
      <body>
        <SessionProvider>
          <ThemeProvider defaultTheme="alexandriaArchive">
            {children}
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
