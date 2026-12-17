import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getSearchProduct } from "../../services/product_service";

import "./search.css";

import Navbar from "../../component/Header/Navbar/Navbar";
import Product_card from "../../component/Product_section/Product_card/Product_card";
import Footer from "../../component/Footer/Footer";

function Search() {
  const [search_params] = useSearchParams();
  const query = search_params.get("q");

  const [product_search_list, set_product_search_list] = useState([]);
  const [is_loading_search_products, set_is_loading_search_products] =
    useState(true);

  // To display the number of products found
  const [total_items, set_total_items] = useState(0);

  useEffect(() => {
    async function loed_search_products(query) {
      try {
        const data = await getSearchProduct(query);
        set_product_search_list(data.items);

        set_total_items(data.totalItems);
      } catch (error) {
        console.error("خطا در دیافت محصولات ", error);
      } finally {
        set_is_loading_search_products(false);
      }
    }
    loed_search_products(query);
  }, [query]);

  return (
    <section id="search_page">
      <Navbar varient="standalone" />

      <div id="search_result">
        <div className="search_result_title">
          <h1>نتیجه جستجو برای:</h1>
          <h1>{query}</h1>
          <p className="search-result-count">{total_items} محصول پیدا شد</p>
        </div>

        {is_loading_search_products ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>در حال دریافت محصولات...</p>
          </div>
        ) : product_search_list.length > 0 ? (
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
        ) : (
          <div className="search-result-content">
            <p className="empty-massege">
              هیچ محصولی مطابق جستجوی شما یافت نشد!
            </p>
          </div>
        )}
      </div>

      <Footer />
    </section>
  );
}

export default Search;
