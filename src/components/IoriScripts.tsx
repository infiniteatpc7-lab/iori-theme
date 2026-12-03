"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    $?: unknown;
    jQuery?: unknown;
    WOW?: new () => { init: () => void };
    gsap?: {
      timeline: (opts?: Record<string, unknown>) => {
        set: (el: Element, vars: Record<string, unknown>) => void;
        fromTo: (
          el: Element,
          from: Record<string, unknown>,
          to: Record<string, unknown>
        ) => void;
        from: (el: Element | null, dur: number, vars: Record<string, unknown>) => void;
      };
    };
    TweenMax?: {
      staggerFromTo: (
        targets: NodeListOf<Element>,
        dur: number,
        from: Record<string, unknown>,
        to: Record<string, unknown>,
        stagger: number
      ) => void;
    };
    Elastic?: {
      easeOut: {
        config: (a: number, b: number) => unknown;
      };
    };
    ioriReinit?: () => void;
  }
}

export default function IoriScripts() {
  const pathname = usePathname();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Hide preloader if still visible
      const preloader = document.getElementById("preloader-active");
      if (preloader) {
        preloader.style.display = "none";
      }

      // Re-init WOW animations on route navigation
      if (typeof window !== "undefined" && window.WOW) {
        try {
          new window.WOW().init();
        } catch {
          // ignore if WOW not yet loaded
        }
      }

      // Re-init Swiper sliders on route navigation if not yet initialized
      if (typeof window !== "undefined" && (window as unknown as { Swiper?: new (el: Element, opts: Record<string, unknown>) => void }).Swiper) {
        const SwiperCtor = (window as unknown as { Swiper: new (el: Element, opts: Record<string, unknown>) => void }).Swiper;
        document.querySelectorAll(".swiper-group-8").forEach((el) => {
          if (!el.classList.contains("swiper-initialized")) {
            new SwiperCtor(el, {
              spaceBetween: 30,
              slidesPerView: 8,
              slidesPerGroup: 1,
              loop: true,
              pagination: { el: ".swiper-pagination-group-8", clickable: true },
              autoplay: { delay: 2500, disableOnInteraction: false },
              breakpoints: {
                1199: { slidesPerView: 8 },
                800: { slidesPerView: 6 },
                600: { slidesPerView: 5 },
                400: { slidesPerView: 4 },
                350: { slidesPerView: 2 },
                150: { slidesPerView: 2 },
              },
            });
          }
        });
        document.querySelectorAll(".swiper-group-3").forEach((el) => {
          if (!el.classList.contains("swiper-initialized")) {
            new SwiperCtor(el, {
              spaceBetween: 30,
              slidesPerView: 3,
              slidesPerGroup: 1,
              loop: true,
              pagination: { el: ".swiper-pagination-group-3", clickable: true },
              autoplay: { delay: 3000, disableOnInteraction: false },
              breakpoints: {
                1199: { slidesPerView: 3 },
                800: { slidesPerView: 2 },
                400: { slidesPerView: 1 },
                150: { slidesPerView: 1 },
              },
            });
          }
        });
      }

      // Re-run GSAP .text-anim staggered reveal (since DOMContentLoaded already fired)
      if (typeof window !== "undefined" && window.TweenMax && window.Elastic) {
        const textAnimEl = document.querySelector(".text-anim") as HTMLElement | null;
        if (textAnimEl && !textAnimEl.dataset.animDone) {
          textAnimEl.dataset.animDone = "1";
          const raw = textAnimEl.innerText;
          const words = raw.split(/\s+/).filter(Boolean);
          textAnimEl.innerHTML = words
            .map((word) => {
              const chars = Array.from(word)
                .map((ch) => `<div>${ch}</div>`)
                .join("");
              return `<span style="display:inline-block;white-space:nowrap">${chars}</span>`;
            })
            .join(" ");
          const targetsDiv = textAnimEl.querySelectorAll("div");
          window.TweenMax.staggerFromTo(
            targetsDiv,
            2,
            { opacity: 0, y: 90, ease: window.Elastic.easeOut.config(1.2, 0.5) },
            { opacity: 1, y: 0, ease: window.Elastic.easeOut.config(1.2, 0.5) },
            0.03
          );
        }
      }

      // Re-run GSAP .img-reveal IntersectionObserver
      if (typeof window !== "undefined" && window.gsap) {
        const revealEls = document.querySelectorAll(".img-reveal");
        if (revealEls.length > 0) {
          const revealObserver = new IntersectionObserver(
            (entries, self) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting || !window.gsap) return;
                const container = entry.target;
                const img = container.querySelector("img");
                const easeInOut = "power3.out";
                const revealAnim = window.gsap.timeline({ ease: easeInOut });
                revealAnim.set(container, { visibility: "visible" });
                revealAnim.fromTo(
                  container,
                  {
                    clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
                    webkitClipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
                  },
                  {
                    clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                    webkitClipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                    duration: 1,
                    ease: easeInOut,
                  }
                );
                if (img) {
                  revealAnim.from(img, 4, {
                    scale: 1.4,
                    ease: easeInOut,
                    delay: -1,
                  });
                }
                self.unobserve(container);
              });
            },
            { root: null, rootMargin: "0px", threshold: 0.3 }
          );
          revealEls.forEach((el) => revealObserver.observe(el));
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <Script src="/assets/js/vendors/modernizr-3.6.0.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/bootstrap.bundle.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/waypoints.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/wow.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/magnific-popup.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/perfect-scrollbar.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/select2.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/isotope.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/scrollup.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/swiper-bundle.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/slick.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/counterup.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/noUISlider.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/gsap.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/TweenMax.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendors/custom-parallax.js" strategy="afterInteractive" />
      <Script src="/assets/js/ali-animation.js" strategy="afterInteractive" />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
