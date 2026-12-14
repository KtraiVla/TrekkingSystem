import { useEffect } from "react";

/** Progressive enhancement: content stays visible without animation or observer support. */
export function usePageMotion(route: string) {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    const play = (element: Element, distance: number, duration: number, delay = 0) => {
      if (preference.matches || typeof element.animate !== "function") return;
      const frames = distance
        ? [{ opacity: 0, transform: `translateY(${distance}px)` }, { opacity: 1, transform: "translateY(0)" }]
        : [{ opacity: 0 }, { opacity: 1 }];
      const animation = element.animate(
        frames,
        { duration, delay, easing: "cubic-bezier(.22, 1, .36, 1)" },
      );
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    };
    const stop = () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
    };
    const frame = requestAnimationFrame(() => {
      if (preference.matches) return;
      const page = document.querySelector(".hero-copy, .wa-content, .wr-page, .wr-auth-form");
      if (page) {
        // A transformed page would also move viewport-fixed tooltips and create
        // transient horizontal overflow. Only slide the heading inside the page.
        const viewportContainer = page.matches('.wa-content, .wr-page');
        play(page, viewportContainer ? 0 : 10, 320);
        if (viewportContainer) {
          const title = page.querySelector('.wa-title, .wr-title');
          if (title) play(title, 10, 320);
        }
      }
      if (!("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(entries => {
        entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
          observer?.unobserve(entry.target);
          // Keyboard navigation should expose the focused control immediately.
          if (!entry.target.contains(document.activeElement)) play(entry.target, 18, 480, Math.min(index, 3) * 45);
        });
      }, { threshold: 0.06 });
      document.querySelectorAll(
        ".section-intro, .destination-card, .trip-grid > *, .manifesto-content > div, .how-heading, .step, .story-feature, .story-small, .final-cta, .wr-location-card, .wr-post-card",
      ).forEach(element => {
        if (element.getBoundingClientRect().top >= window.innerHeight) observer?.observe(element);
      });
    });
    const focus = (event: FocusEvent) => {
      if (!(event.target instanceof Node)) return;
      for (const animation of animations) {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (target?.contains(event.target)) { animation.cancel(); animations.delete(animation); }
      }
    };
    preference.addEventListener("change", stop);
    document.addEventListener("focusin", focus);
    return () => {
      cancelAnimationFrame(frame);
      stop();
      preference.removeEventListener("change", stop);
      document.removeEventListener("focusin", focus);
    };
  }, [route]);
}
