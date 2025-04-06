// import { MiniArticleCard, UnderlinedButton } from '@/components/ui'
// import { fetchRandomArticles } from '@/supabase/api/articles/article-services'
// import { type ShowCardArticle } from '@/supabase/types'
// import { useTranslation } from 'react-i18next'

// export const ArticlesList = async () => {
//   // Server-side translation - should be compatible with server components
//   const { t } = await useTranslation('common')

//   const articles = await fetchRandomArticles(6)

//   return (
//     <div className='space-y-4'>
//       <div className='grid sm:grid-cols-2 lg:grid-cols-1'>
//         {articles.map((article: ShowCardArticle) => (
//           <MiniArticleCard key={article.id} article={article} />
//         ))}
//       </div>
//       <div className='text-center lg:text-left xl:text-left'>
//         <UnderlinedButton
//           size='sm'
//           className='bg-inherit font-semibold uppercase tracking-widest text-foreground hover:text-background'
//         >
//           <a
//             href='https://www.nationalgeographic.com/pages/topic/latest-stories'
//             target='_blank'
//             rel='noopener noreferrer'
//             className='no-underline'
//           >
//             {t('see_more')}
//           </a>
//         </UnderlinedButton>
//       </div>
//     </div>
//   )
// }
