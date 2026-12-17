"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import weave from "../../assets/textures/canvas.png";
import sunglasses from "../../assets/work/sunscreen-sunglasses.jpg";
import brewBox from "../../assets/work/brew-box-iced-coffee.jpg";
import bracelet from "../../assets/work/leather-pouch-bracelet.jpg";

// "Take the shot": three set-ups from real product shoots, side by side on a
// woven dark-brown band. Over them the cursor becomes a camera viewfinder
// (four cream corner brackets and a centre cross) that turns gold and
// tightens when it holds still, as if focusing. A click (or a tap, or Enter
// with the arrow keys to aim) fires a soft shutter flash and drops a print
// of exactly what was framed onto the table below: a cream mat with the
// brand's gold inset frame and the set-up's name. Prints can be picked up and
// tossed; they slide, bounce off the table's edges, lean while they move and
// settle straight. Eight at most; the oldest leaves first.
// Reduced motion: no flash, prints land in place and don't slide.

const SET = [
  { src: sunglasses, alt: "Sunscreen and sunglasses in bright sun", name: "Sun care" },
  { src: brewBox, alt: "An iced coffee beside a brew box", name: "Iced coffee" },
  { src: bracelet, alt: "A gold bracelet on a leather pouch", name: "Leather and gold", wide: true },
];
const SIZES = "(min-width: 1024px) 400px, 50vw";
const MAX_PRINTS = 8;
const FRICTION = 0.9; // velocity kept per 60fps frame

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

// Print window size for the current layout (a 3:4 photo in a cream mat)
const printSize = (wide) => (wide ? { w: 112, h: 150 } : { w: 84, h: 112 });
const MAT = { side: 8, bottom: 34 };

