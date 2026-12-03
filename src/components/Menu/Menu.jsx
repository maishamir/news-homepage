import "./Menu.scss";
import logo from "../../assets/images/logo.svg";
import menuIcon from "../../assets/images/icon-menu.svg";

function Menu() {
  return <header className="menu">
    <img src={logo} alt="" className="menu__logo" />
    <nav aria-label="Main navigation">
      <ul className="menu__nav">
        <li className="menu__item">Home</li>
        <li className="menu__item">New</li>
        <li className="menu__item">Popular</li>
        <li className="menu__item">Trending</li>
        <li className="menu__item">Categories</li>
      </ul>
      
    <img src={menuIcon} alt="" className="menu__hamburger" />
    </nav>
  </header>;
}

export default Menu;
