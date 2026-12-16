import { useState, useEffect } from "react";
import { getCategories } from "../../services/category_service";
import { getProductsByCategory } from "../../services/product_service";

import "./Home.css";

import Header from "../../component/Header/Header";
import Footer from "../../component/Footer/Footer";

import Category_list from "../../component/Product_section/Category_list/Category_list";
import Product_list from "../../component/Product_section/Product_list/Product_list";

import About_us from "../../component/About-us/About_us";

function Home() {
  const [category_list, set_category_list] = useState([]);
  const [is_loading_categories, set_is_loading_categories] = useState(true);
  const [select_category_id, set_select_category_id] = useState(null);

  const [filter_product_list, set_filter_product_list] = useState([]);
  const [is_loading_products, set_is_loading_products] = useState(false);
  //get categories from api
  useEffect(() => {
    async function load_categories(params) {
      try {
        const categories = await getCategories();

        set_category_list(categories);

        if (categories.length > 0) {
          set_select_category_id(categories[0].id);
        }
      } catch (error) {
        console.error("خطا در دریافت دسته‌بندی‌ها:", error);
      } finally {
        set_is_loading_categories(false);
      }
    }
    load_categories();
  }, []);

  useEffect(() => {
    //if select_id yet is null
    if (!select_category_id) {
      set_filter_product_list([]);
      return;
    }

    async function load_product() {
      try {
        set_is_loading_products(true);

        const data = await getProductsByCategory(select_category_id);
        set_filter_product_list(data.items);
      } catch (error) {
        console.error("خطا در دریافت محصولات:", error);
        set_filter_product_list([]);
      } finally {
        set_is_loading_products(false);
      }
    }
    load_product();
  }, [select_category_id]);

  return (
    <div className="container">
      <Header />
      {is_loading_categories ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>در حال دریافت دسته بندی...</p>
        </div>
      ) : (
        <Category_list
          category_list={category_list}
          on_select_category={set_select_category_id}
        />
      )}

      {category_list.length > 0 &&
        (is_loading_products ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>در حال دریافت محصولات...</p>
          </div>
        ) : (
          <Product_list product_list={filter_product_list} />
        ))}

      <About_us />

      <Footer />
    </div>
  );
}

export default Home;
