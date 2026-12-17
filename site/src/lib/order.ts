/**
 * One set of order facts for every surface that sells: the product-page order
 * box, /checkout/, /order-confirmed/ and /api/order/, which re-prices every line
 * from here and never trusts the browser.
 *
 * Every figure is the site's own: the $0.50 Offer price from src/data/pricing.ts
 * (the same constant the Product JSON-LD reads), the 500-per-design MOQ from
 * FACTS, 6–7 business days of production after proof approval from FACTS and
 * /terms-conditions/, "ships worldwide with tracking" from FACTS (no transit
 * promise — the terms say delivery depends on the carrier), and the 14-day
 * damage/misprint window from /terms-conditions/. The site states no shipping
 * rate anywhere, so shipping is confirmed on the invoice, never shown as free.
 */
import { ALL_PRODUCTS } from '../data/products';
import { productBySlug } from '../data/nav';
import { UNIT_PRICE as PRICE, PRICE_CURRENCY, unitNoun } from '../data/pricing';
import { SITE } from '../data/site';

export const SITE_URL = SITE.origin;
export const SITE_NAME = SITE.name;
export const SITE_EMAIL = SITE.email;
export const SITE_PHONE = SITE.phone;
export const SITE_PHONE_TEL = SITE.phoneTel;

export const CURRENCY = PRICE_CURRENCY;
export const UNIT_PRICE = PRICE; // 0.50
export const PACK_QTY = 500;
export const MIN_QTY = PACK_QTY;
export const MAX_QTY = PACK_QTY * 50; // 25,000 per design online
export const ORDER_PREFIX = 'CONE';
export const CART_KEY = 'tcn-cart';

export const money = (n: number) =>
  `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const UNIT_PRICE_TEXT = money(UNIT_PRICE);

/** Every quantity the order box and checkout offer: 500, 1,000 … 25,000. */
export const QUANTITIES = Array.from({ length: MAX_QTY / PACK_QTY }, (_, i) => (i + 1) * PACK_QTY);

/** Snaps any number to a legal run: a multiple of 500 between 500 and 25,000, or 0 if unusable. */
export const normalizeQty = (raw: unknown) => {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n <= 0) return 0;
  const snapped = Math.round(n / PACK_QTY) * PACK_QTY;
  return Math.min(MAX_QTY, Math.max(MIN_QTY, snapped));
};

export const lineTotal = (qty: number) => Math.round(qty * UNIT_PRICE * 100) / 100;

/** Production after proof approval and payment, in business days (FACTS / terms). */
export const HANDLING_DAYS: [number, number] = [6, 7];
export const CLAIM_DAYS = 14;

export type ShipCountry = { code: 'US' | 'GB' | 'CA' | 'AU'; name: string };
export const SHIP_COUNTRIES: ShipCountry[] = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
];
export const SHIP_LINE = 'Ships worldwide with tracking; the shipping cost for your address is confirmed on your invoice';
export const COD_COUNTRIES = ['US', 'CA'];

export type PaymentMethod = { id: 'paypal' | 'bank' | 'cod'; name: string; detail: string };
export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'paypal',
    name: 'PayPal invoice',
    detail:
      'We email a PayPal invoice once you approve your free digital proof. Pay with your PayPal balance or by card through PayPal. Production starts when it is paid.',
  },
  {
    id: 'bank',
    name: 'Bank transfer',
    detail:
      'We email an invoice with our bank details once you approve your free digital proof. Production starts when the transfer arrives.',
  },
  {
    id: 'cod',
    name: 'Cash on delivery',
    detail:
      'Nothing is paid up front. You pay the order total when the order is delivered. Available for addresses in the United States and Canada.',
  },
];
export const PAYMENT_LINE =
  'Pay by PayPal invoice or bank transfer after you approve your free digital proof, or cash on delivery in the US and Canada.';

/** The catalog the checkout and the order API share: slug → name, page and unit noun. */
export const CATALOG = new Map(
  ALL_PRODUCTS.map((p) => {
    const nav = productBySlug(p.slug)!;
    return [p.slug, { name: nav.label, url: `${SITE_URL}${nav.path}`, unit: unitNoun(p.group) }];
  }),
);
export const CATALOG_NAMES = Object.fromEntries(ALL_PRODUCTS.map((p) => [p.slug, productBySlug(p.slug)!.label]));
export const CATALOG_UNITS = Object.fromEntries(ALL_PRODUCTS.map((p) => [p.slug, unitNoun(p.group)]));

export const orderRef = () => {
  const now = new Date();
  const ymd = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(now.getUTCDate()).padStart(2, '0')}`;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let tail = '';
  for (const byte of crypto.getRandomValues(new Uint8Array(4))) tail += alphabet[byte % alphabet.length];
  return `${ORDER_PREFIX}-${ymd}-${tail}`;
};
