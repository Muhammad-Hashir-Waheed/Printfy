'use client'

import { ALL_PRODUCTS, DEPARTMENTS, getProductByKey } from '@/catalog'
import config from '@/config/site'
import { copyText, mailto, makeReference } from '@/lib/mailto'
import { cn } from '@/lib/utils'
import { ArtworkUploader } from '@/studio/components/artwork-uploader'
import type { UploadedDesign } from '@/studio/client/upload'
import { Check, ClipboardCopy, Eye, Loader2, Mail, Send } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'

import { WhatsAppIcon } from './brand-icons'

type Form = {
   name: string
   email: string
   phone: string
   company: string
   department: string
   product: string
   quantity: string
   size: string
   deadline: string
   budget: string
   details: string
}

/** Our bestsellers, one tap away */
const QUICK_PICKS = [
   { label: 'Rigid boxes', department: 'packaging' },
   { label: 'Mailer boxes', department: 'packaging' },
   { label: 'Business cards', department: 'printing' },
   { label: 'Brand Launch Kit', department: 'custom-packaging' },
]

const input =
   'h-12 w-full rounded-2xl border border-input bg-white px-4 text-[15px] outline-none transition focus:border-ink focus:ring-4 focus:ring-ink/5'

export function QuoteForm() {
   const params = useSearchParams()
   const preset = getProductByKey(params.get('product') ?? '')

   const [form, setForm] = useState<Form>({
      name: '',
      email: '',
      phone: '',
      company: '',
      department: preset?.departmentSlug ?? '',
      product: preset?.name ?? '',
      quantity: '',
      size: '',
      deadline: '',
      budget: '',
      details: '',
   })
   const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({})
   const [sent, setSent] = useState<{ ref: string; text: string; href: string; reviewUrl?: string; emailed?: boolean } | null>(null)
   const [files, setFiles] = useState<UploadedDesign[]>([])
   const [uploading, setUploading] = useState(false)
   const [sending, setSending] = useState(false)
   const [submitError, setSubmitError] = useState('')
   const [copied, setCopied] = useState(false)

   const productOptions = useMemo(
      () => ALL_PRODUCTS.filter((p) => !form.department || p.departmentSlug === form.department).map((p) => p.name),
      [form.department]
   )

   const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((s) => ({ ...s, [key]: e.target.value }))

   async function submit(e: React.FormEvent) {
      e.preventDefault()
      if (uploading || sending) return
      const next: Partial<Record<keyof Form, string>> = {}
      if (!form.name.trim()) next.name = 'Required'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email'
      if (!form.details.trim() && !form.product.trim() && !files.length) next.details = 'Tell us what you need'
      setErrors(next)
      if (Object.keys(next).length) return

      const ref = makeReference('Q')
      const dept = DEPARTMENTS.find((d) => d.slug === form.department)?.name
      const text = [
         `Quote request ${ref}`,
         '',
         `Name: ${form.name}${form.company ? ` — ${form.company}` : ''}`,
         `Email: ${form.email}`,
         form.phone ? `Phone: ${form.phone}` : '',
         '',
         dept ? `Department: ${dept}` : '',
         form.product ? `Product: ${form.product}` : '',
         form.quantity ? `Quantity: ${form.quantity}` : '',
         form.size ? `Size / dimensions: ${form.size}` : '',
         form.deadline ? `Needed by: ${form.deadline}` : '',
         form.budget ? `Budget: ${form.budget}` : '',
         '',
         form.details,
      ]
         .filter((l, i, all) => l !== '' || all[i - 1] !== '')
         .join('\n')

      const href = mailto(config.email, `Quote request ${ref} — ${form.product || dept || 'Custom project'}`, text)

      // Save to the Design Studio (with attachments); fall back to email if storage isn't available.
      setSending(true)
      setSubmitError('')
      try {
         const details = [
            dept ? `Department: ${dept}` : '',
            form.product ? `Product: ${form.product}` : '',
            form.quantity ? `Quantity: ${form.quantity}` : '',
            form.size ? `Size / dimensions: ${form.size}` : '',
            form.deadline ? `Needed by: ${form.deadline}` : '',
            form.budget ? `Budget: ${form.budget}` : '',
            form.details.trim() ? `\n${form.details.trim()}` : '',
         ]
            .filter(Boolean)
            .join('\n')
            .trim()
         const res = await fetch('/api/submissions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
               source: 'quote',
               customer: { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() || undefined, company: form.company.trim() || undefined },
               attachments: files.map((f) => ({ id: f.id, token: f.token })),
               details: details || undefined,
            }),
         })
         const data = await res.json().catch(() => ({}))
         if (res.ok) {
            setSent({ ref: data.reference, text, href, reviewUrl: data.reviewUrl, emailed: Boolean(data.emailed) })
            return
         }
         if (res.status === 400 || res.status === 429) {
            setSubmitError(data.error || 'Please check your details and try again.')
            return
         }
      } catch {
         // offline → email fallback below
      } finally {
         setSending(false)
      }
      setSent({ ref, text, href })
      window.location.href = href
   }

   if (sent?.reviewUrl) {
      return (
         <div className="rounded-[2rem] border bg-white p-8 text-center sm:p-12">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
               <Check className="h-8 w-8" />
            </span>
            <p className="eyebrow mt-6 text-muted-foreground">Reference {sent.ref}</p>
            <h2 className="display-md mt-2">Request received — thank you!</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
               Our team has your brief{files.length ? ' and files' : ''}. We&apos;ll reply to <strong className="text-foreground">{form.email}</strong> within
               one business day.
               {sent.emailed ? ' Your private tracking link is on its way to your inbox.' : ''}
            </p>
            <Link
               href={sent.reviewUrl}
               className="btn-shine mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white"
            >
               <Eye className="h-4 w-4" /> Track my request
            </Link>
         </div>
      )
   }

   if (sent) {
      return (
         <div className="rounded-[2rem] border bg-white p-8 text-center sm:p-12">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-700">
               <Check className="h-8 w-8" />
            </span>
            <p className="eyebrow mt-6 text-muted-foreground">Reference {sent.ref}</p>
            <h2 className="display-md mt-2">Your quote request is ready</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
               We opened your email app with everything filled in — just hit send (and attach photos or artwork if you have
               them). We reply within one business day.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
               <a href={sent.href} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-white">
                  <Mail className="h-4 w-4" /> Open email again
               </a>
               <button
                  type="button"
                  onClick={async () => setCopied(await copyText(sent.text))}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border px-6 font-semibold hover:border-ink"
               >
                  <ClipboardCopy className="h-4 w-4" /> {copied ? 'Copied!' : `Copy & send to ${config.email}`}
               </button>
            </div>
         </div>
      )
   }

   const field = (key: keyof Form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
      <div>
         <label htmlFor={key} className="mb-1.5 block text-sm font-medium">
            {label}
         </label>
         <input id={key} value={form[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])} className={cn(input, errors[key] && 'border-red-500')} {...props} />
         {errors[key] ? <p className="mt-1 text-xs text-red-600">{errors[key]}</p> : null}
      </div>
   )

   return (
      <form onSubmit={submit} noValidate className="rounded-[2rem] border bg-white p-5 sm:p-8">
         <p className="mb-5 text-sm">
            <strong>Prefer WhatsApp?</strong>{' '}
            <a
               href={config.whatsappUrl}
               target="_blank"
               rel="noopener noreferrer"
               className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
            >
               <WhatsAppIcon className="mr-1 inline h-4 w-4 align-[-3px]" />
               Message us on {config.phoneIntl.replace('+92-', '0')}
            </a>{' '}
            and we&apos;ll quote you there.
         </p>
         <div className="grid gap-4 sm:grid-cols-2">
            {field('name', 'Your name *', { autoComplete: 'name' })}
            {field('company', 'Company', { autoComplete: 'organization' })}
            {field('email', 'Email *', { type: 'email', autoComplete: 'email' })}
            {field('phone', 'Phone / WhatsApp', { type: 'tel', autoComplete: 'tel' })}

            <div>
               <label htmlFor="department" className="mb-1.5 block text-sm font-medium">
                  Department
               </label>
               <select id="department" value={form.department} onChange={set('department')} className={input}>
                  <option value="">Not sure / multiple</option>
                  {DEPARTMENTS.map((d) => (
                     <option key={d.slug} value={d.slug}>
                        {d.name}
                     </option>
                  ))}
               </select>
            </div>
            <div>
               <label htmlFor="product" className="mb-1.5 block text-sm font-medium">
                  Product
               </label>
               <input id="product" list="quote-products" value={form.product} onChange={set('product')} placeholder="e.g. Channel letters" className={input} />
               <datalist id="quote-products">
                  {productOptions.map((name) => (
                     <option key={name} value={name} />
                  ))}
               </datalist>
               <div className="mt-2 flex flex-wrap gap-1.5">
                  {QUICK_PICKS.map((pick) => (
                     <button
                        key={pick.label}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, department: pick.department, product: pick.label }))}
                        className={cn(
                           'inline-flex h-9 items-center rounded-full border px-3 text-xs font-semibold transition',
                           form.product === pick.label ? 'border-[#C99A3E] bg-[#F3D88C]/40' : 'border-ink/10 bg-white hover:border-[#C99A3E]'
                        )}
                     >
                        ★ {pick.label}
                     </button>
                  ))}
               </div>
            </div>
            {field('quantity', 'Quantity', { placeholder: 'e.g. 500 pcs', inputMode: 'numeric' })}
            {field('size', 'Size / dimensions', { placeholder: 'e.g. 3 m × 1 m' })}
            {field('deadline', 'Needed by', { type: 'date' })}
            <div>
               <label htmlFor="budget" className="mb-1.5 block text-sm font-medium">
                  Budget (optional)
               </label>
               <select id="budget" value={form.budget} onChange={set('budget')} className={input}>
                  <option value="">Prefer not to say</option>
                  {['Under $500', '$500 – $2,000', '$2,000 – $10,000', '$10,000+'].map((b) => (
                     <option key={b}>{b}</option>
                  ))}
               </select>
            </div>
            <div className="sm:col-span-2">
               <label htmlFor="details" className="mb-1.5 block text-sm font-medium">
                  Project details *
               </label>
               <textarea
                  id="details"
                  rows={5}
                  value={form.details}
                  onChange={set('details')}
                  aria-invalid={Boolean(errors.details)}
                  placeholder="Materials, colours, finishes, where it will be installed, links to inspiration…"
                  className={cn(
                     'w-full rounded-2xl border border-input bg-white p-4 text-[15px] outline-none focus:border-ink focus:ring-4 focus:ring-ink/5',
                     errors.details && 'border-red-500'
                  )}
               />
               {errors.details ? <p className="mt-1 text-xs text-red-600">{errors.details}</p> : null}
            </div>
         </div>
         <div className="mt-5">
            <p className="mb-1.5 text-sm font-medium">
               Artwork, logos or reference photos <span className="font-normal text-muted-foreground">(optional)</span>
            </p>
            <ArtworkUploader multiple compact value={files} onChange={setFiles} onBusyChange={setUploading} />
         </div>
         {submitError ? <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-700">{submitError}</p> : null}
         <button
            type="submit"
            disabled={uploading || sending}
            className="btn-shine mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-white transition hover:bg-primary/90 disabled:opacity-60 sm:w-auto sm:px-10"
         >
            {uploading || sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            {uploading ? 'Uploading files…' : sending ? 'Sending…' : 'Send quote request'}
         </button>
         <p className="mt-3 text-xs text-muted-foreground">
            Your request and files go straight to our design team. We reply within one business day, on WhatsApp if you add your
            number, otherwise by email.
         </p>
      </form>
   )
}
