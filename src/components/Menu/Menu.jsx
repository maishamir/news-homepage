import "./Menu.scss";
import logo from "../../assets/images/logo.svg";
import menuIcon from "../../assets/images/icon-menu.svg";
import closeMenuIcon from "../../assets/images/icon-menu-close.svg";
import { useState } from "react";

function Menu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="menu">
      <img src={logo} alt="" className="menu__logo" />
      <nav aria-label="Main navigation">
        <ul className={`menu__nav ${isMenuOpen ? "menu__nav--open" : ""} `}>
          <img
            src={closeMenuIcon}
            alt=""
            className="menu__close"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          />
          <div className="menu__items">
            <li className="menu__item">Home</li>
            <li className="menu__item">New</li>
            <li className="menu__item">Popular</li>
            <li className="menu__item">Trending</li>
            <li className="menu__item">Categories</li>
          </div>
        </ul>

        <img
          src={menuIcon}
          alt=""
          className="menu__hamburger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        />
      </nav>
    </header>
  );
}

export default Menu;
