export default function ArticleBody({ content }) {
  return (
    <div className="article-prose">
      {content.map((block, index) => {
        if (block.type === 'list') {
          return (
            <ul key={index}>
              {block.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          )
        }
        return <p key={index}>{block.text}</p>
      })}
    </div>
  )
}
