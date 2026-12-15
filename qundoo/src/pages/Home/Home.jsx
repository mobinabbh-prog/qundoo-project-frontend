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
  { id: 2, title: "شیرینی خشک", imageUrl: c2 },
  { id: 2, title: "شیرینی خشک", imageUrl: c2 },
  { id: 2, title: "شیرینی خشک", imageUrl: c2 },
  { id: 2, title: "شیرینی خشک", imageUrl: c2 },
  { id: 2, title: "شیرینی خشک", imageUrl: c2 },
];
const product_list = [
  {
    id: 1,
    name: "شیرینی زبان",
    imageUrl: c3,
  },
  {
    id: 2,
    name: "گاتا",
    imageUrl: c3,
  },
  {
    id: 3,
    name: "شیرینی گل محمدی",
    imageUrl: c3,
  },
  // {
  //   id: 4,
  //   name: "شیرینی مربایی",
  //   imageUrl: c3,
  // },
  // {
  //   id: 5,
  //   name: "شیرینی روسی",
  //   imageUrl: c3,
  // },
  // {
  //   id: 6,
  //   name: "لوتکا",
  //   imageUrl: c3,
  // },
  // {
  //   id: 7,
  //   name: "لوتکا",
  //   imageUrl: c3,
  // },
  // {
  //   id: 8,
  //   name: "لوتکا",
  //   imageUrl: c3,
  // },
  // {
  //   id: 9,
  //   name: "لوتکا",
  //   imageUrl: c3,
  // },
];

function Home() {
  return (
    <div className="container">
      <Header />
      <Category_list category_list={category_list} />
      <Product_list product_list={product_list} />

      <About_us />

      <Footer />
    </div>
  );
}

export default Home;
