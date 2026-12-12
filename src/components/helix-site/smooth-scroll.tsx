"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scroll + GSAP ScrollTrigger reveal for HelixSite sections.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".hx-section").forEach((section) => {
        const inner = section.querySelector(".hx-section-inner");
        if (!inner) return;
        gsap.fromTo(
          inner,
          { y: 56, opacity: 0.15, filter: "blur(8px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            ease: "power3.out",
            duration: 1.05,
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              end: "top 35%",
              scrub: false,
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".hx-title").forEach((title) => {
        const lines: HTMLElement[] = [];
        title.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
            const wrap = document.createElement("span");
            wrap.className = "hx-title-line";
            wrap.textContent = node.textContent.trim();
            title.replaceChild(wrap, node);
            lines.push(wrap);
          } else if (node instanceof HTMLElement && node.tagName !== "BR") {
            node.classList.add("hx-title-line");
            lines.push(node);
          }
        });
        if (!lines.length) lines.push(title);

        lines.forEach((line, lineIndex) => {
          gsap.fromTo(
            line,
            {
              y: 120,
              opacity: 0,
              rotateX: -42,
              transformOrigin: "left bottom",
            },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: 1.05,
              delay: lineIndex * 0.12,
              ease: "power4.out",
              scrollTrigger: {
                trigger: title,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      });

      gsap.utils.toArray<HTMLElement>(".hx-section").forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
          onUpdate: (self) => {
            section.style.setProperty(
              "--hx-scroll",
              String(self.progress.toFixed(3))
            );
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".hx-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            delay: (i % 6) * 0.04,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      const footer = document.querySelector(".hx-footer");
      if (footer) {
        gsap.fromTo(
          footer,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 95%",
            },
          }
        );
      }
    });

    // Anchor links through Lenis
    const scrollToSection = (el: HTMLElement, id: string) => {
      try {
        lenis.scrollTo(el, { offset: -8, duration: 1.2 });
      } catch {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (window.location.hash !== id) {
        window.history.pushState(null, "", id);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      const a = t?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      scrollToSection(el, id);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      ctx.revert();
      gsap.ticker.remove(ticker);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return null;
}
