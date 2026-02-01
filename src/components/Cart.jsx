import React from "react";
import { MdDelete } from "react-icons/md";
import img1 from "../assets/img1.jpeg";
import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  decrement,
  deleteItem,
  calculatePrice,
} from "../redux/cartReducer";

const Cart = () => {
  const { cartItems, subTotal, shipping, tax, total } = useSelector(
    (state) => state.cart,
  );
  const dispatch = useDispatch();

  const decrementNum = (id) => {
    dispatch(decrement(id));
    dispatch(calculatePrice());
  };
  const incrementNum = (id) => {
    dispatch(addToCart({ id }));
    dispatch(calculatePrice());
  };

  const deleteHandler = (id) => {
    dispatch(deleteItem(id));
    dispatch(calculatePrice());
  };
  return (
    <>
      <div className="cart-container">
        <main>
          {cartItems.length > 0 ? (
            cartItems.map((i) => (
              <CartItems
                pic={i.imgSrc}
                name={i.name}
                price={i.price}
                quantity={i.quantity}
                id={i.id}
                decrement={decrementNum}
                increment={incrementNum}
                deleteHandler={deleteHandler}
              />
            ))
          ) : (
            <h1>no items yet</h1>
          )}
        </main>
        <aside className="aside-container">
          <h2>Subtotal: ${subTotal}</h2>
          <h2>Shipping: ${shipping}</h2>
          <h2>Tax: ${tax}</h2>
          <h2>Total: ${total}</h2>
        </aside>
      </div>
    </>
  );
};

const CartItems = ({
  pic,
  name,
  price,
  quantity,
  id,
  decrement,
  increment,
  deleteHandler,
}) => (
  <div className="Cart-item-container">
    <img src={pic} alt="pic" style={{ width: "200px", height: "200px" }} />
    <article>
      <h3>{name}</h3>
      <h3>${price}</h3>
    </article>
    <button onClick={() => decrement(id)}>-</button>
    <p>{quantity}</p>
    <button onClick={() => increment(id)}>+</button>
    <MdDelete onClick={() => deleteHandler(id)} />
  </div>
);

export default Cart;
