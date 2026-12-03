import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

function SplitTextAnimation(target, config) {
  let animation;
  const originalOnSplit = config.onSplit;

  config.onSplit = (self) => {
    let parent, startTime;
    if (animation) {
      parent = animation.parent;
      startTime = animation.startTime();
      animation.kill();
    }
    animation = originalOnSplit && originalOnSplit(self);
    if (parent) {
      parent.add(animation, startTime || 0);
    }

    return animation;
  };

  SplitText.create(target, config);
  return animation;
}

export function heroPointerInteraction(scope) {
  const card = scope?.querySelector(".hero-art-card");
  const shape = scope?.querySelector(".hero-art-card__shape");
  const monogram = scope?.querySelector(".hero-art-card__monogram");
  const canHover = window.matchMedia(
    "(any-hover: hover) and (any-pointer: fine)",
  );
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  if (
    !card ||
    !shape ||
    !monogram ||
    !canHover.matches ||
    prefersReducedMotion.matches
  )
    return;

  const rotateX = gsap.quickTo(card, "rotationX", {
    duration: 0.85,
    ease: "power3.out",
  });
  const rotateY = gsap.quickTo(card, "rotationY", {
    duration: 0.85,
    ease: "power3.out",
  });
  const moveShapeX = gsap.quickTo(shape, "x", {
    duration: 0.75,
    ease: "power3.out",
  });
  const moveShapeY = gsap.quickTo(shape, "y", {
    duration: 0.75,
    ease: "power3.out",
  });
  const moveMonogramX = gsap.quickTo(monogram, "x", {
    duration: 0.95,
    ease: "power3.out",
  });
  const moveMonogramY = gsap.quickTo(monogram, "y", {
    duration: 0.95,
    ease: "power3.out",
  });

  gsap.set(card, { transformPerspective: 900, transformStyle: "preserve-3d" });
  card.classList.add("hero-art-card--interactive");

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const bounds = card.getBoundingClientRect();
    const x = gsap.utils.clamp(
      0,
      1,
      (event.clientX - bounds.left) / bounds.width,
    );
    const y = gsap.utils.clamp(
      0,
      1,
      (event.clientY - bounds.top) / bounds.height,
    );

    rotateX((0.5 - y) * 1.5);
    rotateY((x - 0.5) * 1.5);
    moveShapeX((x - 0.5) * 8);
    moveShapeY((y - 0.5) * 8);
    moveMonogramX((x - 0.5) * -7);
    moveMonogramY((y - 0.5) * -7);
  };

  const resetPointer = () => {
    rotateX(0);
    rotateY(0);
    moveShapeX(0);
    moveShapeY(0);
    moveMonogramX(0);
    moveMonogramY(0);
  };

  card.addEventListener("pointermove", handlePointerMove);
  card.addEventListener("pointerleave", resetPointer);
  card.addEventListener("pointercancel", resetPointer);

  return () => {
    card.removeEventListener("pointermove", handlePointerMove);
    card.removeEventListener("pointerleave", resetPointer);
    card.removeEventListener("pointercancel", resetPointer);
    card.classList.remove("hero-art-card--interactive");
    gsap.killTweensOf([card, shape, monogram]);
    gsap.set([card, shape, monogram], {
      clearProps: "transform,transformPerspective,transformStyle",
    });
  };
}

