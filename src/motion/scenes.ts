import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SceneCleanup } from "@/motion/types";

const noop: SceneCleanup = (): void => undefined;

/**
 * Reveals `[data-reveal]` elements as they scroll into view. Elements that are
 * already on screen when motion starts are left alone so nothing flashes.
 */
export function createRevealMotion(root: HTMLElement): SceneCleanup {
  const fold = window.innerHeight * 0.92;
  const pending = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))
    .filter((element) => element.getBoundingClientRect().top > fold);
  if (pending.length === 0) return noop;

  const rising = pending.filter((element) => element.dataset.reveal === "rise");
  const wiping = pending.filter((element) => element.dataset.reveal === "wipe");
  gsap.set(rising, { opacity: 0, y: 20 });
  gsap.set(wiping, { clipPath: "inset(0 100% 0 0)" });

  const triggers: ScrollTrigger[] = [];
  if (rising.length > 0) {
    triggers.push(...ScrollTrigger.batch(rising, {
      start: "top 88%",
      once: true,
      onEnter: (batch): void => {
        gsap.to(batch, {
          opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.09, clearProps: "opacity,transform",
        });
      },
    }));
  }
  if (wiping.length > 0) {
    triggers.push(...ScrollTrigger.batch(wiping, {
      start: "top 90%",
      once: true,
      onEnter: (batch): void => {
        gsap.to(batch, {
          clipPath: "inset(0 0% 0 0)", duration: 0.45, ease: "power2.out", clearProps: "clipPath",
        });
      },
    }));
  }

  return (): void => {
    triggers.forEach((trigger) => trigger.kill());
    gsap.killTweensOf(pending);
    gsap.set(pending, { clearProps: "opacity,transform,clipPath" });
  };
}
