/**
 * Hand-copied Google Maps reviews, used only when the Google Places API isn't configured
 * (GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID). The reviews section stays hidden while this is empty.
 *
 * RULE: copy real reviews exactly as they appear on the Joji Arts Google Maps listing.
 * Never invent, edit or "sample" a review, name, date or rating.
 *
 * Example entry (shape only — not a real review):
 *   { author: 'Name as shown on Google', rating: 5, text: 'Review text, copied word for word', date: '2 months ago' }
 */

export type ManualReview = {
   author: string
   /** 1–5 */
   rating: number
   text: string
   /** As Google shows it, e.g. "3 weeks ago" or "March 2026" */
   date: string
   /** Optional: the reviewer's profile photo URL from Google */
   photo?: string
}

export const MANUAL_REVIEWS: ManualReview[] = [
   {
      author: 'Ali Ammar',
      rating: 5,
      text: 'Great experience with JOJI ARTS! They offer a wide variety of high-quality packaging solutions, including custom boxes, luxury packaging, food boxes, shopping bags, and much more. Excellent designs, premium quality, and professional service. Highly recommended for anyone looking for customized packaging!',
      date: 'November 2026',
   },
   { author: 'Moazan', rating: 5, text: 'Great experience, will definitely order again', date: 'November 2026' },
   { author: 'ABDULQAYYUM HAFIZ', rating: 5, text: 'Good Printing and Good Work Best Service, Best Quality', date: 'November 2026' },
   { author: 'Hassan Israr', rating: 5, text: 'Good printing', date: 'November 2026' },
]

/** The overall rating and total count shown on the listing, copied by hand. Leave null to hide the summary line. */
export const MANUAL_SUMMARY: { rating: number; count: number } | null = { rating: 5, count: 5 }
