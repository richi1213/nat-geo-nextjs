export enum DEFAULT_LAYOUT_PATHS {
  HOME = '/',
  AUTH = 'auth',
  SIGN_UP = `${AUTH}/signup`,
  SIGN_IN = `${AUTH}/signin`,
  WRITE_ARTICLE = 'write-article',
  MY_ARTICLES = 'my-articles',
  CATEGORY = ':category',
  ARTICLE = 'article',
  ARTICLE_SLUG = ':articleSlug',
  SEARCH = 'search',
  SINGLE_ARTICLE = `${ARTICLE}/${ARTICLE_SLUG}`,
  NOT_FOUND = '*',
}

export enum ArticleCategories {
  IMPACT = 'impact',
  ANIMALS = 'animals',
  ENVIRONMENT = 'environment',
  HISTORY = 'history',
  SCIENCE = 'science',
  TRAVEL = 'travel',
}
