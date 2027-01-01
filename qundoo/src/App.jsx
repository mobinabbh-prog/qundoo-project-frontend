import "./App.css";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Search from "./pages/Search/search";
import Contact_us from "./pages/Contact_Us/Contact_Us";
import Product_details_page from "./pages/Product_details_page/Product_details_page";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/contact_us" element={<Contact_us />} />
      <Route path="/products/:productId" element={<Product_details_page />} />
    </Routes>
  );
}

export default App;
