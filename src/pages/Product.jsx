import React, { useEffect, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import product from "../assets/product (1).png";
import product1 from "../assets/product (2).png";
import product2 from "../assets/product (3).png";
import product3 from "../assets/product (4).png";
import product4 from "../assets/product (5).png";
import product5 from "../assets/product (6).png";
import product6 from "../assets/product (7).png";
import product7 from "../assets/product (8).png";
import product8 from "../assets/product (9).png";

import { FaRegHeart } from "react-icons/fa6";
import { BsCart2 } from 'react-icons/bs';
import { CartContext } from "../context/CartContext";

const Product = () => {
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out",
    });
  }, []);

  const products = [
    { id: 1, name: "Premium Health Mix", description: "NO artificial additives or preservatives", price: 299, img: product },
    { id: 2, name: "Orange Health Mix", description: "NO artificial additives or preservatives", price: 299, img: product1 },
    { id: 3, name: "Dry Fruits Health Mix", description: "NO artificial additives or preservatives", price: 399, img: product2 },
    { id: 4, name: "Almond Health Mix", description: "NO artificial additives or preservatives", price: 159, img: product3 },
    { id: 5, name: "Mixed Millets", description: "NO artificial additives or preservatives", price: 199, img: product4 },
    { id: 6, name: "Healthy Coffee", description: "NO artificial additives or preservatives", price: 599, img: product5 },
    { id: 7, name: "Sunflower Health Mix", description: "NO artificial additives or preservatives", price: 1099, img: product6 },
    { id: 8, name: "Cumin Health Mix", description: "NO artificial additives or preservatives", price: 1299, img: product7 },
    { id: 9, name: "Raisins Health Mix", description: "NO artificial additives or preservatives", price: 1399, img: product8 },
  ];

  return (
    <section className="py-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center space-y-2" data-aos="fade-up">
          <h1 className="text-3xl md:text-4xl font-bold">
            OUR <span className="myGreen">Premium Products</span>
          </h1>
          <p className="text-gray-600">
            Discover our range of carefully crafted health mixes designed to support your wellness journey.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-16 py-12">
          {products.map((item, index) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="relative p-8 border border-green-400 rounded-3xl text-center 
                        bg-white hover:scale-105  shadow-[6px_8px_0_rgba(0,0,0,0.16),0_18px_40px_rgba(0,0,0,0.10)] 
                         transition-all duration-300 group cursor-pointer space-y-2"
            >
              {/* Hover Icons */}
              <p
                className="absolute top-4 right-16 hidden group-hover:block p-2 lightBg 
                  myGreen cursor-pointer rounded-full text-2xl 
                  transition-all duration-300 animate-fadeIn"
                onClick={() => addToCart(item)}
              >
                <BsCart2 />
              </p>

              <p
                className="absolute top-4 right-4 hidden group-hover:block p-2 lightBg 
                  myGreen cursor-pointer rounded-full text-2xl 
                  transition-all duration-300 hover:scale-110 animate-fadeIn"
              >
                <FaRegHeart />
              </p>

              <img src={item.img} alt={item.name} className="w-auto h-40 mx-auto" />

              <h1 className="text-lg md:text-xl font-bold">{item.name}</h1>

              <p className="text-sm text-gray-600 px-4">{item.description}</p>

              <p className="text-xl font-semibold myGreen">₹{item.price}</p>

              <button
                className="px-10 py-2 myGreenBg text-white font-semibold text-lg rounded-full"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Product;
