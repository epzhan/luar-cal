import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lunar Calendar | Buddhist Observances",
  description:
    "Browse Buddhist observance dates and download year calendars from the Lunar Calendar API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <Link aria-label="Lunar Calendar home" className="brand" href="/">
              <span className="brand-mark" aria-hidden="true">
                LC
              </span>
              <span>
                <span className="brand-name">Lunar Calendar</span>
                <span className="brand-caption">Buddhist observances</span>
              </span>
            </Link>
            <nav aria-label="Main navigation" className="main-nav">
              <Link className="nav-link" href="/">
                Calendar
              </Link>
              <Link className="nav-link" href="/exports">
                iCal exports
              </Link>
            </nav>
          </header>
          <main className="main-content">{children}</main>
          <footer className="site-footer">
            <span>Dates provided by the Lunar Calendar API</span>
            <span>Plan observances with care</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
