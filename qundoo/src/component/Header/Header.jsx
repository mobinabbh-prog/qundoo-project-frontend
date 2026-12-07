import "./Header.css";
import Navbar from "./Navbar/Navbar";
import Banner from "./Banner/Banner";

function Header() {
  return (
    <header className="header">
      <Navbar />
      <Banner />
    </header>
  );
}

export default Header;
