import type { Metadata } from "next";

export const SITE_URL = "https://www.speaklifebibleaffirmations.com";
export const SITE_NAME = "SpeakLife";

/** Confirmed profiles only. See rule 3 in AGENTS.md before changing one. */
export const SOCIAL_PROFILES = [
  "https://www.tiktok.com/@speaklife.app",
  "https://www.instagram.com/speaklifeapp",
  "https://www.facebook.com/Speaklife.bibleapp",
];

export const SHARE_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "SpeakLife: Speak God’s Word out loud. Walk in victory.",
};

/**
 * Every page's metadata goes through here, so none can ship without its own
 * canonical and share card.
 *
 * Next merges metadata shallowly: a page that sets `openGraph` replaces the
 * layout's whole object, and a page that doesn't inherits the homepage's share
 * title. Before this helper, every subpage shared as the homepage, with no
 * image.
 */
export function pageMetadata({
  title,
  description,
  path,
  shareTitle = title,
  shareDescription = description,
}: {
  title: string;
  description: string;
  path: string;
  shareTitle?: string;
  shareDescription?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      url: path,
      title: shareTitle,
      description: shareDescription,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: [SHARE_IMAGE],
    },
  };
}
