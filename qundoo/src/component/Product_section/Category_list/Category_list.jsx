import "./Category_list.css";
import Category_card from "../Category_card/Category_card";

function Category_list({ category_list }) {
  return (
    <section id="category_list_section">
      <div id="category_list_container">
        {category_list.map((category) => {
          return <Category_card key={category.id} category={category} />;
        })}
      </div>
    </section>
  );
}

export default Category_list;
