import Link from "next/link";

/** In-page links for the comparison pages, which only had the footer's. */
export default function RelatedLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Keep reading" className="mt-10 text-sm text-gray-600">
      <span className="font-semibold text-[#1A264D]">Keep reading: </span>
      {links.map((l, i) => (
        <span key={l.href}>
          {i > 0 && " · "}
          <Link href={l.href} className="underline underline-offset-4 hover:text-[#1A264D]">
            {l.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
