import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Domain Search",
  description: "Suggest and check domain availability with WHMCS billing"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <div className="brand">
              <a href="/" aria-label="Home">
                <h2>AI Domain Search</h2>
              </a>
              <span className="badge">White theme</span>
            </div>

            <nav className="nav">
              <a href="/">Search</a>
              <a href="/pricing">Pricing</a>
            </nav>
          </header>

          <hr className="hr" />
          {children}
        </div>
      </body>
    </html>
  );
}