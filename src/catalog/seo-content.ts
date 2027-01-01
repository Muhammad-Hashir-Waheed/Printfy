/**
 * Long-form copy and FAQs for the busiest department and category pages, aimed at the searches
 * people already use to find us (Search Console). Every fact here (minimums, lead times,
 * materials, options) comes from the catalog presets, so keep them in step when a preset changes.
 *
 * Paragraphs support inline links written as [text](/path).
 */
export type SeoFaq = { q: string; a: string }

export type SeoContent = {
   /** Overrides the page's <title> (the " | Joji Arts" suffix is added automatically) */
   title?: string
   /** Overrides the meta description; keep it under ~160 characters */
   description?: string
   heading: string
   paragraphs: string[]
   faqs: SeoFaq[]
}

const ORDERING: SeoFaq = {
   q: 'How do I order and get a price?',
   a: 'Pick the products and options you need, add them to your quote list and send it, or message us on WhatsApp at 0315-61-111-81. We reply within one business day with pricing, a free digital proof and the lead time, and you only pay once you approve the proof.',
}

const DELIVERY: SeoFaq = {
   q: 'Do you deliver outside Lahore?',
   a: 'Yes. We are based at Lakshmi Chowk in Lahore and deliver across Pakistan, including Karachi, Islamabad, Rawalpindi, Faisalabad, Multan and smaller cities. Delivery options and costs are included in your quote.',
}

