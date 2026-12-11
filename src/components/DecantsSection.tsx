import { useState } from 'react';
import { MessageCircle, Plus, Check, Droplets } from 'lucide-react';
import { DECANTS_BANNER_IMAGE } from '../data/embeddedImages';
import {
  PERFUMES,
  BrandName,
  OlfactoryFamily,
  PerfumeItem,
  BottleFormat,
  formatARS,
  buildWhatsAppLink,
} from '../data/catalog';

interface DecantsSectionProps {
  selectedFamily: OlfactoryFamily | 'Todas';
  onSelectFamily: (family: OlfactoryFamily | 'Todas') => void;
  onAddToCart: (perfume: PerfumeItem, format: BottleFormat) => void;
  onSelectPerfume: (perfume: PerfumeItem) => void;
  showExplorer: boolean;
  onToggleExplorer: (open: boolean) => void;
}

const BRANDS: ('Todas' | BrandName)[] = [
  'Todas',
  'Lattafa',
  'Armaf',
  'Al Haramain',
  'Afnan',
  'Rasasi',
];

const FAMILIES: ('Todas' | OlfactoryFamily)[] = [
  'Todas',
  'Dulces & Especiados',
  'Amaderados & Oud',
  'Frescos & Cítricos',
];

export default function DecantsSection({
  selectedFamily,
  onSelectFamily,
  onAddToCart,
  onSelectPerfume,
  showExplorer,
  onToggleExplorer,
}: DecantsSectionProps) {
  const [selectedBrand, setSelectedBrand] = useState<'Todas' | BrandName>('Todas');
  const [selectedFormat, setSelectedFormat] = useState<'5ml' | '10ml'>('5ml');
  const [addedKey, setAddedKey] = useState<string | null>(null);
  const [bannerImgError, setBannerImgError] = useState(false);

  const filteredPerfumes = PERFUMES.filter((item) => {
    const matchBrand = selectedBrand === 'Todas' || item.brand === selectedBrand;
    const matchFamily =
      selectedFamily === 'Todas' || item.family === selectedFamily;
    return matchBrand && matchFamily;
  });

  const handleOpenDecants = () => {
    onToggleExplorer(true);
    const el = document.getElementById('marcas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddDecant = (perfume: PerfumeItem, format: BottleFormat) => {
    onAddToCart(perfume, format);
    const key = `${perfume.id}-${format}`;
    setAddedKey(key);
    setTimeout(() => setAddedKey(null), 1300);
  };

  return (
    <>
      {/* Section 6: Horizontal Decants Banner */}
      <section
        id="decants"
        className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-[#1A1A1A] border border-[#D4AF37]/30 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#121212]">
            {!bannerImgError ? (
              <img
                src={DECANTS_BANNER_IMAGE}
                alt="Atomizadores decants de vidrio de 5ml y 10ml de perfumes árabes originales"
                referrerPolicy="no-referrer"
                onError={() => setBannerImgError(true)}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#1C1810] to-[#0F0F0F]">
                <Droplets className="w-12 h-12 text-[#D4AF37] mb-3" strokeWidth={1.3} />
                <span className="font-serif text-xl text-[#F5F5F5]">
                  Decants 5ml · 10ml
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1A1A1A]/75 hidden lg:block"
            />
          </div>

          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
              Experiencia Previa · Muestras Originales
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F5F5] leading-tight text-balance">
              Probá cada fragancia antes de elegir tu frasco sellado
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F5F5F5]/75 leading-relaxed">
              Nuestros decants de <strong className="text-[#F5F5F5] font-medium">5ml y 10ml</strong> se fraccionan al momento desde el frasco original importado, en atomizador de vidrio premium con válvula metálica dorada. Ideales para testear evolución, fijación y proyección en tu piel.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleOpenDecants}
                className="inline-flex items-center justify-center px-7 py-3 bg-[#D4AF37] hover:bg-[#E8C966] text-[#0F0F0F] text-xs font-semibold uppercase tracking-[0.14em] rounded-sm transition-colors duration-150 whitespace-nowrap min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
              >
                Ver Decants
              </button>
              <a
                href={buildWhatsAppLink(
                  'Hola AL-NOOR PERFUMES, quiero armar un pack de decants de 5ml / 10ml.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#D4AF37]/60 hover:border-[#D4AF37] text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.14em] rounded-sm transition-colors duration-150 whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Armar Set a Medida</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Brands & Decants Explorer */}
      <section
        id="marcas"
        className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#F5F5F5]/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] mb-2">
              Casas Importadas & Fraccionados
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F5F5]">
              {showExplorer ? 'Lista de Decants y Marcas' : 'Catálogo por Marca y Decants'}
            </h2>
          </div>

          {/* Decant Volume Segmented Selector */}
          <div className="flex items-center gap-2 self-start lg:self-auto bg-[#1A1A1A] p-1 border border-[#D4AF37]/25 rounded-sm">
            <button
              type="button"
              onClick={() => setSelectedFormat('5ml')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                selectedFormat === '5ml'
                  ? 'bg-[#D4AF37] text-[#0F0F0F]'
                  : 'text-[#F5F5F5]/75 hover:text-[#F5F5F5]'
              }`}
            >
              Decant 5ml
            </button>
            <button
              type="button"
              onClick={() => setSelectedFormat('10ml')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                selectedFormat === '10ml'
                  ? 'bg-[#D4AF37] text-[#0F0F0F]'
                  : 'text-[#F5F5F5]/75 hover:text-[#F5F5F5]'
              }`}
            >
              Decant 10ml
            </button>
          </div>
        </div>

        {/* Brand & Family Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#F5F5F5]/10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por marca">
            {BRANDS.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className={`px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] rounded-sm transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                  selectedBrand === brand
                    ? 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]'
                    : 'bg-[#1A1A1A] text-[#F5F5F5]/70 border border-[#F5F5F5]/10 hover:border-[#D4AF37]/40 hover:text-[#F5F5F5]'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por familia olfativa">
            {FAMILIES.map((fam) => (
              <button
                key={fam}
                type="button"
                onClick={() => onSelectFamily(fam)}
                className={`px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] rounded-sm transition-colors whitespace-nowrap cursor-pointer min-h-[34px] ${
                  selectedFamily === fam
                    ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]'
                    : 'text-[#F5F5F5]/60 hover:text-[#F5F5F5]'
                }`}
              >
                {fam}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Tabular Catalog Rows */}
        {filteredPerfumes.length === 0 ? (
          <div className="py-12 text-center bg-[#1A1A1A] border border-[#D4AF37]/20 rounded-sm">
            <p className="text-sm text-[#F5F5F5]/75">
              No encontramos fragancias con esa combinación de marca y familia.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('Todas');
                onSelectFamily('Todas');
              }}
              className="mt-4 px-5 py-2 text-xs uppercase tracking-[0.14em] text-[#D4AF37] border border-[#D4AF37]/50 hover:border-[#D4AF37] rounded-sm cursor-pointer"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#F5F5F5]/10 bg-[#1A1A1A] border border-[#D4AF37]/20 rounded-sm">
            {filteredPerfumes.map((perfume) => {
              const decantPrice =
                selectedFormat === '5ml'
                  ? perfume.priceDecant5
                  : perfume.priceDecant10;
              const isAdded = addedKey === `${perfume.id}-${selectedFormat}`;

              return (
                <div
                  key={perfume.id}
                  className="p-5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#202020] transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#D4AF37]">
                      <span>{perfume.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#F5F5F5]/55">{perfume.family}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPerfume(perfume)}
                      className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#F5F5F5] hover:text-[#D4AF37] transition-colors text-left cursor-pointer"
                    >
                      {perfume.name}
                    </button>
                    <p className="mt-1 text-xs text-[#F5F5F5]/65">
                      {perfume.notesSummary} · {perfume.longevity}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6 shrink-0">
                    <div className="text-left sm:text-right">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#F5F5F5]/50">
                        Decant {selectedFormat}
                      </p>
                      <p className="text-base font-semibold text-[#D4AF37] tabular-nums">
                        {formatARS(decantPrice)}
                      </p>
                    </div>

                    <div className="text-left sm:text-right border-l border-[#F5F5F5]/10 pl-4 sm:pl-6">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#F5F5F5]/50">
                        Sellado {perfume.fullSizeMl}
                      </p>
                      <p className="text-base font-medium text-[#F5F5F5] tabular-nums">
                        {formatARS(perfume.priceFull)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddDecant(perfume, selectedFormat)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E8C966] text-[#0F0F0F] text-xs font-semibold uppercase tracking-[0.1em] rounded-sm transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Sumado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Decant {selectedFormat}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAddDecant(perfume, '100ml')}
                        className="px-3.5 py-2.5 border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#F5F5F5] hover:text-[#D4AF37] text-xs font-medium uppercase tracking-[0.1em] rounded-sm transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
                      >
                        + Sellado
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
