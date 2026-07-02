import { Route, Routes } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { CursorProvider } from "@/context/CursorContext";
import { Home } from "@/pages/Home";
import { Products } from "@/pages/Products";
import { ProductDetail } from "@/pages/ProductDetail";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";

function App() {
  return (
    <CursorProvider>
      <div className="flex min-h-screen flex-col bg-ink">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/equipamentos" element={<Products />} />
            <Route path="/produto/:slug" element={<ProductDetail />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/contato" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
        <CustomCursor />
      </div>
    </CursorProvider>
  );
}

export default App;
