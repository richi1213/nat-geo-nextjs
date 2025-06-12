import { ArticleCategories } from '@/app/enums'

export type SingleArticlePageProps = {
  params: Promise<{ category: ArticleCategories; articleSlug: string }>
}
