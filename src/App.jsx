import "./App.scss";
import { articles } from "./articles";
import Article from "./components/Article/Article";
import ArticleCard from "./components/ArticleCard/ArticleCard";
import Hero from "./components/Hero/Hero";
import Menu from "./components/Menu/Menu";

function App() {
  let articleList = articles.filter((article) => !article.featured);
  return (
    <div className="app">
      <Menu />
      <main className="app__content">
        <div className="app__hero">
          <Hero />
        </div>
        <div className="app__articleCard">
          <ArticleCard />
        </div>

        <div className="app__articles">
          {articleList.map((article) => {
            return (
              <Article
                key={article.id}
                id={article.id}
                title={article.title}
                img={article?.img}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;
