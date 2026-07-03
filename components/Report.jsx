"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REPORT_HTML } from "../lib/reportHtml";

export default function Report() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rafIds = [];
    const observers = [];
    const q = (sel) => Array.from(root.querySelectorAll(sel));

    gsap.registerPlugin(ScrollTrigger);

    /* ---------- count-up (driven by GSAP) ---------- */
    const runCount = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const target = parseFloat(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      if (reduce) {
        el.textContent = target.toLocaleString() + suffix;
        return;
      }
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 1.4,
        ease: "power2.out",
        onUpdate() {
          el.textContent = Math.round(obj.v).toLocaleString() + suffix;
        },
      });
    };
    const counters = q("[data-count]");

    if (reduce) {
      q(".rv").forEach((el) => el.classList.add("in"));
      counters.forEach(runCount);
    } else {
      /* hero entrance timeline */
      const heroItems = q(".hero .rv");
      gsap.set(heroItems, { opacity: 0, y: 22 });
      gsap.to(heroItems, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });

      /* Scroll-triggered reveals for everything below the hero.
         Per-element triggers (not ScrollTrigger.batch) so nothing is ever
         left hidden on fast/instant scrolls, anchor jumps, or a reload
         mid-page — each element resolves its own state on refresh. */
      const revealItems = q(".rv").filter((el) => !el.closest(".hero"));
      revealItems.forEach((el) => {
        gsap.set(el, { opacity: 0, y: 22 });
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      /* count up as each stat scrolls into view */
      counters.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => runCount(el),
        });
      });
    }

    /* ---------- hero contour canvas ---------- */
    const cv = root.querySelector("#contours");
    if (cv) {
      const ctx = cv.getContext("2d");
      let W, H, t = 0;
      const dpr = window.devicePixelRatio || 1;
      const resize = () => {
        W = cv.width = cv.offsetWidth * dpr;
        H = cv.height = cv.offsetHeight * dpr;
      };
      resize();
      window.addEventListener("resize", resize);
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        const lines = 26;
        for (let i = 0; i < lines; i++) {
          const yBase = (H / lines) * i;
          ctx.beginPath();
          for (let x = 0; x <= W; x += 14 * dpr) {
            const y =
              yBase +
              Math.sin(x * 0.0016 + i * 0.5 + t) * 26 * dpr +
              Math.sin(x * 0.0041 + i * 0.8 - t * 0.6) * 13 * dpr;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const edge = i / lines;
          const alpha = 0.06 + 0.16 * Math.pow(Math.sin(edge * Math.PI), 1.2);
          const amber = Math.abs(edge - 0.42) < 0.14;
          ctx.strokeStyle = amber
            ? "rgba(230,162,60," + (alpha + 0.06) + ")"
            : "rgba(120,190,200," + alpha + ")";
          ctx.lineWidth = (amber ? 1.3 : 0.8) * dpr;
          ctx.stroke();
        }
        t += 0.0045;
        rafIds.push(requestAnimationFrame(draw));
      };
      if (reduce) {
        t = 0.8;
        draw();
      } else {
        draw();
      }
    }

    /* ---------- signature "living map" canvas ---------- */
    const sc = root.querySelector("#sigcanvas");
    if (sc) {
      const g = sc.getContext("2d");
      let sW, sH, st = 0, running = false;
      let pins = [];
      const dpr = window.devicePixelRatio || 1;
      const seed = [0.31, 1.7, 2.9, 4.2, 0.9, 5.1, 3.6]; // deterministic pin phases
      const sresize = () => {
        sW = sc.width = sc.offsetWidth * dpr;
        sH = sc.height = sc.offsetHeight * dpr;
        pins = [];
        const pts = [
          [0.22, 0.3], [0.68, 0.24], [0.44, 0.55], [0.8, 0.66],
          [0.18, 0.72], [0.57, 0.8], [0.34, 0.42],
        ];
        for (let i = 0; i < pts.length; i++)
          pins.push({ x: pts[i][0], y: pts[i][1], ph: seed[i] });
      };
      sresize();
      window.addEventListener("resize", sresize);
      const sdraw = () => {
        g.clearRect(0, 0, sW, sH);
        g.strokeStyle = "rgba(138,160,168,.10)";
        g.lineWidth = 1 * dpr;
        for (let gx = 0; gx <= sW; gx += sW / 10) {
          g.beginPath();
          g.moveTo(gx, 0);
          g.lineTo(gx, sH);
          g.stroke();
        }
        for (let gy = 0; gy <= sH; gy += sH / 8) {
          g.beginPath();
          g.moveTo(0, gy);
          g.lineTo(sW, gy);
          g.stroke();
        }
        const sweepX = (Math.sin(st * 0.5) * 0.5 + 0.5) * sW;
        const grad = g.createLinearGradient(
          sweepX - 60 * dpr, 0, sweepX + 60 * dpr, 0
        );
        grad.addColorStop(0, "rgba(79,209,197,0)");
        grad.addColorStop(0.5, "rgba(79,209,197,.10)");
        grad.addColorStop(1, "rgba(79,209,197,0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, sW, sH);
        pins.forEach((p) => {
          const px = p.x * sW, py = p.y * sH;
          const pulse = Math.sin(st * 1.6 + p.ph) * 0.5 + 0.5;
          g.beginPath();
          g.arc(px, py, (6 + pulse * 16) * dpr, 0, 6.2832);
          g.strokeStyle = "rgba(230,162,60," + (0.5 - pulse * 0.42) + ")";
          g.lineWidth = 1.4 * dpr;
          g.stroke();
          g.beginPath();
          g.arc(px, py, 3.2 * dpr, 0, 6.2832);
          g.fillStyle = "rgba(240,192,121,.95)";
          g.fill();
        });
        st += 0.016;
        if (running) rafIds.push(requestAnimationFrame(sdraw));
      };
      if (reduce) {
        st = 1.2;
        sdraw();
      } else if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting && !running) {
                running = true;
                sdraw();
              } else if (!e.isIntersecting) {
                running = false;
              }
            });
          },
          { threshold: 0.05 }
        );
        io.observe(sc);
        observers.push(io);
      } else {
        running = true;
        sdraw();
      }
    }

    /* ---------- typed prompt in the "after" mock ---------- */
    const typed = root.querySelector("#typed");
    if (typed) {
      const phrases = [
        "Buffer all monitoring wells by 1 km...",
        "Flag wells with anomalous levels this quarter...",
        "Show vegetation change since last year...",
      ];
      if (reduce) {
        typed.textContent = phrases[0];
      } else {
        let pi = 0, ci = 0, deleting = false, timer;
        const tick = () => {
          const word = phrases[pi];
          if (!deleting) {
            ci++;
            if (ci > word.length) {
              deleting = true;
              timer = setTimeout(tick, 1300);
              return;
            }
          } else {
            ci--;
            if (ci < 0) {
              deleting = false;
              pi = (pi + 1) % phrases.length;
              ci = 0;
            }
          }
          typed.textContent = word.slice(0, Math.max(0, ci));
          timer = setTimeout(tick, deleting ? 32 : 52);
        };
        tick();
        observers.push({ disconnect: () => clearTimeout(timer) });
      }
    }

    ScrollTrigger.refresh();

    /* ---------- cleanup ---------- */
    return () => {
      rafIds.forEach((id) => cancelAnimationFrame(id));
      observers.forEach((o) => o.disconnect && o.disconnect());
      ScrollTrigger.getAll().forEach((tr) => tr.kill());
    };
  }, []);

  return (
    <div ref={rootRef} dangerouslySetInnerHTML={{ __html: REPORT_HTML }} />
  );
}
