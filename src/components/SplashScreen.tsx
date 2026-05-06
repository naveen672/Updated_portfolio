import { useEffect, useState, useMemo } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

interface LiquidBlob {
  id: number;
  delay: number;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<"init" | "expand" | "flow" | "fade">("init");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Generate liquid blobs
  const liquidBlobs = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      id: i,
      delay: i * 0.4,
    }));
  }, []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("expand"), 100),
      setTimeout(() => setPhase("flow"), 800),
      setTimeout(() => setPhase("fade"), 3200),
      setTimeout(() => onComplete(), 3700),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        phase === "fade" ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      {/* Liquid Glass Background Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* SVG-based liquid waves */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <filter id="liquidGlow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3" />
              </feComponentTransfer>
            </filter>
            <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(195 85% 45% / 0.15)" />
              <stop offset="50%" stopColor="hsl(180 50% 50% / 0.1)" />
              <stop offset="100%" stopColor="hsl(195 85% 45% / 0.08)" />
            </linearGradient>
          </defs>

          {/* Animated wave paths */}
          {phase !== "init" && (
            <>
              <path
                d="M0,50 Q25,40 50,50 T100,50"
                stroke="url(#liquidGradient)"
                strokeWidth="80"
                fill="none"
                vectorEffect="non-scaling-stroke"
                opacity="0.6"
                style={{
                  animation: "liquidWave1 8s ease-in-out infinite",
                  animationDelay: "0s",
                }}
              />
              <path
                d="M0,50 Q25,60 50,50 T100,50"
                stroke="url(#liquidGradient)"
                strokeWidth="60"
                fill="none"
                vectorEffect="non-scaling-stroke"
                opacity="0.4"
                style={{
                  animation: "liquidWave2 6s ease-in-out infinite",
                  animationDelay: "1s",
                }}
              />
              <path
                d="M0,50 Q25,45 50,50 T100,50"
                stroke="url(#liquidGradient)"
                strokeWidth="70"
                fill="none"
                vectorEffect="non-scaling-stroke"
                opacity="0.5"
                style={{
                  animation: "liquidWave3 7s ease-in-out infinite",
                  animationDelay: "0.5s",
                }}
              />
            </>
          )}
        </svg>
      </div>

      {/* Central liquid glass blob container */}
      <div className="relative flex items-center justify-center">
        {/* Main liquid blob with morphing effect */}
        <div
          className="relative transition-all duration-1000 ease-out"
          style={{
            width: isMobile ? 240 : 360,
            height: isMobile ? 240 : 360,
            transform: `scale(${phase === "init" ? 0.1 : phase === "expand" ? 1 : 1})`,
            opacity: phase === "init" ? 0 : 1,
          }}
        >
          {/* Outer glow aura */}
          <div
            className="absolute inset-0 rounded-full transition-all duration-1000"
            style={{
              background: `radial-gradient(circle, 
                hsl(var(--primary) / 0.2) 0%, 
                hsl(var(--primary) / 0.1) 30%,
                transparent 70%)`,
              filter: "blur(20px)",
              animation: phase !== "init" ? "liquidPulse 4s ease-in-out infinite" : "none",
            }}
          />

          {/* Primary liquid blob - main morphing shape */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, 
                hsl(0 0% 100% / 0.3) 0%, 
                hsl(var(--glass-tint) / 0.18) 25%, 
                hsl(var(--glass-secondary) / 0.12) 50%,
                hsl(var(--glass-tint) / 0.15) 75%,
                hsl(0 0% 100% / 0.25) 100%)`,
              backdropFilter: "blur(60px) saturate(190%)",
              WebkitBackdropFilter: "blur(60px) saturate(190%)",
              border: "2px solid hsl(0 0% 100% / 0.35)",
              boxShadow: `
                0 25px 80px hsl(var(--primary) / 0.15),
                0 0px 60px hsl(var(--primary) / 0.08),
                inset 0 4px 12px hsl(0 0% 100% / 0.45),
                inset 0 -8px 16px hsl(var(--primary) / 0.1)
              `,
              animation: phase !== "init" ? "liquidBlobMorph 7s ease-in-out infinite" : "none",
            }}
          />

          {/* Secondary flowing layer */}
          <div
            className="absolute transition-all duration-500"
            style={{
              inset: isMobile ? 35 : 50,
              background: `linear-gradient(225deg, 
                hsl(0 0% 100% / 0.35) 0%, 
                hsl(var(--glass-tint) / 0.2) 40%, 
                hsl(var(--glass-secondary) / 0.15) 100%)`,
              backdropFilter: "blur(45px) saturate(160%)",
              WebkitBackdropFilter: "blur(45px) saturate(160%)",
              border: "1.5px solid hsl(0 0% 100% / 0.3)",
              boxShadow: `
                inset 0 3px 8px hsl(0 0% 100% / 0.4),
                inset 0 -4px 8px hsl(0 0% 0% / 0.08)
              `,
              animation: phase !== "init" ? "liquidInnerFlow 6s ease-in-out infinite reverse" : "none",
              animationDelay: "0.8s",
            }}
          />

          {/* Core luminous center */}
          <div
            className="absolute rounded-full transition-all duration-700"
            style={{
              inset: isMobile ? 70 : 110,
              background: `radial-gradient(circle at 35% 35%,
                hsl(0 0% 100% / 0.5) 0%,
                hsl(var(--glass-tint) / 0.25) 40%, 
                hsl(var(--glass-secondary) / 0.15) 100%)`,
              backdropFilter: "blur(35px) saturate(210%)",
              WebkitBackdropFilter: "blur(35px) saturate(210%)",
              border: "1px solid hsl(0 0% 100% / 0.4)",
              boxShadow: `
                0 8px 24px hsl(var(--primary) / 0.2),
                inset 0 4px 8px hsl(0 0% 100% / 0.5),
                inset 0 -2px 4px hsl(0 0% 0% / 0.1)
              `,
              animation: phase !== "init" ? "liquidCorePulse 4s ease-in-out infinite" : "none",
            }}
          />

          {/* Light refraction spots */}
          <div
            className="absolute rounded-full blur-md"
            style={{
              width: isMobile ? "32px" : "48px",
              height: isMobile ? "32px" : "48px",
              top: "15%",
              left: "20%",
              background: "radial-gradient(circle, hsl(0 0% 100% / 0.5) 0%, transparent 70%)",
              animation: phase !== "init" ? "liquidShimmer 5s ease-in-out infinite" : "none",
            }}
          />
          <div
            className="absolute rounded-full blur-sm"
            style={{
              width: isMobile ? "16px" : "24px",
              height: isMobile ? "16px" : "24px",
              top: "35%",
              right: "18%",
              background: "radial-gradient(circle, hsl(0 0% 100% / 0.4) 0%, transparent 70%)",
              animation: phase !== "init" ? "liquidShimmer 5s ease-in-out infinite 0.7s" : "none",
            }}
          />
        </div>

        {/* Liquid flow particles during flow phase */}
        {phase === "flow" &&
          liquidBlobs.map((blob) => (
            <div
              key={blob.id}
              className="absolute pointer-events-none"
              style={{
                width: isMobile ? 60 : 100,
                height: isMobile ? 60 : 100,
                background: `radial-gradient(circle, 
                  hsl(var(--primary) / 0.25) 0%, 
                  hsl(var(--accent) / 0.12) 70%,
                  transparent 100%)`,
                backdropFilter: "blur(40px)",
                WebkitBackdropFilter: "blur(40px)",
                border: "1px solid hsl(0 0% 100% / 0.25)",
                animation: "liquidFlow 2.5s ease-in-out forwards",
                animationDelay: `${blob.delay}s`,
              }}
            />
          ))}
      </div>

      {/* Atmospheric background particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: isMobile ? 6 : 12 }).map((_, i) => {
          const randomX = Math.random() * 100;
          const randomY = Math.random() * 100;
          const randomSize = 2 + Math.random() * 6;
          const randomDuration = 8 + Math.random() * 6;
          return (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: randomSize,
                height: randomSize,
                left: `${randomX}%`,
                top: `${randomY}%`,
                background: "hsl(var(--primary) / 0.2)",
                backdropFilter: "blur(2px)",
                animation: `liquidFloat ${randomDuration}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
                opacity: phase === "init" ? 0 : 0.5,
                transition: "opacity 0.8s ease",
                boxShadow: "0 0 12px hsl(var(--primary) / 0.3)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
