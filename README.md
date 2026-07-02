# KITEVENTO

Vitrine premium da KITEVENTO — equipamentos de Kite, Wave, Wing e Foil, além de aulas e trips.

Site institucional/catálogo (sem carrinho ou checkout): produto → detalhes técnicos → contato direto via WhatsApp.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Motion](https://motion.dev/) (animações)

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview   # serve o build localmente para conferir
```

O build gera a pasta `dist/`.

## Estrutura

```
src/
  components/   # layout, home, products, ui
  data/         # produtos, categorias, marcas, textos — fonte única de conteúdo
  pages/        # Home, Products, ProductDetail, About, Contact
  hooks/        # hooks reutilizáveis
  utils/        # helpers (WhatsApp, classnames)
public/
  images/       # logo e fotos reais dos produtos
```

Todo o conteúdo (produtos, categorias, marcas, textos da home) fica centralizado em `src/data/`,
pronto para futuramente ser plugado a um CMS/Supabase sem precisar mexer nos componentes.

## Imagens

- Logo: `public/images/logo/logo-kitevento.png`
- Produtos: `public/images/produtos/<slug-do-produto>/`

Se uma imagem não carregar, o componente `FallbackImage` exibe automaticamente um
fallback visual (logo + nome do produto) em vez de um ícone de imagem quebrada.
