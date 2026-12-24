"use client";

import { useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";

/**
 * The same Cloud Function the iOS app posts to (functions/emailCapture.js in
 * diosesaqui/SpeakLife), so web and app addresses share one database and one
 * Klaviyo list. Called from the browser on purpose: it limits signups per IP,
 * and going through our own server would put every visitor on one IP.
 */
const ENDPOINT = "https://us-central1-speaklife-3e5c4.cloudfunctions.net/collectEmail";

type Status = "idle" | "sending" | "done" | "invalid" | "limited" | "failed";

const ERRORS: Partial<Record<Status, string>> = {
  invalid: "That address doesn’t look right. Mind checking it?",
  limited: "Too many tries from this connection. Please try again in an hour.",
  failed: "That didn’t go through. Please try again.",
};

export default function EmailSignup() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("invalid");
      return;
    }
    // Hidden from people; only bots fill it in.
    if (form.get("website")) {
      setStatus("done");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, source: "website" }),
        signal: AbortSignal.timeout(20000),
      });
      const next: Status = res.ok
        ? "done"
        : res.status === 400
          ? "invalid"
          : res.status === 429
            ? "limited"
            : "failed";
      setStatus(next);
      track(next === "done" ? "email_signup" : "email_signup_failed", { status: res.status });
    } catch {
      setStatus("failed");
      track("email_signup_failed", { status: 0 });
    }
  }

  const error = ERRORS[status];

  return (
    <section id="email" className="bg-white px-5 pt-24 md:pt-32">
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#1A264D]/[0.08] bg-[#f4f6fb] px-6 py-12 text-center md:px-12">
        <h2 className="serif-display text-balance text-3xl font-bold leading-tight text-[#1A264D] md:text-4xl">
          Get God’s promises in your inbox.
        </h2>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-[#1A264D]/70">
          Declarations to speak over your life, sent by email. Free.
        </p>

        {status === "done" ? (
          <p role="status" className="mt-8 text-lg font-semibold text-[#1A264D]">
            You’re on the list. Keep speaking life.
          </p>
        ) : (
          // POST only matters if someone submits before the page's script loads:
          // a plain form would put their address in the page URL.
          <form method="post" onSubmit={submit} noValidate className="mx-auto mt-8 max-w-md">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="signup-email" className="sr-only">
                Email address
              </label>
              <input
                id="signup-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={254}
                placeholder="you@email.com"
                aria-invalid={status === "invalid"}
                aria-describedby={error ? "signup-error" : undefined}
                onChange={() => error && setStatus("idle")}
                className="min-h-[52px] w-full flex-1 rounded-full border border-[#1A264D]/25 bg-white px-6 text-base text-[#1A264D] placeholder:text-[#1A264D]/50 focus:outline-none focus:ring-4 focus:ring-gold/50"
              />
              <input
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="min-h-[52px] rounded-full bg-[#1A264D] px-7 text-base font-semibold text-white transition-colors hover:bg-[#26356B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/50 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send it to me"}
              </button>
            </div>
            {error && (
              <p id="signup-error" role="alert" className="mt-3 text-sm text-red-700">
                {error}
              </p>
            )}
            <p className="mt-4 text-sm text-[#1A264D]/70">
              We’ll never sell your email. Unsubscribe any time in one tap.{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                Privacy
              </Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
