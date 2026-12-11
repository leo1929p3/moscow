import { Instagram, MessageCircle, CreditCard, Landmark, Smartphone } from 'lucide-react';
import { buildWhatsAppLink } from '../data/catalog';

export default function Footer() {
  const whatsappHref = buildWhatsAppLink(
    'Hola AL-NOOR PERFUMES, quiero hacer una consulta sobre disponibilidad y envíos.'
  );

  return (
    <footer
      id="contacto"
      className="bg-[#050505] border-t border-[#D4AF37]/25 pt-16 pb-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F5F5F5]/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#"
              className="font-serif text-xl font-semibold tracking-[0.16em] text-[#D4AF37]"
            >
              AL-NOOR PERFUMES
            </a>
            <p className="mt-4 text-sm text-[#F5F5F5]/65 max-w-sm leading-relaxed">
              Casa especializada en alta perfumería árabe importada en Argentina. Fragancias originales de Dubai y Emiratos Árabes, selladas y en formato decant.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de AL-NOOR PERFUMES"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#F5F5F5] hover:text-[#D4AF37] rounded-sm transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de AL-NOOR PERFUMES"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#F5F5F5] hover:text-[#D4AF37] rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37] mb-4">
              Navegación
            </h3>
            <ul className="space-y-3 text-sm text-[#F5F5F5]/75">
              <li>
                <a href="#catalogo" className="hover:text-[#D4AF37] transition-colors">
                  Más Vendidos
                </a>
              </li>
              <li>
                <a href="#familias" className="hover:text-[#D4AF37] transition-colors">
                  Familias Olfativas
                </a>
              </li>
              <li>
                <a href="#decants" className="hover:text-[#D4AF37] transition-colors">
                  Decants 5ml y 10ml
                </a>
              </li>
              <li>
                <a href="#marcas" className="hover:text-[#D4AF37] transition-colors">
                  Marcas Importadas
                </a>
              </li>
            </ul>
          </div>

          {/* Payment Methods & Shipping */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37] mb-4">
              Medios de Pago Aceptados
            </h3>
            <div className="space-y-3 text-sm text-[#F5F5F5]/80">
              <div className="flex items-center gap-3">
                <Smartphone className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.6} />
                <span>Mercado Pago (Dinero en cuenta y QR)</span>
              </div>
              <div className="flex items-center gap-3">
                <Landmark className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.6} />
                <span>Transferencia Bancaria (10% OFF contado)</span>
              </div>
              <div className="flex items-center gap-3">
                <CreditCard className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.6} />
                <span>Tarjetas de Crédito y Débito (Cuotas sin interés)</span>
              </div>
            </div>
            <p className="mt-5 text-xs text-[#F5F5F5]/55">
              Despachos diarios a CABA, GBA y todo el interior del país vía Andreani y Correo Argentino.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F5F5]/45">
          <p>© {new Date().getFullYear()} AL-NOOR PERFUMES · Buenos Aires, Argentina.</p>
          <p>Perfumería Árabe Original · Batch Verificable</p>
        </div>
      </div>
    </footer>
  );
}
