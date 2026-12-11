import { useState, useEffect } from 'react';
import { ShieldCheck, Clock, Truck, MessageCircle } from 'lucide-react';
import { HERO_IMAGE } from './data/embeddedImages';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import OlfactoryFamilies from './components/OlfactoryFamilies';
import DecantsSection from './components/DecantsSection';
import ProductModal from './components/ProductModal';
import CartDrawer, { CartEntry } from './components/CartDrawer';
import Footer from './components/Footer';
import {
  PERFUMES,
  PerfumeItem,
  BottleFormat,
  OlfactoryFamily,
  buildWhatsAppLink,
} from './data/catalog';

const CART_STORAGE_KEY = 'al-noor-cart-v1';

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CartEntry[];
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [selectedPerfume, setSelectedPerfume] = useState<PerfumeItem | null>(null);
  const [selectedFamily, setSelectedFamily] = useState<OlfactoryFamily | 'Todas'>('Todas');
  const [showDecantExplorer, setShowDecantExplorer] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const bestSellers = PERFUMES.filter((item) => item.isBestSeller);
  const cartCount = cart.reduce((total, entry) => total + entry.quantity, 0);

  const handleAddToCart = (perfume: PerfumeItem, format: BottleFormat) => {
    setCart((prev) => {
      const existing = prev.find(
        (entry) => entry.perfume.id === perfume.id && entry.format === format
      );
      if (existing) {
        return prev.map((entry) =>
          entry.perfume.id === perfume.id && entry.format === format
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { perfume, format, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, format: BottleFormat, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.perfume.id === id && entry.format === format
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string, format: BottleFormat) => {
    setCart((prev) =>
      prev.filter(
        (entry) => !(entry.perfume.id === id && entry.format === format)
      )
    );
  };

  const handleSelectFamily = (family: OlfactoryFamily) => {
    setSelectedFamily(family);
    const marcasEl = document.getElementById('marcas');
    if (marcasEl) {
      marcasEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroWhatsappHref = buildWhatsAppLink(
    'Hola AL-NOOR PERFUMES, quiero consultar sobre sus perfumes árabes importados.'
  );

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#F5F5F5] flex flex-col">
      {/* 1. Navbar */}
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section className="relative lg:min-h-[640px] flex flex-col lg:flex-row lg:items-center overflow-hidden border-b border-[#D4AF37]/20 bg-[#0F0F0F]">
          {/* Mobile Hero Image (100% visible, never obscured behind text) */}
          {!heroImgError && (
            <div className="lg:hidden relative w-full aspect-[16/10] bg-[#0F0F0F] overflow-hidden">
              <img
                src={HERO_IMAGE}
                alt="Frasco de perfume árabe de lujo con humo dorado y especias"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent"
              />
            </div>
          )}

          {/* Desktop Background Image with Contrast Scrim */}
          <div className="hidden lg:block absolute inset-0 bg-[#0F0F0F]">
            {!heroImgError && (
              <img
                src={HERO_IMAGE}
                alt="Frasco de perfume árabe de lujo con humo dorado y especias"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover object-right opacity-90"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F] via-[#0F0F0F]/82 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-[#0F0F0F]/35"
            />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-10 sm:pb-20 lg:py-28">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.24em] text-[#D4AF37] mb-4">
                Alta Perfumería Importada · Argentina
              </p>

              <h1
                className="font-serif font-semibold text-[#F5F5F5] leading-[1.1] tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4rem)' }}
              >
                El Arte de la Perfumería Árabe
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#F5F5F5]/85 max-w-xl leading-relaxed">
                Fragancias intensas, originales y de larga duración. Envíos a todo el país.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#catalogo"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-[#D4AF37] hover:bg-[#E8C966] text-[#0F0F0F] text-xs font-semibold uppercase tracking-[0.16em] rounded-sm transition-colors duration-150 whitespace-nowrap min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                >
                  Ver Catálogo
                </a>

                <a
                  href={heroWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 text-xs font-semibold uppercase tracking-[0.16em] rounded-sm transition-colors duration-150 whitespace-nowrap min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  <span>Consultar por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Barra de Confianza (Beneficios) */}
        <section
          aria-label="Beneficios y garantías"
          className="bg-[#141414] border-b border-[#D4AF37]/15"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-[#F5F5F5]/10">
            <div className="flex items-start gap-4 md:pr-6">
              <ShieldCheck
                className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5"
                strokeWidth={1.4}
              />
              <div>
                <h2 className="font-serif text-base font-semibold text-[#F5F5F5]">
                  100% Originales Importados
                </h2>
                <p className="mt-1 text-xs text-[#F5F5F5]/65 leading-relaxed">
                  Sellados de origen con código de lote verificable directo de Emiratos Árabes Unidos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:px-8">
              <Clock
                className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5"
                strokeWidth={1.4}
              />
              <div>
                <h2 className="font-serif text-base font-semibold text-[#F5F5F5]">
                  Fijación Extrema +12hs
                </h2>
                <p className="mt-1 text-xs text-[#F5F5F5]/65 leading-relaxed">
                  Concentraciones Eau de Parfum y Extrait diseñadas para dejar estela durante toda la jornada.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:pl-8">
              <Truck
                className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5"
                strokeWidth={1.4}
              />
              <div>
                <h2 className="font-serif text-base font-semibold text-[#F5F5F5]">
                  Envíos a todo el país / Cuotas sin interés
                </h2>
                <p className="mt-1 text-xs text-[#F5F5F5]/65 leading-relaxed">
                  Despacho asegurado a toda Argentina y financiación con tarjetas bancarias y Mercado Pago.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Catálogo de Destacados */}
        <section
          id="catalogo"
          className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
                Selección Emblemática
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F5F5] text-balance">
                Más Vendidos
              </h2>
            </div>
            <p className="text-sm text-[#F5F5F5]/70 max-w-md leading-relaxed">
              Los íconos más buscados de Dubai en Argentina. Elegí el frasco sellado o hacé clic para explorar sus notas y decants.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((perfume) => (
              <ProductCard
                key={perfume.id}
                perfume={perfume}
                onAddToCart={handleAddToCart}
                onSelectPerfume={setSelectedPerfume}
              />
            ))}
          </div>
        </section>

        {/* 5. Sección de Categorías / Familias Olfativas */}
        <OlfactoryFamilies
          selectedFamily={selectedFamily}
          onSelectFamily={handleSelectFamily}
        />

        {/* 6. Sección sobre Decants y Marcas */}
        <DecantsSection
          selectedFamily={selectedFamily}
          onSelectFamily={setSelectedFamily}
          onAddToCart={handleAddToCart}
          onSelectPerfume={setSelectedPerfume}
          showExplorer={showDecantExplorer}
          onToggleExplorer={setShowDecantExplorer}
        />
      </main>

      {/* 7. Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppLink(
          'Hola AL-NOOR PERFUMES, necesito asesoramiento para elegir mi próximo perfume árabe.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chatear por WhatsApp con AL-NOOR PERFUMES"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#D4AF37] hover:bg-[#E8C966] text-[#0F0F0F] shadow-xl shadow-black/50 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
        <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap">
          WhatsApp
        </span>
      </a>

      {/* Fragrance Detail & Decant Selector Modal */}
      <ProductModal
        perfume={selectedPerfume}
        onClose={() => setSelectedPerfume(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Interactive Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
