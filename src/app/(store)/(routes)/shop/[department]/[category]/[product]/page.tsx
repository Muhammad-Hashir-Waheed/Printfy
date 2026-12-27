import {
   ALL_PRODUCTS,
   getCategory,
   getDepartment,
   getProduct,
   relatedProducts,
   startingUnitPrice,
} from '@/catalog'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SeoContentSection } from '@/components/store/seo-content'
import { seoContentFor } from '@/catalog/seo-content'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { PriceTag, ProductCard, SectionHeading } from '@/components/store/cards'
import { Configurator } from '@/components/store/configurator'
import { Reveal } from '@/components/store/motion'
import { ProductFinishProvider } from '@/components/store/product-finish'
import { ProductGallery } from '@/components/store/product-gallery'
import { resolveImage } from '@/catalog/images'
import config from '@/config/site'
import { roundMoney } from '@/lib/money'
import { BadgeCheck, Check, Leaf, ShieldCheck, Truck } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

type Params = { params: Promise<{ department: string; category: string; product: string }> }

/** Every catalog path is pre-rendered; anything else is a real 404. */
export const dynamicParams = false

export function generateStaticParams() {
   return ALL_PRODUCTS.map((p) => ({
      department: p.departmentSlug,
      category: p.categorySlug,
      product: p.slug,
   }))
}

/** "Custom X in Lahore", kept within ~60 characters once the " | Joji Arts" suffix is added. */
function productTitle(name: string) {
   const suffix = ` | ${config.name}`.length
   const custom = /^custom\b/i.test(name) ? `${name} in Lahore` : `Custom ${name} in Lahore`
   return custom.length + suffix <= 60 ? custom : `${name} in Lahore`
}

export async function generateMetadata(props: Params): Promise<Metadata> {
   const params = await props.params
   const product = getProduct(params.department, params.category, params.product)
   if (!product) return {}
   const seo = seoContentFor(params.department, params.category, params.product)
   return {
      title: seo?.title ?? productTitle(product.name),
      description:
         seo?.description ??
         `${product.summary} Custom ${product.name.toLowerCase()} printed in Lahore by ${config.name} — ${product.preset.leadTime} production.`,
      openGraph: product.image ? { images: [{ url: `${product.image.src}?auto=compress&w=1200` }] } : undefined,
   }
}

