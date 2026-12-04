import "./ArticleCard.scss";
import { articles } from "../../articles";

function ArticleCard() {
  let featured = articles.filter((article) => article.featured);

  return (
    <article className="articleCard">
      <h2 className="articleCard__label">New</h2>
      <div className="articleCard__articles">
        {featured.map((art) => {
          return (
            <div className="articleCard__item" key={art.id}>
              <p className="articleCard__title">{art.title}</p>
              <p className="articleCard__summary">{art.summary}</p>
              <hr />
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default ArticleCard;
