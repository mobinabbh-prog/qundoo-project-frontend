import { useRef, useState, useEffect } from "react";
import "./Category_list.css";
import Category_card from "../Category_card/Category_card";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

function Category_list({ category_list, on_select_category }) {
  const category_list_ref = useRef(null);

  const [show_right_button, set_show_right_button] = useState(false);
  const [show_left_button, set_show_left_button] = useState(false);

  useEffect(() => {
    check_scroll_button();
  }, [category_list]);

  //  function to control show the button
  // {when is at start donesent show right button
  // and when is at teh end of list dosent show left button}
  function check_scroll_button() {
    const category_container = category_list_ref.current;

    if (!category_container) return;
    //check the list can scroll
    const is_scrollable =
      category_container.scrollWidth > category_container.clientWidth;

    const is_at_start = Math.abs(category_container.scrollLeft) < 2;

    const is_at_end =
      Math.abs(category_container.scrollLeft) +
        category_container.clientWidth >=
      category_container.scrollWidth - 2;

    set_show_right_button(is_scrollable && !is_at_start);
    set_show_left_button(is_scrollable && !is_at_end);
  }

  // function for right_scroll by button
  function scroll_rigth() {
    if (!category_list_ref.current) return;
    category_list_ref.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  }

  // function for left_scroll by button
  function scroll_left() {
    if (!category_list_ref.current) return;
    category_list_ref.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  }

  return (
    <section id="category_list_section">
      <h2 className="home-section-title">دسته‌بندی محصولات</h2>
      <div className="category_list_wrapper">
        {show_right_button && (
          <button className="right_scroll_button" onClick={scroll_rigth}>
            <FiChevronRight className="flash_icon" />
          </button>
        )}
        <div
          id="category_list_container"
          ref={category_list_ref}
          onScroll={check_scroll_button}
        >
          {category_list.length > 0 ? (
            category_list.map((category) => {
              return (
                <Category_card
                  key={category.id}
                  category={category}
                  on_select_category={on_select_category}
                />
              );
            })
          ) : (
            <p className="empty-massege">هیچ دسته بندی یافت نشد!</p>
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

export default Category_list;
