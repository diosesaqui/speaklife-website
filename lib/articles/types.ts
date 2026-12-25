export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { quote: string; ref: string }
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { declarations: { topic: string; say: string; verse: string; ref: string }[] };

export type Article = {
  path: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  answer: string;
  published: string;
  updated: string;
  blocks: Block[];
  faq: { q: string; a: string }[];
  note?: string;
  related: { href: string; label: string }[];
};
