import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/manrope";
import "./style.css";
import Link from "next/link";
import { Header } from "../components/header";
import { profile, articles, visible } from "../content/data";
const origin = process.env.SITE_URL;
export const metadata = {
  metadataBase: new URL(origin || "http://localhost:3000"),
  title: {
    default: "Efemena Johnson | Accounting, Analytics & Advocacy",
    template: "%s | Efemena Johnson",
  },
  description:
    "Accounting, analytics and community projects by Efemena Johnson at Old Dominion University.",
  robots: { index: !!origin, follow: true },
};
const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/community", "Community"],
  ...(visible(articles).length ? [["/insights", "Insights"]] : []),
  ["/resume", "Résumé"],
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{document.documentElement.dataset.theme=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")}catch{}',
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header links={links} />
        <main className="wrap" id="main">
          {children}
        </main>
        <footer>
          <div className="wrap">
            <h2>
              Let’s <i>connect.</i>
            </h2>
            <Link className="btn" href="/contact">
              Get in touch ↗
            </Link>
            <div className="flex flex-wrap gap-5 mt-12">
              {links.map(([href, label]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
              <a href={profile.github}>GitHub ↗</a>
              <a href={profile.linkedin}>LinkedIn ↗</a>
            </div>
            <p>© Efemena Johnson</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
