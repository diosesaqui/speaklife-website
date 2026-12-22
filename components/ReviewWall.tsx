import DownloadButton from "@/components/DownloadButton";
import StarRating from "@/components/StarRating";
import { REVIEWS, type Review } from "@/lib/reviews";

const INITIAL = 9;

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="mb-5 break-inside-avoid rounded-2xl border border-white/10 bg-white/[0.06] p-6">
      <p className="font-semibold text-white">{review.title}</p>
      <div className="mt-2 flex items-center justify-between gap-3">
        <div className="flex shrink-0 gap-0.5 text-gold" role="img" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
            </svg>
          ))}
        </div>
        <figcaption className="truncate text-sm text-white/60">{review.author}</figcaption>
      </div>
      <blockquote className="mt-4 text-[15px] leading-relaxed text-white/80">{review.body}</blockquote>
    </figure>
  );
}

/**
 * The app's onboarding review wall, on the web: title, stars and reviewer,
 * then the quote. The rest open with a native <details>, so it needs no JS.
 */
export default function ReviewWall() {
  const columns = "gap-5 md:columns-2 lg:columns-3";
  const rest = REVIEWS.slice(INITIAL);

  return (
    <section id="reviews" className="hero-water grain relative px-5 py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Straight from the App Store
          </p>
          <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-white md:text-5xl">
            Believers everywhere are speaking life. Hear them.
          </h2>
        </div>

        <div className={columns}>
          {REVIEWS.slice(0, INITIAL).map((r) => (
            <ReviewCard key={r.author} review={r} />
          ))}
        </div>

        <details className="group mt-3">
          <summary className="mx-auto flex min-h-12 w-fit cursor-pointer list-none items-center rounded-full border border-white/25 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold group-open:mb-5 [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Read {rest.length} more reviews</span>
            <span className="hidden group-open:inline">Show fewer reviews</span>
          </summary>
          <div className={columns}>
            {rest.map((r) => (
              <ReviewCard key={r.author} review={r} />
            ))}
          </div>
        </details>

        <div className="mt-12 flex flex-col items-center gap-5">
          <DownloadButton position="web-reviews" className="w-full sm:w-auto" />
          <StarRating />
        </div>
      </div>
    </section>
  );
}
