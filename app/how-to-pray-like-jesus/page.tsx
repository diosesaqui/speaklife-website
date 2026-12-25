import ArticlePage from "@/components/ArticlePage";
import { howToPrayLikeJesus as article } from "@/lib/articles/how-to-pray-like-jesus";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: article.title,
  description: article.description,
  path: article.path,
  shareTitle: article.h1,
});

export default function HowToPrayLikeJesus() {
  return <ArticlePage article={article} />;
}
