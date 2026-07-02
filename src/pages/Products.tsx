import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Seo } from "@/components/layout/Seo";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { cn } from "@/utils/cn";

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("categoria") ?? "todos";

  const filtered = useMemo(() => {
    if (activeCategory === "todos") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  function selectCategory(slug: string) {
    if (slug === "todos") {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: slug });
    }
  }

  return (
    <>
      <Seo
        title="Equipamentos — KITEVENTO"
        description="Catálogo completo de kites, pranchas, coletes, trapézios, barras, roupas e acessórios para kite, wave, wing e foil."
      />

      <section className="relative overflow-hidden bg-navy-deep pb-16 pt-36">
        <div aria-hidden="true" className="bg-grid-technical absolute inset-0 opacity-30" />
        <Container className="relative">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
            <Link to="/" className="hover:text-cyan">Home</Link> / Equipamentos
          </div>
          <h1 className="mt-4 font-display text-4xl font-black uppercase text-white sm:text-5xl">
            Equipamentos
          </h1>
          <p className="mt-3 max-w-xl text-sm text-white/55 sm:text-base">
            Catálogo selecionado de kites, pranchas, proteção e acessórios para performance na água.
          </p>
        </Container>
      </section>

      <section className="bg-ink py-16">
        <Container>
          <Reveal className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => selectCategory("todos")}
              className={cn(
                "rounded-full border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
                activeCategory === "todos"
                  ? "border-cyan bg-cyan/10 text-cyan"
                  : "border-white/15 text-white/55 hover:border-white/30 hover:text-white"
              )}
            >
              Todos
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => selectCategory(category.slug)}
                className={cn(
                  "rounded-full border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
                  activeCategory === category.slug
                    ? "border-cyan bg-cyan/10 text-cyan"
                    : "border-white/15 text-white/55 hover:border-white/30 hover:text-white"
                )}
              >
                {category.name}
              </button>
            ))}
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.length > 0 ? (
              filtered.map((product, i) => (
                <Reveal key={product.id} delay={i * 0.04}>
                  <ProductCard product={product} />
                </Reveal>
              ))
            ) : (
              <p className="col-span-full text-sm text-white/50">
                Nenhum equipamento encontrado nesta categoria no momento.
              </p>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
