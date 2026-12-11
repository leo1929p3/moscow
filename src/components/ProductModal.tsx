import { useState, useEffect } from 'react';
import { X, MessageCircle, Plus, Clock, Award } from 'lucide-react';
import {
  PerfumeItem,
  BottleFormat,
  formatARS,
  buildWhatsAppLink,
} from '../data/catalog';

interface ProductModalProps {
  perfume: PerfumeItem | null;
  onClose: () => void;
  onAddToCart: (perfume: PerfumeItem, format: BottleFormat) => void;
}

export default function ProductModal({
  perfume,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [format, setFormat] = useState<BottleFormat>('100ml');

  useEffect(() => {
    setFormat('100ml');
  }, [perfume]);

  useEffect(() => {
    if (!perfume) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [perfume, onClose]);

  if (!perfume) return null;

  const activePrice =
    format === '100ml'
      ? perfume.priceFull
      : format === '10ml'
        ? perfume.priceDecant10
        : perfume.priceDecant5;

  const formatLabel =
    format === '100ml'
      ? `Frasco Sellado (${perfume.fullSizeMl})`
      : `Decant Atomizador ${format}`;

  const whatsappHref = buildWhatsAppLink(
    `Hola AL-NOOR PERFUMES, quiero pedir *${perfume.name}* (${perfume.brand}) en formato *${formatLabel}* por ${formatARS(activePrice)}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-perfume-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#1A1A1A] border border-[#D4AF37]/40 rounded-sm overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ficha de fragancia"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center bg-[#0F0F0F]/80 text-[#F5F5F5] hover:text-[#D4AF37] border border-[#D4AF37]/30 rounded-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left image / visual */}
          <div className="md:col-span-5 relative w-full aspect-[4/3] md:aspect-auto md:min-h-[340px] bg-[#121212] border-b md:border-b-0 md:border-r border-[#D4AF37]/20 flex items-center justify-center overflow-hidden">
            {perfume.image ? (
              <img
                src={perfume.image}
                alt={`${perfume.brand} ${perfume.name}`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <div className="p-8 text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                  {perfume.brand}
                </p>
                <p className="mt-2 font-serif text-2xl text-[#F5F5F5]">
                  {perfume.name}
                </p>
              </div>
            )}
          </div>

          {/* Right details */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
              <span>{perfume.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F5F5F5]/65">{perfume.concentration}</span>
            </div>

            <h3
              id="modal-perfume-title"
              className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#F5F5F5]"
            >
              {perfume.name}
            </h3>

            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#F5F5F5]/75">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                {perfume.longevity}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                100% Original Importado
              </span>
            </div>

            {/* Olfactory Pyramid */}
            <div className="mt-6 space-y-2.5 py-4 border-y border-[#F5F5F5]/10 text-xs">
              <div>
                <span className="text-[#D4AF37] uppercase tracking-[0.12em]">
                  Salida:{' '}
                </span>
                <span className="text-[#F5F5F5]/85">{perfume.topNotes}</span>
              </div>
              <div>
                <span className="text-[#D4AF37] uppercase tracking-[0.12em]">
                  Corazón:{' '}
                </span>
                <span className="text-[#F5F5F5]/85">{perfume.heartNotes}</span>
              </div>
              <div>
                <span className="text-[#D4AF37] uppercase tracking-[0.12em]">
                  Fondo:{' '}
                </span>
                <span className="text-[#F5F5F5]/85">{perfume.baseNotes}</span>
              </div>
            </div>

            {/* Format Selector */}
            <div className="mt-5">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]/60 mb-2">
                Seleccioná presentación
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: '100ml', label: perfume.fullSizeMl, sub: 'Sellado' },
                    { id: '10ml', label: '10 ml', sub: 'Decant' },
                    { id: '5ml', label: '5 ml', sub: 'Decant' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormat(opt.id)}
                    className={`py-2.5 px-2 text-center border rounded-sm transition-colors cursor-pointer ${
                      format === opt.id
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37]'
                        : 'bg-[#121212] border-[#F5F5F5]/12 text-[#F5F5F5]/80 hover:border-[#D4AF37]/45'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{opt.label}</span>
                    <span className="block text-[10px] opacity-75">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price & CTAs */}
            <div className="mt-6 flex items-baseline justify-between">
              <span className="text-2xl font-semibold text-[#D4AF37] tabular-nums">
                {formatARS(activePrice)}
              </span>
              <span className="text-xs text-[#F5F5F5]/60">
                Envíos a toda Argentina
              </span>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(perfume, format);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#D4AF37] hover:bg-[#E8C966] text-[#0F0F0F] text-xs font-semibold uppercase tracking-[0.12em] rounded-sm transition-colors cursor-pointer min-h-[44px]"
              >
                <Plus className="w-4 h-4" />
                <span>Agregar al Pedido</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 text-xs font-semibold uppercase tracking-[0.12em] rounded-sm transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
