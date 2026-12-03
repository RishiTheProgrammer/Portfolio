"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function SmoothScroll({ children }) {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const smoother = prefersReducedMotion
      ? null
      : ScrollSmoother.create({
          wrapper: wrapperRef.current,
          content: contentRef.current,
          smooth: 1,
          smoothTouch: 0,
          effects: false,
        });

    if (smoother) {
      window.dispatchEvent(new Event("portfolio:smoother-ready"));
    }

    const handleAnchorClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link =
        event.target instanceof Element
          ? event.target.closest('a[href^="#"]')
          : null;
      if (!link || link.target || link.hasAttribute("download")) return;

      const destination = new URL(link.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname !== window.location.pathname ||
        destination.search !== window.location.search ||
        !destination.hash
      ) {
        return;
      }

      let targetId;
      try {
        targetId = decodeURIComponent(destination.hash.slice(1));
      } catch {
        return;
      }

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();
      if (window.location.hash !== destination.hash) {
        window.history.pushState(null, "", destination.hash);
      }

      const prefersReducedMotionNow = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const navOffset = document.querySelector(".site-nav")?.offsetHeight ?? 0;

      if (smoother) {
        smoother.scrollTo(target, !prefersReducedMotionNow, `top ${navOffset}px`);
      } else {
        window.scrollTo({
          top:
            target.getBoundingClientRect().top +
            window.scrollY -
            navOffset,
          behavior: prefersReducedMotionNow ? "auto" : "smooth",
        });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      smoother?.kill();
    };
  }, []);

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content" ref={contentRef}>
        {children}
      </div>
    </div>
  );
}
