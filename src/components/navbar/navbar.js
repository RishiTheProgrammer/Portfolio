"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Navbar.css";

gsap.registerPlugin(ScrollTrigger);

export default function Navbar({ links = [] }) {
  const navRef = useRef(null);
  const first = useRef(true);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState(null);
  
  useGSAP(
    () => {
      const nav = navRef.current;
      if (!nav) return;

      const tracker = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          const goingDown = self.direction === 1;
          setScrolled(y > 32);
          setHidden(goingDown && y > 200);
        },
      });

      const sectionTriggers = links
        .filter((l) => l.href?.startsWith("#"))
        .map((l) => {
          const el = document.getElementById(l.href.slice(1));
          if (!el) return null;
          return ScrollTrigger.create({
            trigger: el,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => self.isActive && setActive(l.href),
          });
        })
        .filter(Boolean);

      return () => {
        tracker.kill();
        sectionTriggers.forEach((t) => t.kill());
      };
    },
    { scope: navRef, dependencies: [links] }
  );

  useGSAP(
    () => {
      if (!navRef.current) return;
      if (first.current) {
        first.current = false;
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.to(navRef.current, {
        yPercent: hidden ? -100 : 0,
        duration: reduce ? 0 : 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    { dependencies: [hidden] }
  );

  return (
    <header
      ref={navRef}
      className={`site-nav ${scrolled ? "is-scrolled" : ""}`}
    >
      <div className="site-nav__inner">
        <Link href="/" className="site-nav__logo">
          Rishi
        </Link>

        <nav aria-label="Primary">
          <ul className="site-nav__list">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`site-nav__link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
