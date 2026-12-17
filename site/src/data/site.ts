export const SITE = {
  origin: 'https://www.theconesleeves.com',
  name: 'The Cone Sleeves',
  /** The one phone number shown everywhere: text, tel: links, schema, order emails (owner, 2026-12-17). WhatsApp keeps its own number below. */
  phone: '+1-839-269-1435',
  phoneTel: '+18392691435',
  /** Frozen wording of the contact line in the privacy and terms pages (policy text is not edited). */
  policyPhones: '+1-503-358-0443 or +1-839-269-1435',
  email: 'info@theconesleeves.com',
  address: 'Da 408, San Jose, CA 95128, United States',
  streetAddress: 'Da 408',
  addressLocality: 'San Jose',
  addressRegion: 'CA',
  postalCode: '95128',
  mapUrl: 'https://goo.gl/maps/ggzDQFw967rMnvjw5',
  social: {
    facebook: 'https://web.facebook.com/conesleeves/',
    instagram: 'https://www.instagram.com/conesleeves/',
    linkedin: 'https://www.linkedin.com/company/82632304/',
  },
  whatsapp: {
    telephone: '15033580443',
    message:
      'Hi *The Cone Sleeves*! I need more info about The Cone Sleeves https://www.theconesleeves.com/',
    bubble:
      'Hi, Are you looking for Custom Printed Cone Sleeves? Wholesale prices available. Get 20% percent discount!',
  },
  logo: {
    src: '/media/2023/04/TCS-Logos-1.png',
    alt: 'TCS Logo',
    width: 235,
    height: 45,
  },
  favicon32: '/media/2023/04/cropped-TCS-Logos-1-32x32.png',
  favicon192: '/media/2023/04/cropped-TCS-Logos-1-192x192.png',
  appleTouchIcon: '/media/2023/04/cropped-TCS-Logos-1-180x180.png',
  msTileImage: '/media/2023/04/cropped-TCS-Logos-1-270x270.png',
  /** Default social-share image; overridden per page where a better one exists. */
  ogImage: '/media/2025/08/waffle-cone-sleeves-png-transparent.png',
  /** Displayed as the promise on quote CTAs — keep in step with data/types.ts FACTS. */
  replyPromise: 'Quotes answered within one business day',
} as const;

/**
 * Third-party container IDs carried over from the WordPress install. These are
 * public identifiers that appear in page source on any site that uses them.
 */
export const INTEGRATIONS = {
  gtmId: 'GTM-K4R5CPR',
  zopimKey: '4h3lbyJihoT1mCOqDA0VoQOaVQE9qTOP',
  googleSiteVerification: 'h_UiL3GzyYXjVStjbOcg-4P9bZUGGTUX9cZe1rAWgO8',
} as const;
