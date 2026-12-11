import {
  KHAMRAH_IMAGE,
  CLUB_NUIT_IMAGE,
  BADEE_IMAGE,
  YARA_IMAGE,
} from './embeddedImages';

export type OlfactoryFamily =
  | 'Dulces & Especiados'
  | 'Amaderados & Oud'
  | 'Frescos & Cítricos';

export type BrandName = 'Lattafa' | 'Armaf' | 'Al Haramain' | 'Afnan' | 'Rasasi';

export type BottleFormat = '100ml' | '10ml' | '5ml';

export interface PerfumeItem {
  id: string;
  brand: BrandName;
  name: string;
  subtitle?: string;
  family: OlfactoryFamily;
  notesSummary: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  longevity: string;
  concentration: string;
  priceFull: number;
  priceDecant10: number;
  priceDecant5: number;
  image?: string;
  isBestSeller: boolean;
  fullSizeMl: string;
}

export const WHATSAPP_NUMBER = '5491123456789';

export function formatARS(amount: number): string {
  return '$' + amount.toLocaleString('es-AR');
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PERFUMES: PerfumeItem[] = [
  {
    id: 'khamrah-lattafa',
    brand: 'Lattafa',
    name: 'Khamrah',
    family: 'Dulces & Especiados',
    notesSummary: 'Vainilla, Canela, Dátiles',
    topNotes: 'Canela, Nuez Moscada, Bergamota',
    heartNotes: 'Dátiles, Praliné, Nardos',
    baseNotes: 'Vainilla, Haba Tonka, Mirra, Benjuí',
    longevity: '12+ horas en piel',
    concentration: 'Eau de Parfum',
    priceFull: 85000,
    priceDecant10: 14500,
    priceDecant5: 8500,
    image: KHAMRAH_IMAGE,
    isBestSeller: true,
    fullSizeMl: '100 ml',
  },
  {
    id: 'club-de-nuit-armaf',
    brand: 'Armaf',
    name: 'Club de Nuit Intense',
    subtitle: 'Limited Edition / Man',
    family: 'Frescos & Cítricos',
    notesSummary: 'Limón, Abedul Ahumado, Ámbar Gris',
    topNotes: 'Limón, Piña, Bergamota, Grosella Negra',
    heartNotes: 'Abedul Ahumado, Jazmín, Rosa',
    baseNotes: 'Ámbar Gris, Almizcle, Pachulí, Vainilla',
    longevity: '12+ horas en piel',
    concentration: 'Eau de Parfum',
    priceFull: 79500,
    priceDecant10: 13500,
    priceDecant5: 7900,
    image: CLUB_NUIT_IMAGE,
    isBestSeller: true,
    fullSizeMl: '105 ml',
  },
  {
    id: 'badee-al-oud-lattafa',
    brand: 'Lattafa',
    name: "Bade'e Al Oud",
    subtitle: 'Oud for Glory',
    family: 'Amaderados & Oud',
    notesSummary: 'Azafrán, Madera de Oud, Pachulí',
    topNotes: 'Azafrán, Nuez Moscada, Lavanda',
    heartNotes: 'Madera de Oud, Pachulí',
    baseNotes: 'Oud Negro, Almizcle, Sándalo',
    longevity: '14+ horas en piel',
    concentration: 'Eau de Parfum',
    priceFull: 82000,
    priceDecant10: 14000,
    priceDecant5: 8200,
    image: BADEE_IMAGE,
    isBestSeller: true,
    fullSizeMl: '100 ml',
  },
  {
    id: 'yara-lattafa',
    brand: 'Lattafa',
    name: 'Yara',
    family: 'Dulces & Especiados',
    notesSummary: 'Orquídea, Vainilla Cremosa, Sándalo',
    topNotes: 'Orquídea, Heliotropo, Mandarina',
    heartNotes: 'Acorde Gourmand, Frutas Tropicales',
    baseNotes: 'Vainilla, Almizcle, Sándalo',
    longevity: '10–12 horas en piel',
    concentration: 'Eau de Parfum',
    priceFull: 74000,
    priceDecant10: 12500,
    priceDecant5: 7200,
    image: YARA_IMAGE,
    isBestSeller: true,
    fullSizeMl: '100 ml',
  },
  {
    id: 'amber-oud-gold-al-haramain',
    brand: 'Al Haramain',
    name: 'Amber Oud Gold Edition',
    family: 'Dulces & Especiados',
    notesSummary: 'Melón, Ámbar Dorado, Vainilla',
    topNotes: 'Bergamota, Notas Verdes',
    heartNotes: 'Melón, Piña, Notas Dulces, Ámbar',
    baseNotes: 'Vainilla, Almizcle Blanco, Maderas',
    longevity: '14+ horas en piel',
    concentration: 'Extrait de Parfum',
    priceFull: 112000,
    priceDecant10: 18500,
    priceDecant5: 10500,
    isBestSeller: false,
    fullSizeMl: '120 ml',
  },
  {
    id: 'asad-lattafa',
    brand: 'Lattafa',
    name: 'Asad',
    family: 'Amaderados & Oud',
    notesSummary: 'Pimienta Negra, Tabaco, Vainilla Ámbar',
    topNotes: 'Pimienta Negra, Tabaco, Piña',
    heartNotes: 'Pachulí, Café Tostado, Iris',
    baseNotes: 'Vainilla, Ámbar, Maderas Secas, Benjuí',
    longevity: '12+ horas en piel',
    concentration: 'Eau de Parfum',
    priceFull: 72000,
    priceDecant10: 12000,
    priceDecant5: 6900,
    isBestSeller: false,
    fullSizeMl: '100 ml',
  },
  {
    id: '9pm-afnan',
    brand: 'Afnan',
    name: '9PM',
    family: 'Dulces & Especiados',
    notesSummary: 'Manzana, Canela, Vainilla Nocturna',
    topNotes: 'Manzana, Canela, Lavanda Silvestre',
    heartNotes: 'Flor de Azahar, Lirio de los Valles',
    baseNotes: 'Vainilla, Haba Tonka, Ámbar, Pachulí',
    longevity: '12+ horas en piel',
    concentration: 'Eau de Parfum',
    priceFull: 78000,
    priceDecant10: 13000,
    priceDecant5: 7500,
    isBestSeller: false,
    fullSizeMl: '100 ml',
  },
  {
    id: 'hawas-rasasi',
    brand: 'Rasasi',
    name: 'Hawas for Him',
    family: 'Frescos & Cítricos',
    notesSummary: 'Bergamota, Notas Acuáticas, Ámbar Gris',
    topNotes: 'Manzana, Bergamota, Limón, Canela',
    heartNotes: 'Notas Acuáticas, Ciruela, Cardamomo',
    baseNotes: 'Ámbar Gris, Almizcle, Maderas Flotantes',
    longevity: '10–12 horas en piel',
    concentration: 'Eau de Parfum',
    priceFull: 94000,
    priceDecant10: 15500,
    priceDecant5: 8900,
    isBestSeller: false,
    fullSizeMl: '100 ml',
  },
];

export const OLFACTORY_FAMILIES: {
  id: OlfactoryFamily;
  title: string;
  description: string;
  notes: string;
}[] = [
  {
    id: 'Dulces & Especiados',
    title: 'Dulces & Especiados',
    description:
      'Acordes envolventes de vainilla bourbon, dátiles confitados, canela de Ceilán y resinas cálidas con estela magnética.',
    notes: 'Vainilla · Canela · Dátiles · Ámbar',
  },
  {
    id: 'Amaderados & Oud',
    title: 'Amaderados & Oud',
    description:
      'La esencia imperial de Medio Oriente: madera de agar ahumada, azafrán rojo, cuero noble y especias profundas.',
    notes: 'Oud · Azafrán · Pachulí · Sándalo',
  },
  {
    id: 'Frescos & Cítricos',
    title: 'Frescos & Cítricos',
    description:
      'Cítricos vibrantes de bergamota y limón fundidos sobre maderas limpias, abedul ahumado y almizcle marino.',
    notes: 'Bergamota · Limón · Almizcle · Abedul',
  },
];
