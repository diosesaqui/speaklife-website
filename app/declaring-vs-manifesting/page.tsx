import ArticlePage from "@/components/ArticlePage";
import { declaringVsManifesting as article } from "@/lib/articles/declaring-vs-manifesting";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: article.title,
  description: article.description,
  path: article.path,
  shareTitle: article.h1,
});

export default function DeclaringVsManifesting() {
  return <ArticlePage article={article} />;
}
