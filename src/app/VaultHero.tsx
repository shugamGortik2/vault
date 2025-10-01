"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

/**
 * Stages:
 * - "closed"    : vault idle
 * - "opening"   : door opens (1.1s)
 * - "travel"    : parallax zoom through tunnel (1.8s)
 * - "cake"      : cake flies forward (1.4s)
 * - "celebrate" : confetti, balloons, greeting
 */
type Stage = "closed" | "opening" | "travel" | "cake" | "celebrate";

export default function VaultHero() {
  const [stage, setStage] = useState<Stage>("closed");
  const mountRef = useRef<HTMLDivElement>(null);
  const confettiRef = useRef<ConfettiHandle | null>(null);

  // mouse parallax for lighting and depth cues
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    el.style.setProperty("--lx", "50%");
    el.style.setProperty("--ly", "45%");
    el.style.setProperty("--px", "0px");
    el.style.setProperty("--py", "0px");

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      el.style.setProperty("--lx", `${relX * 100}%`);
      el.style.setProperty("--ly", `${relY * 100}%`);
      el.style.setProperty("--px", `${(relX - 0.5) * 80}px`);
      el.style.setProperty("--py", `${(relY - 0.5) * 60}px`);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // fire confetti once celebration starts
  useEffect(() => {
    if (stage === "celebrate") {
      confettiRef.current?.burst();
    }
  }, [stage]);

  useEffect(() => {
    let timeoutId: number | undefined;

    if (stage === "opening") {
      timeoutId = window.setTimeout(() => setStage("travel"), 1100);
    } else if (stage === "travel") {
      timeoutId = window.setTimeout(() => setStage("cake"), 1800);
    } else if (stage === "cake") {
      timeoutId = window.setTimeout(() => setStage("celebrate"), 1400);
    }

    return () => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, [stage]);


  const open = stage !== "closed";
  const heroScaleClass =
    stage === "travel"
      ? "scale-[1.6]"
      : stage === "cake"
      ? "scale-[1.8]"
      : stage === "celebrate"
      ? "scale-[1.9]"
      : "scale-100";
  const heroOpacityClass = stage === "cake" || stage === "celebrate" ? "opacity-0" : "opacity-100";
  const showCelebration = stage === "cake" || stage === "celebrate";


  const handleClick = () => {
    if (stage !== "closed") return;
    setStage("opening");
  };
  return (
    <section
      className="fixed inset-0 overflow-hidden select-none text-white"
      onClick={handleClick}
    >
      {/* === HERO (safe) === */}
      <div
        ref={mountRef}
        className={`absolute inset-0 grid place-items-center transition-[transform,opacity] duration-[1800ms] ease-[cubic-bezier(.2,.8,.2,1)] relative
          ${heroScaleClass} ${heroOpacityClass}`}
        style={{
          background:
            "radial-gradient(1200px 800px at 28% 34%, rgba(0,150,255,.08), transparent 60%), radial-gradient(1000px 700px at 78% 18%, rgba(0,70,180,.12), transparent 55%), linear-gradient(180deg,#081020 0%,#021737 55%,#000914 100%)",
          perspective: "1600px",
        }}
      >
        <ParallaxBackdrop stage={stage} />

        {/* Vault container */}
        <div className="relative w-[72vmin] max-w-[820px] aspect-square">
          {/* Back plate */}
          <div
            className="absolute inset-[6%] rounded-full"
            style={{
              background: `
                radial-gradient(100% 100% at var(--lx,50%) var(--ly,45%),
                  rgba(0,200,255,.16), transparent 55%),
                radial-gradient(85% 85% at 50% 55%, rgba(0,35,70,.78), rgba(0,0,0,.96) 70%)
              `,
              boxShadow:
                "inset 0 0 140px rgba(0,0,0,.72), inset 20px 30px 90px rgba(255,255,255,.06)",
            }}
          />

          {/* Door (thickness + face) */}
          <div
            className={`absolute inset-[6%] rounded-full origin-left preserve-3d transition-transform duration-[1100ms] ease-[cubic-bezier(.22,.9,.2,1)]
              ${open ? "rotate-y-70" : "rotate-y-0"}`}
          >
            {/* Edge + thickness */}
            <div
              className="absolute -left-[1.6%] -right-[1.6%] -top-[1.6%] -bottom-[1.6%] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,.92), rgba(12,44,88,.92) 35%, rgba(0,0,0,.96) 65%)",
                boxShadow:
                  "0 34px 120px rgba(0,0,0,.6), inset 6px 6px 24px rgba(255,255,255,.08), inset -14px -18px 50px rgba(0,0,0,.65)",
              }}
            />
            {/* Face */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `
                  radial-gradient(80% 80% at var(--lx,55%) var(--ly,40%),
                    rgba(130,220,255,.12), transparent 60%),
                  radial-gradient(95% 95% at 50% 55%, #072a4a, #0a1a30 72%),
                  conic-gradient(from 220deg at 50% 50%, rgba(255,255,255,.07), rgba(0,0,0,0) 25%, rgba(255,255,255,.06) 26%, rgba(0,0,0,0) 80%, rgba(255,255,255,.06) 100%)
                `,
                boxShadow:
                  "inset 0 -10px 40px rgba(0,0,0,.45), inset 0 18px 60px rgba(255,255,255,.08)",
              }}
            />
            {/* Glossy wedge */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                WebkitMask:
                  "conic-gradient(from 300deg at 50% 50%, transparent 0deg, black 22deg, black 60deg, transparent 61deg)",
                background:
                  "radial-gradient(120% 120% at 40% 40%, rgba(255,255,255,.10), rgba(255,255,255,0) 60%)",
              }}
            />
            {/* Lock wheel */}
            <div className="absolute inset-0 grid place-items-center z-20">
              <div
                className="relative rounded-full grid place-items-center"
                style={{
                  width: "20vmin",
                  height: "20vmin",
                  background:
                    "radial-gradient(50% 60% at 35% 30%, rgba(255,255,255,.25), rgba(255,255,255,0) 70%), radial-gradient(100% 100% at 50% 60%, rgba(0,0,0,.75), rgba(0,0,0,.88))",
                  boxShadow:
                    "inset 0 0 10px rgba(255,255,255,.12), 0 24px 50px rgba(0,0,0,.6)",
                  border: "1px solid rgba(200,230,255,.18)",
                }}
              >
                <div
                  className={`relative w-3/4 h-3/4 transition-transform duration-700 ${
                    open ? "rotate-[30deg]" : "rotate-0"
                  }`}
                >
                  {[0, 45, 90, 135].map((deg) => (
                    <span
                      key={deg}
                      className="absolute left-1/2 top-[8%] w-[0.9vmin] h-[70%] rounded-sm"
                      style={{
                        transform: `rotate(${deg}deg) translateX(-50%)`,
                        background:
                          "linear-gradient(180deg, rgba(210,240,255,0.95), rgba(40,120,200,0.95))",
                        boxShadow: "0 6px 12px rgba(0,0,0,.4)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Hinges */}
          {[
            { y: "18%", h: "16%" },
            { y: "66%", h: "16%" },
          ].map((h, i) => (
            <div
              key={i}
              className="absolute -left-[2%] w-[3.2%] rounded-[10px]"
              style={{
                top: h.y,
                height: h.h,
                background:
                  "linear-gradient(90deg, #0a1526, #0b2a50 40%, #061425)",
                boxShadow:
                  "inset 4px 0 10px rgba(255,255,255,.08), inset -6px -6px 14px rgba(0,0,0,.6), 0 10px 18px rgba(0,0,0,.5)",
              }}
            />
          ))}

          {/* Bolts */}
          {[
            "left-[12%] top-[18%]",
            "right-[12%] top-[18%]",
            "left-[16%] bottom-[14%]",
            "right-[16%] bottom-[14%]",
          ].map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-[3.4vmin] h-[3.4vmin] rounded-[10px]`}
              style={{
                background:
                  "radial-gradient(70% 70% at 35% 30%, rgba(255,255,255,.55), rgba(255,255,255,.22) 40%, rgba(30,120,200,1) 60%, #05213a 100%)",
                boxShadow:
                  "0 16px 34px rgba(0,0,0,.55), inset 0 0 10px rgba(255,255,255,.2)",
              }}
              aria-hidden="true"
            />
          ))}

          {/* TUNNEL travel overlay */}
          <Tunnel active={stage === "travel"} />
        </div>
      </div>

      {/* === CELEBRATION PAGE === */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          showCelebration ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Happy Birthday background (repeating) */}
        <div className="absolute inset-0" style={{ background: `
          radial-gradient(800px 600px at 20% 20%, rgba(255,255,255,.04), transparent 60%),
          radial-gradient(800px 600px at 80% 15%, rgba(0,180,255,.05), transparent 60%),
          linear-gradient(180deg,#020a18 0%, #031b3b 60%, #01060e 100%)
        `}}/>
        <BirthdayPattern />
        <Cake stage={stage} />

        {/* Confetti */}
        {showCelebration && <Confetti ref={confettiRef} />}

        {stage === "celebrate" && (
          <>
            {/* Balloons */}
            <Balloons />
            {/* Text */}
            <div className="relative h-full w-full grid place-items-center z-30">
              <div className="text-center px-6 animate-[textReveal_700ms_ease-out_200ms_forwards] opacity-0">
                <h1 className="text-[8vmin] font-black tracking-tight leading-none drop-shadow-[0_6px_22px_rgba(0,0,0,.6)]">
                  HAPPY BIRTHDAY!
                </h1>
                <p className="mt-3 text-[2.6vmin] text-white/85">
                  Wishing you a year full of joy, health, and brilliant wins.
                </p>
              </div>
            </div>
          </>
        )}
      </div>



      {/* keyframes */}
      <style jsx>{`
        @keyframes tunnel {
          0% { background-size: 4% 4%, 8% 8%, 12% 12%; opacity: 0; }
          20% { opacity: .55; }
          100% { background-size: 150% 150%, 260% 260%, 400% 400%; opacity: 0; }
        }
        @keyframes cakeThrow {
          0% { transform: translate3d(0, 70vh, -200px) scale(0.35) rotateX(16deg); opacity: 0; }
          35% { opacity: 1; }
          70% { transform: translate3d(0, -8vh, 0) scale(1.08); }
          100% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
        }
        @keyframes cakeFlame {
          0%, 100% { transform: translateX(-50%) scaleY(1); opacity: .8; }
          50% { transform: translateX(-50%) translateY(-8%) scaleY(1.15); opacity: 1; }
        }
        @keyframes textReveal {
          0% { transform: translateY(26px) scale(0.96); opacity: 0; }
          55% { opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        @keyframes floatUp {
          0% { transform: translateY(20%); }
          100% { transform: translateY(-110%); }
        }
        @keyframes sway {
          0% { transform: translateX(-10px); }
          50% { transform: translateX(10px); }
          100% { transform: translateX(-10px); }
        }
      `}</style>
    </section>
  );
}

/* ------------- Parallax travel backdrop ------------- */
function ParallaxBackdrop({ stage }: { stage: Stage }) {
  const active = stage === "travel" || stage === "cake" || stage === "celebrate";
  return (
    <div className="absolute inset-0 pointer-events-none select-none">
      <div
        className={`absolute inset-0 transition-[transform,opacity] duration-[1600ms] ease-[cubic-bezier(.2,.8,.2,1)] ${
          active ? "opacity-80" : "opacity-50"
        }`}
        style={{
          transform: active
            ? "translate3d(calc(var(--px, 0px) * -0.25), calc(var(--py, 0px) * -0.25), 0) scale(1.25)"
            : "translate3d(0px, 0px, 0) scale(1)",
          background:
            "radial-gradient(70% 70% at 22% 32%, rgba(0,180,255,0.18), transparent 70%), radial-gradient(65% 65% at 78% 24%, rgba(0,120,255,0.14), transparent 68%)",
          filter: "blur(12px)",
        }}
      />
      <div
        className="absolute inset-0 transition-[transform,opacity] duration-[1600ms] ease-[cubic-bezier(.2,.8,.2,1)] mix-blend-screen"
        style={{
          transform: active
            ? "translate3d(calc(var(--px, 0px) * 0.45), calc(var(--py, 0px) * 0.45), 0) scale(1.18)"
            : "translate3d(0px, 0px, 0) scale(1)",
          opacity: active ? 0.8 : 0.2,
          backgroundImage:
            "radial-gradient(900px 900px at 50% 60%, rgba(0,255,255,0.18), transparent 70%), repeating-conic-gradient(from 0deg, rgba(0,90,180,0.45) 0deg 6deg, transparent 6deg 12deg)",
        }}
      />
      <div
        className="absolute inset-0 transition-[transform,opacity] duration-[1600ms] ease-[cubic-bezier(.2,.8,.2,1)]"
        style={{
          transform: active
            ? "translate3d(calc(var(--px, 0px) * -0.65), calc(var(--py, 0px) * -0.65), 0) scale(1.35)"
            : "translate3d(0px, 0px, 0) scale(1)",
          opacity: active ? 0.55 : 0,
          backgroundImage:
            "linear-gradient(120deg, rgba(0,110,255,0.18) 0%, rgba(0,0,0,0) 65%), radial-gradient(1200px 900px at 50% 55%, rgba(255,255,255,0.08), transparent 70%)",
          filter: "blur(22px)",
        }}
      />
    </div>
  );
}

/* ------------- Cake launch ------------- */
function Cake({ stage }: { stage: Stage }) {
  if (stage !== "cake" && stage !== "celebrate") {
    return null;
  }
  const celebrating = stage === "celebrate";
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center pointer-events-none z-20 transition-opacity duration-700 ${
        celebrating ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <div
        className="relative w-[32vmin] max-w-[400px] drop-shadow-[0_30px_60px_rgba(0,0,0,.55)]"
        style={{
          animation: "cakeThrow 1400ms cubic-bezier(.22,.9,.3,1) forwards",
        }}
      >
        <div className="absolute inset-x-[-6vmin] bottom-[-4vmin] h-[2.6vmin] rounded-full bg-black/45 blur-[12px]" />
        <div
          className="absolute left-1/2 top-[-7.5vmin] w-[3.2vmin] h-[9.5vmin] rounded-[45%] bg-gradient-to-b from-[#fef0c8] to-[#f6b765] border border-white/10"
          style={{ transform: "translateX(-50%)" }}
        />
        <div
          className="absolute left-1/2 top-[-10.2vmin] w-[1.2vmin] h-[3.4vmin] rounded-full bg-gradient-to-b from-[#ffd66f] to-[#ff8a2c]"
          style={{ transform: "translateX(-50%)" }}
        />
        <div
          className="absolute left-1/2 top-[-11.5vmin] w-[1.8vmin] h-[1.8vmin] rounded-full bg-[#ffd36a]"
          style={{ transform: "translateX(-50%)", animation: "cakeFlame 900ms ease-in-out infinite" }}
        />
        <div className="relative mx-auto h-[10vmin] w-[28vmin] rounded-[32px] bg-gradient-to-b from-[#ff9daf] to-[#b33f63]">
          <div className="absolute inset-0 rounded-[32px] border border-white/8" />
          <div className="absolute inset-x-[12%] bottom-[-1.4vmin] h-[2.6vmin] rounded-full bg-black/35 blur-[8px]" />
          <div className="absolute inset-x-[10%] top-[1.6vmin] h-[1.4vmin] rounded-full bg-gradient-to-r from-white/70 via-white/15 to-white/70 opacity-80" />
        </div>
        <div className="relative mx-auto mt-[-2.6vmin] h-[8.4vmin] w-[22vmin] rounded-[28px] bg-gradient-to-b from-[#ffe9b8] to-[#f0b257]">
          <div className="absolute inset-x-[10%] top-[1.8vmin] h-[1.4vmin] rounded-full bg-white/65" />
          <div className="absolute inset-x-[16%] bottom-[1.4vmin] h-[1.1vmin] rounded-full bg-white/40" />
        </div>
        <div className="relative mx-auto mt-[-2.2vmin] h-[6.2vmin] w-[16vmin] rounded-[24px] bg-gradient-to-b from-[#fff7e6] to-[#ffc78d]">
          <div className="absolute inset-x-[14%] top-[1.2vmin] h-[1.2vmin] rounded-full bg-white/75" />
        </div>
      </div>
    </div>
  );
}

/* ------------- Tunnel overlay (gives travelling-through effect) ------------- */
function Tunnel({ active }: { active: boolean }) {
  return (
    <div
      className={`pointer-events-none absolute -inset-[10%] rounded-full ${
        active ? "" : "hidden"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(0,255,255,.25), transparent 30%), radial-gradient(circle at 50% 50%, rgba(0,180,255,.16), transparent 30%), radial-gradient(circle at 50% 50%, rgba(0,120,255,.12), transparent 30%)",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        filter: "blur(10px)",
        animation: "tunnel 1800ms cubic-bezier(.2,.8,.2,1) forwards",
        mixBlendMode: "screen",
      }}
    />
  );
}

/* ------------- Happy Birthday background pattern ------------- */
function BirthdayPattern() {
  return (
    <div
      className="absolute inset-0 opacity-[0.06] pointer-events-none select-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent 0, transparent 48px, rgba(255,255,255,.5) 49px, transparent 50px), repeating-linear-gradient(90deg, transparent 0, transparent 48px, rgba(255,255,255,.5) 49px, transparent 50px)",
        maskImage:
          "radial-gradient(1200px 800px at 50% 40%, black, transparent 70%)",
      }}
    >
      <div className="absolute inset-0 grid place-items-center text-[10vmin] font-black tracking-widest">
        <span className="opacity-30">HAPPY BIRTHDAY</span>
      </div>
    </div>
  );
}

/* ------------- Balloons ------------- */
function Balloons() {
  const items = Array.from({ length: 8 }).map((_, i) => ({
    left: `${8 + i * 11}%`,
    delay: `${(i % 5) * 600}ms`,
    color: [
      "linear-gradient(180deg,#ff6aa6,#b31362)",
      "linear-gradient(180deg,#ffd166,#d48b00)",
      "linear-gradient(180deg,#66e5ff,#0086c1)",
      "linear-gradient(180deg,#9bffb0,#11a26f)",
    ][i % 4],
  }));
  return (
    <div className="absolute inset-x-0 bottom-[-20vh] top-[40vh] pointer-events-none z-20">
      {items.map((b, i) => (
        <div
          key={i}
          className="absolute w-[6vmin] h-[8vmin] rounded-[50%/60%] shadow-[0_10px_20px_rgba(0,0,0,.35)]"
          style={{
            left: b.left,
            background: b.color,
            animation: `floatUp ${14 + (i % 4)}s linear ${b.delay} infinite`,
          }}
        >
          <div
            className="absolute left-1/2 -bottom-[2.2vmin] w-[1px] h-[6vmin] bg-white/40"
            style={{ transform: "translateX(-50%)" }}
          />
          <div
            className="absolute left-1/2 -bottom-[3vmin] w-[3vmin] h-[3vmin] rounded-full bg-white/4"
            style={{ transform: "translateX(-50%)", animation: "sway 4s ease-in-out infinite" }}
          />
        </div>
      ))}
    </div>
  );
}

/* ------------- Confetti (canvas) ------------- */
type ConfettiHandle = { burst: () => void };

const Confetti = forwardRef<ConfettiHandle>(function Confetti(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<(cx?: number, cy?: number) => void>(() => {});

  useImperativeHandle(
    ref,
    () => ({
      burst: () => {
        burstRef.current?.();
      },
    }),
    []
  );

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      a: number;
      col: string;
      life: number;
    };

    const particles: Particle[] = [];
    const colors = ["#00e5ff", "#ffd166", "#ff6aa6", "#9bffb0", "#ffffff"];
    let frame = 0;

    const burst = (centerX = canvas.width / 2, centerY = canvas.height / 2) => {
      for (let i = 0; i < 220; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 5;
        particles.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          r: 2 + Math.random() * 3,
          a: 1,
          col: colors[(Math.random() * colors.length) | 0],
          life: 120 + ((Math.random() * 60) | 0),
        });
      }
    };
    burstRef.current = burst;

    const tick = () => {
      frame = requestAnimationFrame(tick);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += 0.05;
        p.x += p.vx;
        p.y += p.vy;
        p.a *= 0.995;
        p.life -= 1;

        if (p.life <= 0 || p.y > canvas.height + 20) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(p.a, 0);
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      particles.length = 0;
      burstRef.current = () => {};
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-40"
      aria-hidden="true"
    />
  );
});




