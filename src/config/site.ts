const config = {
   name: 'Joji Arts',
   handle: '@jojiarts',
   /** Set NEXT_PUBLIC_URL once the custom domain is live; until then Vercel's production URL is used. */
   url:
      process.env.NEXT_PUBLIC_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
      'https://jojiarts.com',
   description:
      'Joji Arts is a packaging company and printing shop in Lahore: custom boxes, bags, business cards, labels, acrylic boxes and signage, delivered across Pakistan.',
   /** Customer support inbox (shown across the site, used for mailto: links) */
   email: 'support@jojiarts.com',
   /** Main business inbox (footer, structured data) */
   adminEmail: 'admin@jojiarts.com',
   /** Order requests and quotes are emailed here until online payments go live. */
   ordersEmail: 'orders@jojiarts.com',
   /** Phone as people read it */
   phone: '0315-61-111-81',
   /** International form for tel: links and structured data */
   phoneIntl: '+92-315-6111181',
   phoneHref: 'tel:+923156111181',
   /** Opens a WhatsApp chat with a pre-filled opening line */
   whatsappUrl: 'https://wa.me/923156111181?text=Hi%20Joji%20Arts%2C%20I%27d%20like%20a%20quote%20for%20',
   /** Office address — shown on the contact page, footer, legal pages and in structured data. */
   address: {
      line1: 'Office #5, Second Floor, ESA Musa Center',
      line2: 'Royal Park, Lakshmi Chowk',
      city: 'Lahore',
      region: 'Punjab',
      country: 'Pakistan',
      countryCode: 'PK',
      /** Single-line form for compact spots and the map search. */
      full: 'Office #5, Second Floor, ESA Musa Center, Royal Park, Lakshmi Chowk, Lahore, Pakistan',
      /** Share link from the owner — used for "Get directions". */
      mapsUrl: 'https://maps.google.com/?cid=15492792891243253056',
      /** Pin coordinates, taken from where the share link above resolves. */
      geo: { lat: 31.5660052, lng: 74.3246282 },
   },
   /**
    * Prices are hidden while the client finalises pricing — customers build a
    * quote list and contact us instead. Set to true to show prices and totals.
    */
   showPrices: false,
   // TODO(owner): catalog base prices and the shipping values below are still the old USD figures.
   // Replace them with PKR amounts before turning showPrices on.
   currency: 'PKR',
   locale: 'en-PK',
   shippingFlat: 15,
   freeShippingOver: 250,
   /** Opening hours: shown to search engines (LocalBusiness schema). Days use schema.org names. */
   hours: {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '11:00',
      closes: '21:00',
   },
   /** Delivery coverage, used in structured data */
   deliversNationwide: true,
   /** Social profiles: a link is hidden while its URL is empty (never links to "#") */
   /** Google Business Profile "write a review" link, for the footer and after-order messages */
   googleReviewUrl: 'https://g.page/r/CUBNQN0MdQHXEAE/review',
   links: {
      instagram: '',
      facebook: '',
      tiktok: '',
      linkedin: '',
      /** Google Maps listing (the owner's share link) */
      googleMaps: 'https://maps.google.com/?cid=15492792891243253056',
   },
}

export default config
