import { Plus, Check } from "lucide-react";
import { useCart } from "../context/CartContext";

import FoodImage from "./FoodImage";

function FoodCard({ food }) {
  const { addToCart, cartItems } = useCart();
  const quantity = cartItems.find((item) => item.id === food.id)?.quantity ?? 0;

  return (
    <article className="fh-food-card">
      <div className="fh-food-photo">
        <FoodImage food={food} />
        <span className="fh-food-category">{food.category}</span>
      </div>
      <div className="fh-food-body">
        <h3>{food.name}</h3>
        <p>{food.description}</p>
        <div className="fh-food-bottom">
          <div className="fh-price"><small>PKR</small> {food.price.toLocaleString("en-PK")}</div>
          <button type="button" onClick={() => addToCart(food)} aria-label={`Add ${food.name} to cart`} className="fh-add">
            {quantity > 0 ? <><Check size={16} /> {quantity} in bag <Plus size={16} /></> : <>Add <Plus size={18} /></>}
          </button>
        </div>
      </div>
    </article>
  );
}

export default FoodCard;
