import { ArticleCategory } from '@/supabase/types'
import { CategoryArticlesGrid, CategoryArticlesRow } from '.'

export const CategoryArticles: React.FC<{ category: ArticleCategory }> = ({
  category,
}) => {
  return (
    <section>
      <div className='mx-auto w-full max-w-5xl space-y-16 px-8'>
        <CategoryArticlesGrid category={category} />
        <CategoryArticlesRow />
      </div>
    </section>
  )
}
