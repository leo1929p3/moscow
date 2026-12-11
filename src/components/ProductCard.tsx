import { useState } from 'react';
import { MessageCircle, Plus, Check } from 'lucide-react';
import { PerfumeItem, formatARS, buildWhatsAppLink } from '../data/catalog';

interface ProductCardProps {
  perfume: PerfumeItem;
  onAddToCart: (perfume: PerfumeItem, format: '100ml') => void;
  onSelectPerfume: (perfume: PerfumeItem) => void;
}

export default function ProductCard({
  perfume,
  onAddToCart,
  onSelectPerfume,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    `Hola AL-NOOR PERFUMES, quiero pedir *${perfume.name}* (${perfume.brand}, ${perfume.fullSizeMl}) por ${formatARS(perfume.priceFull)}.`
  );

  const handleQuickAdd = () => {
    onAddToCart(perfume, '100ml');
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-[#1A1A1A] border border-[#D4AF37]/25 hover:border-[#D4AF37]/65 rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5">
      {/* Product Image Area */}
      <button
        type="button"
        onClick={() => onSelectPerfume(perfume)}
        aria-label={`Ver detalles de ${perfume.name}`}
        className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
      >
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#121212]">
          {perfume.image && !imgError ? (
            <img
              src={perfume.image}
              alt={`${perfume.brand} ${perfume.name} — perfume árabe importado`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#1E1A12] to-[#121212] p-6 text-center">
              <svg
                viewBox="0 0 64 80"
                className="w-12 h-16 text-[#D4AF37]/70 mb-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <rect x="24" y="8" width="16" height="10" rx="1" />
                <path d="M27 18V24M37 18V24" />
                <path d="M16 28C16 25.5 18 24 20.5 24H43.5C46 24 48 25.5 48 28V68C48 70.5 46 72 43.5 72H20.5C18 72 16 70.5 16 68V28Z" />
                <rect x="22" y="36" width="20" height="22" strokeOpacity="0.5" />
              </svg>
              <span className="font-serif text-sm text-[#D4AF37]">{perfume.brand}</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 via-transparent to-transparent pointer-events-none"
          />
        </div>
      </button>

      {/* Card Body */}
      <div className="flex-1 flex flex-col p-5">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#D4AF37] mb-1.5">
          <span>{perfume.brand}</span>
          <span aria-hidden="true" className="text-[#D4AF37]/50">
            ·
          </span>
          <span className="text-[#F5F5F5]/60">{perfume.fullSizeMl}</span>
        </div>

        {/* Perfume Title */}
        <button
          type="button"
          onClick={() => onSelectPerfume(perfume)}
          className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
        >
          <h3 className="font-serif text-xl font-semibold text-[#F5F5F5] group-hover:text-[#D4AF37] transition-colors leading-snug">
            {perfume.name}
          </h3>
        </button>

        {/* Olfactory Notes */}
        <p className="mt-1.5 text-xs text-[#F5F5F5]/65 leading-relaxed">
          {perfume.notesSummary}
        </p>

        {/* Price + Actions */}
        <div className="mt-auto pt-5 border-t border-[#F5F5F5]/10">
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <span className="text-xl font-semibold text-[#D4AF37] tabular-nums">
              {formatARS(perfume.priceFull)}
            </span>
            <span className="text-[11px] text-[#F5F5F5]/55 whitespace-nowrap">
              Hasta 6 cuotas
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#D4AF37] hover:bg-[#E8C966] text-[#0F0F0F] text-xs font-semibold uppercase tracking-[0.12em] rounded-sm transition-colors duration-150 whitespace-nowrap min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span>Pedir por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleQuickAdd}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F5F5]/80 hover:text-[#D4AF37] border border-[#F5F5F5]/12 hover:border-[#D4AF37]/45 rounded-sm transition-colors duration-150 whitespace-nowrap min-h-[38px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[#D4AF37]">Agregado al pedido</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar al pedido</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
