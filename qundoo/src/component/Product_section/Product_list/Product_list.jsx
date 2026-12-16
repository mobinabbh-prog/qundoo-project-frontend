import { useRef, useState, useEffect } from "react";
import "./Product_list.css";
import Product_card from "../Product_card/Product_card";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

function Product_list({ product_list }) {
  const product_list_ref = useRef(null);

  const [show_right_button, set_show_right_button] = useState(false);
  const [show_left_button, set_show_left_button] = useState(false);

  // function to control showing the buttons
  function check_scroll_button() {
    const product_container = product_list_ref.current;

    if (!product_container) return;

    // check if the list can scroll
    const is_scrollable =
      product_container.scrollWidth > product_container.clientWidth;

    const is_at_start = Math.abs(product_container.scrollLeft) < 2;

    const is_at_end =
      Math.abs(product_container.scrollLeft) + product_container.clientWidth >=
      product_container.scrollWidth - 2;

    set_show_right_button(is_scrollable && !is_at_start);
    set_show_left_button(is_scrollable && !is_at_end);
  }

  // function for right scroll by button
  function scroll_right() {
    if (!product_list_ref.current) return;

    product_list_ref.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  }

  // function for left scroll by button
  function scroll_left() {
    if (!product_list_ref.current) return;

    product_list_ref.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  }

  // check buttons when component renders or product list changes
  useEffect(() => {
    check_scroll_button();
  }, [product_list]);

  return (
    <section id="product_list_section">
      <div className="product_list_wrapper">
        {show_right_button && (
          <button className="right_scroll_button" onClick={scroll_right}>
            <FiChevronRight className="flash_icon" />
          </button>
        )}

        <div
          id="product_list_container"
          ref={product_list_ref}
          onScroll={check_scroll_button}
        >
          {product_list.length > 0 && product_list != null ? (
            product_list.map((product) => {
              return <Product_card key={product.id} product={product} />;
            })
          ) : (
            <p className="empty-massege">
              <span>هنوز محصولی برای این دسته‌بندی ثبت نشده.</span>
            </p>
          )}
        </div>

        {show_left_button && (
          <button className="left_scroll_button" onClick={scroll_left}>
            <FiChevronLeft className="flash_icon" />
          </button>
        )}
      </div>
    </section>
  );
}

export default Product_list;
