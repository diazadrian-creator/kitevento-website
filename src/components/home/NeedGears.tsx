import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { needGearsCopy } from "@/data/homeSections";
import { products, type NeedGearsTab } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { SwipeHint } from "@/components/ui/SwipeHint";
import { GhostWord } from "@/components/ui/GhostWord";
import { cn } from "@/utils/cn";

export function NeedGears() {
  const [active, setActive] = useState<NeedGearsTab>("kites");
  const filtered = products.filter((p) => p.needGearsTab === active);

  return (
    <section className="relative overflow-hidden bg-ink py-28">
      <GhostWord
        className="pointer-events-none absolute -right-6 bottom-0 text-[20vw] lg:text-[12vw]"
        tone="white"
      >
        GEAR
      </GhostWord>

      <Container className="relative">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Seleção — 02" title={needGearsCopy.title} description={needGearsCopy.subtitle} />
          <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/30 lg:block">
            Move your cursor · Explore
          </span>
        </div>

        <Reveal className="mt-10 flex flex-wrap gap-2">
          {needGearsCopy.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={cn(
                "relative rounded-full border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
                active === tab.id
                  ? "border-cyan text-cyan"
                  : "border-white/15 text-white/55 hover:border-white/30 hover:text-white"
              )}
            >
              {active === tab.id && (
                <motion.span
                  layoutId="needGearsActiveTab"
                  className="absolute inset-0 rounded-full bg-cyan/10"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          ))}
        </Reveal>

        <SwipeHint label="Deslize os equipamentos" className="mt-5 sm:hidden" />

        <div
          className={cn(
            "no-scrollbar mt-10 flex touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto pb-2",
            "sm:grid sm:touch-auto sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
          )}
        >
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] as const }}
                  className="w-[76%] shrink-0 snap-start sm:w-auto sm:shrink"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))
            ) : (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-sm text-white/50"
              >
                Em breve novos itens nesta categoria.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
