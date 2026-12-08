"use client";

import { useEffect, useState } from "react";

/** The two ways in, following the visitor down the page. Hidden while the hero,
 * the signup form or the footer is on screen, so it never covers them. */
export function JoinBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = [document.getElementById("top"), document.getElementById("notify"), document.querySelector("footer")]
      .filter((el): el is HTMLElement => el !== null);
    const onScreen = new Set<Element>(targets.slice(0, 1));
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      setShow(onScreen.size === 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-all duration-300 motion-reduce:transition-none ${show ? "visible translate-y-0 opacity-100" : "invisible translate-y-6 opacity-0"}`}>
      <div className="flex w-full max-w-md gap-2 rounded-full bg-ink p-2 ring-2 ring-cream/40">
        <a href="#notify" className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-[#C2410C] px-4 text-sm font-bold text-white">
          Join early access
        </a>
        <a href="#cook" className="inline-flex h-11 flex-1 items-center justify-center rounded-full px-4 text-sm font-bold text-cream underline-offset-4 hover:underline">
          Cook with Preppa
        </a>
      </div>
    </div>
  );
}
