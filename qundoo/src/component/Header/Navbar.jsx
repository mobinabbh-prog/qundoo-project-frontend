import "./Navbar.css";
import logo from "../../assets/images/logo.png";
import { FiSearch } from "react-icons/fi";

function Navbar() {
  return (
    <section id="navbar">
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
        <div className="serch-bar-container">
          <button id="search-button" type="button">
            <FiSearch size={22} id="search-icon" />
          </button>
        </div>
      </nav>
    </section>
  );
}

export default Navbar;
