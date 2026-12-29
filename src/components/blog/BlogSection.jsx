import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { articles, blogCategories } from '../../data/articles'
import { articleUrl, siteUrl } from '../../utils/navigation'
import BlogArticleCard, { formatBlogDate } from './BlogArticleCard'
import RouteLink from '../RouteLink'

function getArticleText(article) {
  return article.content
    .map(block => block.type === 'list' ? block.items.join(' ') : block.text)
    .join(' ')
}

export default function BlogSection() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredArticles = useMemo(() => articles.filter(article => {
    const matchesCategory = category === 'All' || article.category === category
    const searchableText = `${article.title} ${article.category} ${article.excerpt} ${getArticleText(article)}`.toLocaleLowerCase()
    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery))
  }), [category, normalizedQuery])
  const featuredArticle = filteredArticles.find(article => article.featured)
  const gridArticles = filteredArticles.filter(article => article !== featuredArticle)

  return (
    <div className="blog-section">
      <div className="blog-introduction">
        <p className="blog-eyebrow">Beyond the Code · by Anfal</p>
        <p className="blog-tagline">More than code. A journey of learning, creating, and exploring technology.</p>
        <p className="blog-intro-copy">A space for thoughts and discoveries across programming, artificial intelligence, design, and the lessons I find along the way.</p>
      </div>

      {featuredArticle && (
        <article className="blog-featured">
          <RouteLink to={articleUrl(featuredArticle.slug)} className="blog-featured-image-link" aria-label={`Read ${featuredArticle.title}`}>
            <img src={siteUrl(featuredArticle.coverImage)} alt={featuredArticle.coverAlt} fetchPriority="high" />
          </RouteLink>
          <div className="blog-featured-content">
            <span className="blog-featured-label">Featured article</span>
            <div className="blog-card-category-row">
              <span className="blog-category">{featuredArticle.category}</span>
              <span className="blog-reading-time">{featuredArticle.readingTime}</span>
            </div>
            <h3><RouteLink to={articleUrl(featuredArticle.slug)}>{featuredArticle.title}</RouteLink></h3>
            <p>{featuredArticle.excerpt}</p>
            <div className="blog-card-footer">
              <time dateTime={featuredArticle.publishedAt}>{formatBlogDate(featuredArticle.publishedAt)}</time>
              <RouteLink to={articleUrl(featuredArticle.slug)} className="blog-read-link">Read article <span aria-hidden="true">→</span></RouteLink>
            </div>
          </div>
        </article>
      )}

      <div className="blog-discovery">
        <div>
          <p className="blog-eyebrow">Explore the journal</p>
          <h3>Ideas worth exploring</h3>
        </div>
        <label className="blog-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search articles by title, category, or content</span>
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search articles..."
          />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">Clear</button>}
        </label>
      </div>

      <div className="blog-filters" role="group" aria-label="Filter articles by category">
        {['All', ...blogCategories].map(item => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            className={category === item ? 'blog-filter is-active' : 'blog-filter'}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="blog-results-heading" aria-live="polite">
        <p>{filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}</p>
        {normalizedQuery && <p>Results for “{query.trim()}”</p>}
      </div>

      {gridArticles.length ? (
        <div className="blog-grid">
          {gridArticles.map(article => <BlogArticleCard key={article.id} article={article} />)}
        </div>
      ) : !featuredArticle && (
        <div className="blog-empty-state">
          <h3>No articles found</h3>
          <p>Try a different search term or category.</p>
          <button type="button" className="blog-reset" onClick={() => { setCategory('All'); setQuery('') }}>Clear filters</button>
        </div>
      )}
    </div>
  )
}
