import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate, Link } from "react-router-dom";

import "./Navbar.css";
import logo from "../../../assets/images/logo.png";

function Navbar({ varient = "overlay" }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  // function for get search_text and go to search page
  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchText.trim();

    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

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
              <a href="/contact_us">تماس با ما </a>
            </li>
          </ul>
        </div>

        <form
          className={`serch-bar-container ${isSearchOpen ? "open" : ""}`}
          onSubmit={handleSearch}
        >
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
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </form>
      </nav>
    </section>
  );
}

export default Navbar;
