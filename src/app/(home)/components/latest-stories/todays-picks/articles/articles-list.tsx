import { ArticlesListClient } from '@/app/(home)/components/latest-stories/todays-picks/articles/articles-list-client'
import { fetchRandomArticles } from '@/supabase/api/articles/article-services'

export const ArticlesList = async () => {
  const articles = await fetchRandomArticles(6)

  return <ArticlesListClient articles={articles} />
}
