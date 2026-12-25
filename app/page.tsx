import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DownloadButton from "@/components/DownloadButton";
import StarRating from "@/components/StarRating";
import AppScreen from "@/components/AppScreen";
import StickyCTA from "@/components/StickyCTA";
import DesktopHandoff from "@/components/DesktopHandoff";
import DeclarationSampler from "@/components/DeclarationSampler";
import EmailSignup from "@/components/EmailSignup";
import FAQ from "@/components/FAQ";
import ReviewWall from "@/components/ReviewWall";
import { FAQ_ITEMS } from "@/lib/faq";
import PageAnalytics from "@/components/PageAnalytics";
import { APP_ID, APP_SLUG, RATING } from "@/lib/appstore";
import { pageMetadata, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/seo";

/* The hero does one job: say in one sentence what SpeakLife does and what
   makes it different. Everything below it earns trust. */
const hero = {
  headline: "Speak God’s Word out loud. Walk in victory in your mind, health and provision.",
  sub: "Daily declarations, audio and devotionals to renew your mind in Christ.",
};

export const metadata: Metadata = pageMetadata({
  title: "SpeakLife: Speak God’s Word Daily | Christian Declaration App",
  description:
    "Speak God’s Word out loud and walk in victory in your mind, health and provision. Daily declarations, audio and devotionals. 4.9 stars from 2,100+ ratings. Free on iPhone.",
  path: "/",
  shareTitle: "Speak God’s Word out loud. Walk in victory.",
  shareDescription:
    "Daily declarations, audio and devotionals to renew your mind in Christ. 4.9 stars from 2,100+ ratings on the App Store.",
});

/* The real category list, read from DeclarationCategory in the iOS app:
   50 life categories plus 62 Bible-book categories. The site had been
   claiming "6 categories" everywhere — an 8x undercount of the product. */
const categories = [
  "Anxiety", "Fear", "Health", "Wealth", "Identity", "Confidence",
  "Marriage", "Parenting", "Single parenting", "Grief", "Divorce", "Debt",
  "Addiction", "Mental health", "Inner healing", "Forgiveness", "Anger", "Purity",
  "Fertility", "Housing", "School & exams", "Work", "Business", "Favor",
  "Hard times", "Rest", "Joy", "Hope", "Faith", "Grace",
  "Destiny", "New season", "Wisdom", "Gratitude", "Praise", "Love",
  "Friendship", "Dating", "Salvation for loved ones", "God’s heart", "God’s protection", "Warfare",
  "The blood", "The name of Jesus", "Miracles", "Obedience", "Spiritual growth", "Wellness",
  "Heaven", "Speak life",
];

const rhythm = [
  {
    n: "01",
    title: "Hear",
    tab: "Audio",
    body: "A three-to-five minute devotional. About the length of one song in the car.",
    shot: "/screenshots/audio.webp",
    alt: "SpeakLife Audio tab showing short devotionals including Founder's Testimony and The Power of Speaking Life",
  },
  {
    n: "02",
    title: "Speak",
    tab: "Speak",
    body: "Today's promise, full screen. Say it out loud. Not wishing. Not begging. Speaking what's already true.",
    shot: "/screenshots/speak.webp",
    alt: "SpeakLife Speak tab showing Jeremiah 30:17 over a night sky",
  },
  {
    n: "03",
    title: "Ask",
    tab: "Bible Chat",
    body: "Anxiety, marriage, forgiveness, doubt — bring it to Bible Chat and get a Scripture-rooted answer in seconds.",
    shot: "/screenshots/biblechat.webp",
    alt: "SpeakLife Bible Chat asking What's weighing on you tonight, with topics for anxiety, fear, love, marriage and forgiveness",
  },
  {
    n: "04",
    title: "Today",
    tab: "Today",
    body: "Your streak, your seven-day plan, and what's next. Two minutes, and the day is yours.",
    shot: "/screenshots/today.webp",
    alt: "SpeakLife Today tab showing a streak, today's progress and a seven-day healing plan",
  },
];

/* ── Structured data ──────────────────────────────────────────────────────
   No aggregateRating on purpose. Our rating is collected by the App Store, and
   Google's review snippet rules say not to aggregate ratings from other
   websites. The rating still shows on the page, which is fine.
   https://developers.google.com/search/docs/appearance/structured-data/review-snippet
   ─────────────────────────────────────────────────────────────────────── */
const appSchema = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "SpeakLife: Pray Like Jesus",
  operatingSystem: "iOS 17.0 or later",
  // Matches the App Store category (Reference, checked 2026-12-25).
  applicationCategory: "ReferenceApplication",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "SpeakLife is a Christian iOS app built on one mechanic: reject the lie, declare the truth (2 Corinthians 10:5). Speak Scripture-based declarations out loud over anxiety, fear, provision, healing, identity and purpose.",
  url: `https://apps.apple.com/us/app/${APP_SLUG}/id${APP_ID}`,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "DiosEstaAqui LLC",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  sameAs: [`https://apps.apple.com/us/app/${APP_SLUG}/id${APP_ID}`, ...SOCIAL_PROFILES],
};