/** Keyed by department slug, or `department/category` for a category page. */
export const SEO_CONTENT: Record<string, SeoContent> = {
   // ── Product pages (keyed department/category/product) ──────────────────────
   'bags/pouches/custom-poly-mailer': {
      title: 'Custom Poly Mailers & Polymailer Bags in Pakistan',
      description:
         'Custom printed poly mailer bags in Pakistan: waterproof, full-colour courier bags with your logo for online stores. From 100 mailers, printed in Lahore.',
      heading: 'Custom printed poly mailers for online stores',
      paragraphs: [
         'Poly mailers are the lightest, most economical way to ship clothing, scarves, accessories and other soft goods. A custom poly mailer is waterproof and tear-resistant, protects orders on the way from Lahore to Karachi or Quetta, and turns every parcel into an advert for your brand the moment it arrives.',
         'Joji Arts prints poly mailers in full colour with your logo, pattern or social handles, using digital printing, so there are no plate costs and even a first order of 100 mailers stays affordable. Production takes 10–12 business days after you approve the free proof, and we deliver across Pakistan.',
         'For heavier or fragile items, choose a [branded bubble mailer](/shop/bags/pouches/branded-bubble-mailer) or a [mailer box](/shop/packaging/mailer-boxes); for an eco look, a [kraft paper mailer](/shop/bags/pouches/kraft-paper-mailer). Seal them with a [custom sticker](/shop/labels-stickers/stickers) and read our [e-commerce packaging guide](/blog/ecommerce-packaging-pakistan) for more ideas.',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom poly mailers?',
            a: '100 mailers per design. Because they are digitally printed, there are no plate or setup costs, so small first runs stay affordable.',
         },
         {
            q: 'Are poly mailers waterproof?',
            a: 'Yes. Poly mailers are made from plastic film that keeps out rain and moisture, which makes them ideal for courier deliveries.',
         },
         {
            q: 'How long do printed poly mailers take?',
            a: '10–12 business days after you approve your proof, plus delivery time to your city.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'labels-stickers/product-labels/roll-labels': {
      title: 'Custom Roll Labels in Pakistan',
      description:
         'Custom roll labels in Pakistan: waterproof BOPP, paper, kraft and metallic labels on machine-ready rolls or sheets. From 250 labels, printed in 4–6 days.',
      heading: 'Custom roll labels for products and packaging',
      paragraphs: [
         'Roll labels are the fastest way to label jars, bottles, pouches and boxes, by hand or on a labelling machine. Joji Arts prints custom roll labels for food, sauces, honey, oils, cosmetics, candles, drinks and supplements, with your logo, ingredients, barcode and batch details.',
         'Choose white paper, waterproof white BOPP, clear BOPP for a "no-label" look on glass, kraft paper or metallic, with permanent, removable or freezer adhesive. Standard sizes run from 25 × 25 mm to 100 × 150 mm, and labels can be cut to any shape. They are supplied on machine-ready rolls or on sheets. The minimum order is 250 labels, printed in 4–6 business days after proof approval.',
         'Need stickers for packaging instead? See our [custom stickers](/shop/labels-stickers/stickers), or browse all [labels and stickers](/shop/labels-stickers). We print in Lahore and deliver across Pakistan.',
      ],
      faqs: [
         {
            q: 'What is the minimum order for roll labels?',
            a: '250 labels per design, printed in 4–6 business days after you approve the proof.',
         },
         {
            q: 'Which label material is waterproof?',
            a: 'White BOPP and clear BOPP are waterproof and oil-resistant, so they suit drinks, sauces, cosmetics and fridge or freezer products. Paper and kraft labels are best for dry products.',
         },
         {
            q: 'Can you supply labels for a labelling machine?',
            a: 'Yes. Tell us your machine core size and roll direction in the quote and we will supply machine-ready rolls.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/fabric-bags/cotton-drawstring-bag': {
      title: 'Custom Drawstring Bags & Cotton Pouches in Pakistan',
      description:
         'Custom printed cotton drawstring bags and drawstring pouches made in Lahore: screen print, DTF or embroidery. Bulk prices for companies, from 50.',
      heading: 'Custom printed cotton drawstring bags',
      paragraphs: [
         'Cotton drawstring bags are one of the most useful branded items you can give away: people carry them to the gym, school, events and on trips, so your logo keeps travelling. Joji Arts makes custom drawstring bags for brands, schools, gyms, conferences, wedding favours and retail packaging.',
         'We manufacture every bag ourselves in our Lahore workshop, so you deal directly with the maker rather than a reseller. That keeps prices low on bulk orders for companies, schools, events and shops, and lets us match your colours, sizes and print exactly.',
         'Bags come in the standard 38 × 42 cm size, a large 45 × 50 cm size, or with a gusset for bulkier items, in natural or dyed cotton, canvas, jute or non-woven fabric. Decorate them with a 1-colour silk screen print, full-colour digital (DTF) print for photos and detailed logos, or embroidery for a premium finish. The minimum order is 50 bags, produced in 10–14 business days after proof approval.',
         'We make every bag in Lahore and deliver across Pakistan. See all our [fabric bags](/shop/bags/fabric-bags), including [canvas totes](/shop/bags/fabric-bags/canvas-tote-bag) and [non-woven bags](/shop/bags/fabric-bags/non-woven-bag), or read our guide to [ordering drawstring bags in bulk](/blog/drawstring-bags-bulk-pakistan).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom drawstring bags?',
            a: '50 bags per design. Larger quantities lower the price per bag.',
         },
         {
            q: 'Can you print a full-colour design on a drawstring bag?',
            a: 'Yes. Full-colour digital DTF printing reproduces photos, gradients and detailed logos. For a single-colour logo on larger runs, silk screen printing is the most economical.',
         },
         {
            q: 'Do you make drawstring bags in bulk for companies?',
            a: 'Yes. We are the manufacturer, so bulk orders for companies, schools, events and resellers are made in-house in Lahore. The price per bag drops as the quantity goes up, and every quantity tier is shown in your quote.',
         },
         {
            q: 'How long do custom drawstring bags take?',
            a: '10–14 business days after you approve your proof, plus delivery time to your city.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/fabric-bags/canvas-tote-bag': {
      title: 'Custom Canvas Tote & Shopping Bags in Pakistan',
      description:
         'Custom canvas tote and shopping bags with your logo, made by the manufacturer in Lahore: screen print, DTF or embroidery. Bulk prices from 50 bags.',
      heading: 'Custom canvas tote and shopping bags with your logo',
      paragraphs: [
         'A heavy canvas tote or shopping bag is the branded bag people actually keep. It carries groceries, books, laptops and gym kit for years, so your logo is seen long after the event or sale. Joji Arts makes custom canvas tote bags for shops, brands, cafés, universities, conferences, NGOs and wedding favours.',
         'Choose natural or dyed canvas in the standard 38 × 42 cm size, a large 45 × 50 cm size, or with a gusset for extra room. Print a 1-colour logo with silk screen printing, a full-colour design with digital DTF printing, or add embroidery for a premium finish. The minimum order is 50 bags, made in 10–14 business days after you approve the proof.',
         'Every tote is made in our Lahore workshop and delivered across Pakistan, including Karachi, Islamabad, Multan, Dera Ghazi Khan, Quetta and Khuzdar. We are the manufacturer, not a reseller: every canvas shopping bag is cut, stitched and printed in our own workshop, so companies, retailers, exporters and events get direct bulk prices and consistent quality on large runs. For lighter or cheaper options, see [cotton drawstring bags](/shop/bags/fabric-bags/cotton-drawstring-bag), [jute bags](/shop/bags/fabric-bags/jute-bag) and [non-woven bags](/shop/bags/fabric-bags/non-woven-bag), or all our [fabric bags](/shop/bags/fabric-bags).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom canvas tote bags?',
            a: '50 bags per design. Larger quantities lower the price per bag.',
         },
         {
            q: 'Do you supply canvas shopping bags in bulk?',
            a: 'Yes. We manufacture canvas shopping and tote bags in our Lahore workshop for companies, shops and events. The price per bag drops as the quantity goes up, and every quantity tier is shown in your quote.',
         },
         {
            q: 'Which print method is best for a canvas tote?',
            a: 'Silk screen printing is the most economical for a 1- or 2-colour logo. Full-colour DTF printing suits photos and detailed artwork. Embroidery gives a raised, long-lasting premium look.',
         },
         {
            q: 'Can I get canvas tote bags delivered to my city?',
            a: 'Yes. We deliver custom tote bags across Pakistan, from big cities to smaller towns such as Dera Ghazi Khan, Dera Bugti and Khuzdar. Delivery cost is included in your quote.',
         },
         ORDERING,
      ],
   },

   'acrylic-plastic-packaging/acrylic-boxes/acrylic-gift-boxes': {
      title: 'Acrylic Gift Boxes in Lahore',
      description:
         'Custom acrylic gift boxes, laser-cut in Lahore: clear, frosted or mirror acrylic with your logo or name. For weddings, Eid and corporate gifts. From 10 boxes.',
      heading: 'Custom acrylic gift boxes',
      paragraphs: [
         'An acrylic gift box shows off what is inside and becomes part of the gift. Joji Arts laser-cuts acrylic gift boxes for wedding favours and bari, Eid gifts, chocolates and sweets, perfumes, jewellery, corporate giveaways and luxury product launches.',
         'Boxes are made from cast acrylic in 2, 3 or 5 mm thickness, in crystal clear, frosted, coloured or mirror gold and silver, with flame-polished edges. Add a logo, a couple\'s names or a pattern with UV printing or laser engraving, and choose a lift-off or magnetic lid. Because each box is cut to order, the minimum is just 10 boxes, made in 7–10 business days after proof approval.',
         'We make every box in Lahore and deliver across Pakistan with protective film on each panel. See all our [acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes), including [clear acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes/clear-acrylic-boxes) and [acrylic display boxes](/shop/acrylic-plastic-packaging/acrylic-boxes/acrylic-display-boxes), or [PVC and plastic packaging](/shop/acrylic-plastic-packaging/plastic-packaging) for lower-cost clear boxes.',
      ],
      faqs: [
         {
            q: 'What is the minimum order for acrylic gift boxes?',
            a: 'Just 10 boxes, because every box is laser-cut to order. The price per box drops on larger quantities.',
         },
         {
            q: 'Acrylic or PVC: which is better for a gift box?',
            a: 'Acrylic is rigid, thick and crystal clear, so it feels premium and can be reused. PVC is thinner and folds flat, which makes it cheaper for large runs of light products.',
         },
         {
            q: 'Can you engrave names or a logo on acrylic gift boxes?',
            a: 'Yes. Names, logos and patterns can be laser-engraved for a frosted, permanent finish or UV-printed in full colour.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'signage-displays/sign-boards/front-lit-sign-boards': {
      title: 'Front Light Boards & Frontlit Sign Boards in Lahore',
      description:
         'Front lit sign boards (frontlit or front light boards) for shops in Lahore: made to size in acrylic, ACP or 3D letters, with installation available.',
      heading: 'Front lit sign boards for shops and offices',
      paragraphs: [
         'A front lit sign board, often called a front light board or frontlit board, is lit from the front so your shop name stays bright and readable after dark. It is one of the most popular shop signs in Lahore because it is affordable, easy to maintain and clearly visible from the road.',
         'We build front lit boards on ACP or acrylic with printed or cut graphics, or with raised 3D letters, and add weatherproof lighting for night-time visibility. Every board is made to your size and shopfront, with a free layout mock-up before production. Outdoor boards use UV-resistant inks and carry a warranty of up to 5 years.',
         'Most front lit boards are ready in 5–10 business days after you approve the mock-up, and you can choose delivery only or delivery with installation. Compare them with [back-lit sign boards](/shop/signage-displays/sign-boards/back-lit-sign-boards), which glow from inside, or see all our [shop sign boards](/shop/signage-displays/sign-boards/shop-sign-boards) and our guide to [acrylic vs ACP vs 3D sign boards](/blog/acrylic-vs-acp-vs-3d-sign-boards).',
      ],
      faqs: [
         {
            q: 'What is the difference between front lit and back lit sign boards?',
            a: 'A front lit board is lit from the front, so the whole face of the sign is evenly bright. A back lit board, or light box, is lit from inside so the graphics glow through. Front lit boards usually cost less; back lit boards give a more premium glow.',
         },
         {
            q: 'Do you install front lit sign boards?',
            a: 'Yes. Choose delivery only, or delivery and installation, when you request your quote.',
         },
         {
            q: 'How long does a front lit board take?',
            a: '5–10 business days after you approve the free mock-up, depending on the size and material.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'signage-displays/sign-boards/shop-sign-boards': {
      title: 'Shop Signage & Shop Sign Boards in Lahore',
      description:
         'Shop sign boards and signage in Lahore: acrylic, ACP, 3D, front lit and back lit shop signs made to size, with a free mock-up and installation.',
      heading: 'Shop sign boards and shop signage made in Lahore',
      paragraphs: [
         'Your shop sign is the first thing customers see, and often the reason they walk in. Joji Arts designs and builds shop sign boards and full shop signage for retail stores, restaurants, cafés, salons, clinics, pharmacies and showrooms in Lahore and across Pakistan.',
         'Choose from [acrylic sign boards](/shop/signage-displays/sign-boards/acrylic-sign-boards), tough [ACP sign boards](/shop/signage-displays/sign-boards/acp-sign-boards), [3D sign boards](/shop/signage-displays/sign-boards/3d-sign-boards) with raised letters, [front lit](/shop/signage-displays/sign-boards/front-lit-sign-boards) and [back lit sign boards](/shop/signage-displays/sign-boards/back-lit-sign-boards) for night-time visibility, or a [neon sign](/shop/signage-displays/neon-signs) for the window. Every sign is made to the size of your shopfront, with a free layout mock-up before production.',
         'Outdoor shop signs use weatherproof UV inks and carry a warranty of up to 5 years. You can order a single new signage board, ready in 5–10 business days, and we can install it for you. For indoor signs, see [office sign boards](/shop/signage-displays/sign-boards/office-sign-boards) and [reception logo signs](/shop/signage-displays/3d-raised-letter-signs/reception-logos).',
      ],
      faqs: [
         {
            q: 'Which type of shop sign board is best?',
            a: 'ACP is the most durable and economical for outdoor shopfronts. Acrylic looks premium and glossy. 3D raised letters stand out most, and front lit or back lit boards keep your shop visible at night.',
         },
         {
            q: 'Can I order just one shop sign?',
            a: 'Yes. Shop signs are made to order, so the minimum is one sign, with a free mock-up before production.',
         },
         {
            q: 'Do you install shop signs?',
            a: 'Yes. Choose delivery only, or delivery and installation, when you request your quote.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'acrylic-plastic-packaging/plastic-packaging/pvc-boxes': {
      title: 'PVC Boxes & Clear Plastic Packaging Boxes in Lahore',
      description:
         'Custom PVC and acetate boxes made in Lahore: clear transparent packaging, plain or printed, with a hang tab if needed, in any size. From 100 boxes.',
      heading: 'Custom PVC boxes and transparent packaging',
      paragraphs: [
         'A clear PVC box shows your product while protecting it, which is why it is the go-to packaging for cosmetics, perfumes, toys, sweets, dry fruit, gifts and accessories on a shop shelf. Joji Arts makes custom PVC boxes (often called acetate boxes) and other transparent packaging boxes for brands, retailers and gift shops in Lahore and across Pakistan.',
         'Boxes are made from rigid 0.25–0.5 mm PVC with crisp creases and a scratch-resistant finish, in small, medium, large or custom sizes. Order them unprinted, with a 1-colour logo or in full colour, and add a hang tab, window or insert if you need one. The minimum order is 100 boxes, produced in 8–12 business days after proof approval.',
         'Looking for food-grade or recyclable boxes? See [PET boxes](/shop/acrylic-plastic-packaging/plastic-packaging/pet-boxes) and [clear plastic boxes](/shop/acrylic-plastic-packaging/plastic-packaging/clear-plastic-boxes), or all our [plastic packaging](/shop/acrylic-plastic-packaging/plastic-packaging). For thicker, reusable boxes, see [acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes), and read our [PVC box price guide](/blog/pvc-box-price-pakistan).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom PVC boxes?',
            a: '100 boxes per design, made in 8–12 business days after you approve the proof.',
         },
         {
            q: 'Can you print my logo on a transparent PVC box?',
            a: 'Yes. Choose unprinted, a 1-colour logo, or full-colour print on the box.',
         },
         {
            q: 'PVC or PET: which transparent box should I choose?',
            a: 'PVC is rigid and economical for retail display. PET is the clearest option and is recyclable, so it suits food and eco-conscious brands.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'acrylic-plastic-packaging/acrylic-boxes/acrylic-display-boxes': {
      title: 'Acrylic Display Boxes & Display Cases in Lahore',
      description:
         'Custom acrylic display boxes and cases, laser-cut in Lahore for retail counters, collectibles, models and awards. Clear or coloured acrylic, from 10 boxes.',
      heading: 'Custom acrylic display boxes and cases',
      paragraphs: [
         'An acrylic display box protects a product while putting it on show. Joji Arts laser-cuts acrylic display boxes and cases for shop counters, perfume and watch displays, collectibles, scale models, trophies and awards, jewellery and product launches.',
         'Boxes are made from cast acrylic in 2, 3 or 5 mm thickness, in crystal clear, frosted, coloured or mirror gold and silver, with flame-polished edges. Add a base, a lid or a dust-cover design, and brand it with UV printing or laser engraving. Because each box is cut to order, the minimum is just 10 boxes, made in 7–10 business days after proof approval. For large display cases, 5 mm acrylic gives the strongest, most premium result.',
         'See all our [acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes), including [acrylic gift boxes](/shop/acrylic-plastic-packaging/acrylic-boxes/acrylic-gift-boxes) and [clear acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes/clear-acrylic-boxes), or [retail display boxes](/shop/retail-packaging/display-boxes) in card for lower-cost counter displays.',
      ],
      faqs: [
         {
            q: 'What is the minimum order for acrylic display boxes?',
            a: 'Just 10 boxes, because each one is laser-cut to order.',
         },
         {
            q: 'Which thickness is best for a display case?',
            a: '3 mm suits most product displays. Choose 5 mm for large cases, heavy items or a premium, rigid feel.',
         },
         {
            q: 'Can you add a logo to an acrylic display box?',
            a: 'Yes. Logos and text can be UV-printed in colour or laser-engraved for a frosted, permanent finish.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'labels-stickers/barcode-qr-labels/barcode-labels': {
      title: 'Barcode Stickers & Labels for Inventory',
      description:
         'Custom barcode stickers and labels for inventory, products and warehouses: waterproof BOPP or paper, on rolls or sheets. From 250 labels, printed in Lahore.',
      heading: 'Barcode stickers and labels for inventory and products',
      paragraphs: [
         'Barcode labels keep stock counts accurate and checkouts fast. Joji Arts prints custom barcode stickers for inventory, warehouses, retail products, shelf edges, files and equipment, with your barcodes, SKUs, prices and logo.',
         'Choose white paper for dry indoor use or waterproof white BOPP for products and stock that get handled, chilled or wet, with permanent or removable adhesive. Sizes run from 25 × 25 mm to 100 × 150 mm or any custom size, on machine-ready rolls or on sheets. If every label needs its own code, send your barcode numbers or SKUs with your quote request and we will confirm the options. The minimum order is 250 labels, printed in 4–6 business days after proof approval.',
         'For tracking equipment and stock, see [inventory labels](/shop/labels-stickers/barcode-qr-labels/inventory-labels), [asset tags](/shop/labels-stickers/barcode-qr-labels/asset-tags), [serial number labels](/shop/labels-stickers/barcode-qr-labels/serial-number-labels) and [QR code stickers](/shop/labels-stickers/barcode-qr-labels/qr-code-stickers). For product branding, see [roll labels](/shop/labels-stickers/product-labels/roll-labels).',
      ],
      faqs: [
         {
            q: 'Can each label have a different barcode?',
            a: 'Send your codes or SKUs with your quote request and we will confirm how we can print them, including sequential or unique numbers.',
         },
         {
            q: 'What is the minimum order for barcode stickers?',
            a: '250 labels, printed in 4–6 business days after you approve the proof.',
         },
         {
            q: 'Are barcode labels waterproof?',
            a: 'Choose white BOPP for waterproof, oil-resistant labels that stay scannable. Paper labels are fine for dry, indoor stock.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'printing/office-stationery/certificates': {
      title: 'Certificate Printing in Lahore',
      description:
         'Certificate printing in Lahore on premium textured paper, with foil or debossed logos. For schools, training, events and awards. From 10 certificates.',
      heading: 'Certificate printing for schools, training and awards',
      paragraphs: [
         'A well-printed certificate is something people frame and keep. Joji Arts prints certificates for schools, colleges, training courses, workshops, conferences, sports events, employee awards and appreciation, with your logo, names and signatures.',
         'Certificates are printed on premium textured paper, with your logo printed in colour, debossed, or in gold or silver foil for a formal finish. If each certificate needs a different name, send your list with your quote request and we will confirm the options. The minimum order is just 10 certificates, ready in 5–8 business days after proof approval.',
         'We print in Lahore and deliver across Pakistan. For the rest of your stationery, see [letterheads](/shop/printing/letterheads), [envelopes](/shop/printing/envelopes) and [business cards](/shop/printing/business-cards), or all our [office stationery](/shop/printing/office-stationery).',
      ],
      faqs: [
         {
            q: 'Can each certificate have a different name?',
            a: 'Send your list of names with your quote request and we will confirm how we can personalise each certificate.',
         },
         {
            q: 'What is the minimum order for certificates?',
            a: 'Just 10 certificates, ready in 5–8 business days after you approve the proof.',
         },
         {
            q: 'Can you add gold foil to certificates?',
            a: 'Yes. Logos and borders can be printed in colour, debossed, or stamped in gold or silver foil.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/pouches/stand-up-pouch': {
      title: 'Custom Stand-Up Pouches in Pakistan',
      description:
         'Custom printed stand-up pouches in small, medium and large 1 kg sizes, with zip lock and your logo. Digitally printed in Lahore from 100 pouches.',
      heading: 'Custom printed stand-up pouches',
      paragraphs: [
         'Stand-up pouches stand on the shelf by themselves, reseal with a zip and look professional for snacks, tea, coffee, spices, rice, dry fruit, pet food, protein powder and cosmetics. Joji Arts prints custom stand-up pouches for brands of every size, from first runs to large orders.',
         'Pouches are made from PET, PE or kraft laminates in matte film, kraft with an inner liner, or recyclable mono-PE, with a moisture and aroma barrier and a tear notch. Choose small (about 100 g), medium (250 g) or large (1 kg) sizes, with a zip lock, a heat seal, or a zip with a degassing valve for coffee. Digital printing means no plate costs, so the minimum is just 100 pouches, made in 10–12 business days after proof approval.',
         'We print every pouch in Lahore and deliver across Pakistan. See also [zipper pouches](/shop/bags/pouches/zipper-pouch) and [flat-bottom pouches](/shop/bags/pouches/flat-bottom-pouch), or all our [printed pouches](/shop/bags/pouches).',
      ],
      faqs: [
         {
            q: 'Do you make large stand-up pouches?',
            a: 'Yes. Large pouches hold about 1 kg, and we also make small (about 100 g) and medium (about 250 g) sizes. Tell us your product and fill weight and we will suggest the right size.',
         },
         {
            q: 'What is the minimum order for stand-up pouches?',
            a: '100 pouches per design, with no plate costs because they are digitally printed.',
         },
         {
            q: 'Are stand-up pouches resealable?',
            a: 'Yes, with a zip lock. You can also choose a heat seal only, or a zip with a degassing valve for fresh coffee.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/pouches/zipper-pouch': {
      title: 'Small Zip Pouches with Custom Logo',
      description:
         'Small zipper pouches printed with your custom logo, for snacks, samples, tea and cosmetics. Digitally printed in Lahore from 100 pouches.',
      heading: 'Small zipper pouches with your custom logo',
      paragraphs: [
         'A small zip pouch with your logo is the simplest way to make snacks, samples, tea, spices, jewellery, cosmetics and accessories look branded. Joji Arts prints custom zipper pouches in Lahore for small businesses, online sellers and brands across Pakistan.',
         'Pouches are made from PET, PE or kraft laminates with a moisture and aroma barrier and a tear notch, in small (about 100 g), medium (250 g) or large (1 kg) sizes, in matte film, kraft or recyclable mono-PE. They are digitally printed with no plate costs, so you can order just 100 pouches, made in 10–12 business days after proof approval.',
         'Need a pouch that stands on a shelf? See [stand-up pouches](/shop/bags/pouches/stand-up-pouch). For shipping, see [custom poly mailers](/shop/bags/pouches/custom-poly-mailer), or all our [printed pouches](/shop/bags/pouches).',
      ],
      faqs: [
         {
            q: 'Can I order a small quantity of logo pouches?',
            a: 'Yes. The minimum is 100 pouches per design, and digital printing means no plate costs on small runs.',
         },
         {
            q: 'What sizes do zipper pouches come in?',
            a: 'Small (about 100 g), medium (about 250 g) and large (about 1 kg). Tell us what you are packing and we will suggest the right size.',
         },
         {
            q: 'Do you deliver custom pouches outside Lahore?',
            a: 'Yes. We print in Lahore and deliver across Pakistan.',
         },
         ORDERING,
      ],
   },

   'packaging/folding-cartons/cosmetic-set-carton': {
      title: 'Cosmetic Folding Carton Printing in Pakistan',
      description:
         'Cosmetic folding carton printing for beauty and personal care brands: 350–400 gsm board, foil, spot UV and windows. Made in Lahore from 100 cartons.',
      heading: 'Printed folding cartons for cosmetics and skincare',
      paragraphs: [
         'Cosmetic folding cartons protect creams, serums, lipsticks, oils and beauty gift sets, and make them look premium on the shelf. Joji Arts prints custom cosmetic cartons for skincare, makeup, haircare and fragrance brands across Pakistan, from new brands to established ones.',
         'Cartons are made from 350 gsm SBS white or kraft board, premium 400 gsm board or metallic board, and printed in offset CMYK with cosmetic-safe inks. Add matte, gloss or soft-touch lamination, foil accents, spot UV or a clear PET window to show the product. They ship flat and are made in standard or custom sizes. The minimum order is 100 cartons, produced in 7–10 business days after proof approval.',
         'See also [makeup folding cartons](/shop/packaging/folding-cartons/makeup-folding-carton), [perfume sleeve cartons](/shop/packaging/folding-cartons/perfume-sleeve-carton) and all our [folding cartons](/shop/packaging/folding-cartons). For a luxury gift set, see [rigid boxes](/shop/packaging/rigid-boxes), and add [cosmetic labels](/shop/labels-stickers/product-labels/cosmetic-labels) for jars and bottles. Choosing a carton style and finish? Read our guide to [folding cartons for cosmetics](/blog/cosmetic-folding-cartons-pakistan).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for cosmetic cartons?',
            a: '100 cartons per design, produced in 7–10 business days after you approve the proof.',
         },
         {
            q: 'Which finish looks most premium for cosmetics?',
            a: 'Soft-touch lamination with gold or silver foil is the most popular premium finish. Spot UV adds a glossy highlight to your logo, and metallic board gives the whole carton a shine.',
         },
         {
            q: 'Can you add a window to a cosmetic carton?',
            a: 'Yes. A clear PET window lets customers see the product while the carton protects it.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/mailer-boxes/branded-mailer-box': {
      title: 'Custom Printed Mailer Boxes with Your Logo',
      description:
         'Custom and personalised mailer boxes printed with your logo, inside and out. Self-locking corrugated boxes made to your size in Lahore, from 100 boxes.',
      heading: 'Custom branded mailer boxes with your logo',
      paragraphs: [
         'A branded mailer box turns every online order into an unboxing your customer remembers, and shares. Joji Arts prints custom mailer boxes for clothing, cosmetics, candles, bakery, gadget, gift and subscription brands across Pakistan.',
         'Each box is a one-piece roll-end mailer that folds together and locks without tape. It is made from white or kraft corrugated board, or double-wall for heavier items, and printed in full colour outside, outside and inside, or with a 1-colour logo. Add a matte, gloss or soft-touch finish or foil accents, and get a size made to fit your product so courier charges stay low. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'Compare our [kraft mailer boxes](/shop/packaging/mailer-boxes/kraft-mailer-box), [rigid mailer boxes](/shop/packaging/mailer-boxes/rigid-mailer-box) and [inside-printed mailer boxes](/shop/packaging/mailer-boxes/inside-printed-mailer-box), or see all [mailer boxes](/shop/packaging/mailer-boxes). Shipping lighter items? See [custom poly mailers](/shop/bags/pouches/custom-poly-mailer), or read our guide to [mailer vs corrugated vs rigid boxes](/blog/mailer-vs-corrugated-vs-rigid-box).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom mailer boxes?',
            a: '100 boxes per design and size, produced in 7–10 business days after you approve the proof.',
         },
         {
            q: 'Can I personalise the inside of the box?',
            a: 'Yes. Choose outside and inside printing to add a pattern, a thank-you message or your social handles inside the lid.',
         },
         {
            q: 'Can you make a mailer box in my exact size?',
            a: 'Yes. Every mailer can be made to fit your product, which protects it better and keeps courier charges down.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'signage-displays/neon-signs/neon-shop-signs': {
      title: 'Neon Shop Signs & Neon Sign Boards in Lahore',
      description:
         'Custom neon shop signs and neon sign boards in Lahore: your shop name, logo or OPEN sign in LED neon, 50–150 cm wide, with a 2-year warranty.',
      heading: 'Neon shop signs and neon sign boards',
      paragraphs: [
         'A neon sign makes your shop easy to spot from the street and gives it a modern, photo-ready look inside. Joji Arts makes neon shop signs and neon sign boards in Lahore for cafés, restaurants, salons, clothing stores, gyms and offices, from a simple OPEN sign to your full shop name and logo.',
         'Signs are made in LED neon, which is safe, light and energy-efficient, in sizes from 50 cm to 150 cm wide. Choose a colour such as hot pink, ice blue, warm white or purple, or RGB colour-changing, and a backboard cut to shape, a clear rectangle, black acrylic or free-standing. Every sign is plug-and-play on a 12V adapter with a 2-year warranty. You can order just one sign, made in 7–10 business days after you approve the design mock-up.',
         'See all our [custom neon signs](/shop/signage-displays/neon-signs), including [neon logo signs](/shop/signage-displays/neon-signs/neon-logo-signs) and [neon restaurant signs](/shop/signage-displays/neon-signs/neon-restaurant-signs). For the shopfront itself, see [front lit sign boards](/shop/signage-displays/sign-boards/front-lit-sign-boards) and [shop sign boards](/shop/signage-displays/sign-boards/shop-sign-boards).',
      ],
      faqs: [
         {
            q: 'Can you make a neon sign with my shop logo?',
            a: 'Yes. Send us your logo or shop name and preferred size, and we will send a mock-up and price within one business day.',
         },
         {
            q: 'Can a neon sign be used outdoors?',
            a: 'Tell us where the sign will go when you request a quote, and we will recommend the right build and placement for it.',
         },
         {
            q: 'How long does a neon shop sign take?',
            a: '7–10 business days after you approve the mock-up, plus delivery time to your city.',
         },
         DELIVERY,
      ],
   },

   'signage-displays/digital-sign-boards/electronic-message-boards': {
      title: 'Electronic & Digital Message Boards in Pakistan',
      description:
         'Electronic and digital message boards and notice boards for schools, clinics, mosques and offices in Pakistan. Update by Wi-Fi, 4G or USB, installed.',
      heading: 'Electronic notice boards and message boards',
      paragraphs: [
         'An electronic notice board replaces paper notices with clear, bright messages you can change in seconds. Joji Arts supplies and installs electronic message boards for schools, colleges, clinics and hospitals, mosques, offices, factories and reception areas.',
         'Boards are controlled by Wi-Fi, 4G or USB and come with content management software, so you can update announcements, timings, prayer times or queue numbers from your phone or computer. Brightness ranges from 1,500 to 6,500 nits for indoor or outdoor use. Every project starts with a free site survey and includes installation and training, with delivery in 2–4 weeks.',
         'For advertising and menus, see [digital menu boards](/shop/signage-displays/digital-sign-boards/digital-menu-boards), [scrolling LED displays](/shop/signage-displays/digital-sign-boards/scrolling-led-displays) and all our [digital sign boards](/shop/signage-displays/digital-sign-boards).',
      ],
      faqs: [
         {
            q: 'How do I change the message on an electronic notice board?',
            a: 'Through the included content management software, over Wi-Fi, 4G or by USB, from a phone or computer.',
         },
         {
            q: 'Do you install electronic notice boards?',
            a: 'Yes. Every project includes a free site survey, installation and training for your staff.',
         },
         {
            q: 'How long does an electronic notice board take?',
            a: 'Usually 2–4 weeks from the site survey, depending on size and location.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'retail-packaging/product-boxes/candle-box': {
      title: 'Personalised Candle Boxes in Lahore',
      description:
         'Custom printed and personalised candle boxes sized for your jars: 350–400 gsm board, foil, spot UV and windows. Made in Lahore from 100 boxes.',
      heading: 'Custom and personalised candle boxes',
      paragraphs: [
         'A good candle box protects the glass jar, keeps the scent in, and makes your candle ready to gift. Joji Arts prints custom candle boxes for candle makers, home fragrance brands, gift shops and corporate gifting across Pakistan.',
         'Boxes are made to the exact size of your jar from 350 gsm SBS white or kraft board, premium 400 gsm board or metallic board, and printed in offset CMYK. Add matte, gloss or soft-touch lamination, gold or silver foil, spot UV, or a window to show the candle. They ship flat and the minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'For a luxury candle gift set, see our [rigid boxes](/shop/packaging/rigid-boxes), including [magnetic closure boxes](/shop/packaging/rigid-boxes/magnetic-closure-box). Add [product labels](/shop/labels-stickers/product-labels) for the jar itself, or see all our [product boxes](/shop/retail-packaging/product-boxes).',
      ],
      faqs: [
         {
            q: 'Can you make candle boxes in my jar size?',
            a: 'Yes. Send us your jar\'s height and diameter and we will size the box so the jar fits snugly.',
         },
         {
            q: 'What is the minimum order for candle boxes?',
            a: '100 boxes per design, produced in 7–10 business days after you approve the proof.',
         },
         {
            q: 'Which finish suits candle boxes best?',
            a: 'Kraft board gives a natural, handmade look. Soft-touch lamination with gold foil looks premium for gift candles.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'retail-packaging/product-boxes/sweet-box': {
      title: 'Custom Mithai & Sweet Boxes in Lahore',
      description:
         'Custom printed mithai and sweet boxes in Lahore for sweet shops, weddings and baby announcements. Window, foil and kraft options, from 100 boxes.',
      heading: 'Custom mithai and sweet boxes',
      paragraphs: [
         'A beautiful mithai box makes the sweets feel like a gift before the lid is even opened. Joji Arts prints custom mithai boxes in Lahore for sweet shops and bakeries, wedding and walima mithai, baby boy and baby girl announcements, Eid gifts and corporate gifting.',
         'Boxes are made from 300–400 gsm SBS white, kraft or metallic board with food- and cosmetic-safe inks, printed in offset CMYK. Add matte, gloss or soft-touch lamination, gold foil accents, or a clear PET window to show the sweets. They are made in standard or custom sizes to fit the amount you pack, and ship flat. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'For a premium reusable box, see [acrylic sweet boxes](/shop/acrylic-plastic-packaging/acrylic-boxes/acrylic-sweet-boxes). For bakeries, see [cake boxes](/shop/food-packaging/food-boxes/cake-box) and [window bakery boxes](/shop/food-packaging/food-boxes/window-bakery-box), or all our [product boxes](/shop/retail-packaging/product-boxes).',
      ],
      faqs: [
         {
            q: 'Can you make customised mithai boxes for a wedding or baby announcement?',
            a: 'Yes. Send us the names, date or message and your colours, and we will design the box and send a proof before printing.',
         },
         {
            q: 'Do you make mithai boxes wholesale for sweet shops?',
            a: 'Yes. The minimum is 100 boxes per design, and the price per box drops as the quantity goes up, so sweet shops and bakeries get wholesale rates on larger runs.',
         },
         {
            q: 'Which sizes do mithai boxes come in?',
            a: 'We make standard and custom sizes. Tell us how much mithai each box holds and we will size the box to fit.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-boxes/cake-box': {
      title: 'Custom Cake Boxes in Lahore & Pakistan',
      description:
         'Custom printed cake boxes for bakeries and home bakers in Lahore: tall, window and bento sizes in white or kraft food board. From 100 boxes.',
      heading: 'Custom printed cake boxes for bakeries',
      paragraphs: [
         'A sturdy, branded cake box gets your cake home in one piece and puts your bakery name in front of every guest. Joji Arts prints custom cake boxes in Lahore for bakeries, cafés, home bakers and cake shops across Pakistan, from small bento cake boxes to tall celebration cakes.',
         'Cake boxes are made from FDA-grade white or kraft food board with a water-based barrier, or a grease-resistant coating for creamy cakes, and printed with a 1-colour logo, 2 colours or full colour using food-safe, odour-free inks. They come in standard or custom sizes with an easy-fold lid. The minimum order is 100 boxes, produced in 6–9 business days after proof approval.',
         'For a clear, see-through box, see [window bakery boxes](/shop/food-packaging/food-boxes/window-bakery-box) and [acrylic cake boxes](/shop/acrylic-plastic-packaging/acrylic-boxes/acrylic-cake-boxes). See also our [mithai boxes](/shop/retail-packaging/product-boxes/sweet-box) and all our [food boxes](/shop/food-packaging/food-boxes).',
      ],
      faqs: [
         {
            q: 'Do you make bento cake boxes?',
            a: 'Yes. We make small boxes sized for bento and mini cakes as well as tall boxes for tiered cakes. Tell us the cake size and we will size the box.',
         },
         {
            q: 'Can I get transparent cake boxes?',
            a: 'Yes. Choose a window bakery box with a clear panel, or an acrylic cake box for a fully clear, premium look.',
         },
         {
            q: 'What is the minimum order for printed cake boxes?',
            a: '100 boxes per design, produced in 6–9 business days after you approve the proof.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/corrugated-boxes/corrugated-shipping-box': {
      title: 'Corrugated Shipping Boxes in Lahore',
      description:
         'Corrugated and cardboard shipping boxes made in Lahore: single or double wall, plain or printed with your logo, in any size. From 100 boxes.',
      heading: 'Corrugated shipping and packing boxes',
      paragraphs: [
         'Corrugated cardboard boxes protect your products in transit and storage, from courier parcels to factory cartons. Joji Arts makes corrugated shipping boxes and packing cartons in Lahore for online stores, manufacturers, exporters, distributors and moving and storage.',
         'Boxes are made from white or kraft corrugated board in E, B or BC flute, or double wall for heavy items, and can be left plain or printed with your logo in full colour. Every size can be made to fit your product, which keeps courier charges and damage down. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'See also [printed corrugated boxes](/shop/packaging/corrugated-boxes/printed-corrugated-box), [heavy-duty double-wall boxes](/shop/packaging/corrugated-boxes/heavy-duty-double-wall-box) and all our [corrugated boxes](/shop/packaging/corrugated-boxes). For a branded unboxing, see [mailer boxes](/shop/packaging/mailer-boxes).',
      ],
      faqs: [
         {
            q: 'Single wall or double wall: which do I need?',
            a: 'Single wall suits most courier parcels and light products. Choose double wall for heavy, fragile or stacked items and long-distance shipping.',
         },
         {
            q: 'Can you print my logo on shipping boxes?',
            a: 'Yes. Boxes can be left plain or printed with your logo and branding in full colour.',
         },
         {
            q: 'What is the minimum order for corrugated boxes?',
            a: '100 boxes per size, produced in 7–10 business days after you approve the proof.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/kraft-bags/kraft-shopping-bag': {
      title: 'Kraft Shopping Bags with Your Logo',
      description:
         'Custom kraft paper bags printed with your logo in Lahore: brown kraft shoppers with twisted, flat or rope handles in three sizes. From 100 bags.',
      heading: 'Custom kraft paper bags with your logo',
      paragraphs: [
         'Brown kraft paper bags look natural, feel premium and are fully recyclable, which is why boutiques, bakeries, cafés, pharmacies and gift shops choose them. Joji Arts makes custom kraft paper bags in Lahore, printed with your logo, for shops and brands across Pakistan.',
         'Bags are made from 120–250 gsm kraft paper with a gusset for volume and reinforced handles. Choose small (18 × 8 × 22 cm), medium (26 × 12 × 32 cm) or large (32 × 14 × 42 cm), with twisted paper, flat paper, cotton rope or satin ribbon handles, and a 1-colour logo, full colour, or full colour with foil. The minimum order is 100 bags, made in 10–14 business days after proof approval.',
         'For white or laminated bags, see [paper shopping bags](/shop/bags/paper-bags/paper-shopping-bag) and all our [paper bags](/shop/bags/paper-bags). For reusable bags, see [canvas tote bags](/shop/bags/fabric-bags/canvas-tote-bag).',
      ],
      faqs: [
         {
            q: 'Are you a paper bag manufacturer in Lahore?',
            a: 'Yes. We make and print paper bags in Lahore, so you order directly from the maker and get bulk prices on larger quantities.',
         },
         {
            q: 'What is the minimum order for kraft paper bags?',
            a: '100 bags per design, made in 10–14 business days after you approve the proof.',
         },
         {
            q: 'Which handle should I choose?',
            a: 'Twisted paper handles are the most popular and economical. Cotton rope or satin ribbon handles give a premium boutique look.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/paper-bags/paper-shopping-bag': {
      title: 'Custom Printed Paper Bags in Pakistan',
      description:
         'Customised paper shopping bags printed with your logo: white or coloured paper, full colour or foil, with paper, rope or ribbon handles. From 100 bags.',
      heading: 'Custom printed paper shopping bags',
      paragraphs: [
         'A printed paper bag carries your brand out of the shop and around the city. Joji Arts makes customised paper shopping bags for clothing stores, boutiques, jewellers, restaurants, events and corporate gifts across Pakistan.',
         'Bags are made from 120–250 gsm paper with a gusset and reinforced handles, in small (18 × 8 × 22 cm), medium (26 × 12 × 32 cm) or large (32 × 14 × 42 cm) sizes. Print a 1-colour logo, full colour, or full colour with foil, and choose twisted paper, flat paper, cotton rope or satin ribbon handles. The minimum order is 100 bags, made in 10–14 business days after proof approval.',
         'For a natural brown look, see [kraft paper bags](/shop/bags/kraft-bags/kraft-shopping-bag). See also [luxury shopper bags](/shop/bags/paper-bags/luxury-shopper-bag), [rope-handle gift bags](/shop/bags/paper-bags/rope-handle-gift-bag) and all our [paper bags](/shop/bags/paper-bags).',
      ],
      faqs: [
         {
            q: 'Can you print my logo on paper bags?',
            a: 'Yes. Choose a 1-colour logo, full-colour print, or full colour with gold or silver foil.',
         },
         {
            q: 'What is the minimum order for custom paper bags?',
            a: '100 bags per design. Larger quantities lower the price per bag.',
         },
         {
            q: 'Which paper bag size should I choose?',
            a: 'Small suits jewellery, cosmetics and gifts, medium suits most shops and food, and large suits clothing and shoe boxes.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/specialty-boxes/luxury-perfume-box': {
      title: 'Custom Perfume Boxes in Pakistan',
      description:
         'Luxury rigid perfume boxes made in Lahore: soft-touch, textured or leatherette wrap with foil, emboss and velvet or foam inserts. From 50 boxes.',
      heading: 'Custom luxury perfume boxes',
      paragraphs: [
         'A perfume box is the first thing a customer touches, so it has to feel as premium as the scent inside. Joji Arts makes custom perfume boxes for attar and fragrance brands, perfume shops and gift sets across Pakistan.',
         'Each box is a rigid presentation box made from 1.5–2.5 mm greyboard with hand-finished corners, wrapped in printed art paper, textured paper, soft-touch black or leatherette. Add foil stamping, emboss or deboss, and a card, foam or velvet and satin insert shaped to hold the bottle. The minimum order is 50 boxes, produced in 12–15 business days after proof approval.',
         'For a lower-cost option, see [perfume sleeve cartons](/shop/packaging/folding-cartons/perfume-sleeve-carton). See also [magnetic closure boxes](/shop/packaging/rigid-boxes/magnetic-closure-box) and all our [rigid boxes](/shop/packaging/rigid-boxes).',
      ],
      faqs: [
         {
            q: 'Can the insert be shaped to my perfume bottle?',
            a: 'Yes. Send us the bottle size or a sample, and we will shape the foam, card or velvet insert to hold it securely.',
         },
         {
            q: 'What is the minimum order for custom perfume boxes?',
            a: '50 boxes per design, produced in 12–15 business days after you approve the proof.',
         },
         {
            q: 'Rigid box or folding carton for perfume?',
            a: 'A rigid box feels luxurious and is kept by the customer. A folding carton costs less and suits larger runs and retail shelves.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'labels-stickers/stickers': {
      title: 'Custom Stickers Printing in Pakistan',
      description:
         'Custom sticker printing in Lahore: die-cut, circle, vinyl, holographic and clear stickers, waterproof and cut to any shape. From 250, delivered nationwide.',
      heading: 'Custom sticker printing in Lahore',
      paragraphs: [
         'Custom stickers put your logo on packaging, bags, bottles, laptops and giveaways for very little cost per piece. Joji Arts prints stickers in Lahore for small businesses, online stores, cafés, events and brands across Pakistan.',
         'Choose [die-cut stickers](/shop/labels-stickers/stickers/die-cut-stickers) cut to the shape of your design, [circle stickers](/shop/labels-stickers/stickers/circle-stickers), [vinyl stickers](/shop/labels-stickers/stickers/vinyl-stickers), [holographic stickers](/shop/labels-stickers/stickers/holographic-stickers), [package closure seals](/shop/labels-stickers/stickers/package-closure-seals), [sticker sheets](/shop/labels-stickers/stickers/sticker-sheets) or [window decals](/shop/labels-stickers/stickers/window-decals). Stickers are printed on gloss, matte, clear or holographic vinyl that is waterproof, UV-resistant and dishwasher-safe, in 5, 7.5 or 10 cm sizes or custom. The minimum order is 250 stickers, printed in 4–6 business days after proof approval.',
         'For jars, bottles and product packaging, see [product labels](/shop/labels-stickers/product-labels) and [roll labels](/shop/labels-stickers/product-labels/roll-labels). Our guide on [custom stickers for small businesses](/blog/custom-stickers-small-business) has ideas for using them.',
      ],
      faqs: [
         {
            q: 'Are your vinyl stickers waterproof?',
            a: 'Yes. Vinyl stickers are waterproof, UV-resistant and dishwasher-safe, so they suit bottles, laptops, outdoor use and packaging.',
         },
         {
            q: 'Can stickers be cut to a custom shape?',
            a: 'Yes. Die-cut stickers are cut to the exact outline of your design, or choose circles, squares or kiss-cut sheets.',
         },
         {
            q: 'What is the minimum order for custom stickers?',
            a: '250 stickers per design, printed in 4–6 business days after you approve the proof.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'display-racks': {
      title: 'Display Racks & Shop Racks in Lahore',
      description:
         'Custom display racks and shop racks in Lahore: cosmetic, pharmacy, supermarket, countertop and wall racks in metal, MDF or acrylic with your branding.',
      heading: 'Custom display racks and shop racks, made in Lahore',
      paragraphs: [
         'The right rack makes products easy to find and hard to ignore. Joji Arts designs and fabricates custom display racks and shop racks in Lahore for cosmetics and beauty brands, pharmacies, supermarkets and grocery stores, mobile accessory shops, snack and beverage brands, and malls across Pakistan.',
         'Choose from [cosmetic and beauty racks](/shop/display-racks/cosmetic-beauty-racks), [floor-standing racks and gondolas](/shop/display-racks/floor-standing-racks), [countertop racks](/shop/display-racks/countertop-racks) for tills and checkouts, and [wall-mounted racks](/shop/display-racks/wall-mounted-racks) including slatwall, pegboard and shelving. Every rack is designed around your products and brand, built in powder-coated metal, MDF or acrylic, and branded with a printed or LED-lit header and side panels.',
         'We handle design, fabrication and delivery, and most racks are ready in 2–4 weeks from design approval. Each rack is quoted to your size, shelf layout and branding (see our [display rack price guide](/blog/display-rack-price-pakistan)). For cardboard point-of-sale units, see [display boxes](/shop/retail-packaging/display-boxes).',
      ],
      faqs: [
         {
            q: 'Can you make a display rack with my brand on it?',
            a: 'Yes. Every rack is branded with your logo and colours on a printed or LED-lit header and side panels, and designed around the products you sell.',
         },
         {
            q: 'What materials are your racks made from?',
            a: 'Powder-coated metal for strength, MDF for a warm retail look, or acrylic for a clean, premium finish. Many racks combine them.',
         },
         {
            q: 'How long does a custom display rack take?',
            a: 'Most racks take 2–4 weeks from design approval, including fabrication and branding, plus delivery to your city.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'display-racks/cosmetic-beauty-racks': {
      title: 'Cosmetic Display Racks for Shops in Lahore',
      description:
         'Custom cosmetic display racks and makeup stands for shops in Lahore: skincare, perfume and nail polish racks and lit beauty gondolas with your brand.',
      heading: 'Cosmetic and beauty display racks for shops',
      paragraphs: [
         'A well-designed cosmetic rack keeps every shade and product visible and makes your brand stand out in a busy store. Joji Arts makes branded cosmetic display racks for makeup, skincare and fragrance brands, beauty stores, pharmacies and mall counters.',
         'Choose a [skincare display rack](/shop/display-racks/cosmetic-beauty-racks/skincare-display-rack), [makeup display stand](/shop/display-racks/cosmetic-beauty-racks/makeup-display-stand), [perfume display rack](/shop/display-racks/cosmetic-beauty-racks/perfume-display-rack), [nail polish display rack](/shop/display-racks/cosmetic-beauty-racks/nail-polish-display-rack) or a [lit-header beauty gondola](/shop/display-racks/cosmetic-beauty-racks/lit-header-beauty-gondola). Racks are built in powder-coated metal, MDF or acrylic and designed around your product sizes, with a printed or LED-lit header carrying your logo.',
         'We design, fabricate and deliver every rack, usually in 2–4 weeks from design approval. See also [countertop racks](/shop/display-racks/countertop-racks) for smaller counters, and [cosmetic cartons](/shop/packaging/folding-cartons/cosmetic-set-carton) to match your packaging.',
      ],
      faqs: [
         {
            q: 'Can the rack be lit?',
            a: 'Yes. Beauty racks and gondolas can have an LED-lit header that makes your logo and products stand out.',
         },
         {
            q: 'Can you design the rack around my product sizes?',
            a: 'Yes. Send us your product range and sizes, and we design the shelves, slots and trays to fit them.',
         },
         {
            q: 'How long does a custom display rack take?',
            a: 'Most racks take 2–4 weeks from design approval, including fabrication and branding, plus delivery to your city.',
         },
         ORDERING,
      ],
   },

   'display-racks/floor-standing-racks': {
      title: 'Shop Racks, Pharmacy & Supermarket Racks',
      description:
         'Floor-standing shop racks in Lahore: supermarket gondola shelving, pharmacy racks, snack and beverage racks and mobile accessory displays, branded.',
      heading: 'Floor-standing shop racks and gondolas',
      paragraphs: [
         'Floor racks carry the most stock and shape how customers move through your shop. Joji Arts builds floor-standing racks in Lahore for supermarkets and grocery stores, pharmacies, mobile and electronics shops, and snack and beverage brands that need branded units in retail outlets.',
         'Choose [supermarket gondola shelving](/shop/display-racks/floor-standing-racks/supermarket-gondola-shelving), a [pharmacy display rack](/shop/display-racks/floor-standing-racks/pharmacy-display-rack), a [snack and beverage rack](/shop/display-racks/floor-standing-racks/snack-and-beverage-rack), a [mobile accessories display](/shop/display-racks/floor-standing-racks/mobile-accessories-display) or a general [retail floor display rack](/shop/display-racks/floor-standing-racks/retail-floor-display-rack). Racks are made in powder-coated metal, MDF or acrylic and can carry a printed or lit header with your brand.',
         'Every rack is designed for your space and products, then fabricated and delivered, usually in 2–4 weeks. Each project is quoted to its size, number of shelves and branding. See all our [display racks](/shop/display-racks).',
      ],
      faqs: [
         {
            q: 'Do you make racks for pharmacies and supermarkets?',
            a: 'Yes. We make pharmacy racks, supermarket gondola shelving and grocery store racks, designed around your space and the products you stock.',
         },
         {
            q: 'How is the price of a shop rack worked out?',
            a: 'It depends on the size, number of shelves, material and branding. Send us your space measurements and product types and we will quote a fixed price.',
         },
         {
            q: 'How long does a custom display rack take?',
            a: 'Most racks take 2–4 weeks from design approval, including fabrication and branding, plus delivery to your city.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'display-racks/countertop-racks': {
      title: 'Counter Display Stands & Countertop Stands in Lahore',
      description:
         'Counter display stands and countertop stands for shops and checkouts: acrylic, tiered and rotating counter stands and brochure holders, made in Lahore.',
      heading: 'Counter display stands and countertop stands',
      paragraphs: [
         'The checkout counter is where impulse buys happen. Joji Arts makes countertop displays for shops, pharmacies, cafés, salons and brands placing products at the till.',
         'Choose an [acrylic countertop display](/shop/display-racks/countertop-racks/acrylic-countertop-display), a [checkout counter rack](/shop/display-racks/countertop-racks/checkout-counter-rack), a [tiered countertop stand](/shop/display-racks/countertop-racks/tiered-countertop-stand), a [rotating countertop display](/shop/display-racks/countertop-racks/rotating-countertop-display) or a [brochure and card holder](/shop/display-racks/countertop-racks/brochure-and-card-holder). Stands are made in acrylic, MDF or powder-coated metal and branded with your logo.',
         'Most countertop stands are ready in 2–4 weeks from design approval. For low-cost cardboard counter units, see [counter display boxes](/shop/retail-packaging/display-boxes/counter-display-box).',
      ],
      faqs: [
         {
            q: 'Acrylic or cardboard countertop display?',
            a: 'Acrylic and metal stands are reusable and premium for permanent counters. Cardboard display boxes cost less and suit short promotions.',
         },
         {
            q: 'Can a countertop stand rotate?',
            a: 'Yes. A rotating countertop display shows products on every side in a small footprint.',
         },
         {
            q: 'How long does a custom display rack take?',
            a: 'Most racks take 2–4 weeks from design approval, including fabrication and branding, plus delivery to your city.',
         },
         ORDERING,
      ],
   },

   'display-racks/wall-mounted-racks': {
      title: 'Wall Racks, Slatwall & Pegboard Displays',
      description:
         'Wall-mounted shop racks in Lahore: wall shelving, slatwall panels, pegboard displays, floating shelves and brochure racks, branded and made to size.',
      heading: 'Wall-mounted racks, slatwall and pegboard displays',
      paragraphs: [
         'Wall racks turn empty walls into selling space. Joji Arts makes wall-mounted displays for retail shops, mobile and accessory stores, hardware shops, pharmacies and showrooms in Lahore and across Pakistan.',
         'Choose a [wall shelving unit](/shop/display-racks/wall-mounted-racks/wall-shelving-unit), a [slatwall display panel](/shop/display-racks/wall-mounted-racks/slatwall-display-panel), a [pegboard display](/shop/display-racks/wall-mounted-racks/pegboard-display), a [floating wall display](/shop/display-racks/wall-mounted-racks/floating-wall-display) or a [wall-mounted brochure rack](/shop/display-racks/wall-mounted-racks/wall-mounted-brochure-rack). Each is made to the size of your wall in metal, MDF or acrylic, with branding added on headers or panels.',
         'Most wall racks are ready in 2–4 weeks from design approval. For freestanding units, see [floor-standing racks](/shop/display-racks/floor-standing-racks).',
      ],
      faqs: [
         {
            q: 'Slatwall or pegboard: which should I choose?',
            a: 'Slatwall takes shelves, hooks and baskets and looks more finished. Pegboard is economical and flexible for hanging products on hooks.',
         },
         {
            q: 'Can you make wall racks to my wall size?',
            a: 'Yes. Send us your wall measurements and products and we design the rack to fit.',
         },
         {
            q: 'How long does a custom display rack take?',
            a: 'Most racks take 2–4 weeks from design approval, including fabrication and branding, plus delivery to your city.',
         },
         ORDERING,
      ],
   },

   'retail-packaging': {
      title: 'Retail Packaging & Product Boxes in Lahore',
      description:
         'Custom retail packaging in Lahore: printed product boxes, display boxes, inserts, tissue paper and hang tags for brands and shops. From 100 boxes.',
      heading: 'Retail packaging and custom product boxes',
      paragraphs: [
         'Retail packaging sells your product on the shelf before anyone reads the label. Joji Arts makes custom product packaging in Lahore for cosmetics, candles, soap, jewellery, clothing, electronics, sweets and more, for brands and shops across Pakistan.',
         'Choose printed [product boxes](/shop/retail-packaging/product-boxes), point-of-sale [display boxes](/shop/retail-packaging/display-boxes), [inserts](/shop/retail-packaging/inserts) such as thank-you and care cards, and [specialty packaging](/shop/retail-packaging/specialty-packaging) such as custom tissue paper, wrapping paper, hang tags and logo ribbons. Product boxes are made from 300–400 gsm SBS white, kraft or metallic board, printed in offset CMYK with matte, gloss or soft-touch lamination, foil, spot UV or a window.',
         'Product boxes start from 100 boxes and are produced in 7–10 business days after proof approval. Popular styles include [mithai boxes](/shop/retail-packaging/product-boxes/sweet-box), [candle boxes](/shop/retail-packaging/product-boxes/candle-box), [cosmetic product boxes](/shop/retail-packaging/product-boxes/cosmetic-product-box) and [jewellery boxes](/shop/retail-packaging/product-boxes/jewelry-box). For shipping, see our [custom packaging boxes](/shop/packaging), and for in-store racks see [display racks](/shop/display-racks).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom product boxes?',
            a: '100 boxes per design for product boxes, produced in 7–10 business days after you approve the proof. Display boxes start from 25.',
         },
         {
            q: 'Can you design my product packaging?',
            a: 'Yes. Every order includes a free artwork check, and our packaging design service can create the design for you.',
         },
         {
            q: 'Can I add a window to my product box?',
            a: 'Yes. A clear PET window lets customers see the product while the box protects it.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'retail-packaging/product-boxes': {
      title: 'Custom Product Boxes in Pakistan',
      description:
         'Custom printed product boxes in Pakistan for cosmetics, candles, soap, jewellery, apparel, electronics and sweets. 300–400 gsm board, from 100 boxes.',
      heading: 'Custom printed product boxes',
      paragraphs: [
         'A custom product box protects what you sell and makes it look worth the price. Joji Arts prints product boxes in Lahore for brands of every size, from home businesses launching their first product to established retail brands.',
         'Choose a [window product box](/shop/retail-packaging/product-boxes/window-product-box), [cosmetic product box](/shop/retail-packaging/product-boxes/cosmetic-product-box), [candle box](/shop/retail-packaging/product-boxes/candle-box), [soap box](/shop/retail-packaging/product-boxes/soap-box), [jewellery box](/shop/retail-packaging/product-boxes/jewelry-box), [apparel box](/shop/retail-packaging/product-boxes/apparel-box), [electronics box](/shop/retail-packaging/product-boxes/electronics-box) or [mithai box](/shop/retail-packaging/product-boxes/sweet-box). Boxes are made from 300–400 gsm SBS white, kraft or metallic board, printed in offset CMYK, with matte, gloss or soft-touch lamination, foil, spot UV or a clear window. They ship flat, in standard or custom sizes.',
         'The minimum order is 100 boxes, produced in 7–10 business days after proof approval. For heavier or luxury products, see [rigid boxes](/shop/packaging/rigid-boxes), and for shelf displays see [display boxes](/shop/retail-packaging/display-boxes).',
      ],
      faqs: [
         {
            q: 'Can you make product boxes in my exact size?',
            a: 'Yes. Send us your product dimensions and we will size the box and check the structure before printing.',
         },
         {
            q: 'What is the minimum order for product boxes?',
            a: '100 boxes per design, produced in 7–10 business days after you approve the proof.',
         },
         {
            q: 'Which finish looks most premium?',
            a: 'Soft-touch lamination with gold or silver foil is the most popular premium finish. Spot UV adds a glossy highlight to your logo.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'retail-packaging/display-boxes': {
      title: 'Custom Display Boxes & POS Displays in Lahore',
      description:
         'Custom printed display boxes in Lahore: counter displays, shelf-ready trays, window and POS display boxes that ship flat. From 25 displays.',
      heading: 'Custom display boxes and point-of-sale displays',
      paragraphs: [
         'Display boxes put your product right where customers make quick decisions: at the counter, on the shelf and at the checkout. Joji Arts prints display boxes in Lahore for snacks, sweets, cosmetics, lip balm, accessories and promotions.',
         'Choose a [counter display box](/shop/retail-packaging/display-boxes/counter-display-box), [shelf-ready display tray](/shop/retail-packaging/display-boxes/shelf-ready-display-tray), [window display box](/shop/retail-packaging/display-boxes/window-display-box), [lip balm display box](/shop/retail-packaging/display-boxes/lip-balm-display-box), [point-of-sale display](/shop/retail-packaging/display-boxes/point-of-sale-display) or a cardboard [floor display unit](/shop/retail-packaging/display-boxes/floor-display-unit). Displays are made from E-flute or 400 gsm SBS board with a tear-away or fixed header, ship flat and pop up in seconds.',
         'The minimum order is 25 displays, produced in 8–12 business days after proof approval. For permanent metal, MDF or acrylic racks, see [display racks](/shop/display-racks).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for display boxes?',
            a: '25 displays per design, produced in 8–12 business days after you approve the proof.',
         },
         {
            q: 'Do display boxes arrive flat?',
            a: 'Yes. They ship flat to save space and pop up in seconds at the shop.',
         },
         {
            q: 'Cardboard display or permanent rack?',
            a: 'Cardboard display boxes cost less and suit launches and promotions. Metal, MDF or acrylic racks are permanent and suit long-term placement.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/cups': {
      title: 'Printed Paper Cups in Pakistan',
      description:
         'Custom printed paper cups for cafés and restaurants: single, double and ripple wall hot cups, cold cups and ice cream cups, 8–20 oz. From 500 cups.',
      heading: 'Custom printed paper cups',
      paragraphs: [
         'A branded cup travels with your customer and advertises your café with every sip. Joji Arts prints custom paper cups for coffee shops, tea stalls, restaurants, juice bars, offices and events across Pakistan.',
         'Choose [hot paper cups](/shop/food-packaging/cups/hot-paper-cup), [double-wall coffee cups](/shop/food-packaging/cups/double-wall-coffee-cup), [cold paper cups](/shop/food-packaging/cups/cold-paper-cup), [clear PET smoothie cups](/shop/food-packaging/cups/clear-pet-smoothie-cup), [ice cream cups](/shop/food-packaging/cups/ice-cream-cup) or [cup sleeves](/shop/food-packaging/cups/cup-sleeves). Cups are made from 230–300 gsm cupstock with a PE, PLA or water-based lining, in 8, 12, 16 or 20 oz, single, double or ripple wall, with full-wrap 360° printing and matching white or black lids.',
         'The minimum order is 500 cups, produced in 10–14 business days after proof approval. Read our [paper cup price guide](/blog/paper-cup-price-pakistan), and complete your takeaway set with [drink carriers](/shop/food-packaging/food-accessories) and [takeaway bags](/shop/food-packaging/food-bags).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for printed paper cups?',
            a: '500 cups per design, produced in 10–14 business days after you approve the proof.',
         },
         {
            q: 'Single, double or ripple wall cups?',
            a: 'Single wall suits cold drinks and quick tea. Double and ripple wall cups keep hot coffee comfortable to hold without a sleeve.',
         },
         {
            q: 'Do you supply lids?',
            a: 'Yes. Choose matching white or black lids, or no lids.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-bags': {
      title: 'Takeaway Food Bags & Bakery Bags in Lahore',
      description:
         'Custom printed takeaway food bags in Lahore: grease-resistant to-go bags, SOS grocery bags, sandwich and bakery bread bags with your logo. From 100 bags.',
      heading: 'Printed takeaway and bakery bags',
      paragraphs: [
         'A branded takeaway bag keeps food secure and puts your restaurant name in every customer\'s hand. Joji Arts prints custom food bags in Lahore for restaurants, fast-food chains, cloud kitchens, bakeries and cafés.',
         'Choose a [grease-resistant takeout bag](/shop/food-packaging/food-bags/grease-resistant-takeout-bag), [SOS grocery bag](/shop/food-packaging/food-bags/sos-grocery-bag), [kraft to-go bag](/shop/food-packaging/food-bags/kraft-to-go-bag), [sandwich bag](/shop/food-packaging/food-bags/sandwich-bag), [bakery bread bag](/shop/food-packaging/food-bags/bakery-bread-bag) or [coffee bean pouch](/shop/food-packaging/food-bags/coffee-bean-pouch). Bags are made from 120–250 gsm paper with a gusset and reinforced handles where needed, printed with a 1-colour logo or full colour.',
         'The minimum order is 100 bags, made in 10–14 business days after proof approval. Pair them with [burger boxes](/shop/food-packaging/food-boxes/branded-burger-box), [fries cartons](/shop/food-packaging/food-boxes/fries-and-nugget-carton) and [printed cups](/shop/food-packaging/cups) for a complete branded order.',
      ],
      faqs: [
         {
            q: 'Are your takeaway bags grease-resistant?',
            a: 'Choose the grease-resistant takeout bag for oily and fried food. Kraft to-go and SOS bags suit packed boxes and groceries.',
         },
         {
            q: 'What is the minimum order for printed food bags?',
            a: '100 bags per design, made in 10–14 business days after you approve the proof.',
         },
         {
            q: 'Can I print my logo on bakery bags?',
            a: 'Yes. Choose a 1-colour logo for the lowest cost, or full colour.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-boxes/branded-burger-box': {
      title: 'Custom Burger Boxes in Lahore',
      description:
         'Custom printed burger boxes for restaurants and cloud kitchens in Lahore: white or kraft food board, grease-resistant, with your logo. From 100 boxes.',
      heading: 'Custom printed burger boxes',
      paragraphs: [
         'A sturdy, branded burger box keeps the burger hot and intact and makes your brand part of every delivery photo. Joji Arts prints custom burger boxes in Lahore for restaurants, fast-food outlets, food trucks and cloud kitchens across Pakistan.',
         'Boxes are made from FDA-grade white or kraft food board with a water-based barrier, or a grease-resistant coating for juicy burgers, and printed with a 1-colour logo, 2 colours or full colour using food-safe, odour-free inks. Compostable options are available. The minimum order is 100 boxes, produced in 6–9 business days after proof approval.',
         'For meal deals, see the [large combo burger box](/shop/food-packaging/food-boxes/large-combo-burger-box) and [fries and nugget cartons](/shop/food-packaging/food-boxes/fries-and-nugget-carton). Complete the order with [takeaway bags](/shop/food-packaging/food-bags) and [printed cups](/shop/food-packaging/cups), see our [burger box price guide](/blog/burger-box-price-pakistan), or see all our [food boxes](/shop/food-packaging/food-boxes).',
      ],
      faqs: [
         {
            q: 'Are your burger boxes grease-resistant?',
            a: 'Yes. Choose grease-resistant coated board for juicy burgers. White and kraft food board with a water-based barrier suit most menus.',
         },
         {
            q: 'What is the minimum order for custom burger boxes?',
            a: '100 boxes per design, produced in 6–9 business days after you approve the proof.',
         },
         {
            q: 'How is the price of a burger box worked out?',
            a: 'It depends on the size, board, number of print colours and quantity. Larger quantities lower the price per box, and every tier is shown in your quote.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-boxes/fries-and-nugget-carton': {
      title: 'Custom Fries Boxes & Nugget Cartons',
      description:
         'Custom printed fries boxes and nugget cartons for restaurants in Lahore: grease-resistant white or kraft food board with your logo. From 100 pieces.',
      heading: 'Custom fries boxes and nugget cartons',
      paragraphs: [
         'Fries and nuggets are on almost every fast-food order, so a branded carton puts your logo in front of every customer. Joji Arts prints custom fries boxes and nugget cartons in Lahore for burger joints, fried chicken outlets, cafés and cloud kitchens.',
         'Cartons are made from FDA-grade white or kraft food board, with a grease-resistant coating for fried food, and printed with a 1-colour logo, 2 colours or full colour using food-safe, odour-free inks. The minimum order is 100 pieces, produced in 6–9 business days after proof approval.',
         'Pair them with [custom burger boxes](/shop/food-packaging/food-boxes/branded-burger-box), [takeaway bags](/shop/food-packaging/food-bags) and [printed cups](/shop/food-packaging/cups), or see all our [food boxes](/shop/food-packaging/food-boxes).',
      ],
      faqs: [
         {
            q: 'Are fries boxes grease-resistant?',
            a: 'Yes. Choose grease-resistant coated board so oil does not soak through.',
         },
         {
            q: 'What is the minimum order for fries boxes?',
            a: '100 pieces per design, produced in 6–9 business days after you approve the proof.',
         },
         {
            q: 'Can I get fries boxes wholesale?',
            a: 'Yes. The price per carton drops as the quantity goes up, so larger restaurant orders get wholesale rates.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   printing: {
      title: 'Printing Services in Lahore: Cards & Flyers',
      description:
         'Printing services in Lahore: visiting cards, letterheads, envelopes, flyers, brochures and office stationery on premium stock, with fast turnaround.',
      heading: 'Printing services in Lahore',
      paragraphs: [
         'Joji Arts is a printing shop and printing company at Lakshmi Chowk, Lahore, printing everything a business needs to look professional, for shops, offices, schools, clinics and brands across Pakistan.',
         'We print [business cards and visiting cards](/shop/printing/business-cards), [letterheads](/shop/printing/letterheads), [envelopes](/shop/printing/envelopes), [flyers and pamphlets](/shop/printing/flyers), [brochures and catalogues](/shop/printing/brochures) and [office stationery](/shop/printing/office-stationery) such as notepads, ID cards, certificates and desk calendars, on premium paper with matte, gloss, soft-touch, foil and spot UV finishes.',
         'Most printing is ready in 2–7 business days after proof approval, and every order gets a free artwork check. For packaging, see our [custom packaging boxes](/shop/packaging), or read about [what affects sign board prices](/blog/sign-board-price-pakistan) if you also need a shop sign.',
      ],
      faqs: [
         {
            q: 'How fast is printing in Lahore?',
            a: 'Flyers take 2–4 business days, business cards and letterheads 3–5, and brochures 4–7, after you approve the proof.',
         },
         {
            q: 'Can you design my visiting card or flyer?',
            a: 'Yes. Send us your logo and details, or ask our team to design it. Every order gets a free artwork check before printing.',
         },
         {
            q: 'Do you deliver printing outside Lahore?',
            a: 'Yes. We print in Lahore and deliver across Pakistan.',
         },
         ORDERING,
      ],
   },

   'printing/letterheads': {
      title: 'Letterhead Printing in Lahore',
      description:
         'Letterhead printing in Lahore on 100 gsm, 120 gsm premium or textured paper, front only or two-sided, A4 or Letter. From 100 sheets, ready in 3–5 days.',
      heading: 'Letterhead printing in Lahore',
      paragraphs: [
         'A printed letterhead makes every invoice, quotation and letter look official. Joji Arts prints letterheads in Lahore for companies, schools, clinics, law firms, NGOs and shops.',
         'Choose a [standard letterhead](/shop/printing/letterheads/standard-letterhead), [premium textured letterhead](/shop/printing/letterheads/premium-textured-letterhead), [two-sided letterhead](/shop/printing/letterheads/two-sided-letterhead) or matching [continuation sheets](/shop/printing/letterheads/continuation-sheets). Letterheads are printed on 100 gsm uncoated, 120 gsm premium or textured laid paper in A4 or US Letter, and are laser and inkjet printer safe, so you can print on them in the office.',
         'The minimum order is 100 sheets, ready in 3–5 business days after proof approval. Match them with [business cards](/shop/printing/business-cards) and [envelopes](/shop/printing/envelopes) for a complete stationery set. See our [letterhead size and printing guide](/blog/letterhead-size-printing-guide).',
      ],
      faqs: [
         {
            q: 'Can I print on the letterheads in my office printer?',
            a: 'Yes. Our letterheads are laser and inkjet printer safe.',
         },
         {
            q: 'What is the minimum order for letterheads?',
            a: '100 sheets, ready in 3–5 business days after you approve the proof.',
         },
         {
            q: 'Which paper should I choose?',
            a: '100 gsm uncoated suits everyday use. 120 gsm premium or textured laid paper feels more substantial for formal letters and proposals.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'printing/brochures': {
      title: 'Brochure & Catalogue Printing in Lahore',
      description:
         'Brochure printing in Lahore: bi-fold, tri-fold, booklets, catalogues and presentation folders in A4, A5 or DL on silk or uncoated paper. From 100.',
      heading: 'Brochure and catalogue printing in Lahore',
      paragraphs: [
         'A well-printed brochure explains your products and services and stays on the customer\'s desk. Joji Arts prints brochures and catalogues in Lahore for schools, hospitals, real estate projects, manufacturers, hotels and service companies.',
         'Choose a [bi-fold brochure](/shop/printing/brochures/bi-fold-brochure), [tri-fold brochure](/shop/printing/brochures/tri-fold-brochure), [booklet brochure](/shop/printing/brochures/booklet-brochure), [catalogue](/shop/printing/brochures/catalog-printing) or a [presentation folder](/shop/printing/brochures/presentation-folder). Print in A5, A4 or DL on 170 gsm silk, 250 gsm silk or 150 gsm uncoated paper, folded, saddle-stitched or perfect bound, with soft-touch covers available.',
         'The minimum order is 100 pieces, ready in 4–7 business days after proof approval. For single-sheet promotions, see [flyers and pamphlets](/shop/printing/flyers).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for brochures?',
            a: '100 pieces, ready in 4–7 business days after you approve the proof.',
         },
         {
            q: 'Bi-fold or tri-fold brochure?',
            a: 'A tri-fold DL brochure is compact and economical for handouts. A bi-fold A4 brochure gives more space for photos and details.',
         },
         {
            q: 'Can you print a multi-page catalogue?',
            a: 'Yes. Catalogues and booklets can be saddle-stitched or perfect bound, with extra pages added as needed.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/paper-bags': {
      title: 'Paper Bags & Shopping Bag Printing in Lahore',
      description:
         'Custom paper bags and shopping bag printing in Lahore: white, coloured, laminated and luxury shoppers with rope or ribbon handles. From 100 bags.',
      heading: 'Paper bags and shopping bag printing',
      paragraphs: [
         'A printed shopping bag is advertising that customers carry for you. Joji Arts makes custom paper bags and shopping bags in Lahore for clothing brands, boutiques, jewellers, bakeries, pharmacies and events across Pakistan.',
         'Choose [paper shopping bags](/shop/bags/paper-bags/paper-shopping-bag), [luxury shopper bags](/shop/bags/paper-bags/luxury-shopper-bag), [laminated paper bags](/shop/bags/paper-bags/laminated-paper-bag), [rope-handle gift bags](/shop/bags/paper-bags/rope-handle-gift-bag), [white paper bags](/shop/bags/paper-bags/white-paper-bag) or [boutique ribbon bags](/shop/bags/paper-bags/boutique-ribbon-bag). Bags are made from 120–250 gsm paper with a gusset and reinforced handles, in small, medium or large, with twisted paper, flat paper, cotton rope or satin ribbon handles, printed with a 1-colour logo, full colour or full colour with foil.',
         'The minimum order is 100 bags, made in 10–14 business days after proof approval. See our [paper bag price guide](/blog/paper-bag-price-pakistan). For a natural look, see [kraft paper bags](/shop/bags/kraft-bags), or for reusable bags see [canvas tote bags](/shop/bags/fabric-bags/canvas-tote-bag).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for printed shopping bags?',
            a: '100 bags per design, made in 10–14 business days after you approve the proof.',
         },
         {
            q: 'How is the price of a paper bag worked out?',
            a: 'It depends on the size, paper weight, handle type, print colours and quantity. Larger quantities lower the price per bag, and every tier is shown in your quote.',
         },
         {
            q: 'Which bag looks most premium?',
            a: 'Laminated or luxury shopper bags with rope or ribbon handles and foil printing give a high-end boutique look.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/kraft-bags': {
      title: 'Kraft Paper Bags in Lahore',
      description:
         'Custom printed kraft paper bags in Lahore: brown kraft shoppers with twisted or flat handles, window bags and mini gift bags. Recyclable, from 100 bags.',
      heading: 'Custom kraft paper bags',
      paragraphs: [
         'Kraft bags look natural, feel sturdy and are fully recyclable, which suits cafés, bakeries, organic brands, pharmacies and gift shops. Joji Arts makes custom printed kraft bags in Lahore for businesses across Pakistan.',
         'Choose a [kraft shopping bag](/shop/bags/kraft-bags/kraft-shopping-bag), [twisted-handle kraft bag](/shop/bags/kraft-bags/twisted-handle-kraft-bag), [flat-handle kraft bag](/shop/bags/kraft-bags/flat-handle-kraft-bag), [kraft bag with window](/shop/bags/kraft-bags/kraft-bag-with-window) or a [mini kraft gift bag](/shop/bags/kraft-bags/mini-kraft-gift-bag). Bags are made from 120–250 gsm kraft paper with a gusset and reinforced handles, printed with a 1-colour logo or full colour.',
         'The minimum order is 100 bags, made in 10–14 business days after proof approval. See also [paper shopping bags](/shop/bags/paper-bags) and [takeaway food bags](/shop/food-packaging/food-bags).',
      ],
      faqs: [
         {
            q: 'Are kraft paper bags recyclable?',
            a: 'Yes. Kraft paper bags are made from recyclable paper.',
         },
         {
            q: 'What is the minimum order for kraft bags?',
            a: '100 bags per design, made in 10–14 business days after you approve the proof.',
         },
         {
            q: 'Twisted or flat handles?',
            a: 'Twisted paper handles are strong and comfortable for shopping. Flat handles are economical and suit takeaway and grocery bags.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'display-racks/floor-standing-racks/pharmacy-display-rack': {
      title: 'Pharmacy Display Racks in Lahore',
      description:
         'Custom pharmacy racks in Lahore: medicine and OTC display racks in powder-coated metal, MDF or acrylic, with your branding. Design, build and delivery.',
      heading: 'Custom pharmacy display racks',
      paragraphs: [
         'Clean, well-organised shelves help customers find medicines, vitamins and personal care products, and help your staff serve faster. Joji Arts designs and builds pharmacy racks in Lahore for independent pharmacies, pharmacy chains and healthcare brands placing products in stores across Pakistan.',
         'Every rack is designed around your space and the products you stock: OTC medicines, supplements, baby care, skincare or medical devices. Racks are built in powder-coated metal, MDF or acrylic, and can carry a printed or LED-lit header with your pharmacy name or brand.',
         'We handle design, fabrication and delivery, usually in 2–4 weeks from design approval. See also [countertop racks](/shop/display-racks/countertop-racks) for the counter, [wall shelving](/shop/display-racks/wall-mounted-racks/wall-shelving-unit) and our [display rack price guide](/blog/display-rack-price-pakistan).',
      ],
      faqs: [
         {
            q: 'Can you design racks for my pharmacy space?',
            a: 'Yes. Send us your shop measurements and a photo, and we design the racks to fit your walls, aisles and counter.',
         },
         {
            q: 'Can the rack carry my pharmacy name?',
            a: 'Yes. Add a printed or LED-lit header and branded side panels.',
         },
         {
            q: 'How long does it take?',
            a: 'Most racks are ready in 2–4 weeks from design approval, including fabrication, branding and delivery.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'display-racks/floor-standing-racks/supermarket-gondola-shelving': {
      title: 'Supermarket Racks & Gondola Shelving',
      description:
         'Supermarket and grocery store racks in Lahore: gondola shelving in powder-coated metal with branded headers, designed for your store layout.',
      heading: 'Supermarket and grocery store gondola shelving',
      paragraphs: [
         'Gondola shelving is the backbone of a supermarket: double-sided units in the centre of the store and single-sided units along the walls. Joji Arts builds supermarket and grocery store racks in Lahore for marts, general stores and brands that need branded units in retail outlets.',
         'Gondolas are designed for your store layout and the products you stock, built in strong powder-coated metal, with MDF or acrylic parts where needed, and can carry a printed or lit header for sections or brands.',
         'We design, fabricate and deliver, usually in 2–4 weeks from design approval. For impulse items, add [checkout counter racks](/shop/display-racks/countertop-racks/checkout-counter-rack) and [snack and beverage racks](/shop/display-racks/floor-standing-racks/snack-and-beverage-rack), and read our [display rack price guide](/blog/display-rack-price-pakistan).',
      ],
      faqs: [
         {
            q: 'Can you plan racks for a whole store?',
            a: 'Yes. Send us the store layout or measurements and the product sections you need, and we will design the gondolas and wall units together.',
         },
         {
            q: 'How is the price of supermarket racks worked out?',
            a: 'It depends on the number of units, height, shelves, material and branding. Every project gets a fixed quote.',
         },
         {
            q: 'How long does it take?',
            a: 'Most racks are ready in 2–4 weeks from design approval, including fabrication, branding and delivery.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'display-racks/cosmetic-beauty-racks/makeup-display-stand': {
      title: 'Makeup Display Stands & Cosmetic Racks',
      description:
         'Custom makeup display stands and cosmetic racks for shops and counters in Lahore: acrylic, MDF or metal, with lit headers and your brand.',
      heading: 'Custom makeup display stands',
      paragraphs: [
         'A makeup stand shows every shade at a glance and turns testers into sales. Joji Arts designs makeup display stands and cosmetic racks for beauty brands, cosmetic shops, salons and pharmacy beauty counters.',
         'Each stand is designed around your product range, with slots and trays sized to lipsticks, foundations, palettes or brushes. Stands are built in acrylic, MDF or powder-coated metal and branded with a printed or LED-lit header.',
         'We design, fabricate and deliver, usually in 2–4 weeks from design approval. See all [cosmetic and beauty racks](/shop/display-racks/cosmetic-beauty-racks), including [nail polish racks](/shop/display-racks/cosmetic-beauty-racks/nail-polish-display-rack) and [lit beauty gondolas](/shop/display-racks/cosmetic-beauty-racks/lit-header-beauty-gondola).',
      ],
      faqs: [
         {
            q: 'Can you make slots for my exact products?',
            a: 'Yes. Send us your product sizes and range, and we size the slots and trays to fit.',
         },
         {
            q: 'Can the stand be lit?',
            a: 'Yes. An LED-lit header makes your logo and products stand out.',
         },
         {
            q: 'How long does it take?',
            a: 'Most racks are ready in 2–4 weeks from design approval, including fabrication, branding and delivery.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'display-racks/wall-mounted-racks/slatwall-display-panel': {
      title: 'Slatwall Display Panels in Lahore',
      description:
         'Custom slatwall display panels in Lahore for shops: wall panels with shelves, hooks and baskets for mobile accessories, clothing and retail.',
      heading: 'Slatwall display panels for shops',
      paragraphs: [
         'Slatwall turns a plain wall into flexible selling space. Shelves, hooks and baskets slot into the grooves and move whenever your stock changes. It is popular in mobile accessory shops, clothing stores, hardware shops and showrooms.',
         'Panels are made to your wall size, with branding on headers or panels, and paired with the shelves, hooks or baskets you need.',
         'Most wall racks are ready in 2–4 weeks from design approval. Compare with [pegboard displays](/shop/display-racks/wall-mounted-racks/pegboard-display) and [wall shelving units](/shop/display-racks/wall-mounted-racks/wall-shelving-unit), or read our [display rack price guide](/blog/display-rack-price-pakistan).',
      ],
      faqs: [
         {
            q: 'Slatwall or pegboard?',
            a: 'Slatwall looks more finished and holds shelves and baskets as well as hooks. Pegboard is economical for hanging products on hooks.',
         },
         {
            q: 'Can you make it to my wall size?',
            a: 'Yes. Send us your wall measurements and the products you sell.',
         },
         {
            q: 'How long does it take?',
            a: 'Most racks are ready in 2–4 weeks from design approval, including fabrication, branding and delivery.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'printing/envelopes': {
      title: 'Envelope Printing in Lahore',
      description:
         'Custom printed envelopes in Lahore: DL, C5 and C4, window, kraft and invitation envelopes with your logo. Peel and seal or gummed. From 100 envelopes.',
      heading: 'Custom printed envelopes',
      paragraphs: [
         'A printed envelope makes every invoice, cheque, offer letter and invitation look professional before it is even opened. Joji Arts prints envelopes in Lahore for companies, banks, schools, clinics, law firms and wedding planners.',
         'Choose [DL envelopes](/shop/printing/envelopes/dl-envelopes), [C5 envelopes](/shop/printing/envelopes/c5-envelopes), [C4 document envelopes](/shop/printing/envelopes/c4-document-envelopes), [window envelopes](/shop/printing/envelopes/window-envelopes), [kraft envelopes](/shop/printing/envelopes/kraft-envelopes) or [invitation envelopes](/shop/printing/envelopes/invitation-envelopes). Envelopes are made on 100 gsm white, 120 gsm premium or kraft paper with a peel and seal or gummed closure, printed with a front logo, front and flap, or full colour inside.',
         'The minimum order is 100 envelopes, printed in 4–6 business days after proof approval. Match them with [letterheads](/shop/printing/letterheads) and [visiting cards](/shop/printing/business-cards) for a complete stationery set.',
      ],
      faqs: [
         {
            q: 'What envelope sizes do you print?',
            a: 'DL for folded A4 letters, C5 for A5 or A4 folded once, and C4 for flat A4 documents. Window envelopes are available too.',
         },
         {
            q: 'What is the minimum order for printed envelopes?',
            a: '100 envelopes per design, printed in 4–6 business days after you approve the proof.',
         },
         {
            q: 'Can you print inside the envelope?',
            a: 'Yes. Choose full colour inside for a pattern or brand colour that shows when it is opened.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'printing/office-stationery': {
      title: 'Office Stationery Printing in Lahore',
      description:
         'Branded office stationery in Lahore: notepads, notebooks, ID cards, desk calendars, stamps, certificates, shields and file covers. From 10 pieces.',
      heading: 'Branded office stationery',
      paragraphs: [
         'Branded stationery keeps your name in front of staff and clients every working day. Joji Arts makes office stationery in Lahore for companies, schools, hospitals, real estate offices, societies and events.',
         'Choose [branded notepads](/shop/printing/office-stationery/branded-notepads), [notebooks](/shop/printing/office-stationery/branded-notebooks), [compliment slips](/shop/printing/office-stationery/compliment-slips), [desk calendars for 2027](/shop/printing/office-stationery/desk-calendars), [PVC ID cards](/shop/printing/office-stationery/id-cards), [self-inking stamps](/shop/printing/office-stationery/self-inking-stamps), [certificates](/shop/printing/office-stationery/certificates), [award shields](/shop/printing/office-stationery/award-shields), [file covers](/shop/printing/office-stationery/file-covers) and [society maps](/shop/printing/office-stationery/society-maps). Branding can be a printed logo, debossing or foil, in your brand colour, black, white or kraft.',
         'Minimums start from just 10 pieces, with most items ready in 5–8 business days after proof approval. Complete the set with [letterheads](/shop/printing/letterheads), [envelopes](/shop/printing/envelopes) and [visiting cards](/shop/printing/business-cards).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for office stationery?',
            a: 'From 10 pieces, so small offices and teams can order exactly what they need.',
         },
         {
            q: 'Can you print desk calendars for the new year?',
            a: 'Yes. Send us your logo and photos, and order early so calendars are ready before January.',
         },
         {
            q: 'Do you make ID cards for staff and students?',
            a: 'Yes. Send us the design and staff or student details with your quote request and we will confirm the format.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-accessories': {
      title: 'Printed Napkins, Drink Carriers & Food Seals',
      description:
         'Branded food accessories for restaurants and cafés: drink carriers, printed napkins, greaseproof tray liners, cutlery pouches and food seals. From 100.',
      heading: 'Branded food-service accessories',
      paragraphs: [
         'The small extras finish a branded takeaway order. Joji Arts makes food-service accessories for restaurants, cafés, bakeries, caterers and cloud kitchens across Pakistan.',
         'Choose [4-cup](/shop/food-packaging/food-accessories/4-cup-drink-carrier) and [2-cup drink carriers](/shop/food-packaging/food-accessories/2-cup-drink-carrier), [bottle carriers](/shop/food-packaging/food-accessories/4-bottle-carrier), [printed napkins](/shop/food-packaging/food-accessories/printed-napkins), [greaseproof tray liners](/shop/food-packaging/food-accessories/greaseproof-tray-liners), [cutlery pouches](/shop/food-packaging/food-accessories/cutlery-pouch) and [branded food seals](/shop/food-packaging/food-accessories/branded-food-seals). Made from kraft, white or recycled paperboard and tissue, with a 1-colour logo, full colour or unprinted.',
         'The minimum order is 100 pieces, produced in 6–9 business days after proof approval. Match them with [printed cups](/shop/food-packaging/cups), [burger boxes](/shop/food-packaging/food-boxes/branded-burger-box) and [takeaway bags](/shop/food-packaging/food-bags).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for printed napkins or tray liners?',
            a: '100 pieces per design, produced in 6–9 business days after you approve the proof.',
         },
         {
            q: 'Do food seals stop tampering?',
            a: 'Branded seals close bags and boxes so customers can see the order has not been opened.',
         },
         {
            q: 'Can I order carriers unprinted?',
            a: 'Yes. Unprinted carriers cost less, or add a 1-colour logo.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'retail-packaging/inserts': {
      title: 'Packaging Inserts, Care & Promo Cards',
      description:
         'Custom thank-you cards and packaging inserts: care cards, promo cards, product leaflets and fragrance cards on 350–400 gsm stock. From 100 pieces.',
      heading: 'Thank-you cards and packaging inserts',
      paragraphs: [
         'A small card inside the box turns a delivery into a brand moment and brings customers back. Joji Arts prints packaging inserts for online stores, clothing brands, skincare and perfume brands across Pakistan.',
         'Choose [thank you cards for business](/shop/retail-packaging/inserts/thank-you-insert-card), [product care cards](/shop/retail-packaging/inserts/product-care-insert), [promo cards](/shop/retail-packaging/inserts/promo-insert-card) with a discount code or QR code, [product leaflets](/shop/retail-packaging/inserts/product-leaflet) and [fragrance cards](/shop/retail-packaging/inserts/fragrance-cards). Cards are printed in A7, A6 or A5 on 350 gsm silk, 400 gsm matte or kraft, single or double-sided. We also make [cardboard](/shop/retail-packaging/inserts/cardboard-box-insert) and [foam inserts](/shop/retail-packaging/inserts/foam-insert) that hold products in place.',
         'The minimum order is 100 pieces, printed in 4–6 business days after proof approval. Pair them with [mailer boxes](/shop/packaging/mailer-boxes/branded-mailer-box) and [custom tissue paper](/shop/retail-packaging/specialty-packaging) for a full unboxing.',
      ],
      faqs: [
         {
            q: 'What should a thank-you card say?',
            a: 'A short thank-you, your social handles, and a reason to return such as a discount code or QR code.',
         },
         {
            q: 'What is the minimum order for thank-you cards?',
            a: '100 pieces per design, printed in 4–6 business days after you approve the proof.',
         },
         {
            q: 'Can you add a QR code?',
            a: 'Yes. QR codes are welcome on any insert.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'retail-packaging/specialty-packaging': {
      title: 'Custom Tissue Paper, Hang Tags & Ribbons',
      description:
         'Custom printed tissue paper, wrapping paper, hang tags and logo ribbons for brands in Pakistan. Logo repeat patterns, from 100 sheets.',
      heading: 'Custom tissue paper, wrapping paper, tags and ribbons',
      paragraphs: [
         'Branded wrapping makes the unboxing feel premium. Joji Arts makes custom tissue paper, wrapping paper, hang tags and ribbons for clothing brands, boutiques, gift shops and online stores.',
         'Choose [custom tissue paper](/shop/retail-packaging/specialty-packaging/custom-tissue-paper), [pattern tissue paper](/shop/retail-packaging/specialty-packaging/pattern-tissue-paper), [custom wrapping paper](/shop/retail-packaging/specialty-packaging/custom-wrapping-paper), [kraft wrapping paper](/shop/retail-packaging/specialty-packaging/kraft-wrapping-paper), [hang tags](/shop/retail-packaging/specialty-packaging/custom-hang-tags), [kraft hang tags](/shop/retail-packaging/specialty-packaging/kraft-hang-tags), [fold-over tags](/shop/retail-packaging/specialty-packaging/fold-over-product-tags) and [logo ribbons](/shop/retail-packaging/specialty-packaging/logo-ribbons). Tissue and wrap come in 50 × 70 cm, 70 × 100 cm or 10 m rolls, printed with a 1-colour or 2-colour logo repeat or full colour.',
         'The minimum order is 100 sheets, made in 7–10 business days after proof approval. Complete the look with [thank-you cards](/shop/retail-packaging/inserts) and [paper shopping bags](/shop/bags/paper-bags).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom tissue paper?',
            a: '100 sheets per design, made in 7–10 business days after you approve the proof.',
         },
         {
            q: 'What sizes does tissue paper come in?',
            a: '50 × 70 cm, 70 × 100 cm, or 10 m rolls.',
         },
         {
            q: 'Do you make clothing hang tags?',
            a: 'Yes. Choose printed or kraft hang tags, or fold-over product tags.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-containers/hinged-food-container': {
      title: 'Clamshell Food Containers in Lahore',
      description:
         'Branded hinged clamshell food containers for takeaway and delivery in Lahore: leak-resistant food board, white or kraft, with your logo. From 100.',
      heading: 'Hinged clamshell food containers',
      paragraphs: [
         'A hinged clamshell keeps takeaway food closed, hot and intact on the way to the customer, with no separate lid to lose. Joji Arts supplies branded clamshell food containers for restaurants, fast-food outlets, cafés, caterers and cloud kitchens across Pakistan.',
         'Containers are leak-resistant, made from FDA-grade food board with a water-based barrier in white, kraft or grease-resistant coated finishes, and printed with a 1-colour logo, 2 colours or full colour using food-safe, odour-free inks. Compostable options are available. The minimum order is 100 pieces, produced in 6–9 business days after proof approval.',
         'For rice and curry meals, see [compartment containers](/shop/food-packaging/food-containers/compartmented-container) and [kraft meal trays](/shop/food-packaging/food-containers/kraft-meal-tray-with-lid), or see all our [disposable food containers](/shop/food-packaging/food-containers). Complete the order with [takeaway bags](/shop/food-packaging/food-bags).',
      ],
      faqs: [
         {
            q: 'Are clamshell containers leak-proof?',
            a: 'They are leak-resistant, with a water-based barrier coating. For very liquid dishes, choose soup containers or grease-resistant coated board.',
         },
         {
            q: 'What is the minimum order?',
            a: '100 pieces per design, produced in 6–9 business days after you approve the proof.',
         },
         {
            q: 'Can I get them with my logo?',
            a: 'Yes. Print a 1-colour logo for the lowest cost, or 2 colours or full colour.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-containers/kraft-meal-tray-with-lid': {
      title: 'Kraft Meal Boxes & Meal Trays with Lid',
      description:
         'Kraft meal boxes and compartment meal trays with lids for restaurants, caterers and offices in Pakistan. Food-grade board with your logo. From 100.',
      heading: 'Kraft meal boxes and meal trays with lids',
      paragraphs: [
         'A meal box keeps a full meal neat and separated, from rice bowls and combo meals to office lunches and event catering. Joji Arts supplies kraft meal trays with lids for restaurants, cloud kitchens, caterers and corporate events.',
         'Trays have compartments for bowls and combos and are made from FDA-grade kraft or white food board with a water-based barrier, printed with a 1-colour logo, 2 colours or full colour. The minimum order is 100 pieces, produced in 6–9 business days after proof approval.',
         'For large events, see [catering meal trays](/shop/food-packaging/food-containers/catering-meal-tray). For single dishes, see [clamshell containers](/shop/food-packaging/food-containers/hinged-food-container), or browse all [disposable food containers](/shop/food-packaging/food-containers).',
      ],
      faqs: [
         {
            q: 'Can meal boxes be printed for a corporate event?',
            a: 'Yes. Print your company or event logo on the lid. Send the date with your quote request so we can plan delivery.',
         },
         {
            q: 'What is the minimum order for meal boxes?',
            a: '100 pieces per design, produced in 6–9 business days after you approve the proof.',
         },
         {
            q: 'Do meal trays have compartments?',
            a: 'Yes. The tray is designed with compartments for bowls and combo meals.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'printing/office-stationery/desk-calendars': {
      title: 'Desk Calendar Printing in Lahore for 2027',
      description:
         'Custom desk calendar printing in Lahore for 2027: tent-style calendars with your logo and photos, for clients and staff. From 10 pieces, ready in 5–8 days.',
      heading: 'Custom desk calendars for 2027',
      paragraphs: [
         'A branded desk calendar sits on the desks of your clients all year, which makes it one of the best-value corporate gifts for the new year. Joji Arts prints tent-style desk calendars in Lahore for companies, banks, pharma brands, schools, real estate offices and shops.',
         'Each calendar is printed with your brand, with your logo, products or photos on every month. Choose a printed logo, debossing or foil, in your brand colour, black, white or kraft. Orders start from just 10 pieces, so small offices can order exactly what they need, and bulk orders get lower prices per calendar.',
         'Most orders are ready in 5–8 business days after proof approval, so order early in December to have calendars ready for January. Pair them with branded [notebooks](/shop/printing/office-stationery/branded-notebooks) and [notepads](/shop/printing/office-stationery/branded-notepads), or see all [office stationery](/shop/printing/office-stationery).',
      ],
      faqs: [
         {
            q: 'How much does desk calendar printing cost?',
            a: 'It depends on quantity, branding and finish. Bulk orders lower the price per calendar, and every quantity tier is shown in your quote.',
         },
         {
            q: 'When should I order calendars for the new year?',
            a: 'As early as possible in December. Most orders take 5–8 business days after you approve the proof, plus delivery.',
         },
         {
            q: 'Can each month show a different photo?',
            a: 'Yes. Send your photos or product images with your quote request and we will lay out each month.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'printing/office-stationery/id-cards': {
      title: 'PVC ID Card Printing in Lahore',
      description:
         'PVC ID card printing in Lahore for staff, students and events: photo, name and barcode cards with your logo. From 10 cards, ready in 5–8 days.',
      heading: 'PVC ID card printing',
      paragraphs: [
         'A proper ID card looks professional and makes it easy to know who is who. Joji Arts prints PVC ID cards in Lahore for companies, factories, schools, hospitals, security firms and events.',
         'Cards are PVC, printed with your logo, the photo and name of each person, and a barcode. Send the card design and the list of names and photos with your quote request, and we will confirm the layout and any extras such as lanyards or card holders.',
         'Orders start from just 10 cards, ready in 5–8 business days after proof approval. Pair them with [visiting cards](/shop/printing/business-cards) and other [office stationery](/shop/printing/office-stationery).',
      ],
      faqs: [
         {
            q: 'What details can go on an ID card?',
            a: 'Your logo, the photo and name of the person, and a barcode. Send any other details with your quote request and we will confirm.',
         },
         {
            q: 'What is the minimum order for ID cards?',
            a: 'From 10 cards, ready in 5–8 business days after you approve the proof.',
         },
         {
            q: 'Can you print ID cards for students?',
            a: 'Yes. Send us the student list and photos and we will prepare a proof.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'printing/flyers/menu-flyers': {
      title: 'Menu Card Printing in Lahore',
      description:
         'Menu card and takeaway menu printing in Lahore for restaurants and cafés: A6, A5, A4 or DL on 150–350 gsm, one or both sides. From 100, in 2–4 days.',
      heading: 'Menu card and takeaway menu printing',
      paragraphs: [
         'A takeaway menu that lives on the fridge brings repeat orders for weeks. Joji Arts prints menu cards and takeaway menus in Lahore for restaurants, cafés, fast-food outlets, bakeries and cloud kitchens.',
         'Choose A6, A5, A4 or DL size on 150 gsm gloss, 250 gsm silk or 350 gsm matte paper, printed in full colour on one or both sides. 350 gsm matte is card-like and best for table menus. The minimum order is 100, printed in 2–4 business days after proof approval.',
         'Complete your restaurant branding with [burger boxes](/shop/food-packaging/food-boxes/branded-burger-box), [printed cups](/shop/food-packaging/cups) and [takeaway bags](/shop/food-packaging/food-bags), or see all [flyer printing](/shop/printing/flyers).',
      ],
      faqs: [
         {
            q: 'How much does menu card printing cost?',
            a: 'It depends on size, paper, sides and quantity. Larger quantities lower the price per menu, and every tier is shown in your quote.',
         },
         {
            q: 'Which paper is best for a menu card?',
            a: '350 gsm matte feels like card and lasts longer on tables. 150 gsm gloss is economical for takeaway menus.',
         },
         {
            q: 'How fast can you print menus?',
            a: '2–4 business days after you approve the proof.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'retail-packaging/inserts/thank-you-insert-card': {
      title: 'Thank You Cards for Business in Pakistan',
      description:
         'Custom thank you cards for small businesses and online stores in Pakistan: A7, A6 or A5 on 350–400 gsm or kraft, with QR codes. From 100 cards.',
      heading: 'Thank you cards for your business',
      paragraphs: [
         'A thank-you card in every order makes customers feel valued, and it is one of the cheapest ways to earn reviews and repeat orders. Joji Arts prints thank you cards for online stores, clothing brands, home bakers, skincare and perfume brands across Pakistan.',
         'Cards are printed in A7, A6 or A5 on 350 gsm silk, 400 gsm matte or kraft, single or double-sided. Add your social handles, a discount code or a QR code that links to your review page. The minimum order is 100 cards, printed in 4–6 business days after proof approval.',
         'Pair them with [custom tissue paper](/shop/retail-packaging/specialty-packaging/custom-tissue-paper) and [mailer boxes](/shop/packaging/mailer-boxes/branded-mailer-box), or see all [packaging inserts](/shop/retail-packaging/inserts).',
      ],
      faqs: [
         {
            q: 'What should I write on a business thank you card?',
            a: 'A short thank-you, your social handles, and a reason to come back, such as a discount code or a QR code.',
         },
         {
            q: 'What is the minimum order for thank you cards?',
            a: '100 cards per design, printed in 4–6 business days after you approve the proof.',
         },
         {
            q: 'Can I add a QR code?',
            a: 'Yes. QR codes are welcome.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/corrugated-boxes/heavy-duty-double-wall-box': {
      title: 'Double Wall Corrugated Boxes in Lahore',
      description:
         'Heavy-duty double wall corrugated boxes in Lahore for fragile and heavy goods: white or kraft, plain or printed with your logo. From 100 boxes.',
      heading: 'Heavy-duty double wall corrugated boxes',
      paragraphs: [
         'When a single-wall carton is not strong enough, a double wall corrugated box protects fragile, heavy and high-value goods in transit and storage. Joji Arts makes double wall boxes in Lahore for manufacturers, exporters, electronics and appliance sellers, crockery and glassware brands, and online stores shipping across Pakistan.',
         'Boxes are made to your size in double-wall corrugated board, in white or kraft, and can be left plain or printed with your logo in digital or litho-laminated print with full-colour CMYK and Pantone matching. Every order includes a free structural and artwork check. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'For lighter parcels, see [single-wall corrugated shipping boxes](/shop/packaging/corrugated-boxes/corrugated-shipping-box). For branded unboxing, see [printed corrugated boxes](/shop/packaging/corrugated-boxes/printed-corrugated-box) and [mailer boxes](/shop/packaging/mailer-boxes), or browse all [corrugated and cardboard boxes](/shop/packaging/corrugated-boxes).',
      ],
      faqs: [
         {
            q: 'Single wall or double wall: which do I need?',
            a: 'Single wall suits most parcels and light goods. Double wall is stronger and stiffer, for heavy, fragile or stacked goods and long-distance shipping.',
         },
         {
            q: 'Can you make double wall boxes in my size?',
            a: 'Yes. Send us the inside dimensions and weight of your product and we will check the structure before production.',
         },
         {
            q: 'What is the minimum order?',
            a: '100 boxes, produced in 7–10 business days after you approve the proof.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/kraft-boxes/kraft-gift-box': {
      title: 'Kraft Gift Boxes in Pakistan',
      description:
         'Custom kraft gift boxes for boutique brands, weddings and corporate gifts in Pakistan: natural kraft board with your logo, optional window. From 100.',
      heading: 'Custom kraft gift boxes',
      paragraphs: [
         'A natural kraft gift box looks handmade, eco-friendly and premium at the same time. Joji Arts makes kraft gift boxes for boutique brands, bakers, candle and soap makers, wedding favours and corporate gifts across Pakistan.',
         'Boxes are made from 350 gsm kraft board, printed in offset CMYK or with a simple 1-colour logo, with matte, gloss or soft-touch coating, spot UV or foil, and an optional clear PET window. They ship flat to save space. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'See also [kraft pillow boxes](/shop/packaging/kraft-boxes/kraft-pillow-box) for small favours, [kraft window boxes](/shop/packaging/kraft-boxes/kraft-window-box), and premium [rigid gift boxes](/shop/packaging/rigid-boxes). Browse all [kraft boxes](/shop/packaging/kraft-boxes).',
      ],
      faqs: [
         {
            q: 'Can I print my logo on kraft gift boxes?',
            a: 'Yes. A 1-colour logo looks great on natural kraft, or choose full colour, foil or spot UV.',
         },
         {
            q: 'What is the minimum order for kraft gift boxes?',
            a: '100 boxes per design, produced in 7–10 business days after you approve the proof.',
         },
         {
            q: 'Can I add a window?',
            a: 'Yes. A clear PET window shows the gift inside.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/kraft-boxes/kraft-pillow-box': {
      title: 'Kraft Pillow Boxes in Pakistan',
      description:
         'Custom kraft pillow boxes for small gifts, jewellery, wedding favours and soaps in Pakistan: natural kraft board with your logo. From 100 boxes.',
      heading: 'Custom kraft pillow boxes',
      paragraphs: [
         'Pillow boxes are curved, quick to fold and perfect for small gifts. Joji Arts makes kraft pillow boxes for jewellery brands, wedding and event favours, soaps, sweets and online stores across Pakistan.',
         'Boxes are made from 350 gsm kraft board, printed in offset CMYK or with a 1-colour logo, with optional spot UV or foil. They ship flat and fold in seconds. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'For printed white pillow boxes, see the [specialty pillow box](/shop/packaging/specialty-boxes/pillow-box). See also [kraft gift boxes](/shop/packaging/kraft-boxes/kraft-gift-box), [kraft soap boxes](/shop/packaging/kraft-boxes/kraft-soap-box) and all [kraft boxes](/shop/packaging/kraft-boxes).',
      ],
      faqs: [
         {
            q: 'What are pillow boxes used for?',
            a: 'Small gifts, jewellery, wedding favours, soaps, sweets and samples.',
         },
         {
            q: 'What is the minimum order for pillow boxes?',
            a: '100 boxes per design, produced in 7–10 business days after you approve the proof.',
         },
         {
            q: 'Do pillow boxes arrive flat?',
            a: 'Yes. They ship flat and fold into shape in seconds.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-boxes/custom-pizza-box': {
      title: 'Custom Pizza Boxes in Pakistan',
      description:
         'Custom printed pizza boxes in Pakistan: grease-resistant corrugated boxes with your logo, small to large or custom sizes. From 100 boxes, made in Lahore.',
      heading: 'Custom printed pizza boxes for pizzerias',
      paragraphs: [
         'Every pizza that leaves your kitchen is a chance to remind customers who made it. Joji Arts prints custom pizza boxes for pizzerias, restaurants, cafés and cloud kitchens, with your logo on the lid in a single colour, two colours or full colour.',
         'Boxes are made from food-grade corrugated board in white, kraft or grease-resistant coated finishes, with a water-based barrier coating and odour-free, food-safe inks, so oil stays inside and the print stays clean. Choose small, medium or large, or a custom size made to your pizzas. The minimum order is 100 boxes, produced in 6–9 business days after proof approval.',
         'We print in Lahore and deliver to pizzerias across Pakistan. Pair your pizza boxes with [burger boxes](/shop/food-packaging/food-boxes/branded-burger-box) and [food containers](/shop/food-packaging/food-containers), and read our guide to [custom pizza box sizes and costs](/blog/custom-pizza-boxes-pakistan).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom pizza boxes?',
            a: '100 boxes per design. You can order several sizes with the same design in one quote.',
         },
         {
            q: 'Are your pizza boxes grease-resistant?',
            a: 'Yes. Choose the grease-resistant coated board for oily pizzas; all boxes use food-grade board with a water-based barrier coating and odour-free inks.',
         },
         {
            q: 'How long do custom pizza boxes take?',
            a: '6–9 business days after you approve your proof, plus delivery time to your city.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/rigid-boxes/drawer-rigid-box': {
      title: 'Drawer Rigid Boxes in Pakistan',
      description:
         'Custom drawer rigid boxes in Pakistan: slide-out luxury boxes with ribbon pull, foil, emboss and velvet inserts for gifts and jewellery. From 50 boxes.',
      heading: 'Luxury drawer rigid boxes with ribbon pull',
      paragraphs: [
         'A drawer rigid box slides open like a drawer, revealing the product slowly for a premium unboxing. It is a favourite for jewellery, watches, perfume, chocolates, wedding favours, corporate gifts and product launches.',
         'Each box is built from 1.5–2.5 mm greyboard and wrapped in printed art paper, textured paper, soft-touch black or leatherette, with hand-finished corners and a ribbon pull. Add foil stamping, embossing or both, a card, foam or velvet insert shaped to your product, or a metalized gold, silver, rose-gold or holographic finish. Choose small, medium, large or a custom size. The minimum order is 50 boxes, produced in 12–15 business days after proof approval.',
         'We make drawer boxes in Lahore and deliver across Pakistan. Compare other luxury styles in our [rigid boxes](/shop/packaging/rigid-boxes), such as the [magnetic closure box](/shop/packaging/rigid-boxes/magnetic-closure-box), or read [mailer vs corrugated vs rigid boxes](/blog/mailer-vs-corrugated-vs-rigid-box).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for drawer rigid boxes?',
            a: '50 boxes per design, produced in 12–15 business days after you approve the proof.',
         },
         {
            q: 'Can I add an insert to hold my product?',
            a: 'Yes. Choose a card, foam or velvet and satin insert, cut to the shape of your product.',
         },
         {
            q: 'What finishes are available?',
            a: 'Printed art paper, textured paper, soft-touch black or leatherette wraps, with foil stamping, emboss or deboss, and metalized gold, silver, rose-gold or holographic finishes.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/fabric-bags': {
      title: 'Custom Tote Bags & Fabric Bags in Pakistan',
      description:
         'Custom tote bags and fabric bags in Pakistan: printed canvas totes, cotton drawstring bags, jute and non-woven bags. Screen print, DTF or embroidery.',
      heading: 'Custom cotton, canvas, jute and drawstring bags',
      paragraphs: [
         'Reusable fabric bags carry your logo for months, not minutes, which makes them one of the best-value branded items you can order. Joji Arts makes [custom cotton drawstring bags](/shop/bags/fabric-bags/cotton-drawstring-bag), [canvas tote bags](/shop/bags/fabric-bags/canvas-tote-bag), [jute bags](/shop/bags/fabric-bags/jute-bag), [non-woven bags](/shop/bags/fabric-bags/non-woven-bag), [foldable shopping bags](/shop/bags/fabric-bags/foldable-shopping-bag) and [velvet pouches](/shop/bags/fabric-bags/velvet-pouch) for jewellery and gifts.',
         'Choose natural or dyed cotton, canvas, jute or non-woven fabric in the standard 38 × 42 cm size, large 45 × 50 cm, or with a gusset for extra volume. Decorate them with a 1-colour silk screen print, full-colour digital (DTF) print for photos and detailed logos, or embroidery for a premium finish. The minimum order is just 50 bags, produced in 10–14 business days after proof approval.',
         'Drawstring and tote bags are popular for brand merchandise, events, schools, gyms, conferences, wedding favours and retail packaging. As a tote bag manufacturer in Pakistan, we make every bag in our own Lahore workshop and deliver across the country, from Karachi to Khuzdar and Dera Ghazi Khan. Ordering for a company or event? Read our guide to [drawstring and tote bags in bulk](/blog/drawstring-bags-bulk-pakistan). For paper options, see our [paper shopping bags](/shop/bags/paper-bags), or read our guide to [choosing paper, kraft or fabric bags](/blog/personalised-bags-pakistan).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom drawstring or cotton bags?',
            a: '50 bags per design. Larger quantities lower the price per bag, and every quantity tier is priced in your quote.',
         },
         {
            q: 'Screen print, digital (DTF) print or embroidery: which should I choose?',
            a: 'Silk screen printing is the most economical for a 1-colour logo on larger runs. Full-colour digital DTF printing suits photos, gradients and multi-colour designs. Embroidery gives a raised, premium look that lasts the longest.',
         },
         {
            q: 'What sizes do cotton and drawstring bags come in?',
            a: 'Standard 38 × 42 cm, large 45 × 50 cm, or with a gusset for bulkier items. Velvet pouches and smaller bags are available for jewellery and gifts.',
         },
         {
            q: 'How long do custom fabric bags take?',
            a: '10–14 business days after you approve the proof, plus delivery time to your city.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'bags/pouches': {
      title: 'Custom Printed Pouches & Mailers in Pakistan',
      description:
         'Custom printed stand-up pouches, zip pouches, flat-bottom pouches and poly mailers in Pakistan. Digital print with your logo. From 100 pouches.',
      heading: 'Custom printed pouches and mailer bags',
      paragraphs: [
         'Printed pouches make snacks, tea, coffee, spices, dry fruit, pet food, cosmetics and supplements look shelf-ready, and branded mailers make every online order recognisable at the door. Joji Arts prints [stand-up pouches](/shop/bags/pouches/stand-up-pouch), [zipper pouches](/shop/bags/pouches/zipper-pouch), [flat-bottom pouches](/shop/bags/pouches/flat-bottom-pouch), [custom poly mailers](/shop/bags/pouches/custom-poly-mailer), [kraft paper mailers](/shop/bags/pouches/kraft-paper-mailer) and [branded bubble mailers](/shop/bags/pouches/branded-bubble-mailer).',
         'Pouches are made from PET, PE or kraft laminates in matte film, kraft with an inner liner, or recyclable mono-PE, with a moisture and aroma barrier and a tear notch. Choose small (about 100 g), medium (250 g) or large (1 kg) sizes, and a zip lock, heat seal or zip with degassing valve for coffee. They are digitally printed with no plate costs, so even small runs are affordable. The minimum order is 100 pouches, produced in 10–12 business days after proof approval.',
         'We print pouches in Lahore for small brands and online sellers across Pakistan. Add [product labels](/shop/labels-stickers/product-labels) for batch details, or read our guide to [e-commerce packaging in Pakistan](/blog/ecommerce-packaging-pakistan).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom printed pouches?',
            a: '100 pouches per design. Because pouches are digitally printed, there are no plate costs, so small first runs stay affordable.',
         },
         {
            q: 'Are your pouches food-safe and resealable?',
            a: 'Pouches have a moisture and aroma barrier for dry foods, and you can choose a resealable zip lock, a heat seal only, or a zip with a degassing valve for fresh coffee.',
         },
         {
            q: 'What sizes of pouches can you make?',
            a: 'Small (about 100 g), medium (about 250 g) and large (about 1 kg). Tell us your product and fill weight and we will suggest the right size.',
         },
         ORDERING,
         DELIVERY,
      ],
   },
   'packaging/corrugated-boxes': {
      title: 'Custom Corrugated & Cardboard Boxes in Lahore',
      description:
         'Custom corrugated and cardboard boxes in Lahore: single and double-wall shipping cartons in white or kraft, plain or printed. From 100 boxes, made to size.',
      heading: 'Custom corrugated boxes for shipping and storage',
      paragraphs: [
         'Corrugated boxes are the workhorse of packaging: strong, light and recyclable. Joji Arts makes [corrugated shipping boxes](/shop/packaging/corrugated-boxes/corrugated-shipping-box), [heavy-duty double-wall boxes](/shop/packaging/corrugated-boxes/heavy-duty-double-wall-box), cube shipping boxes, [printed corrugated boxes](/shop/packaging/corrugated-boxes/printed-corrugated-box), tray-and-lid boxes, moving and storage boxes, and slim [E-flute retail boxes](/shop/packaging/corrugated-boxes/e-flute-retail-box).',
         'Boxes are made from white or kraft corrugated board in E or B flute, or double-wall BC flute for heavy, fragile and high-value goods. Print the outside in full colour with Pantone matching, the outside and inside, or a simple 1-colour logo, or order them unprinted. Every size can be made to your product. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'We supply corrugated boxes to online stores, manufacturers, distributors and exporters across Pakistan from our studio in Lahore. For e-commerce orders, see our self-locking [mailer boxes](/shop/packaging/mailer-boxes), or compare styles in our guide to [mailer, corrugated and rigid boxes](/blog/mailer-vs-corrugated-vs-rigid-box).',
      ],
      faqs: [
         {
            q: 'What is the difference between single-wall and double-wall boxes?',
            a: 'Single-wall boxes (E or B flute) have one layer of fluting and suit most products. Double-wall boxes (BC flute) have two layers and are much stronger, for heavy, fragile or stacked goods and long-distance shipping.',
         },
         {
            q: 'Can I order plain corrugated boxes without printing?',
            a: 'Yes. Unprinted boxes are the most economical, and you can add a printed logo later or brand them with stickers.',
         },
         {
            q: 'What is the minimum order for printed corrugated boxes?',
            a: '100 boxes per design and size, produced in 7–10 business days after you approve the proof.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/folding-cartons': {
      title: 'Custom Folding Cartons & Retail Boxes',
      description:
         'Custom folding cartons for cosmetics, perfume, pharma and retail in Pakistan: 350–400 gsm board, offset print, foil, spot UV and windows. From 100.',
      heading: 'Printed folding cartons for retail, cosmetics and pharma',
      paragraphs: [
         'Folding cartons are the boxes you see on shop shelves: light, sharp and printed in rich detail. Joji Arts prints [tuck-end cartons](/shop/packaging/folding-cartons/tuck-end-carton), [cosmetic set cartons](/shop/packaging/folding-cartons/cosmetic-set-carton), [perfume sleeve cartons](/shop/packaging/folding-cartons/perfume-sleeve-carton), makeup cartons, [pharmaceutical cartons](/shop/packaging/folding-cartons/pharmaceutical-carton), auto-lock bottom cartons and gable boxes.',
         'Cartons are made from 350 gsm SBS white or kraft board, premium 400 gsm board or metallic board, and printed in offset CMYK with food- and cosmetic-safe inks. Finish them with matte, gloss or soft-touch lamination, foil accents or spot UV, and add a clear PET window to show the product. They ship flat to save space and are made in standard or custom sizes. The minimum order is 100 cartons, produced in 7–10 business days after proof approval.',
         'Cosmetics, skincare, perfume, pharmaceutical and small food brands across Pakistan use our cartons. For a heavier, luxury feel, see our [rigid boxes](/shop/packaging/rigid-boxes), and pair cartons with [product labels](/shop/labels-stickers/product-labels). Beauty brand? Read our guide to [folding cartons for cosmetics and personal care](/blog/cosmetic-folding-cartons-pakistan).',
      ],
      faqs: [
         {
            q: 'What board is used for folding cartons?',
            a: '350 gsm SBS white board is the standard for crisp colour; kraft gives a natural look; premium 400 gsm feels sturdier; metallic board adds shine for perfume and gifts.',
         },
         {
            q: 'Can you add a window, foil or spot UV?',
            a: 'Yes. Add a clear PET window, foil accents, spot UV, and matte, gloss or soft-touch lamination.',
         },
         {
            q: 'What is the minimum order for folding cartons?',
            a: '100 cartons per design, produced in 7–10 business days after proof approval.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/kraft-boxes': {
      title: 'Custom Kraft Boxes in Pakistan',
      description:
         'Eco-friendly custom kraft boxes in Pakistan: gift, pillow, tuck, window, soap and shipping boxes printed with your logo. From 100 boxes, made in Lahore.',
      heading: 'Eco-friendly kraft boxes with your logo',
      paragraphs: [
         'Kraft boxes have a warm, natural look that suits handmade, organic and eco-conscious brands. Joji Arts makes [kraft gift boxes](/shop/packaging/kraft-boxes/kraft-gift-box), [kraft pillow boxes](/shop/packaging/kraft-boxes/kraft-pillow-box), [kraft tuck boxes](/shop/packaging/kraft-boxes/kraft-tuck-box), [kraft window boxes](/shop/packaging/kraft-boxes/kraft-window-box), [kraft soap boxes](/shop/packaging/kraft-boxes/kraft-soap-box) and kraft shipping boxes.',
         'Kraft boxes are made from recyclable 350 gsm kraft board and look best with a simple 1-colour logo, though full-colour print, foil accents and clear windows are also available. Choose a standard size or a custom size made to your product. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'Soap makers, candle brands, bakeries, tea and spice sellers and gift shops across Pakistan use kraft boxes from our studio in Lahore. For shipping, see [kraft mailer boxes](/shop/packaging/mailer-boxes/kraft-mailer-box), and seal them with a [custom sticker](/shop/labels-stickers/stickers).',
      ],
      faqs: [
         {
            q: 'Are kraft boxes eco-friendly?',
            a: 'Yes. Kraft board is made from unbleached paper fibre and is recyclable. It is a popular choice for brands that want natural, low-impact packaging.',
         },
         {
            q: 'Can you print colour on kraft boxes?',
            a: 'Yes. A 1-colour logo in black or white looks cleanest on kraft, but full-colour print and foil are also available. Colours print slightly darker on brown board.',
         },
         {
            q: 'What is the minimum order for kraft boxes?',
            a: '100 boxes per design, produced in 7–10 business days after proof approval.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'signage-displays/sign-boards': {
      title: 'Sign Boards in Lahore: Acrylic, ACP & 3D',
      description:
         'Business signs and shop sign boards in Lahore: acrylic, ACP, metal, PVC, 3D and lit signs, made to size with installation. Delivered across Pakistan.',
      heading: 'Shop and office sign boards made in Lahore',
      paragraphs: [
         'A good sign board brings customers through the door. Joji Arts designs and fabricates [shop sign boards](/shop/signage-displays/sign-boards/shop-sign-boards), [office sign boards](/shop/signage-displays/sign-boards/office-sign-boards), [acrylic sign boards](/shop/signage-displays/sign-boards/acrylic-sign-boards), [ACP sign boards](/shop/signage-displays/sign-boards/acp-sign-boards), aluminium and stainless steel boards, PVC and flex boards, [3D sign boards](/shop/signage-displays/sign-boards/3d-sign-boards), and front-lit and [back-lit sign boards](/shop/signage-displays/sign-boards/back-lit-sign-boards), plus directional, safety and parking signs.',
         'Boards are made in acrylic, ACP, metal or PVC, in indoor or outdoor grades with weatherproof UV inks, and outdoor boards carry a warranty of up to 5 years. Choose a standard size from 60 × 40 cm to 180 × 90 cm or a custom size, and wall, stand-off, hanging or free-standing mounting. You can order a single sign, made in 5–10 business days, with a free layout mock-up before production.',
         'We can deliver your sign or install it for you. For dimensional lettering, see our [3D and raised letter signs](/shop/signage-displays/3d-raised-letter-signs), and for an eye-catching feature, [custom neon signs](/shop/signage-displays/neon-signs).',
      ],
      faqs: [
         {
            q: 'Which sign board material is best for outdoors?',
            a: 'ACP (aluminium composite) and metal boards are the most durable outdoors. Acrylic looks premium for shop fronts and receptions. All outdoor boards use weatherproof UV inks, with a warranty of up to 5 years.',
         },
         {
            q: 'Do you install sign boards?',
            a: 'Yes. Choose delivery only, or delivery and installation, when you request your quote.',
         },
         {
            q: 'Can I order just one sign board?',
            a: 'Yes. Signs are made to order, so the minimum is one. We send a free layout mock-up before production.',
         },
         {
            q: 'How long does a sign board take?',
            a: '5–10 business days after you approve the mock-up, depending on the material and size.',
         },
         DELIVERY,
      ],
   },

   'printing/flyers': {
      title: 'Flyer & Pamphlet Printing in Lahore',
      description:
         'Flyer and pamphlet printing in Lahore: A6, A5, A4 and DL flyers, menus, door hangers and rack cards on 150–350 gsm. From 100, printed in 2–4 days.',
      heading: 'Fast flyer printing in Lahore',
      paragraphs: [
         'Flyers and pamphlets are still one of the cheapest ways to reach local customers. Joji Arts prints [standard flyers](/shop/printing/flyers/standard-flyers), [premium flyers](/shop/printing/flyers/premium-flyers), [folded flyers](/shop/printing/flyers/folded-flyers), [menu cards](/shop/printing/flyers/menu-flyers) for restaurants and takeaways, [door hangers](/shop/printing/flyers/door-hangers) and rack cards.',
         'Choose A6, A5, A4 or DL size on 150 gsm gloss, 250 gsm silk or 350 gsm matte paper, printed in vivid full colour on one or both sides. The minimum order is 100 flyers, printed in 2–4 business days after you approve the proof, with volume discounts on larger runs.',
         'Collect from our studio at Lakshmi Chowk, Lahore, or get delivery anywhere in Pakistan. Need more room? See our [brochures](/shop/printing/brochures), and match your flyers with [business cards](/shop/printing/business-cards).',
      ],
      faqs: [
         {
            q: 'How fast can you print flyers?',
            a: 'Flyers are printed in 2–4 business days after you approve the proof.',
         },
         {
            q: 'Which paper should I choose for flyers?',
            a: '150 gsm gloss is economical for handouts; 250 gsm silk feels more substantial; 350 gsm matte is card-like and best for menus and premium flyers.',
         },
         {
            q: 'What is the minimum order for flyers?',
            a: '100 flyers per design. Larger quantities get volume discounts.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   packaging: {
      title: 'Custom Packaging & Custom Boxes in Pakistan',
      description:
         'Custom packaging and custom printed boxes in Pakistan: mailer, corrugated, rigid, kraft and folding carton boxes made to your size. From 100, made in Lahore.',
      heading: 'Custom packaging boxes in Pakistan, made to your size',
      paragraphs: [
         'Joji Arts designs and prints custom packaging boxes for brands, online stores, restaurants and manufacturers across Pakistan. Every box is made to your product size and printed with your logo, from simple 1-colour shipping cartons to luxury rigid gift boxes with foil and embossing. Our studio is at Lakshmi Chowk in Lahore, and we deliver to Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar and every other city in Pakistan.',
         '**Which box do you need?** [Mailer boxes](/shop/packaging/mailer-boxes) are self-locking boxes for e-commerce and subscription orders that look great when opened. [Corrugated boxes](/shop/packaging/corrugated-boxes) are strong single and double-wall cartons for shipping, storage and moving. [Rigid boxes](/shop/packaging/rigid-boxes) are heavyweight luxury boxes for perfume, jewellery, watches and gifts. [Folding cartons](/shop/packaging/folding-cartons) are paperboard boxes for retail shelves, cosmetics and pharmaceuticals. [Kraft boxes](/shop/packaging/kraft-boxes) give an eco-friendly, natural look, and [specialty boxes](/shop/packaging/specialty-boxes) include hexagon, cylinder, pillow and sliding-sleeve shapes.',
         '**Materials and printing.** Shipping and mailer boxes use white or kraft corrugated board in E, B or double-wall BC flute. Folding cartons use 350–400 gsm SBS white, kraft or metallic board. Print the outside, or the outside and inside, in full colour with Pantone matching, or keep costs low with a 1-colour logo or unprinted boxes. Finish with matte, gloss or soft-touch lamination, foil accents, spot UV or a clear window.',
         '**Custom boxes for every industry.** We make [mithai boxes](/shop/retail-packaging/product-boxes/sweet-box) for sweet shops and weddings, [cake boxes](/shop/food-packaging/food-boxes/cake-box) and [pizza boxes](/shop/food-packaging/food-boxes/custom-pizza-box) for bakeries and restaurants, [perfume boxes](/shop/packaging/specialty-boxes/luxury-perfume-box) and [cosmetic cartons](/shop/packaging/folding-cartons/cosmetic-set-carton) for beauty brands, [candle boxes](/shop/retail-packaging/product-boxes/candle-box), [branded mailer boxes](/shop/packaging/mailer-boxes/branded-mailer-box) and [corrugated shipping boxes](/shop/packaging/corrugated-boxes/corrugated-shipping-box) for online stores, and [drawer rigid boxes](/shop/packaging/rigid-boxes/drawer-rigid-box) for luxury gifts. For clear packaging, see [acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes) and [PVC boxes](/shop/acrylic-plastic-packaging/plastic-packaging/pvc-boxes).',
         '**Minimums and lead times.** Mailer, corrugated, kraft and folding carton boxes start from 100 boxes and take 7–10 business days after you approve the proof. Rigid and specialty boxes start from 50 boxes and take 12–15 business days. Every order includes a free structural and artwork check, and a digital proof before anything is printed. Need a sample first? Order a [prototype or sample box](/shop/custom-packaging/custom-printing/prototype-and-sample-box), or get help from our [packaging design service](/shop/custom-packaging/custom-printing/packaging-design-service).',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom packaging boxes?',
            a: 'Mailer, corrugated, kraft and folding carton boxes start from 100 boxes per design. Rigid and specialty luxury boxes start from 50. Larger quantities lower the price per box, and we price every quantity tier in your quote.',
         },
         {
            q: 'Can you make boxes in my exact size?',
            a: 'Yes. Every style is available in small, medium and large, or in a custom size made to your product. Send us your product dimensions and we will check the structure for free before printing.',
         },
         {
            q: 'How long does custom box printing take?',
            a: 'Most boxes take 7–10 business days after proof approval, and rigid luxury boxes 12–15 business days, plus delivery time to your city.',
         },
         {
            q: 'Which box is best for an online store?',
            a: 'Mailer boxes are the most popular for e-commerce: they lock without tape, protect products in transit and can be printed inside for a memorable unboxing. For heavy items, choose a double-wall corrugated box.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/mailer-boxes': {
      title: 'Custom Mailer Boxes in Pakistan',
      description:
         'Printed mailer boxes for e-commerce and subscription brands in Pakistan: self-locking, printed inside and out, made to your size. From 100 boxes.',
      heading: 'Custom printed mailer boxes for e-commerce brands',
      paragraphs: [
         'Mailer boxes are the go-to packaging for online stores and subscription brands. They fold together and lock without tape, protect your products in the post, and turn every delivery into a branded unboxing. Choose a [branded mailer box](/shop/packaging/mailer-boxes/branded-mailer-box), a sturdier [rigid mailer box](/shop/packaging/mailer-boxes/rigid-mailer-box), an economical lite mailer, an eco [kraft mailer box](/shop/packaging/mailer-boxes/kraft-mailer-box), a subscription mailer, or an [inside-printed mailer box](/shop/packaging/mailer-boxes/inside-printed-mailer-box) that reveals a message when it opens.',
         'Mailers are made from white or kraft corrugated board, or double-wall for heavier items, and printed in full colour outside, outside and inside, or with a 1-colour logo. Add a matte, gloss or soft-touch finish or foil accents. Every size can be made to fit your product, which also keeps courier charges down. The minimum order is 100 boxes, produced in 7–10 business days after proof approval.',
         'We print mailer boxes in Lahore for clothing, cosmetics, candles, bakery, gadget and gift brands, and deliver them across Pakistan. Pair them with [custom stickers](/shop/labels-stickers/stickers) and tissue for a complete unboxing.',
      ],
      faqs: [
         {
            q: 'What is a mailer box?',
            a: 'A one-piece corrugated box with a tuck-in lid that locks without tape. It is strong enough to ship by courier and looks premium when the customer opens it, which is why most e-commerce brands use it.',
         },
         {
            q: 'Can you print inside the mailer box?',
            a: 'Yes. Choose "outside + inside" printing to add a pattern, thank-you note or social handles on the inside of the lid.',
         },
         {
            q: 'What is the minimum order for mailer boxes?',
            a: '100 boxes per design and size, with production in 7–10 business days after you approve the proof.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'printing/business-cards': {
      title: 'Business Card & Visiting Card Printing in Lahore',
      description:
         'Visiting card and business card printing in Lahore: matte, soft-touch, spot UV, foil and kraft cards on 350–600 gsm stock. From 100, ready in 3–5 days.',
      heading: 'Business card printing in Lahore, ready in 3–5 days',
      paragraphs: [
         'A good business card, or visiting card as most people in Pakistan call it, is still the quickest way to leave a lasting impression. Joji Arts prints [standard business cards](/shop/printing/business-cards/standard-business-cards), [premium matte cards](/shop/printing/business-cards/premium-matte-business-cards), [spot UV cards](/shop/printing/business-cards/spot-uv-business-cards), [foil business cards](/shop/printing/business-cards/foil-business-cards), recycled [kraft business cards](/shop/printing/business-cards/kraft-business-cards) and rounded-corner cards.',
         'Choose 350 gsm silk, 400 gsm matte or thick 600 gsm luxe paper, or recycled kraft, printed on one or both sides at the standard 85 × 55 mm size. Finish with matte, gloss, soft-touch or spot UV, with square or rounded corners. Cards start from 100 and are printed in 3–5 business days, with a free design check and Pantone-accurate colour.',
         'Pick up from our studio at Lakshmi Chowk, Lahore, or have your cards delivered anywhere in Pakistan. Matching [letterheads](/shop/printing/letterheads), [envelopes](/shop/printing/envelopes) and [flyers](/shop/printing/flyers) are available in the same style. See our [visiting card price guide](/blog/visiting-card-price-pakistan) and [visiting card size and file setup guide](/blog/visiting-card-size-pakistan).',
      ],
      faqs: [
         {
            q: 'How fast can you print business cards?',
            a: 'Business cards are printed in 3–5 business days after you approve the proof, plus delivery time if you are outside Lahore.',
         },
         {
            q: 'What is the minimum order for business cards?',
            a: '100 cards per design. Larger quantities lower the price per card.',
         },
         {
            q: 'Which finish looks most premium?',
            a: 'Soft-touch lamination on 600 gsm luxe board feels the most premium. Add spot UV or foil on your logo to make it stand out.',
         },
         {
            q: 'Can you design my business card?',
            a: 'Yes. Send your logo and details and our team will lay out the card and send a free proof before printing.',
         },
         DELIVERY,
      ],
   },

   'labels-stickers': {
      title: 'Custom Stickers & Labels in Pakistan',
      description:
         'Custom stickers and product labels printed in Lahore: waterproof vinyl, holographic, kraft and BOPP labels on rolls or sheets. From 250, delivered nationwide.',
      heading: 'Custom stickers and product labels, printed in Lahore',
      paragraphs: [
         'Labels and stickers are the easiest way to brand jars, bottles, boxes, bags and parcels. Joji Arts prints [product labels](/shop/labels-stickers/product-labels) for food, cosmetics and drinks, [custom stickers](/shop/labels-stickers/stickers) for packaging and giveaways, [shipping labels](/shop/labels-stickers/shipping-labels), and [barcode and QR labels](/shop/labels-stickers/barcode-qr-labels).',
         'Product labels come in white paper, waterproof white BOPP, clear BOPP, kraft paper or metallic, with permanent, removable or freezer adhesive, supplied on machine-ready rolls or sheets. Stickers are printed on gloss, matte, holographic or clear vinyl that is waterproof and UV-resistant, and can be cut to any shape. Both start from 250 pieces and are printed in 4–6 business days after proof approval.',
         'We print in Lahore and deliver to businesses across Pakistan. Pair your labels with our [custom packaging boxes](/shop/packaging) for a consistent brand look.',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom stickers and labels?',
            a: '250 stickers or labels per design. Larger runs lower the price per piece.',
         },
         {
            q: 'Are your labels waterproof?',
            a: 'Yes, if you choose white or clear BOPP for labels or vinyl for stickers. Both resist water and oil, which makes them ideal for drinks, sauces, cosmetics and fridge or freezer products.',
         },
         {
            q: 'Can I get labels on rolls for a labelling machine?',
            a: 'Yes. Product labels can be supplied on machine-ready rolls or on sheets for hand application.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'signage-displays/neon-signs': {
      title: 'Neon Signs & Neon Sign Boards in Lahore',
      description:
         'Custom LED neon signs and neon sign boards in Lahore: your logo, name or quote in any colour, 50–150 cm wide, with a 2-year warranty. Delivered nationwide.',
      heading: 'Custom LED neon signs made in Lahore',
      paragraphs: [
         'Neon signs make shops, cafés, salons, offices and events instantly recognisable, and they look great in photos. Joji Arts makes [custom neon signs](/shop/signage-displays/neon-signs/custom-neon-signs), [neon logo signs](/shop/signage-displays/neon-signs/neon-logo-signs), [neon name signs](/shop/signage-displays/neon-signs/neon-name-signs) for weddings and bedrooms, neon quotes and wall signs, all with modern [LED neon](/shop/signage-displays/neon-signs/led-neon-signs) that is safe, light and energy-efficient.',
         'Choose a size from 50 cm to 150 cm wide, a colour such as hot pink, ice blue, warm white or purple, or RGB colour-changing, and a backboard cut to shape, clear rectangle, black acrylic or free-standing. Every sign is plug-and-play on a 12V adapter and comes with a 2-year warranty. You can order just one sign, and it is made in 7–10 business days after you approve the design mock-up.',
         'We make neon signs in Lahore and deliver across Pakistan. For bigger shop-front projects, see our [sign boards](/shop/signage-displays/sign-boards) and [3D letter signs](/shop/signage-displays/3d-raised-letter-signs).',
      ],
      faqs: [
         {
            q: 'How much does a custom neon sign cost?',
            a: 'The price depends mainly on size, the length of the text or logo, and the colours. Send us your text or logo and preferred size, and we will send a mock-up and price within one business day.',
         },
         {
            q: 'Can I order just one neon sign?',
            a: 'Yes. Neon signs are made to order, so the minimum is one sign.',
         },
         {
            q: 'Are LED neon signs safe to use indoors?',
            a: 'Yes. LED neon runs on a low-voltage 12V adapter, stays cool to the touch and uses far less power than glass neon. Every sign has a 2-year warranty.',
         },
         {
            q: 'How long does a custom neon sign take?',
            a: '7–10 business days after you approve the design mock-up, plus delivery time to your city.',
         },
         DELIVERY,
      ],
   },

   'food-packaging/food-containers': {
      title: 'Disposable Food Containers in Pakistan',
      description:
         'Branded disposable food containers for restaurants and caterers in Pakistan: clamshells, compartment boxes, meal trays and soup containers. From 100.',
      heading: 'Food containers for delivery and catering',
      paragraphs: [
         'Delivery food has to arrive hot, sealed and looking good. Joji Arts supplies branded [hinged food containers](/shop/food-packaging/food-containers/hinged-food-container) (clamshells), [compartment containers](/shop/food-packaging/food-containers/compartmented-container) for rice and curry meals, [salad bowls](/shop/food-packaging/food-containers/salad-bowl-container), [kraft meal trays with lids](/shop/food-packaging/food-containers/kraft-meal-tray-with-lid), [catering meal trays](/shop/food-packaging/food-containers/catering-meal-tray) and soup containers.',
         'Containers are made from food-grade board with a water-based barrier coating in white, kraft or grease-resistant finishes, and can be printed with a 1-colour logo, 2 colours or full colour. The minimum order is 100 pieces, with production in 6–9 business days after you approve the proof.',
         'Complete your takeaway packaging with [pizza and burger boxes](/shop/food-packaging/food-boxes), [cups](/shop/food-packaging/cups) and [food bags](/shop/food-packaging/food-bags). Read our [guide to food packaging in Lahore](/blog/food-packaging-lahore-guide) for help choosing.',
      ],
      faqs: [
         {
            q: 'Are your food containers leak-proof?',
            a: 'They are made from food-grade board with a water-based barrier coating that resists grease and moisture. For very liquid dishes, choose soup containers or the grease-resistant coated option.',
         },
         {
            q: 'What is the minimum order for printed food containers?',
            a: '100 pieces per design, produced in 6–9 business days after proof approval.',
         },
         ORDERING,
         DELIVERY,
      ],
   },
   'food-packaging': {
      title: 'Food Packaging in Lahore: Boxes, Bags & Containers',
      description:
         'Custom food packaging in Lahore: printed pizza, burger and bakery boxes, food containers, cups and bags for restaurants and cloud kitchens. From 100 pieces.',
      heading: 'Custom food packaging in Lahore, delivered across Pakistan',
      paragraphs: [
         'Joji Arts prints branded food packaging for restaurants, cafés, cloud kitchens, bakeries and home food businesses. Choose from [pizza, burger, fries and bakery boxes](/shop/food-packaging/food-boxes), [food containers and meal trays](/shop/food-packaging/food-containers), [cups](/shop/food-packaging/cups) and [food bags](/shop/food-packaging/food-bags), all printed with your logo and made from food-safe board with odour-free inks.',
         'Food boxes come in white or kraft food board, or with a grease-resistant coating for oily and saucy food. Print can be a simple 1-colour logo, 2 colours or full colour, and we make standard sizes or custom sizes cut to your menu. Food boxes start from 100 pieces and are produced in 6–9 business days after you approve the proof.',
         'Our studio is at Lakshmi Chowk, Lahore, and we deliver across Pakistan, so a restaurant in Lahore and a cloud kitchen in Karachi get the same quality and the same free artwork check before anything is printed.',
      ],
      faqs: [
         {
            q: 'What is the minimum order for custom food boxes?',
            a: 'Printed food boxes start from 100 pieces per design. Larger runs bring the unit price down, and we price every quantity tier in your quote.',
         },
         {
            q: 'Is your food packaging safe for hot and oily food?',
            a: 'Yes. Food boxes are made from food-grade board with a water-based barrier coating and odour-free inks. For greasy items like pizza, burgers and fries, choose the grease-resistant coated board.',
         },
         {
            q: 'How long does food packaging take?',
            a: 'Most food boxes are produced in 6–9 business days after you approve your proof, plus delivery time to your city.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'food-packaging/food-boxes': {
      title: 'Custom Pizza, Burger & Bakery Boxes in Lahore',
      description:
         'Custom printed pizza boxes, burger boxes, fries cartons and bakery boxes in Lahore, in white or kraft food board. From 100 boxes, delivered across Pakistan.',
      heading: 'Custom pizza, burger and bakery boxes',
      paragraphs: [
         'Our food boxes cover the whole takeaway menu: [custom pizza boxes](/shop/food-packaging/food-boxes/custom-pizza-box), [kraft pizza boxes](/shop/food-packaging/food-boxes/kraft-pizza-box) and [window pizza boxes](/shop/food-packaging/food-boxes/window-pizza-box), [branded burger boxes](/shop/food-packaging/food-boxes/branded-burger-box), fries and nugget cartons, noodle boxes, and bakery, cake and donut boxes.',
         'Pizza boxes are corrugated for strength and heat, with a full-colour or 1-colour printed lid. Every box can be made in white food board, natural kraft or grease-resistant coated board, in small, medium, large or custom sizes. The minimum order is 100 pieces, with production in 6–9 business days after proof approval.',
         'Send us your logo, or just your restaurant name and colours, and our team prepares the artwork and a free proof. We print in Lahore and deliver to restaurants and food businesses across Pakistan.',
      ],
      faqs: [
         {
            q: 'Can you print custom pizza boxes with my logo?',
            a: 'Yes. Pizza boxes are printed with your logo and design on the lid, in full colour or a single colour, on white or kraft corrugated board.',
         },
         {
            q: 'What sizes of pizza boxes do you make?',
            a: 'We make small, medium and large pizza boxes, and custom sizes made to the exact diameter of your pizzas. Tell us your sizes in the quote and we will match them.',
         },
         {
            q: 'What is the minimum order for pizza and burger boxes?',
            a: '100 pieces per design. You can mix box types in one quote, for example pizza boxes plus burger boxes and fries cartons.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   bags: {
      title: 'Cheap Printed & Personalised Bags in Pakistan',
      description:
         'Affordable printed and personalised bags delivered across Pakistan: paper, kraft, non-woven, cotton and jute bags with your logo. From 50 bags, made in Lahore.',
      heading: 'Personalised bags printed in Lahore, delivered across Pakistan',
      paragraphs: [
         'From boutique shopping bags to event giveaways, Joji Arts prints personalised bags for shops, brands, restaurants and events. Choose [paper shopping bags](/shop/bags/paper-bags) with twisted paper, rope or ribbon handles, eco [kraft bags](/shop/bags/kraft-bags), reusable [canvas, cotton, jute and non-woven bags](/shop/bags/fabric-bags), or printed [stand-up pouches and mailers](/shop/bags/pouches).',
         'Paper bags use 120–250 gsm paper with reinforced handles and can be printed with a 1-colour logo, full colour or full colour with foil. Fabric bags can be screen printed, printed in full colour (DTF) or embroidered. Paper and kraft bags start from 100 bags and fabric bags from 50, with production in 10–14 business days after proof approval.',
         '**Looking for affordable printed bags?** The most economical options are [non-woven bags](/shop/bags/fabric-bags/non-woven-bag) from 50 pieces and flat-handle [kraft bags](/shop/bags/kraft-bags) from 100, printed with a simple 1-colour logo. Larger quantities bring the price per bag down further, and every quantity tier is priced in your quote.',
         'We print every order at our studio in Lahore and deliver across Pakistan, including Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Sukkur, Quetta, Peshawar, Dera Ghazi Khan, Jhang, Gojra, Jaranwala, Mian Channu, Melsi, Chichawatni, Manga Mandi, Daharki and Khuzdar. Every order gets a free artwork check and proof, and delivery to your city is included in the quote.',
      ],
      faqs: [
         {
            q: 'What is the minimum order for personalised bags?',
            a: 'Paper and kraft bags start from 100 bags, fabric bags (canvas, cotton, jute, non-woven) from 50 bags, and printed pouches from 100.',
         },
         {
            q: 'Which bag is best for a clothing or gift shop?',
            a: 'Laminated paper bags with rope or ribbon handles give a premium boutique feel. For everyday retail, twisted-handle kraft or white paper bags are economical, and reusable non-woven or canvas totes work well for loyal customers and events.',
         },
         {
            q: 'What are the cheapest printed bags you make?',
            a: 'Non-woven bags (from 50 pieces) and flat-handle kraft paper bags (from 100) with a 1-colour logo are the most economical. Tell us your budget and quantity, and we will suggest the best-value option in your quote.',
         },
         {
            q: 'How long do printed bags take?',
            a: 'Paper, kraft and fabric bags take 10–14 business days after you approve your proof, and pouches 10–12 business days, plus delivery time to your city.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'acrylic-plastic-packaging/plastic-packaging': {
      title: 'Plastic Box Packaging & Clear PVC Boxes',
      description:
         'Clear plastic box packaging made in Lahore: PET, PVC and PP boxes, plain or printed with your logo, plus tubs and containers. From 100 boxes.',
      heading: 'Clear plastic box packaging and containers',
      paragraphs: [
         'Clear plastic packaging lets customers see your product before they buy. Joji Arts makes [clear plastic boxes](/shop/acrylic-plastic-packaging/plastic-packaging/clear-plastic-boxes), [PET boxes](/shop/acrylic-plastic-packaging/plastic-packaging/pet-boxes), PVC and frosted PP boxes, display boxes with hang tabs, gift boxes, and [plastic product containers](/shop/acrylic-plastic-packaging/plastic-packaging/plastic-product-containers) such as tubs and jars with lids.',
         'Boxes are made from 0.25–0.5 mm PET, PVC or PP with crisp creases and a scratch-resistant finish, and food-grade options are available for sweets, bakery and deli items. You can order them unprinted, with a 1-colour logo or in full colour, in small, medium, large or custom sizes. The minimum order is 100 boxes, produced in 8–12 business days after proof approval.',
         'For heavier, reusable and more premium packaging, see our laser-cut [acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes). Both are made in Lahore and delivered across Pakistan.',
      ],
      faqs: [
         {
            q: 'What is the difference between PET, PVC and PP boxes?',
            a: 'PET is recyclable and the clearest option. PVC is rigid and economical for retail display. PP has a soft frosted look and is more flexible. We can help you choose based on your product.',
         },
         {
            q: 'Can you make custom plastic tubs and containers?',
            a: 'Yes. We supply plastic tubs, jars and containers with lids, including food-grade containers, and can brand them with printed labels or sleeves.',
         },
         {
            q: 'What is the minimum order for plastic boxes?',
            a: '100 boxes per design. Unprinted boxes are the most economical, and full-colour print is available for retail packaging.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'acrylic-plastic-packaging/acrylic-boxes': {
      title: 'Acrylic Box Maker in Lahore: Custom Acrylic Boxes',
      description:
         'Custom acrylic boxes laser-cut in Lahore: clear, frosted, coloured or mirror acrylic for gifts, displays, sweets and cosmetics. From just 10 boxes.',
      heading: 'Custom acrylic boxes, laser-cut in Lahore',
      paragraphs: [
         'Acrylic boxes turn packaging into a keepsake. We laser-cut [clear acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes/clear-acrylic-boxes) and [custom acrylic boxes](/shop/acrylic-plastic-packaging/acrylic-boxes/custom-acrylic-boxes) for gifts, jewellery, cosmetics, sweets and dates, cakes, hampers and product displays, including magnetic-lid and custom-shape boxes.',
         'Boxes are made from cast acrylic in 2, 3 or 5 mm thickness, in crystal clear, frosted, coloured or mirror gold and silver, with flame-polished edges. Add your logo with UV printing or laser engraving. Because acrylic is cut to order, you can start from just 10 boxes, with production in 7–10 business days after proof approval.',
         'Acrylic boxes are popular for weddings, Eid and corporate gifting. Order from anywhere in Pakistan and we deliver with protective film still on every panel.',
      ],
      faqs: [
         {
            q: 'What is the minimum order for acrylic boxes?',
            a: 'Just 10 boxes, because every box is laser-cut to order. Larger quantities bring the unit price down.',
         },
         {
            q: 'Which acrylic thickness should I choose?',
            a: '2 mm suits small, light gift and favour boxes; 3 mm is the all-round choice for most products; 5 mm gives a heavy, premium feel for display cases, hampers and cake boxes.',
         },
         {
            q: 'Can you put my logo or a name on acrylic boxes?',
            a: 'Yes. Logos, names and patterns can be UV-printed in colour or laser-engraved for a frosted, permanent finish.',
         },
         ORDERING,
         DELIVERY,
      ],
   },

   'packaging/rigid-boxes': {
      title: 'Luxury Rigid Boxes in Lahore: Drawer & Magnetic',
      description:
         'Luxury rigid boxes made in Lahore: drawer, magnetic, book-style and lift-off lid boxes for perfume, jewellery, clothing and gifts, with foil and inserts.',
      heading: 'Luxury rigid boxes: drawer, magnetic and lift-off lid',
      paragraphs: [
         'Rigid boxes are the premium end of packaging, used for perfume, jewellery, watches, clothing, wedding favours and product launches. Choose a [drawer rigid box](/shop/packaging/rigid-boxes/drawer-rigid-box) with a ribbon pull, a [magnetic closure box](/shop/packaging/rigid-boxes/magnetic-closure-box), a book-style box, a lift-off lid box, a sleeve box or a collapsible rigid box that ships flat.',
         'Each box is built from 1.5–2.5 mm greyboard wrapped in printed art paper, textured paper, soft-touch black or leatherette, with hand-finished corners. Add foil stamping, embossing or debossing, and a card, foam or velvet insert to hold your product. Rigid boxes start from 50 boxes, with production in 12–15 business days after proof approval.',
         'Not sure which style fits your product? Send us its size and photos, and our Lahore studio will suggest a box, prepare a free proof and deliver anywhere in Pakistan.',
      ],
      faqs: [
         {
            q: 'What is a drawer rigid box?',
            a: 'A two-part rigid box where the tray slides out of a sleeve like a drawer, usually with a ribbon pull. It gives a slow, premium unboxing and is popular for jewellery, perfume and gift sets.',
         },
         {
            q: 'What is the minimum order for rigid boxes?',
            a: '50 boxes per design. Rigid boxes are partly hand-finished, so they suit premium products and gift runs rather than very large volumes.',
         },
         {
            q: 'Can I add foil, embossing and an insert?',
            a: 'Yes. Choose foil stamping, emboss or deboss, or foil plus emboss, and a card, foam or velvet and satin insert shaped to your product.',
         },
         ORDERING,
         DELIVERY,
      ],
   },
}

/** Homepage guide and FAQs: targets packaging company / printing shop / custom boxes in Lahore. */
export const HOME_SEO: SeoContent = {
   heading: 'Packaging company and printing shop in Lahore',
   paragraphs: [
      'Joji Arts is a custom packaging company and printing shop at Lakshmi Chowk, Lahore. We design, print and make everything a brand needs under one roof, for shops, restaurants, offices, online stores and factories, and deliver across Pakistan.',
      '**Packaging:** [custom boxes](/shop/packaging) of every kind, from [mailer boxes](/shop/packaging/mailer-boxes) and [corrugated shipping boxes](/shop/packaging/corrugated-boxes) to [rigid gift boxes](/shop/packaging/rigid-boxes), printed [product boxes](/shop/retail-packaging/product-boxes) and [display boxes](/shop/retail-packaging/display-boxes). **Food packaging:** [burger boxes](/shop/food-packaging/food-boxes/branded-burger-box), [pizza boxes](/shop/food-packaging/food-boxes/custom-pizza-box), [mithai boxes](/shop/retail-packaging/product-boxes/sweet-box), [disposable food containers](/shop/food-packaging/food-containers), [paper cups](/shop/food-packaging/cups) and [takeaway bags](/shop/food-packaging/food-bags). **Bags:** [paper shopping bags](/shop/bags/paper-bags), [kraft bags](/shop/bags/kraft-bags) and [cheap printed bags](/shop/bags) in bulk.',
      '**Printing:** [visiting cards and business cards](/shop/printing/business-cards), [letterheads](/shop/printing/letterheads), [envelopes](/shop/printing/envelopes), [flyers and pamphlets](/shop/printing/flyers), [brochures](/shop/printing/brochures) and [office stationery](/shop/printing/office-stationery). **Retail displays:** custom [display racks and shop racks](/shop/display-racks) for pharmacies, supermarkets and cosmetic counters. We also make [acrylic boxes](/shop/acrylic-plastic-packaging) and [sign boards](/shop/signage-displays).',
      'Every order gets a free artwork check and a proof before printing. Business cards and letterheads take 3–5 business days, most boxes 6–10 business days, and racks 2–4 weeks. Visit us Monday to Saturday, 11 am to 9 pm, or send your details on WhatsApp for a quote.',
   ],
   faqs: [
      {
         q: 'Where is Joji Arts located?',
         a: 'Office #5, Second Floor, ESA Musa Center, Royal Park, Lakshmi Chowk, Lahore. We are open Monday to Saturday, 11 am to 9 pm.',
      },
      {
         q: 'What is the minimum order?',
         a: 'It depends on the product: from 10 pieces for office stationery, 25 for display boxes, and 100 for business cards, most boxes and bags. Every product page shows its minimum.',
      },
      {
         q: 'Do you make custom packaging for small businesses?',
         a: 'Yes. Low minimums, a free artwork check and help with design make custom boxes, bags and cards practical for home businesses and new brands.',
      },
      {
         q: 'How do I get a price?',
         a: 'Send your product, size and quantity through the quote form or on WhatsApp at 0315-6111181. You get a fixed price, with every quantity tier, within one business day.',
      },
      DELIVERY,
   ],
}

export function seoContentFor(departmentSlug: string, categorySlug?: string, productSlug?: string): SeoContent | undefined {
   return SEO_CONTENT[[departmentSlug, categorySlug, productSlug].filter(Boolean).join('/')]
}
