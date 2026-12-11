import { ArrowUpRight } from 'lucide-react';
import { OLFACTORY_FAMILIES, OlfactoryFamily } from '../data/catalog';

interface OlfactoryFamiliesProps {
  selectedFamily: OlfactoryFamily | 'Todas';
  onSelectFamily: (family: OlfactoryFamily) => void;
}

function FamilyArtwork({ family }: { family: OlfactoryFamily }) {
  if (family === 'Dulces & Especiados') {
    return (
      <svg
        viewBox="0 0 240 160"
        className="w-full h-full text-[#D4AF37]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="glow-sweet" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="240" height="160" fill="url(#glow-sweet)" />
        {/* Star anise & geometric arch */}
        <path
          d="M65 135V75C65 44 90 24 120 24C150 24 175 44 175 75V135"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle cx="120" cy="80" r="26" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
        <path
          d="M120 44L126 68L148 56L132 76L154 88L128 90L136 114L120 96L104 114L112 90L86 88L108 76L92 56L114 68L120 44Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <line x1="40" y1="135" x2="200" y2="135" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      </svg>
    );
  }

  if (family === 'Amaderados & Oud') {
    return (
      <svg
        viewBox="0 0 240 160"
        className="w-full h-full text-[#D4AF37]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="glow-oud" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="240" height="160" fill="url(#glow-oud)" />
        {/* Incense censer & rising smoke */}
        <path
          d="M120 72C108 58 134 46 118 30C112 24 116 18 122 14"
          stroke="currentColor"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M132 76C125 65 142 54 132 40"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M92 92H148L138 114H102L92 92Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M108 114L104 134H136L132 114"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M100 92L120 78L140 92"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <line x1="40" y1="134" x2="200" y2="134" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 160"
      className="w-full h-full text-[#D4AF37]"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="glow-fresh" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill="url(#glow-fresh)" />
      {/* Botanical citrus & crystalline rays */}
      <circle cx="120" cy="80" r="34" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="120" cy="80" r="24" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 4" />
      <path d="M120 46V114M86 80H154" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
      <path d="M96 56L144 104M144 56L96 104" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
      <path
        d="M120 46C134 32 152 34 156 46C142 54 128 52 120 46Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line x1="40" y1="135" x2="200" y2="135" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
}

export default function OlfactoryFamilies({
  selectedFamily,
  onSelectFamily,
}: OlfactoryFamiliesProps) {
  return (
    <section
      id="familias"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#F5F5F5]/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
            Explorá por Estilo
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F5F5] text-balance">
            Familias Olfativas
          </h2>
        </div>
        <p className="text-sm text-[#F5F5F5]/70 max-w-md leading-relaxed">
          Seleccioná un perfil aromático para descubrir las creaciones de Medio Oriente que mejor acompañan tu presencia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {OLFACTORY_FAMILIES.map((item) => {
          const isActive = selectedFamily === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectFamily(item.id)}
              className={`group text-left flex flex-col bg-[#1A1A1A] border rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                isActive
                  ? 'border-[#D4AF37]'
                  : 'border-[#D4AF37]/25 hover:border-[#D4AF37]/65'
              }`}
            >
              <div className="h-44 w-full bg-[#121212] border-b border-[#D4AF37]/15 relative overflow-hidden">
                <FamilyArtwork family={item.id} />
              </div>

              <div className="flex-1 flex flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-2xl font-semibold text-[#F5F5F5] group-hover:text-[#D4AF37] transition-colors">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </div>

                <p className="mt-3 text-sm text-[#F5F5F5]/70 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-auto pt-5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF37]">
                    {item.notes}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
