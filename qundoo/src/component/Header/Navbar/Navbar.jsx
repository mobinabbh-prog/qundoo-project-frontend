import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import "./Navbar.css";
import logo from "../../../assets/images/logo.png";

function Navbar({ varient = "overlay" }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <section id="navbar" className={`navbar--${varient}`}>
      <nav>
        <div className="navbar-logo">
          <span id="logo-name">قندوو</span>
          <img src={logo} alt="لوگو قندوو" id="logo-img"></img>
        </div>

        <div className="nav-item-container">
          <ul id="menu-items">
            <li>
              <a href="/">صفحه اصلی</a>
            </li>
            <li>
              <a href="">دسته بندی</a>
            </li>
            <li>
              <a href="">درباره ما</a>
            </li>
            <li>
              <a href="">تماس با ما </a>
            </li>
          </ul>
        </div>

        <div className={`serch-bar-container ${isSearchOpen ? "open" : ""}`}>
          <button
            id="search-button"
            type="button"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <FiSearch id="search-icon" />
          </button>

          <input
            type="text"
            id="search-input"
            placeholder="جست وجو در محصولات ..."
          />
        </div>
      </nav>
    </section>
  );
}

export default Navbar;
