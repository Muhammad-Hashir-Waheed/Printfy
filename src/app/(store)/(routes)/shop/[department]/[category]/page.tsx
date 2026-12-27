import { DEPARTMENTS, getCategory, getDepartment } from '@/catalog'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { CatalogImage } from '@/components/store/catalog-image'
import { ProductGrid } from '@/components/store/product-grid'
import { QuoteBand } from '@/components/store/quote-band'
import { SeoContentSection } from '@/components/store/seo-content'
import { SignatureFlagship, signatureContentFor } from '@/components/store/signature-flagship'
import { seoContentFor } from '@/catalog/seo-content'
import { unitMoney } from '@/lib/money'
import config from '@/config/site'
import { cn } from '@/lib/utils'
import { Info } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type Params = { params: Promise<{ department: string; category: string }> }

/** Every catalog path is pre-rendered; anything else is a real 404. */
export const dynamicParams = false

export function generateStaticParams() {
   return DEPARTMENTS.flatMap((d) =>
      d.categories.filter((c) => !c.external).map((c) => ({ department: d.slug, category: c.slug }))
   )
}

export async function generateMetadata(props: Params): Promise<Metadata> {
   const params = await props.params
   const category = getCategory(params.department, params.category)
   if (!category) return {}
   const seo = seoContentFor(params.department, params.category)
   return {
      title:
         seo?.title ??
         (/^custom\b/i.test(category.name) ? `${category.name} in Lahore` : `Custom ${category.name} in Lahore`),
      description:
         seo?.description ??
         `${category.blurb} Choose from ${category.products.length} styles, made by Joji Arts in Lahore, Pakistan.`,
      alternates: { canonical: category.canonical ? category.canonical.href : './' },
   }
}

export default async function CategoryPage(props: Params) {
   const params = await props.params
   const dept = getDepartment(params.department)
   const category = getCategory(params.department, params.category)
   if (!dept || !category || category.external) notFound()

   const dark = dept.dark
   const canonicalDept = category.canonical ? getDepartment(category.canonical.departmentSlug) : null
   const signature = signatureContentFor(category)
   const seo = seoContentFor(params.department, params.category)

   return (
      <div style={{ ['--accent-hex' as string]: dept.accent }}>
         <section className={cn('relative overflow-hidden', dark && 'bg-[#0f0a14] text-white')}>
            {dark ? (
               <div className="pointer-events-none absolute -left-32 -top-32 h-[460px] w-[460px] rounded-full bg-[#ff2e88]/20 blur-[120px]" />
            ) : null}
            <div className="page-shell relative pb-10 pt-6 sm:pt-8">
               <Breadcrumbs
                  inverted={dark}
                  items={[
                     { href: '/shop', label: 'Shop' },
                     { href: dept.href, label: dept.name },
                     { label: category.name },
                  ]}
               />
               <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                  <div>
                     <p className="eyebrow flex flex-wrap items-center gap-3" style={{ color: dark ? '#ff7ab8' : dept.accent }}>
                        {dept.name}
                        {signature ? (
                           <span className="rounded-full bg-[linear-gradient(110deg,#F7E3A1,#D9AE4F_45%,#FFF1C4_60%,#C99A3E)] px-2.5 py-1 text-[11px] text-[#3b2a0c]">
                              ★ Signature Three
                           </span>
                        ) : null}
                     </p>
                     <h1 className={cn('display-xl mt-3', dark && 'neon-text')}>
                        {category.name}
                        {seo?.title ? (
                           <span className={cn('mt-3 block font-sans text-lg font-semibold leading-snug tracking-normal [text-shadow:none] sm:text-xl', dark ? 'text-white/80' : 'text-ink/70')}>
                              {seo.title}
                           </span>
                        ) : null}
                     </h1>
                     {signature ? (
                        <p className="mt-3 bg-[linear-gradient(100deg,#B8892B,#D9AE4F_45%,#A8792A)] bg-clip-text font-display text-2xl font-bold italic text-transparent sm:text-3xl">
                           {signature.promise}
                        </p>
                     ) : null}
                     <p className={cn('mt-4 max-w-xl text-[16px] leading-relaxed', dark ? 'text-white/70' : 'text-muted-foreground')}>
                        {category.blurb}{' '}
                        {config.showPrices && category.fromPrice ? (
                           <>
                              Prices from <strong className={dark ? 'text-white' : 'text-foreground'}>{unitMoney(category.fromPrice)}</strong>.
                           </>
                        ) : null}
                     </p>
                     {category.canonical && canonicalDept ? (
                        <p className={cn('mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm', dark ? 'bg-white/10' : 'bg-muted')}>
                           <Info className="h-4 w-4" /> Same range as{' '}
                           <Link href={category.canonical.href} className="font-semibold underline">
                              {canonicalDept.name} → {category.name}
                           </Link>
                        </p>
                     ) : null}
                  </div>
                  <div className="relative hidden aspect-[16/9] overflow-hidden rounded-[1.75rem] lg:block">
                     <CatalogImage image={category.image} label={category.name} accent={dept.accent} dark={dark} priority sizes="40vw" />
                  </div>
               </div>
            </div>
         </section>

         <section className="page-shell pt-8">
            <ProductGrid products={category.products} />
         </section>

         {signature ? <SignatureFlagship category={category} content={signature} /> : null}

         {seo ? <SeoContentSection content={seo} dark={dark} /> : null}

         <section className="page-shell mt-16">
            <p className="eyebrow mb-4 text-muted-foreground">More in {dept.name}</p>
            <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
               {dept.categories
                  .filter((c) => c.slug !== category.slug)
                  .map((c) => (
                     <Link
                        key={c.slug}
                        href={c.href}
                        className="group flex shrink-0 items-center gap-3 rounded-full border bg-white py-1.5 pl-1.5 pr-4 transition hover:border-ink"
                     >
                        <span className="relative h-9 w-9 overflow-hidden rounded-full">
                           <CatalogImage image={c.image} label={c.name} accent={dept.accent} dark={dark} sizes="36px" />
                        </span>
                        <span className="text-sm font-medium">{c.name}</span>
                     </Link>
                  ))}
            </div>
         </section>

         <QuoteBand />
      </div>
   )
}
