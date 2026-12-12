"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function splitWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.hxSplit === "words") {
    return Array.from(el.querySelectorAll<HTMLElement>(".hx-word"));
  }
  const parts = (el.textContent?.trim() ?? "").split(/\s+/).filter(Boolean);
  if (!parts.length) return [];
  el.textContent = "";
  el.dataset.hxSplit = "words";
  const words: HTMLElement[] = [];
  parts.forEach((word, i) => {
    const span = document.createElement("span");
    span.className = "hx-word";
    span.textContent = word;
    el.appendChild(span);
    words.push(span);
    if (i < parts.length - 1) el.appendChild(document.createTextNode(" "));
  });
  return words;
}

function splitChars(el: HTMLElement): HTMLElement[] {
  if (el.dataset.hxSplit === "chars") {
    return Array.from(el.querySelectorAll<HTMLElement>(".hx-char"));
  }
  const text = el.textContent ?? "";
  el.textContent = "";
  el.dataset.hxSplit = "chars";
  const chars: HTMLElement[] = [];
  for (const ch of text) {
    const span = document.createElement("span");
    span.className = "hx-char";
    span.textContent = ch === " " ? "\u00a0" : ch;
    el.appendChild(span);
    chars.push(span);
  }
  return chars;
}

/**
 * GSAP text entrances for hero chrome + below-the-fold copy.
 */
export function TextTransitions() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const heroRoot = document.querySelector<HTMLElement>(".hrh-root");

      const animateHeroChrome = () => {
        if (!heroRoot || heroRoot.dataset.ready !== "true") return;
        gsap.set(".hrh-nav a, .hrh-nav .hrh-brand", { clearProps: "opacity,transform" });
        gsap.fromTo(
          ".hrh-count .hrh-fade",
          { x: -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, delay: 0.35, ease: "power3.out" }
        );
        gsap.fromTo(
          ".hrh-hint",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, delay: 0.55, ease: "power2.out" }
        );
        const bio = document.querySelector<HTMLElement>(".hrh-bio");
        if (bio) {
          const words = splitWords(bio);
          gsap.fromTo(
            words,
            { y: "110%", opacity: 0, rotate: 2 },
            {
              y: "0%",
              opacity: 1,
              rotate: 0,
              duration: 0.75,
              stagger: 0.028,
              delay: 0.45,
              ease: "power3.out",
            }
          );
        }
      };

      let heroObs: MutationObserver | null = null;
      if (heroRoot?.dataset.ready === "true") animateHeroChrome();
      else if (heroRoot) {
        heroObs = new MutationObserver(() => {
          if (heroRoot.dataset.ready === "true") {
            animateHeroChrome();
            heroObs?.disconnect();
          }
        });
        heroObs.observe(heroRoot, {
          attributes: true,
          attributeFilter: ["data-ready"],
        });
      }

      gsap.utils.toArray<HTMLElement>(".hx-kicker").forEach((kicker) => {
        const chars = splitChars(kicker);
        gsap.fromTo(
          chars,
          { y: "100%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 0.55,
            stagger: 0.02,
            ease: "power3.out",
            scrollTrigger: {
              trigger: kicker,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".hx-lead").forEach((lead) => {
        const words = splitWords(lead);
        gsap.fromTo(
          words,
          { y: 24, opacity: 0, filter: "blur(6px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.65,
            stagger: 0.035,
            ease: "power2.out",
            scrollTrigger: {
              trigger: lead,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".hx-body").forEach((body) => {
        gsap.fromTo(
          body,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: body,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".hx-row-title").forEach((title) => {
        gsap.fromTo(
          title,
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: title,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".hx-contact-link").forEach((link, i) => {
        gsap.fromTo(
          link,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay: i * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: link.closest(".hx-contact-block") ?? link,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".hx-chip").forEach((chip, i) => {
        gsap.fromTo(
          chip,
          { scale: 0.85, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            delay: (i % 12) * 0.03,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: chip.closest(".hx-chips") ?? chip,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}