"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Envolve cada palavra em <span> duplos (externo com overflow hidden) para o
// reveal palavra-a-palavra, portado de assets/js/scroll-animations.js.
function wrapWords(node: Node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent ?? "";
    if (!text.trim()) return;
    const fragment = document.createDocumentFragment();
    for (const word of text.split(/(\s+)/)) {
      if (word.trim()) {
        const outer = document.createElement("span");
        outer.style.display = "inline-block";
        outer.style.overflow = "hidden";
        outer.style.verticalAlign = "bottom";
        const inner = document.createElement("span");
        inner.style.display = "inline-block";
        inner.className = "gsap-reveal-word";
        inner.textContent = word;
        outer.appendChild(inner);
        fragment.appendChild(outer);
      } else {
        fragment.appendChild(document.createTextNode(word));
      }
    }
    node.parentNode?.replaceChild(fragment, node);
  } else if (node.nodeType === Node.ELEMENT_NODE) {
    const el = node as HTMLElement;
    if (el.nodeName === "SCRIPT" || el.classList.contains("gsap-reveal-word")) return;
    Array.from(el.childNodes).forEach(wrapWords);
  }
}

export default function ScrollAnimations() {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.querySelectorAll<HTMLElement>('[data-animate="words"]').forEach((heading) => {
      wrapWords(heading);
      const words = heading.querySelectorAll(".gsap-reveal-word");
      if (words.length === 0) return;
      gsap.fromTo(
        words,
        { y: "120%", opacity: 0, filter: "blur(10px)" },
        {
          y: "0%",
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.2,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 85%", toggleActions: "play none none none" },
        }
      );
    });

    document.querySelectorAll<HTMLElement>('[data-animate="fade"]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
        }
      );
    });
  });

  return null;
}
