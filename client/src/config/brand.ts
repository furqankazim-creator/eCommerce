export const BRAND = {
  name: 'Ehsaan Commerce',
  tagline: 'Reliable electric home & kitchen appliances delivered across Karachi.',
  whatsappNumber: '923001234567',
  supportPhone: '+92 300 1234567',
  supportEmail: 'support@ehsaancommerce.pk',
  city: 'Karachi, Pakistan',
  defaultDeliveryFee: 250,
  freeDeliveryThreshold: 10000,
  currency: 'Rs.',
  hero: {
    eyebrow: 'Cash on Delivery · Karachi Only',
    title: 'Everyday Kitchen Appliances, Built to Last',
    subtitle:
      'Simple, dependable electric essentials for Karachi homes. Pay only when your parcel arrives, backed by our 7-day checking warranty.',
    ctaText: 'Shop Appliances',
    ctaLink: '/shop',
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=85',
  },
};

export function formatPrice(amount: number): string {
  return `${BRAND.currency} ${amount.toLocaleString('en-PK')}`;
}

export function buildWhatsAppLink(message: string): string {
  const cleanNumber = BRAND.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export const PAKISTAN_CITIES = [
  'Gulshan-e-Iqbal',
  'Gulistan-e-Jauhar',
  'DHA',
  'Clifton',
  'PECHS',
  'Bahadurabad',
  'North Nazimabad',
  'Nazimabad',
  'Federal B Area',
  'Saddar',
  'Shahrah-e-Faisal',
  'Korangi',
  'Malir',
  'Scheme 33',
  'Other Karachi Area',
];
