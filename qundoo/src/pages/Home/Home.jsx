import { useState } from "react";
import "./Home.css";

import Header from "../../component/Header/Header";
import Footer from "../../component/Footer/Footer";

import Category_list from "../../component/Product_section/Category_list/Category_list";
import Product_list from "../../component/Product_section/Product_list/Product_list";

import c1 from "../../assets/images/low-carbo.png";
import c2 from "../../assets/images/carbo.png";
import c3 from "../../assets/images/cookie_1.png";

import About_us from "../../component/About-us/About_us";
const category_list = [
  { id: 1, title: "شیرینی سنتی", imageUrl: c1 },
  { id: 2, title: "شیرینی خشک", imageUrl: c2 },
  { id: 3, title: "خشک", imageUrl: c3 },
];

const product_list = [
  { id: 1, name: "شیرینی زبان", imageUrl: c3, category_id: 1 },
  { id: 2, name: "گاتا", imageUrl: c3, category_id: 2 },
  { id: 3, name: "شیرینی گل محمدی", imageUrl: c3, category_id: 1 },
  { id: 4, name: "شیرینی گل محمدی", imageUrl: c3, category_id: 1 },
  { id: 5, name: "شیرینی گل محمدی", imageUrl: c3, category_id: 1 },
  { id: 6, name: "شیرینی گل محمدی", imageUrl: c3, category_id: 1 },
  { id: 7, name: "شیرینی گل محمدی", imageUrl: c3, category_id: 1 },
  { id: 8, name: "شیرینی گل محمدی", imageUrl: c3, category_id: 1 },
  { id: 9, name: "شیرینی گل محمدی", imageUrl: c3, category_id: 1 },
];

function Home() {
  const [select_category_id, set_select_category_id] = useState(1);

  const filtered_products = product_list.filter(
    (product) => product.category_id === select_category_id,
  );

  return (
    <div className="container">
      <Header />
      <Category_list
        category_list={category_list}
        on_select_category={set_select_category_id}
      />
      {category_list.length > 0 && (
        <Product_list product_list={filtered_products} />
      )}

      <About_us />

      <Footer />
    </div>
  );
}

export default Home;
