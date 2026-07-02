import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Seo } from "@/components/layout/Seo";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { StatusTag } from "@/components/ui/StatusTag";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { ProductCard } from "@/components/products/ProductCard";
import { getProductBySlug, getRelatedProducts } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { brands } from "@/data/brands";

export function ProductDetail() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <Container className="py-40 text-center">
        <h1 className="font-display text-2xl font-bold uppercase text-white">
          Produto não encontrado
        </h1>
        <Link to="/equipamentos" className="mt-4 inline-block text-cyan hover:underline">
          Voltar para equipamentos
        </Link>
      </Container>
    );
  }

  const brand = brands.find((b) => b.slug === product.brand);
  const category = getCategoryBySlug(product.category);
  const related = getRelatedProducts(product);

  return (
    <>
      <Seo
        title={`${product.name} — KITEVENTO`}
        description={product.description}
      />

      <section className="bg-navy-deep pb-4 pt-32">
        <Container>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
            <Link to="/" className="hover:text-cyan">Home</Link>
            {" / "}
            <Link to="/equipamentos" className="hover:text-cyan">Equipamentos</Link>
            {category && (
              <>
                {" / "}
                <Link to={`/equipamentos?categoria=${category.slug}`} className="hover:text-cyan">
                  {category.name}
                </Link>
              </>
            )}
            {" / "}
            <span className="text-white/70">{product.name}</span>
          </div>
        </Container>
      </section>

      <section className="bg-ink pb-28 pt-10">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="aspect-square overflow-hidden rounded-2xl border border-white/10 bg-navy-deep">
                <FallbackImage
                  src={product.images[activeImage]}
                  alt={product.name}
                  loading="eager"
                  fit="contain"
                  className="size-full"
                />
              </div>
              {product.images.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={`aspect-square overflow-hidden rounded-xl border bg-navy-deep transition-colors ${
                        i === activeImage ? "border-cyan" : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <FallbackImage src={img} alt="" fit="contain" className="size-full" />
                    </button>
                  ))}
                </div>
              )}
            </Reveal>

            <Reveal delay={0.1}>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan/70">
                {brand?.name}
                {product.year ? ` · ${product.year}` : ""}
              </div>
              <h1 className="mt-2 font-display text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <StatusTag status={product.status} discountPercent={product.discountPercent} />
                {product.modality && (
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-white/60">
                    {product.modality}
                  </span>
                )}
                {product.sizes && (
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-white/60">
                    {product.sizes.join(" / ")}
                  </span>
                )}
                {product.color && (
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-white/60">
                    {product.color}
                  </span>
                )}
              </div>

              <p className="mt-6 text-sm leading-relaxed text-white/60 sm:text-base">
                {product.description}
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Características técnicas
                </h2>
                <ul className="mt-4 space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-white/70">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Itens inclusos
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {product.includedItems.map((included) => (
                    <li
                      key={included}
                      className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/65"
                    >
                      {included}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <WhatsAppButton productName={product.name} size="lg" className="w-full sm:w-auto" />
              </div>
            </Reveal>
          </div>

          {related.length > 0 && (
            <div className="mt-28 border-t border-white/10 pt-16">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Produtos relacionados
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
