import "./Product_card.css";
import { Link } from "react-router-dom";

function Product_card({ product, show_category = false, variant = "home" }) {
  return (
    <Link
      to={`/products/${product.id}`}
      state={{ product: product }}
      className={`product-card product-card--${variant}`}
    >
      <section
        className={`product-card
    product-card--${variant}`}
      >
        <div className="product-card-container">
          <div className="product-img-container">
            <img src={product.imageUrl} alt={product.name} />
          </div>
          <div
            className={`product-information-container
          product-information-container--${variant}`}
          >
            <div className="product-name-container">
              <h2 id="product-name">{product.name}</h2>
              {/* show category with condition
           if in main page doesn't show
            else show it */}
            </div>
            {show_category && (
              <div className="product-category-container">
                <h1 id="product-category">{product.categoryTitles}</h1>
              </div>
            )}
          </div>
        </div>
      </section>
    </Link>
  );
}

export default Product_card;
