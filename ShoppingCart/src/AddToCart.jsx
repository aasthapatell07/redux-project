import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const AddToCart = () => {
const cartselector = useSelector((state) => state.cart.items);
//fetch data from store using useSelector hook
console.log(cartselector.length);
  return (
    <div className="cart">
      <Link to="/cart">
      🛒
      <span className="cart-count">{cartselector.length?cartselector.length:0}</span>
      </Link>
    </div>
  );
};

export default AddToCart;

