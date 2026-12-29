import ArticlePage from "@/components/ArticlePage";
import { declarations as article } from "@/lib/articles/declarations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: article.title,
  description: article.description,
  path: article.path,
  shareTitle: article.h1,
});

export default function Declarations() {
  return <ArticlePage article={article} />;
}
