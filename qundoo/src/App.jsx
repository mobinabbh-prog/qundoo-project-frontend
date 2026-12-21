import "./App.css";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Search from "./pages/Search/search";
import Contact_us from "./pages/Contact_Us/Contact_Us";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/contact_us" element={<Contact_us />} />
    </Routes>
  );
}

export default App;
