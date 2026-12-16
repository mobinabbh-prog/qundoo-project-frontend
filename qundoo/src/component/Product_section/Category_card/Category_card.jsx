import "./Category_card.css";

function Category_card({ category, on_select_category }) {
  console.log(category.imageUrl);
  return (
    <section
      className="category-section"
      onClick={() => on_select_category(category.id)}
    >
      <div id="category-main-container">
        <div className="category-img">
          <img src={category.imageUrl} alt={category.title} />
        </div>
        <div className="category-name">
          <h2>{category.title}</h2>
        </div>
      </div>
    </section>
  );
}
export default Category_card;