const draw = (b) => {
  if (b.el) b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.a}deg) scale(${b.held ? 1.04 : 1})`;
};

// One step of the physics: slide with friction, bounce off the table's
// edges once landed, lean into the movement and settle straight. Returns
// whether anything is still moving.
const stepBodies = (bodies, box, dt) => {
  const k = Math.pow(FRICTION, dt);
  let moving = false;
  bodies.forEach((b) => {
    if (b.held) {
      b.a += (clamp(b.vx * 0.9, -9, 9) - b.a) * 0.25;
      b.vx *= 0.8;
      b.vy *= 0.8;
      draw(b);
      moving = true;
      return;
    }
    b.vx *= k;
    b.vy *= k;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (!b.landed && b.x >= box.left && b.x <= box.right && b.y >= box.top && b.y <= box.bottom) b.landed = true;
    if (b.landed) {
      if (b.x < box.left) { b.x = box.left; b.vx = Math.abs(b.vx) * 0.45; }
      if (b.x > box.right) { b.x = box.right; b.vx = -Math.abs(b.vx) * 0.45; }
      if (b.y < box.top) { b.y = box.top; b.vy = Math.abs(b.vy) * 0.45; }
      if (b.y > box.bottom) { b.y = box.bottom; b.vy = -Math.abs(b.vy) * 0.45; }
    }
    // Lean into the movement, settle straight
    b.a += (clamp(b.vx * 0.9, -9, 9) - b.a) * 0.2;
    const still = Math.hypot(b.vx, b.vy) < 0.04 && Math.abs(b.a) < 0.05;
    if (still) {
      b.vx = 0;
      b.vy = 0;
      b.a = 0;
    } else {
      moving = true;
    }
    draw(b);
  });
  return moving;
};

const OnSet = () => {
  const [prints, setPrints] = useState([]);
  const [flash, setFlash] = useState(0);
  const [message, setMessage] = useState("");

  const stageRef = useRef(null);
  const setRef = useRef(null);
  const tableRef = useRef(null);
  const finderRef = useRef(null);
  const photoRefs = useRef([]);
  const aim = useRef({ x: 0.5, y: 0.5 }); // the viewfinder's centre, as a share of the set
  const lockTimer = useRef(0);
  const bodies = useRef(new Map()); // print id -> { x, y, vx, vy, a, el, landed, held }
  const raf = useRef(0);
  const last = useRef(0);
  const bounds = useRef(null);
  const zTop = useRef(1);
  const count = useRef(0);
  const reduced = useRef(false);

  // The viewfinder frame: about a fifth of the set's width, 3:4
  const frameSize = () => {
    const w = clamp(setRef.current.clientWidth * 0.19, 92, 150);
    return { w, h: (w * 4) / 3 };
  };

  // Put the viewfinder at the aim point (kept inside the set)
  const placeFinder = useCallback(() => {
    const set = setRef.current;
    const finder = finderRef.current;
    if (!set || !finder) return;
    const { w, h } = frameSize();
    const x = clamp(aim.current.x * set.clientWidth, w / 2, set.clientWidth - w / 2);
    const y = clamp(aim.current.y * set.clientHeight, h / 2, set.clientHeight - h / 2);
    finder.style.width = `${w}px`;
    finder.style.height = `${h}px`;
    finder.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0)`;
    return { x, y, w, h };
  }, []);

  // Focus: gold and slightly tighter once the viewfinder holds still
  const unlock = () => {
    finderRef.current?.removeAttribute("data-locked");
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => finderRef.current?.setAttribute("data-locked", ""), 260);
  };

  // The table's edges, in stage coordinates
  const measure = useCallback(() => {
    const stage = stageRef.current.getBoundingClientRect();
    const table = tableRef.current.getBoundingClientRect();
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const { w, h } = printSize(wide);
    const pw = w + MAT.side * 2;
    const ph = h + MAT.side + MAT.bottom;
    const pad = 14;
    bounds.current = {
      left: table.left - stage.left + pad,
      top: table.top - stage.top + pad,
      right: table.right - stage.left - pad - pw,
      bottom: table.bottom - stage.top - pad - ph,
      pw,
      ph,
      wide,
    };
  }, []);

  // The physics loop: runs only while something is moving
  const kick = useCallback(() => {
    if (raf.current) return;
    last.current = performance.now();
    const tick = (now) => {
      const dt = Math.min(48, now - last.current) / 16.67;
      last.current = now;
      raf.current = stepBodies(bodies.current, bounds.current, dt) ? requestAnimationFrame(tick) : 0;
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  // Set up: reduced motion, the viewfinder's first place, resizes
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = motion.matches;
    placeFinder();
    measure();
    const onResize = () => {
      placeFinder();
      measure();
      const box = bounds.current;
      bodies.current.forEach((b) => {
        b.x = clamp(b.x, box.left, Math.max(box.left, box.right));
        b.y = clamp(b.y, box.top, Math.max(box.top, box.bottom));
        b.landed = true;
        draw(b);
      });
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(stageRef.current);
    const live = raf;
    const lock = lockTimer;
    return () => {
      observer.disconnect();
      cancelAnimationFrame(live.current);
      clearTimeout(lock.current);
    };
  }, [measure, placeFinder]);

  const aimAt = (clientX, clientY) => {
    const r = setRef.current.getBoundingClientRect();
    aim.current = { x: (clientX - r.left) / r.width, y: (clientY - r.top) / r.height };
    placeFinder();
    unlock();
  };

  // Take the photo: work out what the frame covers, and throw a print of it
  const shoot = () => {
    const spot = placeFinder();
    if (!spot) return;
    measure();
    const box = bounds.current;
    const setRect = setRef.current.getBoundingClientRect();
    const stageRect = stageRef.current.getBoundingClientRect();
    const { w: pw, h: ph } = printSize(box.wide);
    const scale = pw / spot.w;
    const frameLeft = spot.x - spot.w / 2;
    const frameTop = spot.y - spot.h / 2;

    let caption = SET[0].name;
    const photos = [];
    photoRefs.current.forEach((el, i) => {
      if (!el || el.offsetParent === null) return; // hidden on phones
      const r = el.getBoundingClientRect();
      const left = r.left - setRect.left;
      const top = r.top - setRect.top;
      if (spot.x >= left && spot.x <= left + r.width) caption = SET[i].name;
      photos.push({
        i,
        left: (left - frameLeft) * scale,
        top: (top - frameTop) * scale,
        width: r.width * scale,
        height: r.height * scale,
      });
    });

    count.current += 1;
    const id = count.current;
    // From the viewfinder, thrown to a free-ish spot on the table
    const startX = setRect.left - stageRect.left + spot.x - box.pw / 2;
    const startY = setRect.top - stageRect.top + spot.y - box.ph / 2;
    const tx = box.left + Math.random() * Math.max(0, box.right - box.left);
    const ty = box.top + Math.random() * Math.max(0, box.bottom - box.top);
    const body = reduced.current
      ? { x: tx, y: ty, vx: 0, vy: 0, a: 0, landed: true }
      : {
          x: startX,
          y: startY,
          vx: ((tx - startX) * (1 - FRICTION)) / FRICTION,
          vy: ((ty - startY) * (1 - FRICTION)) / FRICTION,
          a: 0,
          landed: false,
        };
    bodies.current.set(id, { ...body, el: null, held: false });

    setPrints((list) => {
      const next = [...list, { id, caption, photos, pw, ph }];
      const gone = next.slice(0, Math.max(0, next.length - MAX_PRINTS));
      gone.forEach((p) => bodies.current.delete(p.id));
      return next.slice(-MAX_PRINTS);
    });
    setFlash((f) => f + 1);
    setMessage(`Photo taken of ${caption.toLowerCase()}. ${Math.min(prints.length + 1, MAX_PRINTS)} on the table.`);
  };

  const register = (id) => (el) => {
    const b = bodies.current.get(id);
    if (!b || !el || b.el === el) return;
    b.el = el;
    el.style.zIndex = String(++zTop.current);
    draw(b);
    kick();
  };

  // Picking up and tossing a print
  const grab = (id) => (e) => {
    const b = bodies.current.get(id);
    if (!b) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    measure();
    const stage = stageRef.current.getBoundingClientRect();
    b.held = true;
    b.landed = true;
    b.grab = { dx: e.clientX - stage.left - b.x, dy: e.clientY - stage.top - b.y };
    b.t = performance.now();
    b.el.style.zIndex = String(++zTop.current);
    kick();
  };

  const drag = (id) => (e) => {
    const b = bodies.current.get(id);
    if (!b?.held) return;
    const stage = stageRef.current.getBoundingClientRect();
    const box = bounds.current;
    const now = performance.now();
    const frames = Math.max(0.25, (now - b.t) / 16.67);
    const x = clamp(e.clientX - stage.left - b.grab.dx, box.left, box.right);
    const y = clamp(e.clientY - stage.top - b.grab.dy, box.top, box.bottom);
    b.vx = b.vx * 0.5 + ((x - b.x) / frames) * 0.5;
    b.vy = b.vy * 0.5 + ((y - b.y) / frames) * 0.5;
    b.x = x;
    b.y = y;
    b.t = now;
    draw(b);
  };

  const drop = (id) => () => {
    const b = bodies.current.get(id);
    if (!b) return;
    b.held = false;
    if (reduced.current || performance.now() - b.t > 90) {
      // Let go after holding still: it stays put
      b.vx = 0;
      b.vy = 0;
    } else {
      b.vx = clamp(b.vx, -40, 40);
      b.vy = clamp(b.vy, -40, 40);
    }
    draw(b);
    kick();
  };

  const clear = () => {
    bodies.current.clear();
    setPrints([]);
    setMessage("The table is clear.");
  };

  const onKeyDown = (e) => {
    const moves = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    aim.current = { x: clamp(aim.current.x + move[0], 0, 1), y: clamp(aim.current.y + move[1], 0, 1) };
    placeFinder();
    unlock();
  };

  return (
    <section aria-labelledby="onset-heading" className="relative isolate overflow-hidden px-6 section-y text-light lg:px-[86px]">
      {/* Dark brown with a linen weave pressed into it */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-dark">
        <Image src={weave} alt="" fill sizes="100vw" className="object-cover contrast-[2.2] mix-blend-multiply" />
      </div>

      <div className="mx-auto max-w-[1180px]">
        <header className="grid gap-y-6 lg:grid-cols-2 lg:items-end lg:gap-x-16">
          <div>
            <p className="type-label text-light">On set</p>
            <h2 id="onset-heading" className="mt-5 type-h2">
              Take the shot, <span className="italic text-gold">keep the print</span>
            </h2>
          </div>
          <p className="max-w-[470px] text-pretty type-body text-light/85">
            Three set-ups from my product shoots. Frame anything you like and
            take the photo. Your print lands on the table, so pick it up and
            move it around.
          </p>
        </header>

        <div ref={stageRef} className="relative mt-14 lg:mt-16">
          {/* The set: a button, so a click, a tap or Enter takes the photo */}
          <button
            ref={setRef}
            type="button"
            aria-label="Take a photo of the set. Arrow keys move the viewfinder."
            onClick={shoot}
            onKeyDown={onKeyDown}
            onPointerMove={(e) => e.pointerType === "mouse" && aimAt(e.clientX, e.clientY)}
            onPointerDown={(e) => e.pointerType !== "mouse" && aimAt(e.clientX, e.clientY)}
            className="relative grid h-[300px] w-full touch-pan-y grid-cols-2 gap-[3px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-[380px] lg:h-[460px] lg:grid-cols-3 pointer-fine:cursor-none"
          >
            {SET.map((photo, i) => (
              <span
                key={photo.name}
                ref={(el) => {
                  photoRefs.current[i] = el;
                }}
                className={`relative block overflow-hidden ${photo.wide ? "hidden lg:block" : ""}`}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes={SIZES} className="object-cover" />
              </span>
            ))}

            {/* Shutter flash */}
            {flash > 0 && (
              <span
                key={flash}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-white opacity-0 motion-safe:animate-[shutter-flash_0.45s_ease-out]"
              />
            )}

            {/* The viewfinder */}
            <span
              ref={finderRef}
              aria-hidden="true"
              className="group pointer-events-none absolute left-0 top-0 block"
            >
              <span className="absolute inset-0 block transition-transform duration-300 ease-out group-data-locked:scale-[0.93] motion-reduce:transition-none">
                {[
                  "left-0 top-0 border-l-2 border-t-2",
                  "right-0 top-0 border-r-2 border-t-2",
                  "bottom-0 left-0 border-b-2 border-l-2",
                  "bottom-0 right-0 border-b-2 border-r-2",
                ].map((corner) => (
                  <span
                    key={corner}
                    className={`absolute block size-[22px] border-light transition-colors duration-300 group-data-locked:border-gold motion-reduce:transition-none ${corner}`}
                  />
                ))}
              </span>
              <span className="absolute left-1/2 top-1/2 block h-px w-4 -translate-x-1/2 bg-light/90" />
              <span className="absolute left-1/2 top-1/2 block h-4 w-px -translate-y-1/2 bg-light/90" />
            </span>
          </button>

          {/* The table the prints land on */}
          <div ref={tableRef} className="relative mt-[3px] h-[300px] bg-black/25 lg:h-[330px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-gold/40" />
            {prints.length === 0 && (
              <p className="absolute inset-0 grid place-items-center px-6 text-center type-tagline text-light/75">
                Your prints land here
              </p>
            )}
          </div>

          {/* The prints, above the set and the table */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {prints.map((p) => (
              <div
                key={p.id}
                ref={register(p.id)}
                onPointerDown={grab(p.id)}
                onPointerMove={drag(p.id)}
                onPointerUp={drop(p.id)}
                onPointerCancel={drop(p.id)}
                className="pointer-events-auto absolute left-0 top-0 cursor-grab touch-none select-none border border-dark/30 bg-light active:cursor-grabbing"
                style={{ padding: `${MAT.side}px ${MAT.side}px ${MAT.bottom}px`, willChange: "transform" }}
              >
                <div className="relative overflow-hidden bg-dark" style={{ width: p.pw, height: p.ph }}>
                  {p.photos.map((ph) => (
                    <div key={ph.i} className="absolute" style={{ left: ph.left, top: ph.top, width: ph.width, height: ph.height }}>
                      <Image src={SET[ph.i].src} alt="" fill sizes={SIZES} draggable={false} className="object-cover" />
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-[3px] border border-gold/60" />
                <p className="absolute inset-x-0 bottom-[9px] text-center font-display text-[13px] italic text-dark">
                  {p.caption}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="type-label text-light/80">
            <span className="pointer-coarse:hidden">Click to shoot, drag a print to toss it</span>
            <span className="hidden pointer-coarse:inline">Tap to shoot, drag a print to toss it</span>
          </p>
          {prints.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="cursor-pointer border-b border-gold pb-1 type-label text-light transition-colors duration-300 hover:text-gold motion-reduce:transition-none"
            >
              Clear the table
            </button>
          )}
        </div>
        <p aria-live="polite" className="sr-only">
          {message}
        </p>
      </div>
    </section>
  );
};

export default OnSet;
