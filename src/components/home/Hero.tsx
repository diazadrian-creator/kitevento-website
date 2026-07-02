import { useState } from "react";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";
import { hero } from "@/data/homeSections";
import { unsplash } from "@/data/images";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { GhostWord } from "@/components/ui/GhostWord";
import { TechnicalGrid } from "@/components/ui/TechnicalGrid";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useCursorHover } from "@/context/CursorContext";

const HERO_MOBILE_VIDEO = "/videos/kitevento/hero-mobile.mp4";
// Dedicated fallback asset not yet supplied — reuse the working hero photo so
// there is never a broken poster/fallback state.
const HERO_FALLBACK_IMAGE = unsplash(hero.backgroundImage, 1200);

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const words = hero.title.split(" ");

function TitleReveal() {
  return (
    <h1 className="max-w-4xl font-display text-[1.7rem] font-black uppercase leading-[1.08] text-white sm:text-6xl lg:text-7xl lg:leading-[0.98]">
      {words.map((word, i) => (
        <span key={word + i} className="mr-[0.28em] inline-block overflow-hidden align-top">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.9,
              delay: 0.35 + i * 0.08,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const [videoFailed, setVideoFailed] = useState(false);
  const { scrollY } = useScroll();
  const shopCursor = useCursorHover("SHOP");

  const showVideo = isMobile && !reducedMotion && !videoFailed;

  const bgScale = useTransform(scrollY, [0, 700], reducedMotion ? [1, 1] : [1, 1.14]);
  const bgY = useTransform(scrollY, [0, 700], reducedMotion ? [0, 0] : [0, 70]);
  const contentY = useTransform(scrollY, [0, 700], reducedMotion ? [0, 0] : [0, 90]);
  const contentOpacity = useTransform(scrollY, [0, 550], [1, 0.35]);
  const ghostNearY = useTransform(scrollY, [0, 700], reducedMotion ? [0, 0] : [0, -160]);
  const ghostFarY = useTransform(scrollY, [0, 700], reducedMotion ? [0, 0] : [0, -60]);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ scale: bgScale, y: bgY }}
      >
        {showVideo ? (
          <motion.video
            key="hero-mobile-video"
            className="size-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_FALLBACK_IMAGE}
            onError={() => setVideoFailed(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <source src={HERO_MOBILE_VIDEO} type="video/mp4" />
          </motion.video>
        ) : (
          <FallbackImage
            src={unsplash(hero.backgroundImage, 2200)}
            alt="Kitesurfista em ação no oceano"
            loading="eager"
            reveal
            className="size-full"
          />
        )}
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-navy/75 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/40" />
      <TechnicalGrid scanline />

      {/* Ghost watermark words — layered depth field */}
      <motion.div style={{ y: ghostNearY }} className="pointer-events-none absolute inset-0">
        <GhostWord
          className="absolute -left-6 top-[10%] text-[9vw] sm:text-[7vw]"
          tone="white"
        >
          {hero.ghostWords[0]}
        </GhostWord>
        <GhostWord
          className="absolute bottom-[6%] left-[8%] text-[9vw] sm:text-[6vw]"
          tone="white"
        >
          {hero.ghostWords[2]}
        </GhostWord>
        <GhostWord
          className="absolute bottom-[2%] right-[6%] text-[6vw] opacity-50 sm:text-[3.5vw]"
          tone="cyan"
        >
          {hero.ghostWords[3]}
        </GhostWord>
      </motion.div>

      <motion.div style={{ y: ghostFarY }} className="pointer-events-none absolute inset-0">
        <GhostWord
          className="absolute -right-4 top-[56%] text-[9vw] sm:text-[7vw]"
          tone="cyan"
        >
          {hero.ghostWords[1]}
        </GhostWord>
        <GhostWord
          className="absolute -right-2 top-[6%] hidden text-[4.5vw] opacity-70 lg:block"
          tone="white"
        >
          {hero.ghostWords[4]}
        </GhostWord>
        <GhostWord
          className="absolute bottom-[24%] left-[42%] hidden text-[4vw] opacity-60 lg:block"
          tone="cyan"
        >
          {hero.ghostWords[5]}
        </GhostWord>
      </motion.div>

      {/* Technical HUD readouts */}
      <div className="pointer-events-none absolute right-8 top-28 hidden flex-col items-end gap-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-cyan/50 lg:flex">
        <span>N 03°43&apos; W 38°26&apos;</span>
        <span>WIND 22KT · SWELL 1.2M</span>
      </div>
      <div className="pointer-events-none absolute left-8 bottom-40 hidden font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/30 lg:block">
        EST. CUMBUCO / CE
      </div>

      {/* discreet cursor cue, desktop only */}
      <div className="pointer-events-none absolute bottom-10 right-8 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35 lg:flex">
        <motion.span
          className="size-1.5 rounded-full bg-cyan"
          animate={reducedMotion ? {} : { scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        Move your cursor
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1360px] px-6 lg:px-10"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item} className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan" />
            <span className="font-mono text-xs uppercase tracking-[0.35em] text-cyan">
              {hero.eyebrow}
            </span>
          </motion.div>

          <TitleReveal />

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div variants={item} className="mt-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan/80">
              {hero.tagline}
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button
                href="/equipamentos"
                size="lg"
                icon={<ArrowRight className="size-4" />}
                {...shopCursor}
              >
                {hero.ctaPrimary}
              </Button>
            </MagneticButton>
            <MagneticButton>
              <WhatsAppButton variant="outline" size="lg">
                {hero.ctaSecondary}
              </WhatsAppButton>
            </MagneticButton>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35 sm:hidden"
          >
            <motion.span
              className="size-1.5 rounded-full bg-cyan"
              animate={reducedMotion ? {} : { x: [0, 8, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
            Toque para explorar
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-cyan"
            animate={reducedMotion ? {} : { y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}
