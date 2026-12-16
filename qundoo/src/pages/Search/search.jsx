import "./search.css";
import { useState } from "react";

import Navbar from "../../component/Header/Navbar/Navbar";
import Product_card from "../../component/Product_section/Product_card/Product_card";
import Footer from "../../component/Footer/Footer";

import c from "../../assets/images/cake.png";

function Search() {
  const [product_search_list, set_product_search_list] = useState([
    {
      id: 1,
      name: "کیک شکلاتی",
      imageUrl: c,
      categoryTitles: "کیک",
    },
    {
      id: 2,
      name: "ماکارون شکلاتی",
      imageUrl: c,
      categoryTitles: "شیرینی",
    },
    {
      id: 3,
      name: "کاپ‌کیک شکلاتی",
      imageUrl: c,
      categoryTitles: "کیک",
    },
    {
      id: 4,
      name: "کوکی شکلاتی",
      imageUrl: c,
      categoryTitles: "کوکی",
    },
    {
      id: 5,
      name: "براونی شکلاتی",
      imageUrl: c,
      categoryTitles: "شیرینی",
    },
    {
      id: 6,
      name: "تارت شکلاتی",
      imageUrl: c,
      categoryTitles: "تارت",
    },
  ]);

  return (
    <section id="search_page">
      <Navbar varient="standalone" />
      <div id="search_result">
        <div className="search_result_title">
          <h1>نتیجه جستجو برای:</h1>
          <h1>شکلات </h1>
        </div>
        <div id="product_result">
          {product_search_list.map((product) => (
            <Product_card
              key={product.id}
              product={product}
              show_category={true}
              variant="search"
            />
          ))}
        </div>
      </div>
      <Footer />
    </section>
  );
}

export default Search;
