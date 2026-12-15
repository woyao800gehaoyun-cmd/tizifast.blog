export interface AirportPlan {
  name: string;
  price: string;
  priceNum: number;
  billingCycle: '月付' | '年付' | '一次性流量包' | string;
  traffic: string;
  trafficGb: number;
  trafficCycle: string;
  deviceLimit: string;
  notes: string;
}

export interface AirportBrand {
  slug: string;
  brandName: string;
  brandCode: string;
  tagline: string;
  summary: string;
  officialWebsite: string;
  registrationUrl: string;
  promoCode?: string;
  recommendedPlan: string;
  displayNote: string;
  plans: AirportPlan[];
  priceRange: string;
  minMonthlyPrice: number;
  billingTypes: string[];
  trafficSummary: string;
  trafficCycle: string;
  lineTypes: string[];
  protocols: string[];
  clients: string[];
  ipType: string;
  features: string[];
  suitableFor: string[];
  pros: string[];
  limitations: string[];
  officialSource: string;
  verificationStatus: '已核验' | '部分核验' | '待核验';
  lastVerifiedDate: string;
  updatedAt: string;
  featured: boolean;
  ctaEnabled: boolean;
  sortOrder: number;
  reviewSlug?: string;
}

const modules = import.meta.glob<{ default: AirportBrand }>('../data/airports/*.json', {
  eager: true,
});

export function getAllAirports(): AirportBrand[] {
  const list: AirportBrand[] = [];
  for (const [path, mod] of Object.entries(modules)) {
    const filename = path.split('/').pop() || '';
    if (filename.startsWith('_')) continue;
    const item = mod.default ?? (mod as unknown as AirportBrand);
    if (item && item.slug) {
      list.push(item);
    }
  }
  return list.sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getFeaturedAirports(): AirportBrand[] {
  return getAllAirports().filter((a) => a.featured);
}

export function getAirportBySlug(slug: string): AirportBrand | undefined {
  return getAllAirports().find((a) => a.slug === slug);
}

export function getAirportsByBilling(billing: string): AirportBrand[] {
  return getAllAirports().filter((a) => a.billingTypes.includes(billing));
}
