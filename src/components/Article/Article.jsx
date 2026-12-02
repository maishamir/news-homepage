import "./Article.scss";
import pc from "../../assets/images/image-retro-pcs.jpg";

function Article({id = 1, img=pc, title="Reviving Retro PCs", summary="What happens when old PCs are given modern upgrades?"}) {

  return <article className="article">
    <img src={img} alt="" className="article__img" />
    <div className="article__content">
      <p className="article__num">0{id}</p>
      <h3 className="article__title">{title}</h3>
      <p className="article__summary">{summary}</p>
    </div>
  </article>;
}

export default Article;