/* Google was showing "speaklifebibleaffirmations.com" as the site name. This
   is the markup it reads first when it picks one. Homepage only.
   https://developers.google.com/search/docs/appearance/site-names */
const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: ["SpeakLife: Pray Like Jesus", "SpeakLife App", "speaklifebibleaffirmations.com"],
  url: `${SITE_URL}/`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageAnalytics />
      <Header />

      <main>
        {/* ═══ HERO ═══════════════════════════════════════════════════════
            Everything a visitor needs to decide, in the first viewport:
            proof, headline, mechanism, action, risk reversal, product.
            57% of viewing time is above the fold and 64% of mobile visitors
            never scroll past it. Roughly 7 seconds to land this.
            ═══════════════════════════════════════════════════════════════ */}
        <section id="hero" className="hero-water grain relative pt-24 pb-16 md:pt-32 md:pb-24">
          <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
            <div className="grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
              {/* Left — the pitch */}
              <div className="text-center md:text-left">
                <div className="animate-fade-up">
                  <StarRating className="justify-center md:justify-start" />
                </div>

                <h1
                  className="serif-display animate-fade-up delay-1 mt-6 text-balance text-white"
                  style={{
                    fontSize: "clamp(2.1rem, 5vw, 3.5rem)",
                    fontWeight: 900,
                    lineHeight: 1.08,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {hero.headline}
                </h1>

                <p className="animate-fade-up delay-2 mt-6 text-pretty text-lg leading-relaxed text-white/65 md:max-w-lg">
                  {hero.sub}
                </p>

                <div className="animate-fade-up delay-3 mt-9 flex flex-col items-center gap-4 md:items-start">
                  <DownloadButton position="web-hero" className="w-full sm:w-auto" />
                  <p className="max-w-sm text-center text-sm text-white/50 md:text-left">
                    Not sure? Try it free. Cancel before your 3 days are up and you
                    won’t be charged.
                  </p>
                </div>

                <div className="animate-fade-up delay-4">
                  <DesktopHandoff />
                </div>
              </div>

              {/* Right — the product.
                  The real Daily Victory screen, not a mockup: it shows the
                  exact action the headline promises, and the app's own line
                  ("God's power flows when you speak") makes the argument
                  better than any copy I could write around it. */}
              <div className="flex justify-center md:justify-end">
                <AppScreen
                  src="/screenshots/daily-victory.webp"
                  alt="SpeakLife showing today's declaration — By His wounds I am healed, this body carries the wholeness Jesus already paid for, 1 Peter 2:24 — with a Speak this truth aloud prompt"
                  width={272}
                  priority
                  className="animate-fade-up delay-3"
                />
              </div>
            </div>
          </div>

        </section>

        {/* ═══ PROOF STRIP ══════════════════════════════════════════════ */}
        <section id="proof" className="border-b border-black/[0.06] bg-white py-8">
          <div className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-black/[0.07] px-5 text-center">
            {[
              { big: RATING, small: "App Store rating" },
              { big: "2,100+", small: "ratings and counting" },
              { big: "2 min", small: "is a real day" },
            ].map((s) => (
              <div key={s.small} className="px-2">
                <div className="serif-display text-3xl font-black text-[#1A264D] md:text-4xl">{s.big}</div>
                <div className="mt-1.5 text-xs leading-tight text-[#1A264D]/45 md:text-sm">{s.small}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ REAL REVIEWS ═════════════════════════════════════════════
            Straight after the hero: the pitch is made, now other believers
            back it up. Same reviews as the app's onboarding wall.
            ═════════════════════════════════════════════════════════════ */}
        <ReviewWall />

        {/* ═══ PROBLEM ══════════════════════════════════════════════════
            PAS. This audience is problem-aware — they arrive already anxious,
            already tired. Naming it in their own words earns the next scroll.
            ═════════════════════════════════════════════════════════════ */}
        <section id="storm" className="bg-white px-5 py-24 md:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A264D]/35">
              You already know this part
            </p>
            <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-[#1A264D] md:text-5xl">
              The storm talks first. And it’s loud.
            </h2>
            <div className="mx-auto mt-9 max-w-xl space-y-4 text-lg leading-relaxed text-[#1A264D]/60">
              <p>
                It wakes you at 3am. It does the math on your account before you’re
                out of bed. It replays the thing you said, the diagnosis, the layoff,
                the silence from someone you love.
              </p>
              <p>
                You read a verse. You feel better for an hour. Then the storm starts
                talking again — and it never stopped believing what it was saying.
              </p>
              <p className="font-medium text-[#1A264D]">
                Reading God’s Word is how you learn it. Speaking it is how you use it.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ MECHANISM ════════════════════════════════════════════════
            The differentiator nobody else in the category has. Hallow sells
            peace, Abide sells meditation, Glorify sells habit — none of them
            has a named mechanic. SpeakLife does, and it wasn't on the site.
            ═════════════════════════════════════════════════════════════ */}
        <section id="mechanism" className="hero-water grain relative px-5 py-24 md:py-32">
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              How SpeakLife works
            </p>
            <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-white md:text-5xl">
              Reject the lie.
              <br />
              Declare the truth.
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/60">
              Every storm arrives carrying a sentence it wants you to believe.
              SpeakLife finds that sentence, puts the Word of God against it, and
              hands you the exact thing to say out loud.
            </p>
            <p className="serif-display mt-8 text-2xl text-gold md:text-3xl">
              God’s power flows when you speak.
            </p>
            <p className="mt-8 inline-block border-t border-white/15 pt-6 text-sm italic leading-relaxed text-white/45">
              “We demolish arguments and every pretension that sets itself up against
              the knowledge of God, and we take captive every thought to make it
              obedient to Christ.”
              <span className="mt-2 block not-italic text-xs uppercase tracking-wide text-white/30">
                2 Corinthians 10:5
              </span>
            </p>
          </div>
        </section>

        {/* ═══ SAMPLE THE PRODUCT ═══════════════════════════════════════
            Of seven competitors examined, only Abide lets you experience the
            core value before installing. Highest-upside idea on this page.
            ═════════════════════════════════════════════════════════════ */}
        <section id="try" className="bg-[#111B3A] px-5 py-24 md:py-32">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Try it right now
            </p>
            <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-white md:text-5xl">
              Which storm are you in?
            </h2>
            <p className="mt-5 text-white/50">
              Pick one. Read the truth out loud, where you are, right now. No
              download needed for this part.
            </p>
          </div>
          <DeclarationSampler />
        </section>

        {/* ═══ DAILY RHYTHM ═════════════════════════════════════════════
            Show the ritual, don't list the features. For a habit product the
            visitor needs to picture the loop they're signing up for.
            ═════════════════════════════════════════════════════════════ */}
        <section id="rhythm" className="bg-white px-5 py-24 md:py-32">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A264D]/35">
                Your morning
              </p>
              <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-[#1A264D] md:text-5xl">
                Four steps. Under five minutes.
              </h2>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {rhythm.map((r) => (
                <div key={r.n} className="flex flex-col items-center text-center">
                  <AppScreen src={r.shot} alt={r.alt} width={196} />
                  <div className="serif-display mt-7 text-3xl font-black text-gold/50">{r.n}</div>
                  <h3 className="mt-1 text-lg font-semibold text-[#1A264D]">{r.title}</h3>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A264D]/35">
                    {r.tab} tab
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#1A264D]/55">{r.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <DownloadButton position="web-mid" tone="dark" />
              <div className="mt-5">
                <StarRating tone="dark" />
              </div>
            </div>
          </div>
        </section>

        {/* ═══ DAILY BURST ════════════════════════════════════════════
            The app's actual differentiator and it was nowhere on the site.
            Numbers come from the iOS source: burstDeclarationCount = 7, a
            7-day Enforcement, a 0–100 Spiritual Strength score. The framing
            line is the app's own onboarding copy, verbatim.
            ═════════════════════════════════════════════════════════════ */}
        <section id="burst" className="hero-water grain relative px-5 py-24 md:py-32">
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              When you’re in a specific fight
            </p>
            <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-white md:text-5xl">
              Name it. Get seven days built around it.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/60">
              Tell SpeakLife what you’re believing for — the diagnosis, the
              marriage, the debt, the child. It builds a seven-day Daily Burst
              around that one thing, and you hold the ground until it moves.
            </p>

            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-4">
              {[
                { big: "7", small: "declarations a day" },
                { big: "7", small: "days per Burst" },
                { big: "100", small: "point strength score" },
              ].map((x) => (
                <div key={x.small} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="serif-display text-4xl font-black text-gold">{x.big}</div>
                  <div className="mt-2 text-xs leading-tight text-white/50">{x.small}</div>
                </div>
              ))}
            </div>

            <p className="mt-10 text-sm italic text-white/40">
              “Name a fight, or something you’re believing for. Your Daily Burst
              is built around it for seven days.”
              <span className="mt-1 block not-italic text-xs uppercase tracking-wide text-white/25">
                — from the app
              </span>
            </p>
          </div>
        </section>

        {/* ═══ WARRIOR ROOM ════════════════════════════════════════════
            Copy is limited to the live App Store listing, verbatim: "Join
            believers declaring daily. Share breakthroughs. Stand together."
            Do not add member counts, chat/DM or moderation claims.
            Text-only on purpose: there is no Warrior Room screenshot yet.
            TODO: add a real one at public/screenshots/warrior-room.webp and
            render it with <AppScreen /> like #rhythm does — never stand in
            an unrelated screenshot.
            ═════════════════════════════════════════════════════════════ */}
        <section id="warrior-room" className="bg-white px-5 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A264D]/35">
              The Warrior Room
            </p>
            <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-[#1A264D] md:text-5xl">
              Declare with other believers.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#1A264D]/60">
              You don’t have to hold the line alone. In the Warrior Room, believers
              declare the truth every day, share their breakthroughs, and stand
              together.
            </p>

            <div className="mx-auto mt-12 grid max-w-2xl gap-4 sm:grid-cols-3">
              {["Declare daily", "Share breakthroughs", "Stand together"].map((x) => (
                <div
                  key={x}
                  className="rounded-2xl border border-[#1A264D]/[0.08] bg-[#f4f6fb] px-5 py-6"
                >
                  <div className="serif-display text-lg font-bold text-[#1A264D]">{x}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ COVERAGE ═══════════════════════════════════════════════
            Was "Six storms. Hundreds of promises." — carried over from the
            old site, which claimed 6 categories. The app actually ships 50
            life categories plus every book of the Bible. Specific, unglamorous
            categories (grief, fertility, debt, single parenting) do more work
            here than a tidy six, because they tell a visitor their exact
            situation is already covered.
            ═════════════════════════════════════════════════════════════ */}
        <section id="areas" className="bg-[#f4f6fb] px-5 py-24 md:py-32">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A264D]/35">
                Coverage
              </p>
              <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-[#1A264D] md:text-5xl">
                Fifty categories. Plus every book of the Bible.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[#1A264D]/55">
                Not six vague themes. The actual thing you’re carrying — the
                diagnosis, the empty account, the custody hearing, the child
                you’re still believing for.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              {categories.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-[#1A264D]/10 bg-white px-4 py-2 text-sm text-[#1A264D]/70"
                >
                  {c}
                </span>
              ))}
            </div>

            <p className="mt-10 text-center text-sm text-[#1A264D]/40">
              …and a category for all 66 books of the Bible.
            </p>
          </div>
        </section>

        {/* ═══ EMAIL ════════════════════════════════════════════════════
            For visitors who won't install today. Kept low on the page and
            off-gold so it never competes with the download button.
            ═════════════════════════════════════════════════════════════ */}
        <EmailSignup />

        {/* ═══ FAQ ══════════════════════════════════════════════════════ */}
        <section id="faq" className="bg-white px-5 py-24 md:py-32">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-[#1A264D] md:text-5xl">
              Before you tap
            </h2>
          </div>
          <FAQ />
          {/* Privacy is a trust objection; answer it here rather than only in
              the footer. Keep the wording in step with /privacy. */}
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-[#1A264D]/60">
            We never sell your personal data.{" "}
            <Link href="/privacy" className="font-semibold text-[#1A264D] underline underline-offset-4 hover:text-gold">
              Here’s exactly what we store
            </Link>
          </p>
        </section>

        {/* ═══ FINAL CTA ════════════════════════════════════════════════ */}
        <section id="start" className="hero-water grain relative px-5 py-28 text-center md:py-36">
          <div className="relative z-10 mx-auto max-w-xl">
            <h2
              className="serif-display text-balance text-white"
              style={{
                fontSize: "clamp(2.4rem, 7vw, 4rem)",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              Tomorrow morning, speak first.
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-white/60">
              The storm is going to say something. Make sure it isn’t the only
              voice in the room.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <DownloadButton position="web-final" className="w-full sm:w-auto" />
              <p className="text-sm text-white/40">
                3 days free · Cancel any time · No payment due now
              </p>
              <div className="mt-3">
                <StarRating />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyCTA />
      {/* Sticky bar clearance so it never covers the footer's last line. */}
      <div className="h-24 bg-[#0B1226] md:hidden" aria-hidden="true" />
    </>
  );
}