export function heroScrollEffects(scope) {
  const copy = scope.querySelector(".hero-copy");
  const artwork = scope.querySelector(".hero-art-column");

  if (
    !copy ||
    !artwork ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const compactViewport = window.matchMedia("(max-width: 767px)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");
  let smoother = null;

  const updateEffects = () => {
    if (!smoother) return;

    const useTouchTuning =
      compactViewport.matches ||
      coarsePointer.matches ||
      ScrollTrigger.isTouch !== 0;

    smoother.effects(copy, {
      speed: useTouchTuning ? "clamp(0.997)" : "clamp(0.99)",
      lag: 0,
      refresh: false,
    });
    smoother.effects(artwork, {
      speed: useTouchTuning ? "clamp(1.008)" : "clamp(1.035)",
      lag: useTouchTuning ? 0 : 0.12,
      refresh: false,
    });
    ScrollTrigger.refresh();
  };

  const attachEffects = () => {
    smoother = ScrollSmoother.get();
    if (!smoother) return false;

    updateEffects();
    compactViewport.addEventListener("change", updateEffects);
    coarsePointer.addEventListener("change", updateEffects);
    return true;
  };

  const handleSmootherReady = () => {
    if (attachEffects()) {
      window.removeEventListener(
        "portfolio:smoother-ready",
        handleSmootherReady,
      );
    }
  };

  if (!attachEffects()) {
    window.addEventListener("portfolio:smoother-ready", handleSmootherReady);
  }

  return () => {
    window.removeEventListener("portfolio:smoother-ready", handleSmootherReady);
    compactViewport.removeEventListener("change", updateEffects);
    coarsePointer.removeEventListener("change", updateEffects);

    if (smoother && ScrollSmoother.get() === smoother) {
      smoother.effects(copy, { speed: 1, lag: 0, refresh: false });
      smoother.effects(artwork, { speed: 1, lag: 0, refresh: false });
      ScrollTrigger.refresh();
    }
  };
}

export function heroAnimation(scope) {
  if (!scope) return;
  const kicker = scope.querySelector("[data-hero-kicker]");
  const kickerRule = scope.querySelector(".hero-kicker__rule");
  const title = scope.querySelectorAll(".hero-title");
  const supportingCopy = scope.querySelectorAll("[data-hero-copy]");
  const callToAction = scope.querySelector("[data-hero-cta]");
  const callToActionLine = scope.querySelector("[data-hero-cta-line]");
  const artCard = scope.querySelector(".hero-art-card");
  const artShape = scope.querySelector(".hero-art-card__shape");
  const monogramLetters = scope.querySelectorAll("[data-hero-monogram-letter]");
  const artLabels = scope.querySelectorAll("[data-hero-art-label]");
  const curve = scope.querySelector("[data-hero-curve]");
  const nodes = scope.querySelectorAll("[data-hero-node]");
  const curveLength = (curve?.getTotalLength?.() || 0) + 2;
  const curveDash = `${curveLength} ${curveLength}`;
  const media = gsap.matchMedia();

  media.add(
    {
      desktop: "(min-width: 992px)",
      reducedMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      if (context.conditions.reducedMotion) return;

      const revealDistance = context.conditions.desktop ? 26 : 18;
      const artDistance = context.conditions.desktop ? 30 : 20;
      const animatedElements = [
        kicker,
        kickerRule,
        title,
        ...supportingCopy,
        callToAction,
        callToActionLine,
        artCard,
        artShape,
        ...monogramLetters,
        ...artLabels,
        ...nodes,
      ].filter(Boolean);

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .set(animatedElements, { willChange: "transform, opacity" })
        .set(curve, {
          attr: {
            "stroke-dasharray": curveDash,
            "stroke-dashoffset": curveLength,
          },
        })
        .set(callToActionLine, { scaleX: 0, transformOrigin: "left center" })
        .set(nodes, { autoAlpha: 0, scale: 0, transformOrigin: "50% 50%" })
        .from(kicker, { y: 10, autoAlpha: 0, duration: 0.4 })
        .from(
          kickerRule,
          { scaleX: 0, transformOrigin: "left center", duration: 0.5 },
          "<",
        )
        .add(
          SplitTextAnimation(title, {
            type: "words",
            mask: "words",
            autoSplit: true,
            onSplit: (self) => {
              timeline.from(self.words, { yPercent: 10, opacity: 0 });
            },
          }),
        )
        .from(
          supportingCopy,
          { y: revealDistance, autoAlpha: 0, duration: 0.55, stagger: 0.08 },
          "-=0.48",
        )
        .from(callToAction, { y: 12, autoAlpha: 0, duration: 0.45 }, "-=0.3")
        .to(callToActionLine, { scaleX: 1, duration: 0.5 }, "-=0.18")
        .from(
          artCard,
          {
            clipPath: "inset(0 0 100% 0)",
            y: artDistance,
            autoAlpha: 0,
            duration: 0.85,
            ease: "power4.out",
          },
          0.16,
        )
        .from(
          monogramLetters,
          {
            xPercent: (index) => (index ? 20 : -20),
            yPercent: 12,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.08,
          },
          "-=0.6",
        )
        .from(
          artLabels,
          { y: 10, autoAlpha: 0, duration: 0.4, stagger: 0.1 },
          "-=0.45",
        )
        .to(
          curve,
          {
            attr: { "stroke-dashoffset": 0 },
            duration: 0.85,
            ease: "power2.inOut",
          },
          "-=0.35",
        )
        .set(curve, {
          attr: { "stroke-dasharray": "none", "stroke-dashoffset": 0 },
        })
        .to(
          nodes,
          { autoAlpha: 1, scale: 1, duration: 0.28, stagger: 0.08 },
          "-=0.2",
        )
        .set(animatedElements, { willChange: "auto" });

      return () => {
        timeline.kill();
        gsap.set(animatedElements, { clearProps: "willChange" });
      };
    },
  );

  return () => media.revert();
}