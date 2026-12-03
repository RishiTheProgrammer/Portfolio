"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import "./Hero.css";
import {
  heroAnimation,
  heroPointerInteraction,
  heroScrollEffects,
} from "@/animations/";

export default function Hero() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const stopAnimation = heroAnimation(containerRef.current);
      const stopPointerInteraction = heroPointerInteraction(containerRef.current);
      const stopScrollEffects = heroScrollEffects(containerRef.current);

      return () => {
        stopAnimation?.();
        stopPointerInteraction?.();
        stopScrollEffects?.();
      };
    },
    { scope: containerRef },
  );

  return (
    <section className="hero" id="hero" ref={containerRef} aria-labelledby="hero-title">
      <div className="container-fluid hero-shell">
        <div className="row align-items-center hero-layout">
          <div className="col-lg-3 hero-copy">
            <p className="hero-kicker" >
              <span className="hero-kicker__rule" aria-hidden="true" />
              <span>Creative developer <span aria-hidden="true">/</span> Frontend designer</span>
            </p>

            <h1 className="hero-title" id="hero-title">Rishi Sajnani</h1>

            <p className="hero-intro" >
              I turn visual ideas into responsive websites, from the visual system
              to the small interactions that make a page feel considered.
            </p>
          </div>
          <div className="col-lg-7 hero-art-column">
            <div className="hero-art-card" aria-hidden="true">
              <div className="hero-art-card__canvas">
                <span className="hero-art-card__label hero-art-card__label--start">
                  Design
                </span>
                <div className="hero-art-card__monogram">
                  <span>R</span>
                  <span>S</span>
                </div>
                <svg className="hero-art-card__shape" viewBox="0 0 400 400" fill="none">
                  <path d="M32 292C116 292 99 112 200 112S286 292 368 292" />
                  <circle cx="32" cy="292" r="6" />
                  <circle cx="368" cy="292" r="6" />
                </svg>
                <span className="hero-art-card__label hero-art-card__label--end">
                  Frontend
                </span>
              </div>
            </div>
          </div>
          <div className="col-lg-2 hero-cta-column">
            <a className="hero-cta" href="#contact" >
              <span>Start a conversation</span>
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M4.25 10h11.5M10 4.25 15.75 10 10 15.75" />
              </svg>
              <span className="hero-cta__line" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
