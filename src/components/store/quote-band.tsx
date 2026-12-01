import config from '@/config/site'
import { SITE_STATS } from '@/config/stats'
import { ArrowRight, Clock, PenTool, Phone, Ruler } from 'lucide-react'
import Link from 'next/link'

import { BackgroundImage } from './background-image'
import { WhatsAppIcon } from './brand-icons'

/** `image`: optional background photo, tinted in the brand red */
export function QuoteBand({ title, text, image }: { title?: string; text?: string; image?: string }) {
   return (
      <section className="page-shell mt-20 sm:mt-24">
         <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-white sm:px-12 sm:py-16">
            {image ? (
               <>
                  <BackgroundImage src={image} />
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-[hsl(var(--primary)/0.58)]" />
               </>
            ) : null}
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-black/10 blur-2xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
               <div className={image ? 'text-on-dark-film' : undefined}>
                  <p className="eyebrow text-white/70">Custom projects</p>
                  <h2 className="display-lg mt-3">{title ?? 'Something specific in mind? Let’s quote it.'}</h2>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
                     {text ??
                        `Custom sizes, special finishes, large volumes or a full signage fit-out — send us the details and a specialist will reply within ${SITE_STATS.quoteTurnaround}.`}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                     <Link
                        href="/quote"
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-ink transition hover:bg-white/90"
                     >
                        Request a quote <ArrowRight className="h-4 w-4" />
                     </Link>
                     <a
                        href={config.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-7 text-[15px] font-semibold text-[#0b2e18] transition hover:bg-[#1ebe5b]"
                     >
                        <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp us
                     </a>
                     <a
                        href={config.phoneHref}
                        className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-7 text-[15px] font-semibold transition hover:bg-white/10"
                     >
                        <Phone className="h-4 w-4" /> Talk to us
                     </a>
                  </div>
               </div>
               <ul className="grid gap-3 text-[15px]">
                  {[
                     { icon: Clock, title: `Reply within ${SITE_STATS.quoteTurnaround}`, text: 'Real people, real pricing.' },
                     { icon: Ruler, title: 'Any size, shape or finish', text: 'Engineered around your product.' },
                     { icon: PenTool, title: 'Free artwork check', text: 'We fix issues before print.' },
                  ].map(({ icon: Icon, title: t, text: d }) => (
                     <li key={t} className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-primary">
                           <Icon className="h-5 w-5" />
                        </span>
                        <span>
                           <span className="block font-semibold">{t}</span>
                           <span className="block text-sm text-white/75">{d}</span>
                        </span>
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </section>
   )
}
