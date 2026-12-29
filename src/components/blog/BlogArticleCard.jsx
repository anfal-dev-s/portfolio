import RouteLink from '../RouteLink'
import { articleUrl, siteUrl } from '../../utils/navigation'

export function formatBlogDate(date) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'long' }).format(new Date(`${date}T12:00:00`))
}

export default function BlogArticleCard({ article }) {
  return (
    <article className="blog-card">
      <RouteLink to={articleUrl(article.slug)} className="blog-card-cover-link" aria-label={`Read ${article.title}`}>
        <img className="blog-card-cover" src={siteUrl(article.coverImage)} alt={article.coverAlt} loading="lazy" />
      </RouteLink>
      <div className="blog-card-body">
        <div className="blog-card-category-row">
          <span className="blog-category">{article.category}</span>
          <span className="blog-reading-time">{article.readingTime}</span>
        </div>
        <h3><RouteLink to={articleUrl(article.slug)}>{article.title}</RouteLink></h3>
        <p className="blog-card-excerpt">{article.excerpt}</p>
        <div className="blog-card-footer">
          <time dateTime={article.publishedAt}>{formatBlogDate(article.publishedAt)}</time>
          <RouteLink to={articleUrl(article.slug)} className="blog-read-link">Read more <span aria-hidden="true">→</span></RouteLink>
        </div>
      </div>
    </article>
  )
}
