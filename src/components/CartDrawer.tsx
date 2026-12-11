import { useState, useEffect } from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, CheckCircle2 } from 'lucide-react';
import {
  PerfumeItem,
  BottleFormat,
  formatARS,
  buildWhatsAppLink,
} from '../data/catalog';

export interface CartEntry {
  perfume: PerfumeItem;
  format: BottleFormat;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (id: string, format: BottleFormat, delta: number) => void;
  onRemoveItem: (id: string, format: BottleFormat) => void;
  onClearCart: () => void;
}

export function getItemUnitPrice(item: PerfumeItem, format: BottleFormat): number {
  if (format === '100ml') return item.priceFull;
  if (format === '10ml') return item.priceDecant10;
  return item.priceDecant5;
}

export default function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'Mercado Pago' | 'Transferencia' | 'Tarjeta en cuotas'
  >('Mercado Pago');
  const [orderSentNotice, setOrderSentNotice] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + getItemUnitPrice(entry.perfume, entry.format) * entry.quantity,
    0
  );

  const lines = items.map((entry) => {
    const unit = getItemUnitPrice(entry.perfume, entry.format);
    const fmt =
      entry.format === '100ml' ? entry.perfume.fullSizeMl : `Decant ${entry.format}`;
    return `• ${entry.quantity}x ${entry.perfume.brand} ${entry.perfume.name} (${fmt}) — ${formatARS(unit * entry.quantity)}`;
  });

  const whatsappSummary = [
    'Hola AL-NOOR PERFUMES, quiero confirmar el siguiente pedido:',
    '',
    ...lines,
    '',
    `Total estimado: ${formatARS(subtotal)}`,
    `Medio de pago: ${paymentMethod}`,
    customerName.trim() ? `Nombre: ${customerName.trim()}` : '',
    city.trim() ? `Localidad / Provincia: ${city.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppLink(whatsappSummary);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#141414] border-l border-[#D4AF37]/30 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.6} />
            <h2 className="font-serif text-xl font-semibold text-[#F5F5F5]">
              Tu Pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-10 h-10 inline-flex items-center justify-center text-[#F5F5F5]/75 hover:text-[#D4AF37] border border-[#F5F5F5]/10 rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag
                className="w-10 h-10 text-[#D4AF37]/40 mx-auto mb-4"
                strokeWidth={1.3}
              />
              <p className="font-serif text-lg text-[#F5F5F5]">
                Tu selección está vacía
              </p>
              <p className="mt-2 text-xs text-[#F5F5F5]/60 max-w-xs mx-auto leading-relaxed">
                Agregá frascos sellados o decants de 5ml y 10ml para armar tu pedido y enviarlo directo por WhatsApp.
              </p>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#F5F5F5]/10">
                {items.map((entry) => {
                  const unitPrice = getItemUnitPrice(entry.perfume, entry.format);
                  const formatLabel =
                    entry.format === '100ml'
                      ? `Sellado ${entry.perfume.fullSizeMl}`
                      : `Decant ${entry.format}`;

                  return (
                    <div
                      key={`${entry.perfume.id}-${entry.format}`}
                      className="py-4 flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]">
                          {entry.perfume.brand} · {formatLabel}
                        </p>
                        <p className="font-serif text-base font-semibold text-[#F5F5F5] mt-0.5">
                          {entry.perfume.name}
                        </p>
                        <p className="text-sm font-medium text-[#D4AF37] tabular-nums mt-1">
                          {formatARS(unitPrice * entry.quantity)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center border border-[#F5F5F5]/15 rounded-sm bg-[#1A1A1A]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(entry.perfume.id, entry.format, -1)
                            }
                            aria-label="Restar unidad"
                            className="w-8 h-8 inline-flex items-center justify-center text-[#F5F5F5]/80 hover:text-[#D4AF37] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums text-[#F5F5F5]">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(entry.perfume.id, entry.format, 1)
                            }
                            aria-label="Sumar unidad"
                            className="w-8 h-8 inline-flex items-center justify-center text-[#F5F5F5]/80 hover:text-[#D4AF37] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.perfume.id, entry.format)}
                          aria-label={`Eliminar ${entry.perfume.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#F5F5F5]/45 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Checkout Details */}
              <div className="pt-4 border-t border-[#F5F5F5]/10 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF37]">
                  Datos para el envío (opcional)
                </p>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Tu nombre completo"
                  aria-label="Nombre completo"
                  className="w-full px-3.5 py-2.5 bg-[#1A1A1A] border border-[#F5F5F5]/15 focus:border-[#D4AF37] rounded-sm text-xs text-[#F5F5F5] placeholder:text-[#F5F5F5]/40 focus:outline-none"
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ciudad / Provincia (ej. Palermo, CABA)"
                  aria-label="Ciudad o provincia"
                  className="w-full px-3.5 py-2.5 bg-[#1A1A1A] border border-[#F5F5F5]/15 focus:border-[#D4AF37] rounded-sm text-xs text-[#F5F5F5] placeholder:text-[#F5F5F5]/40 focus:outline-none"
                />

                <div>
                  <p className="text-[11px] text-[#F5F5F5]/60 mb-1.5">
                    Medio de pago preferido
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      ['Mercado Pago', 'Transferencia', 'Tarjeta en cuotas'] as const
                    ).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-2 text-[11px] rounded-sm border transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37] font-medium'
                            : 'bg-[#1A1A1A] border-[#F5F5F5]/12 text-[#F5F5F5]/70'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#D4AF37]/20 bg-[#0F0F0F] space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.14em] text-[#F5F5F5]/70">
                Subtotal
              </span>
              <span className="text-xl font-semibold text-[#D4AF37] tabular-nums">
                {formatARS(subtotal)}
              </span>
            </div>

            {orderSentNotice && (
              <div className="flex items-center gap-2 text-xs text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-3 py-2 rounded-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Resumen preparado en WhatsApp. Un asesor confirmará tu envío.</span>
              </div>
            )}

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOrderSentNotice(true)}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#D4AF37] hover:bg-[#E8C966] text-[#0F0F0F] text-xs font-semibold uppercase tracking-[0.14em] rounded-sm transition-colors min-h-[46px]"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} />
              <span>Enviar Pedido por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClearCart}
              className="w-full text-center text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5]/50 hover:text-[#F5F5F5] py-1 cursor-pointer"
            >
              Vaciar selección
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
