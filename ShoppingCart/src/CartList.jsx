import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { removeItem, clearAllItem } from "./redux/slice";
import { useNavigate } from "react-router-dom";
export default function CartList() {
    const cartselector = useSelector((state) => state.cart.items);
    console.log(cartselector);
    const [cartItems, setCartItems]=useState(cartselector)

    useEffect(() => {
        setCartItems(cartselector);
    }, [cartselector]);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const manageQuantity = (id, q) => {
        let quantity = parseInt(q)>1? parseInt(q):1;
        const cartTempItems = cartselector.map((item)=>{
            return item._id == id?
            {...item, quantity} : item 
        })
        setCartItems(cartTempItems);
        // console.log(id, q);
    }

    const handlePlaceOrder = () => {
        localStorage.clear();
        dispatch(clearAllItem());
        alert("Order placed successfully!");
        navigate("/");
    }

    return (
        <>
            <div className="cart-container">
                <div className="cart-header">
                    <h2>Your Cart Items</h2>
                    <span className="cart-count-text">{cartItems.length} items</span>
                </div>
                {cartItems.length > 0 ? (
                    cartItems.map((item) => (
                        <div key={item._id} className="cart-item">
                            <div className="item-info">
                                <img
                                    src={item.mappedImage}
                                    alt={item.title}
                                    className="cart-item-image"
                                />

                                <div className="item-details">
                                    <h4>{item.brand} {item.title}</h4>
                                    {/* <p>₹{item.price}</p> */}
                                </div>
                            </div>
                            <div className="item-actions">
                                <div style={{ display: "flex"}}>
                                    <input onChange={(e) => manageQuantity(item._id, e.target.value)} value={item.quantity? item.quantity:1} style={{margin:'15'}} type="number" placeholder="enter quantity" />
                                    <div>
                                        <span className="price">
                                            ₹{(item.quantity?item.price * item.quantity:item.price)}</span>
                                        <button onClick={() => dispatch(removeItem(item))} className="remove-button">Remove</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    ))
                ) : (
                    <p>Your cart is empty.</p>
                )}
                <div className="total-price">
                    Total :₹{cartItems.reduce((sum, item) => sum + (item.quantity ? item.price * item.quantity : item.price), 0)}
                </div>
                <button onClick={handlePlaceOrder} className="clear-cart-button">Place Order</button>
            </div>
        </>
    );
}