export default async function ProductPage(props: Params) {
   const params = await props.params
   const product = getProduct(params.department, params.category, params.product)
   const dept = getDepartment(params.department)
   const category = getCategory(params.department, params.category)
   if (!product || !dept || !category) notFound()

   // This product's own angles only — never padded with category or department photos
   const gallery = product.gallery.length
      ? product.gallery.map((image, i) => ({ image, caption: i === 0 ? product.name : image.alt.split(' — ').pop() ?? product.name }))
      : [{ image: product.image, caption: product.name }]

   const related = relatedProducts(product, 8)
   const metalStyle = product.kind === 'rigid' ? 'gift' : 'box'
   const metalImages = product.metallic
      ? Object.fromEntries(
           ['silver', 'gold', 'rose-gold', 'holographic'].map((v) => [
              v,
              resolveImage(`x:metal/${v}-${metalStyle}`, `${product.name} — ${v} finish`) ??
                 resolveImage(`x:metal/${v}-box`, `${product.name} — ${v} finish`),
           ])
        )
      : undefined
   const { preset } = product
   const productSeo = seoContentFor(params.department, params.category, params.product)

   // Google requires offers, reviews or a rating on Product structured data; without them every
   // product page is reported as an invalid "Product snippet". Prices are hidden while showPrices
   // is false, so only output Product data once there is a price to put in it.
   const site = config.url.replace(/\/$/, '')
   const image = product.image?.src
   const jsonLd = config.showPrices
      ? {
           '@context': 'https://schema.org',
           '@type': 'Product',
           name: product.name,
           description: product.summary,
           category: `${dept.name} > ${category.name}`,
           brand: { '@type': 'Brand', name: config.name },
           image: image?.startsWith('/') ? `${site}${image}` : image,
           offers: {
              '@type': 'AggregateOffer',
              priceCurrency: config.currency,
              lowPrice: product.quote ? product.basePrice : startingUnitPrice(product),
              availability: 'https://schema.org/InStock',
           },
        }
      : null

   return (
      <div className="pb-24 lg:pb-0" style={{ ['--accent-hex' as string]: dept.accent }}>
         {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /> : null}
         <div className="page-shell pt-6 sm:pt-8">
            <Breadcrumbs
               items={[
                  { href: '/shop', label: 'Shop' },
                  { href: dept.href, label: dept.name },
                  { href: category.href, label: category.name },
                  { label: product.name },
               ]}
            />
         </div>

         <ProductFinishProvider>
         <section className="page-shell mt-6 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <ProductGallery images={gallery} label={product.name} accent={dept.accent} dark={dept.dark} metalImages={metalImages} />

            <div>
               <p className="eyebrow" style={{ color: dept.accent }}>
                  {category.name}
               </p>
               <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                  {product.name}
                  {productSeo?.title ? (
                     <span className="mt-3 block font-sans text-base font-semibold leading-snug tracking-normal text-ink/70 sm:text-lg">
                        {productSeo.title}
                     </span>
                  ) : null}
               </h1>
               <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{product.summary}</p>
               <PriceTag product={product} className="mt-3 text-base" />

               <ul className="mt-6 grid gap-2 border-y py-5 text-sm sm:grid-cols-2">
                  {preset.highlights.map((h) => (
                     <li key={h} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {h}
                     </li>
                  ))}
                  <li className="flex items-start gap-2">
                     <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> Lead time {preset.leadTime}
                  </li>
               </ul>

               <div className="mt-8">
                  <Configurator productKey={product.key} />
               </div>

               <ul className="mt-8 grid grid-cols-2 gap-3 text-[13px]">
                  {[
                     { icon: BadgeCheck, text: 'Free artwork check & digital proof' },
                     { icon: ShieldCheck, text: 'Reprint guarantee on print defects' },
                     { icon: Truck, text: config.showPrices ? `Free shipping over ${roundMoney(config.freeShippingOver)}` : 'Tracked delivery across Pakistan' },
                     { icon: Leaf, text: 'Recyclable & FSC options' },
                  ].map(({ icon: Icon, text }) => (
                     <li key={text} className="flex items-center gap-2.5 rounded-2xl bg-white p-3 ring-1 ring-black/5">
                        <Icon className="h-5 w-5 shrink-0" style={{ color: dept.accent }} /> {text}
                     </li>
                  ))}
               </ul>

               <Accordion type="multiple" defaultValue={['specs']} className="mt-8 border-t">
                  <AccordionItem value="specs">
                     <AccordionTrigger className="text-base font-semibold">Specifications</AccordionTrigger>
                     <AccordionContent>
                        <dl className="divide-y rounded-2xl border bg-white text-sm">
                           {[['Category', `${dept.name} · ${category.name}`], ...preset.specs, ['Production', preset.leadTime]].map(
                              ([k, v]) => (
                                 <div key={k} className="grid grid-cols-[140px_1fr] gap-3 px-4 py-3">
                                    <dt className="text-muted-foreground">{k}</dt>
                                    <dd className="font-medium">{v}</dd>
                                 </div>
                              )
                           )}
                        </dl>
                     </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="artwork">
                     <AccordionTrigger className="text-base font-semibold">Artwork guidelines</AccordionTrigger>
                     <AccordionContent className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                        <p>Send vector PDF, AI or EPS files where possible. Raster images should be 300 dpi at final size.</p>
                        <p>Add 3 mm bleed on every edge and keep text 3 mm inside the trim line. Convert fonts to outlines.</p>
                        <p>Not sure? Upload what you have — our pre-press team checks every file and sends a free proof.</p>
                     </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="delivery">
                     <AccordionTrigger className="text-base font-semibold">Delivery & returns</AccordionTrigger>
                     <AccordionContent className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                        <p>
                           Production takes {preset.leadTime} after you approve your proof.{' '}
                           {config.showPrices
                              ? `Shipping is a flat ${roundMoney(config.shippingFlat)}, free on orders over ${roundMoney(config.freeShippingOver)}.`
                              : 'We deliver across Pakistan — delivery options and costs are included in your quote.'}
                        </p>
                        <p>Custom printed items can&apos;t be returned, but if anything arrives damaged or misprinted we reprint it free.</p>
                     </AccordionContent>
                  </AccordionItem>
               </Accordion>
            </div>
         </section>
         </ProductFinishProvider>

         {productSeo ? <SeoContentSection content={productSeo} dark={dept.dark} /> : null}

         {related.length ? (
            <section className="page-shell mt-20 sm:mt-28">
               <SectionHeading
                  eyebrow="You may also like"
                  title={`More ${category.name.toLowerCase()}`}
                  action={{ href: category.href, label: 'View all' }}
               />
               <Reveal stagger={60} className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
                  {related.map((p) => (
                     <ProductCard key={p.key} product={p} />
                  ))}
               </Reveal>
            </section>
         ) : null}
      </div>
   )
}
