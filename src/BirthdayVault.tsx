"use client";
import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Stage = "closed" | "opening" | "travel" | "cake" | "celebrate";

/* ============================= MAIN ============================= */
export default function BirthdayVault() {
  const [stage, setStage] = useState<Stage>("closed");
  const [open, setOpen] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const fireworksRef = useRef<FireworksHandle>(null);

  /* Mouse parallax (global) */
  useEffect(() => {
    const el = worldRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--lx", `${x * 100}%`);
      el.style.setProperty("--ly", `${y * 100}%`);
      const tx = (x - 0.5) * 40;
      const ty = (y - 0.5) * 40;
      if (textRef.current) {
        textRef.current.style.transform = `perspective(900px) rotateY(${tx}deg) rotateX(${-ty}deg) translateZ(0)`;
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* Flow control */
  const start = () => {
    if (stage !== "closed") return;
    setStage("opening"); setOpen(true);
    // 1) open(1.1s) → 2) travel(1.8s) → 3) cake(1.2s) → 4) celebrate
    setTimeout(() => setStage("travel"), 1100);
    setTimeout(() => setStage("cake"), 1100 + 1800);
    setTimeout(() => setStage("celebrate"), 1100 + 1800 + 1200);
  };

  /* Fire fireworks when celebrate */
  useEffect(() => {
    if (stage === "celebrate") fireworksRef.current?.startShow();
  }, [stage]);

  /* click anywhere on safe to start */
  return (
    <section className="fixed inset-0 overflow-hidden select-none text-white"
      style={{
        background:
          "radial-gradient(1200px 800px at 28% 34%, rgba(0,150,255,.08), transparent 60%), radial-gradient(1000px 700px at 78% 18%, rgba(0,70,180,.12), transparent 55%), linear-gradient(180deg,#081020 0%,#021737 55%,#000914 100%)",
      }}
      onClick={start}
      title="Сейф-нд юу байгаа бол 🤫"
    >
      {/* NOISE overlay */}
      <Noise />

      <div ref={worldRef} className="relative h-full w-full grid place-items-center">
        {/* ---------- SAFE HERO ---------- */}
        <motion.div
          className="relative w-[72vmin] max-w-[820px] aspect-square"
          animate={{
            scale: stage === "travel" ? 2.4 : 1,
            y: stage === "travel" ? -40 : 0,
          }}
          transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {/* Cavity */}
          <div className="absolute inset-[6%] rounded-full"
            style={{
              background: `
                radial-gradient(100% 100% at var(--lx,50%) var(--ly,46%),
                  rgba(0,200,255,.16), transparent 55%),
                radial-gradient(85% 85% at 50% 55%, rgba(0,35,70,.78), rgba(0,0,0,.96) 70%)
              `,
              boxShadow:
                "inset 0 0 140px rgba(0,0,0,.72), inset 20px 30px 90px rgba(255,255,255,.06)",
            }}
          />
          {/* Door (thickness + face) */}
          <motion.div
            className="absolute inset-[6%] rounded-full origin-left preserve-3d"
            animate={{ rotateY: open ? -70 : 0 }}
            transition={{ duration: 1.1, ease: [0.22, 0.9, 0.2, 1] }}
          >
            <div className="absolute -inset-[1.6%] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,.92), rgba(12,44,88,.92) 35%, rgba(0,0,0,.96) 65%)",
                boxShadow:
                  "0 34px 120px rgba(0,0,0,.6), inset 6px 6px 24px rgba(255,255,255,.08), inset -14px -18px 50px rgba(0,0,0,.65)",
              }}
            />
            <div className="absolute inset-0 rounded-full"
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
            <div className="absolute inset-0 rounded-full"
              style={{
                WebkitMask:
                  "conic-gradient(from 300deg at 50% 50%, transparent 0deg, black 22deg, black 60deg, transparent 61deg)",
                background:
                  "radial-gradient(120% 120% at 40% 40%, rgba(255,255,255,.10), rgba(255,255,255,0) 60%)",
              }}
            />
            {/* wheel */}
            <div className="absolute inset-0 grid place-items-center z-20">
              <motion.div
                className="relative rounded-full grid place-items-center"
                style={{
                  width: "20vmin", height: "20vmin",
                  background:
                    "radial-gradient(50% 60% at 35% 30%, rgba(255,255,255,.25), rgba(255,255,255,0) 70%), radial-gradient(100% 100% at 50% 60%, rgba(0,0,0,.75), rgba(0,0,0,.88))",
                  boxShadow: "inset 0 0 10px rgba(255,255,255,.12), 0 24px 50px rgba(0,0,0,.6)",
                  border: "1px solid rgba(200,230,255,.18)",
                }}
                animate={{ rotate: open ? 30 : 0 }}
                transition={{ duration: 0.7 }}
              >
                <div className="relative w-3/4 h-3/4">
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
              </motion.div>
            </div>
          </motion.div>

          {/* Hinges */}
          {[
            { y: "18%", h: "16%" },
            { y: "66%", h: "16%" },
          ].map((h, i) => (
            <div key={i} className="absolute -left-[2%] w-[3.2%] rounded-[10px]"
              style={{
                top: h.y, height: h.h,
                background: "linear-gradient(90deg, #0a1526, #0b2a50 40%, #061425)",
                boxShadow:
                  "inset 4px 0 10px rgba(255,255,255,.08), inset -6px -6px 14px rgba(0,0,0,.6), 0 10px 18px rgba(0,0,0,.5)",
              }}
            />
          ))}

          {/* Parallax tunnel during travel */}
          <AnimatePresence>
            {stage === "travel" && <ParallaxTunnel />}
          </AnimatePresence>

          {/* Cake throw stage */}
          <AnimatePresence>
            {stage === "cake" && <CakeThrow />}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ---------- CELEBRATION PAGE ---------- */}
      <div className={`absolute inset-0 transition-opacity duration-600 ${stage === "celebrate" ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        {/* subtle BG + pattern */}
        <div className="absolute inset-0" style={{ background: `
          radial-gradient(800px 600px at 20% 20%, rgba(255,255,255,.04), transparent 60%),
          radial-gradient(800px 600px at 80% 15%, rgba(0,180,255,.05), transparent 60%),
          linear-gradient(180deg,#020a18 0%, #031b3b 60%, #01060e 100%)
        `}}/>
        <PatternText />

        {/* continuous balloons */}
        <Balloons />

        {/* fireworks show */}
        <Fireworks ref={fireworksRef} />

        {/* 3D parallax HAPPY BIRTHDAY */}
        <div ref={textRef} className="absolute inset-0 grid place-items-center z-30 will-change-transform">
          <div className="text-center">
            <div className="relative">
              {/* multi-layers for depth */}
              <h1 className="text-[8.8vmin] font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-yellow-300 to-pink-300 drop-shadow-[0_6px_22px_rgba(0,0,0,.65)]">
                ТӨРСӨН ӨДРИЙН МЭНД ХҮРГЬЕ ^^
              </h1>
              <div className="absolute inset-0 -z-10 blur-md opacity-60 text-[8.8vmin] font-black text-white/10">
                ТӨРСӨН ӨДРИЙН МЭНД ХҮРГЬЕ ^^
              </div>
            </div>
            <p className="mt-3 text-[2.6vmin] text-white/85">
              Ажлаа чин сэтгэлээсээ хийж, хамт олноо урам зоригтой, итгэлтэйгээр удирдаж ирсэн Танд төрсөн өдрийн баярын мэнд хүргэе! 🥳
            </p>
            <p className="mt-3 text-[2.6vmin] text-white/85">
            🎉✨ Та бол хамгийн шилдэг менежер! ✨🎉 [main-engineer]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================= Pieces ============================= */

/* Micro-noise overlay (SVG) */
function Noise() {
  return (
    <svg className="pointer-events-none fixed inset-0 w-full h-full opacity-[0.07] mix-blend-overlay" aria-hidden="true">
      <filter id="n">
        <feTurbulence baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" type="fractalNoise" seed="9" />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer><feFuncA type="table" tableValues="0 0.35" /></feComponentTransfer>
      </filter>
      <rect width="100%" height="100%" filter="url(#n)" />
    </svg>
  );
}

/* Travel tunnel: олон давхар PARALLAX ring */
function ParallaxTunnel() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: [0.2, 0.6, 0], scale: [1, 2.8, 3.6] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.8, ease: [0.2, 0.8, 0.2, 1] }}
      className="pointer-events-none absolute -inset-[20%] rounded-full z-20"
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(255,255,255,.18), transparent 18%), radial-gradient(circle at 50% 50%, rgba(0,220,255,.16), transparent 28%), radial-gradient(circle at 50% 50%, rgba(0,140,255,.14), transparent 38%), radial-gradient(circle at 50% 50%, rgba(0,100,200,.12), transparent 48%)",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        filter: "blur(10px)",
        mixBlendMode: "screen",
      }}
    />
  );
}

/* Cake: inline SVG, motion throw-in */
function CakeThrow() {
  return (
    <motion.div
      initial={{ scale: 0.2, rotate: -90, y: 400, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, y: 0, opacity: 1 }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ duration: 1.2, ease: [0.17, 0.84, 0.44, 1] }}
      className="absolute inset-0 flex items-center justify-center z-30"
    >
      <CakeSVG className="w-[32vmin] drop-shadow-[0_30px_60px_rgba(0,0,0,.5)]" />
    </motion.div>
  );
}
function CakeSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-label="Birthday Cake">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0f6" />
          <stop offset="1" stopColor="#ffc2e1" />
        </linearGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe59a" />
          <stop offset="1" stopColor="#ffb703" />
        </linearGradient>
        <linearGradient id="g3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7aa2" />
          <stop offset="1" stopColor="#b31362" />
        </linearGradient>
      </defs>
      {/* plate */}
      <ellipse cx="100" cy="170" rx="70" ry="12" fill="rgba(255,255,255,.4)" />
      {/* base cake */}
      <rect x="40" y="90" width="120" height="70" rx="14" fill="url(#g1)" stroke="#fff" strokeOpacity=".3" />
      {/* cream drips */}
      <path d="M40,110 C60,130 80,110 100,130 C120,110 140,130 160,110 L160,160 L40,160 Z" fill="url(#g3)" opacity=".85" />
      {/* top layer */}
      <rect x="60" y="60" width="80" height="40" rx="10" fill="url(#g1)" stroke="#fff" strokeOpacity=".4" />
      {/* candle */}
      <rect x="97" y="30" width="6" height="30" rx="3" fill="url(#g3)" />
      <ellipse cx="100" cy="27" rx="6" ry="10" fill="url(#g2)">
        <animate attributeName="opacity" values="1;0.6;1" dur="1.2s" repeatCount="indefinite" />
      </ellipse>
    </svg>
  );
}

/* Pattern “HAPPY BIRTHDAY” BG */
function PatternText() {
  return (
    <div
      className="absolute inset-0 opacity-[0.06] pointer-events-none select-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent 0, transparent 48px, rgba(255,255,255,.5) 49px, transparent 50px), repeating-linear-gradient(90deg, transparent 0, transparent 48px, rgba(255,255,255,.5) 49px, transparent 50px)",
        maskImage: "radial-gradient(1200px 800px at 50% 40%, black, transparent 70%)",
      }}
    >
      <div className="absolute inset-0 grid place-items-center text-[10vmin] font-black tracking-widest">
        <span className="opacity-30">HAPPY BIRTHDAY</span>
      </div>
    </div>
  );
}

/* Balloons: continuous random spawn (RAF-based) */
function Balloons() {
  const [items, setItems] = useState<
    { id: number; x: number; t: number; color: string; size: number; speed: number }[]
  >([]);
  const idRef = useRef(0);
  useEffect(() => {
    const colors = ["#ff6aa6", "#ffd166", "#66e5ff", "#9bffb0", "#c9b6ff"];
    const spawn = () => {
      const n = Math.floor(2 + Math.random() * 3);
      const now = performance.now();
      const next: any[] = [];
      for (let i = 0; i < n; i++) {
        next.push({
          id: ++idRef.current,
          x: Math.random() * 100,
          t: now,
          color: colors[(Math.random() * colors.length) | 0],
          size: 5 + Math.random() * 4, // vmin
          speed: 18 + Math.random() * 10, // s to travel
        });
      }
      setItems((prev) => [...prev, ...next].slice(-40)); // cap
    };
    const int = setInterval(spawn, 1200);
    return () => clearInterval(int);
  }, []);
  return (
    <>
      {items.map((b) => (
        <div key={b.id}
          className="absolute bottom-[-10vh] rounded-[50%/60%] shadow-[0_10px_20px_rgba(0,0,0,.35)]"
          style={{
            left: `${b.x}%`,
            width: `${b.size}vmin`,
            height: `${b.size * 1.3}vmin`,
            background: `linear-gradient(180deg, ${hex2rgba(b.color, 1)} 0%, ${hex2rgba(b.color, 0.7)} 100%)`,
            animation: `floatUp ${b.speed}s linear 0s infinite`,
          }}
        >
          <div className="absolute left-1/2 -bottom-[2.2vmin] w-[1px] h-[6vmin] bg-white/40" style={{ transform: "translateX(-50%)" }} />
        </div>
      ))}
      <style jsx>{`
        @keyframes floatUp {
          0%   { transform: translateY(10vh); opacity: .0; }
          10%  { opacity: .9; }
          100% { transform: translateY(-120vh); opacity: .9; }
        }
      `}</style>
    </>
  );
}

/* Fireworks: Удаан үргэлжлэх, сүртэй шоу */
type FireworksHandle = { startShow: () => void };
const Fireworks = forwardRef<FireworksHandle, {}>(function Fireworks(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parts = useRef<any[]>([]);
  const W = useRef(0), H = useRef(0);

  function burst(cx = W.current / 2, cy = H.current * 0.4) {
    const cols = ["#ff6aa6","#ffd166","#66e5ff","#9bffb0","#c9b6ff","#ffffff"];
    for (let i = 0; i < 200; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 6;
      parts.current.push({
        x: cx, y: cy,
        vx: Math.cos(ang)*spd, vy: Math.sin(ang)*spd,
        life: 90 + (Math.random()*50|0),
        color: cols[(Math.random()*cols.length)|0],
        size: 1 + Math.random()*2,
        trail: 6 + (Math.random()*6|0),
      });
    }
  }

  useImperativeHandle(ref, () => ({
    startShow: () => burst(),
  }));

  useEffect(() => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    W.current = c.width = window.innerWidth;
    H.current = c.height = window.innerHeight;

    const loop = () => {
      ctx.fillStyle = "rgba(0,0,0,.25)";
      ctx.fillRect(0,0,W.current,H.current);
      parts.current.forEach((p, i) => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life / 100;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        p.x += p.vx; p.y += p.vy; p.vy += 0.03;
        p.life--;
        if (p.life <= 0) parts.current.splice(i,1);
      });
      requestAnimationFrame(loop);
    };
    loop();
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-20 pointer-events-none"/>;
});


/* Utils */
function hex2rgba(hex: string, a=1) {
  const m = hex.replace("#",""); const n = parseInt(m.length===3 ? m.split("").map(x=>x+x).join("") : m, 16);
  const r=(n>>16)&255, g=(n>>8)&255, b=n&255; return `rgba(${r},${g},${b},${a})`;
}
