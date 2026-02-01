import React from "react";
import { Link } from "react-router-dom";
import { MdShoppingCart } from "react-icons/md";
import { useSelector } from "react-redux";

const Header = () => {
  const { cartItems } = useSelector((state) => state.cart);
  return (
    <>
      <nav>
        <h2>LoGo...</h2>
        <div className="cart-links">
          <Link className="cart-links-style" to={"/"}>
            Home
          </Link>
          <Link className="cart-links-style" to={"/cart"}>
            <MdShoppingCart className="color-cart" />
            <p className="color-cart">{cartItems.length}</p>
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Header;
