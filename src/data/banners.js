// Page banner photos: one per page. Unsplash Licence (free for commercial use,
// no attribution required). Credits kept here for reference.
const files = import.meta.glob('../assets/images/banners/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const bannerCredits = {
  about: 'Vitaly Gariev', services: 'Vitaly Gariev', portfolio: 'Tran Mau Tri Tam',
  testimonials: 'Vitaly Gariev', contact: 'BaljkanN4', privacy: 'Towfiqu barbhuiya',
  terms: 'Olena Kholina', notfound: 'TopSphere Media', 'google-ads': 'Nathana Rebouças',
  'youtube-advertising': 'dlxmedia.hu', 'social-media-ads': 'Solen Feyissa',
  'content-seo': 'Nick Morrison', 'facebook-advertising': 'Jay Openiano',
  'seo-optimization': 'Myriam Jessier', 'performance-marketing': 'Swello',
  'digital-marketing-agency': 'Jakub Żerdzicki', 'ai-video-generation': 'Jakub Żerdzicki',
  'ai-marketing-automation': 'Gorilla ROI', 'web-development': 'Compagnons',
  'software-development': 'Vitaly Gariev', 'ecommerce-development': 'V H',
  'wordpress-development': 'Domenico Loia', 'graphic-designing': 'Kelly Sikkema',
  'crm-management': 'Vitaly Gariev', 'whatsapp-api-integration': 'Jonas Leupe',
  'ai-calling': 'Arlington Research', 'ai-chatbot': 'Charanjeet Dhiman',
};

/** Banner image URL for a page key (e.g. 'about' or a service slug). */
export function banner(key) {
  return files[`../assets/images/banners/${key}.webp`];
}
