import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import "./Product_details_page.css";

import Navbar from "../../component/Header/Navbar/Navbar";
import Product_details_card from "../../component/Product_details_card/Product_details_card";
import Footer from "../../component/Footer/Footer";

import { getProductById } from "../../services/product_service";

function Product_details_page() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProductById(productId)
      .then((data) => {
        setProduct(data);
      })
      .catch((error) => {
        console.log("Error fetching product:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [productId]);

  return (
    <section id="product_details_main_container">
      <Navbar />

      {loading ? (
        <p>در حال دریافت اطلاعات محصول...</p>
      ) : product ? (
        <Product_details_card product={product} />
      ) : (
        <p>محصول موردنظر پیدا نشد!</p>
      )}

      {/* <Footer /> */}
    </section>
  );
}

export default Product_details_page;
