"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Moon, Sun, ArrowUpRight } from "lucide-react";
import { useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
export function Header({ links }: { links: string[][] }) {
  const [open, set] = useState(false),
    path = usePathname(),
    button = useRef<HTMLButtonElement>(null),
    reduce = useReducedMotion();
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link
          className="mark"
          href="/"
          aria-label="Efemena Johnson home"
          onClick={() => set(false)}
        >
          E<i>J</i>
          <b>.</b>
        </Link>
        <button
          className="toggle"
          aria-label="Menu"
          ref={button}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => set(false)}
              aria-current={
                path === href || path.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={reduce ? {} : { rotate: 25 }}
            aria-label="Switch light or dark theme"
            onClick={() => {
              const theme =
                document.documentElement.dataset.theme === "dark"
                  ? "light"
                  : "dark";
              document.documentElement.dataset.theme = theme;
              try {
                localStorage.setItem("theme", theme);
              } catch {}
            }}
          >
            <Moon className="moon" size={19} />
            <Sun className="sun" size={19} />
          </motion.button>
          <Link
            aria-current={path === "/contact" ? "page" : undefined}
            className="contact"
            href="/contact"
            onClick={() => set(false)}
          >
            Contact <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
