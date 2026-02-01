import React from "react";
import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpg";
import { useDispatch } from "react-redux";
import { addToCart, calculatePrice } from "../redux/cartReducer";
import toast from "react-hot-toast";

const Home = () => {
  const dispatch = useDispatch();
  const products = [
    {
      pic: img1,
      name: "MacBook",
      price: 1000,
      id: "jhsdkhguehejbfdvfdfkjdc",
    },
    {
      pic: img2,
      name: "Nike",
      price: 300,
      id: "kjsdlkjlkdsnjkfdnjkserf",
    },
  ];
  const HandlerData = (options) => {
    dispatch(addToCart(options));
    dispatch(calculatePrice());
    toast.success("Added To Cart");
    console.log(options);
  };
  return (
    <>
      <div className="home-container">
        {products &&
          products.map((i, index) => (
            <ProductCard
              key={i.id}
              name={i.name}
              price={i.price}
              id={i.id}
              imgSrc={i.pic}
              Handler={HandlerData}
            />
          ))}
      </div>
    </>
  );
};

const ProductCard = ({ key, name, id, price, imgSrc, Handler }) => (
  <div className="home-main-container" key={key}>
    <img
      src={imgSrc}
      alt="product"
      style={{ height: "250px", width: "250px" }}
    />
    <h2>{name}</h2>
    <h3>${price}</h3>
    <button onClick={() => Handler({ name, price, imgSrc, id, quantity: 1 })}>
      Add to Cart
    </button>
  </div>
);

export default Home;
