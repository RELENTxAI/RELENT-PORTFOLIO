/**
 * RELENT Portfolio — Website Development Services
 * Canonical Pricing and Service Configuration Data
 * 
 * All pricing, features, notes, and FAQs are centralized here.
 * Do not duplicate prices across components.
 */

export const SERVICE_CONFIG = {
  headline: 'Your Vision. Our Code.',
  subheadline: 'From business websites to premium digital experiences, RELENT builds websites designed to make your brand stand out.',
  trustText: 'Custom-designed. Mobile-ready. Built for your business.',
  whatsappNumber: '8908425487',
  whatsappInternational: '91908425487',
  couponCode: 'RUDRA107',
  couponDiscountPercent: 100,
  couponMaxSlots: 10,
  offerHeadline: 'Special Launch Offer',
  offerDescription: 'Get your selected website development plan FREE with RUDRA107.',
  offerBadge: '100% OFF — First 10 Customers'
};

export const SERVICE_PLANS = [
  {
    id: 'code-package',
    title: 'Code Package',
    tagline: 'Own Your Website',
    price: 999,
    formattedPrice: '₹999',
    badge: null,
    isPopular: false,
    description: 'Get a custom-built website with complete source code, ready for your own hosting.',
    features: [
      { text: 'Custom website design', included: true },
      { text: 'Responsive desktop, tablet, and mobile layout', included: true },
      { text: 'Complete website source code', included: true },
      { text: 'ZIP file delivery', included: true },
      { text: 'Basic SEO setup', included: true },
      { text: 'Production-ready build', included: true },
      { text: 'One-time delivery', included: true },
      { text: 'No hosting included', included: false, notice: 'Host on your own infrastructure' },
      { text: 'No ongoing maintenance included', included: false }
    ],
    ctaText: 'Select Code Package',
    notes: 'Source code delivered as a ready-to-deploy ZIP package. You retain full ownership.'
  },
  {
    id: 'hosted-website',
    title: 'Hosted Website',
    tagline: 'Go Live',
    price: 2999,
    formattedPrice: '₹2,999',
    badge: 'POPULAR',
    isPopular: true,
    description: 'Get your custom website deployed and accessible online.',
    features: [
      { text: 'Everything included in Code Package', included: true, highlight: true },
      { text: 'Website deployment', included: true },
      { text: 'Hosting setup on suitable free hosting platform, where eligible', included: true },
      { text: 'Live website URL', included: true },
      { text: 'Basic domain connection guidance', included: true },
      { text: 'Production build testing', included: true },
      { text: 'Website launch support', included: true },
      { text: 'No ongoing maintenance included', included: false }
    ],
    ctaText: 'Select Hosted Plan',
    notes: 'Custom domains, paid hosting, and third-party services may require separate payment.'
  },
  {
    id: 'hosting-maintenance',
    title: 'Hosting + Maintenance',
    tagline: 'Stay Online',
    price: 3499,
    formattedPrice: '₹3,499',
    badge: 'BEST VALUE',
    isPopular: false,
    description: 'Launch your website with hosting setup and ongoing basic technical monitoring.',
    maintenanceDuration: '30 days after launch',
    features: [
      { text: 'Everything included in Hosted Website', included: true, highlight: true },
      { text: 'Hosting setup', included: true },
      { text: 'Daily automated website availability checks, where technically supported', included: true },
      { text: 'Basic uptime monitoring', included: true },
      { text: 'Basic error monitoring', included: true },
      { text: 'Minor technical fixes within agreed scope', included: true },
      { text: 'Maintenance support for 30 days after launch', included: true, highlight: true },
      { text: 'WhatsApp support for service-related issues', included: true }
    ],
    ctaText: 'Select Maintenance Plan',
    notes: '₹3,499 includes 30 days of maintenance from launch date. Major redesigns, new features, paid third-party services, and domain renewals cost extra. Package does not renew automatically.'
  }
];

export const SERVICE_FAQS = [
  {
    q: 'What happens after I select a plan?',
    a: 'When you select a plan and click continue, a pre-filled WhatsApp message opens with your selected plan and verified pricing. We will discuss your website requirements, brand guidelines, and project timeline directly on WhatsApp.'
  },
  {
    q: 'How will I receive my website ZIP file?',
    a: 'Upon project completion, you will receive a secure direct download link or file transfer containing the complete, organized source code, production build files, and a setup README.'
  },
  {
    q: 'Is hosting included in every plan?',
    a: 'No. The Code Package includes source code only. The Hosted Website and Hosting + Maintenance plans include setup and deployment on modern cloud platforms (such as Netlify, Cloudflare Pages, or Vercel) using eligible free tiers.'
  },
  {
    q: 'Is a custom domain included?',
    a: 'No, custom domains (e.g., yourname.com) are purchased separately through standard domain registrars like Namecheap or GoDaddy. We provide complete DNS configuration guidance to connect your domain to the live website.'
  },
  {
    q: 'What does daily maintenance include?',
    a: 'For 30 days following your website launch, we conduct automated daily uptime and availability checks, monitor technical errors, and implement minor bug fixes within the agreed scope. It does not include building new features or major layout redesigns.'
  },
  {
    q: 'How long does website development take?',
    a: 'Timelines vary depending on project scope and content readiness. Typically, a standard landing page or portfolio takes 3 to 7 business days following requirement confirmation.'
  },
  {
    q: 'How can I redeem RUDRA107?',
    a: 'Enter code RUDRA107 in the coupon field and click Apply. When you click "Redeem Offer & Continue", the server verifies slot availability and generates an authentic redemption reference number before redirecting to WhatsApp.'
  },
  {
    q: 'What happens if all 10 coupon redemptions are used?',
    a: 'The coupon system is strictly capped at the first 10 customers across all plans combined. Once all 10 slots are claimed on the database, the code will show as exhausted and standard pricing applies.'
  },
  {
    q: 'Are additional changes included?',
    a: 'Every package includes standard launch adjustments within the agreed scope. Additional pages, complex integrations, e-commerce systems, or significant structural overhauls can be quoted separately.'
  },
  {
    q: 'Does the maintenance plan renew automatically?',
    a: 'No. The Hosting + Maintenance package provides 30 calendar days of technical support and uptime monitoring from the launch date with no automatic renewal or surprise recurring charges.'
  }
];

export default {
  SERVICE_CONFIG,
  SERVICE_PLANS,
  SERVICE_FAQS
};
