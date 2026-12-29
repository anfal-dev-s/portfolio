import { useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { articles } from '../../data/articles'
import { articleUrl, siteUrl } from '../../utils/navigation'
import Navbar from '../Navbar'
import RouteLink from '../RouteLink'
import SiteFooter from '../SiteFooter'
import BlogArticleCard, { formatBlogDate } from './BlogArticleCard'
import ArticleBody from './ArticleBody'
import './blog.css'

const defaultTitle = 'Anfal Saidi | Software developer portfolio'
const defaultDescription = 'Portfolio of Anfal Saidi, a Computer Science student in Biskra building web applications and games.'

function setMetaContent(selector, attribute, value) {
  let meta = document.querySelector(selector)
  if (!meta) {
    meta = document.createElement('meta')
    const key = selector.match(/"([^"]+)"/)[1]
    meta.setAttribute(selector.startsWith('meta[property=') ? 'property' : 'name', key)
    document.head.append(meta)
  }
  meta.setAttribute(attribute, value)
}

function setPageMetadata(title, description, canonicalUrl = window.location.href) {
  document.title = title
  setMetaContent('meta[name="description"]', 'content', description)
  setMetaContent('meta[property="og:title"]', 'content', title)
  setMetaContent('meta[property="og:description"]', 'content', description)
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = canonicalUrl
}

function restorePortfolioMetadata() {
  setPageMetadata(defaultTitle, defaultDescription, new URL(siteUrl(), window.location.origin).href)
}

function AuthorDetails({ article }) {
  return (
    <div className="article-author">
      <span className="article-author-avatar" aria-hidden="true">A</span>
      <div>
        <p>{article.author}</p>
        <span>{article.authorDescription}</span>
      </div>
    </div>
  )
}

function BlogNotFound() {
  useEffect(() => {
    setPageMetadata('Article not found | Beyond the Code', 'The requested article could not be found.')
    return restorePortfolioMetadata
  }, [])

  return (
    <>
      <a href="#article-main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-accent focus:p-3 focus:text-bg">Skip to content</a>
      <Navbar />
      <main id="article-main" tabIndex={-1} className="article-page-shell">
        <div className="article-not-found">
          <p className="blog-eyebrow">Beyond the Code</p>
          <h1>Article not found</h1>
          <p>This article may have moved or the link may be incorrect.</p>
          <RouteLink to={siteUrl('#blog')} className="article-back-link"><ArrowLeft size={17} /> Back to Blog</RouteLink>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

export default function BlogArticlePage({ slug }) {
  const articleIndex = articles.findIndex(item => item.slug === slug)
  const article = articles[articleIndex]

  useEffect(() => {
    if (article) {
      setPageMetadata(`${article.title} | Beyond the Code`, article.excerpt)
      return restorePortfolioMetadata
    }
  }, [article])

  if (!article) return <BlogNotFound />

  const relatedArticles = articles
    .filter(item => item.id !== article.id && item.category === article.category)
    .concat(articles.filter(item => item.id !== article.id && item.category !== article.category))
    .slice(0, 3)
  const previousArticle = articles[articleIndex - 1]
  const nextArticle = articles[articleIndex + 1]

  return (
    <>
      <a href="#article-main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-accent focus:p-3 focus:text-bg">Skip to content</a>
      <Navbar />
      <main id="article-main" tabIndex={-1} className="article-page-shell">
        <article className="article-page">
          <RouteLink to={siteUrl('#blog')} className="article-back-link"><ArrowLeft size={17} /> Back to Blog</RouteLink>
          <header className="article-header">
            <span className="blog-category">{article.category}</span>
            <h1>{article.title}</h1>
            <p className="article-excerpt">{article.excerpt}</p>
            <div className="article-meta">
              <AuthorDetails article={article} />
              <div className="article-date-reading">
                <time dateTime={article.publishedAt}>{formatBlogDate(article.publishedAt)}</time>
                <span>{article.readingTime}</span>
              </div>
            </div>
          </header>

          <img
            className="article-cover"
            src={siteUrl(article.coverImage)}
            alt={article.coverAlt}
            fetchPriority="high"
          />

          <ArticleBody content={article.content} />

          <nav className="article-pagination" aria-label="Article navigation">
            {previousArticle ? (
              <RouteLink to={articleUrl(previousArticle.slug)} className="article-pagination-link">
                <span><ArrowLeft size={16} /> Previous article</span>
                <strong>{previousArticle.title}</strong>
              </RouteLink>
            ) : <span />}
            {nextArticle && (
              <RouteLink to={articleUrl(nextArticle.slug)} className="article-pagination-link article-pagination-next">
                <span>Next article <ArrowRight size={16} /></span>
                <strong>{nextArticle.title}</strong>
              </RouteLink>
            )}
          </nav>
        </article>

        <section className="related-articles" aria-labelledby="related-title">
          <div className="related-heading">
            <div>
              <p className="blog-eyebrow">Keep exploring</p>
              <h2 id="related-title">Related articles</h2>
            </div>
            <RouteLink to={siteUrl('#blog')} className="blog-read-link">All articles <ArrowRight size={16} /></RouteLink>
          </div>
          <div className="blog-grid related-grid">
            {relatedArticles.map(item => <BlogArticleCard key={item.id} article={item} />)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
