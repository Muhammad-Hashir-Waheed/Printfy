import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

import config from '@/config/site'

export type Crumb = { href?: string; label: string }

export function Breadcrumbs({ items, inverted }: { items: Crumb[]; inverted?: boolean }) {
   const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      // Google needs absolute URLs in `item`; Home is shown visually, so include it as position 1
      itemListElement: [{ label: 'Home', href: '/' } as Crumb, ...items].map((item, i, all) => ({
         '@type': 'ListItem',
         position: i + 1,
         name: item.label,
         // the last crumb is the current page and may omit `item`
         ...(item.href && i < all.length - 1 ? { item: new URL(item.href, config.url).toString() } : {}),
      })),
   }

   return (
      <nav aria-label="Breadcrumb" className="no-scrollbar overflow-x-auto">
         <ol
            className={`flex items-center gap-1.5 whitespace-nowrap text-[13px] ${inverted ? 'text-white/60' : 'text-muted-foreground'}`}
         >
            <li>
               <Link href="/" className={inverted ? 'hover:text-white' : 'hover:text-foreground'}>
                  Home
               </Link>
            </li>
            {items.map((item, i) => (
               <li key={i} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                  {item.href && i < items.length - 1 ? (
                     <Link href={item.href} className={inverted ? 'hover:text-white' : 'hover:text-foreground'}>
                        {item.label}
                     </Link>
                  ) : (
                     <span aria-current="page" className={inverted ? 'text-white' : 'text-foreground'}>
                        {item.label}
                     </span>
                  )}
               </li>
            ))}
         </ol>
         <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </nav>
   )
}
