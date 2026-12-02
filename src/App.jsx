import "./App.scss";
import Article from "./components/Article/Article";
import ArticleCard from "./components/ArticleCard/ArticleCard";
import Button from "./components/Button/Button";
import Menu from "./components/Menu/Menu";

function App() {
  return (
    <>
      <Menu />
      <Button />
      <Article />
      <ArticleCard />
    </>
  );
}

export default App;
