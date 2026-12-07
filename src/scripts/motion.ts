// Site motion: Lenis smooth scrolling + subtle GSAP scroll effects.
// Kept deliberately gentle (the brief asks for subtle motion and fast loading).
// Everything is skipped for visitors who turn on "reduce motion".
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // 1. Smooth scrolling (desktop wheel/trackpad; phones keep native touch scrolling)
  const header = document.querySelector<HTMLElement>('.site-header');
  const lenis = new Lenis({
    duration: 1.1,
    anchors: { offset: -((header?.offsetHeight ?? 72) + 12) },
  });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  // 2. Hero intro: headline, text and buttons rise in one after another
  const hero = gsap.utils.toArray<HTMLElement>('[data-hero] > *');
  if (hero.length) gsap.from(hero, { opacity: 0, y: 16, duration: 0.6, stagger: 0.08, ease: 'power2.out', delay: 0.1 });

  // 3. Scroll reveals: short fade-up, staggered when several enter together
  const reveals = gsap.utils.toArray<HTMLElement>('.reveal');
  gsap.set(reveals, { opacity: 0, y: 14 });
  ScrollTrigger.batch(reveals, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', overwrite: true }),
  });

  // 4. Key figures count up when they scroll into view
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? '';
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString('en-US') + suffix; },
    });
  });

  // 5. Gentle parallax on large photos marked data-parallax
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.fromTo(el, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  return () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
  };
});
