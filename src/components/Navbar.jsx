import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from "../context/CartContext";
import { NavLink } from "react-router-dom";
import { CiSearch } from 'react-icons/ci';
import AOS from "aos";
import "aos/dist/aos.css";
import { BsCart2 } from 'react-icons/bs';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { cart } = useContext(CartContext);

  const activeClass = "myGreen font-semibold";
  const normalClass = "hover:text-green-600 transition";

  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      easing: "ease-out",
    });
  }, []);

  return (
    <nav className="fixed top-0 z-50 w-full bg-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <h1
          data-aos="fade-right"
          className="text-4xl font-bold estonia-regular myGreen"
        >
          Health Mix
        </h1>

        {/* Desktop Menu */}
        <div
          data-aos="fade-down"
          data-aos-delay="150"
          className="hidden md:flex space-x-8 text-gray-600 font-medium"
        >
          {["/", "/about", "/product", "/benefits", "/feedback", "/contact"].map((path, i) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => (isActive ? activeClass : normalClass)}
            >
              {["Home", "About", "Products", "Benefits", "Testimonials", "Contact"][i]}
            </NavLink>
          ))}
        </div>

        {/* Desktop Icons */}
        <div
          data-aos="fade-left"
          data-aos-delay="200"
          className="hidden md:flex gap-6 text-gray-600"
        >
          <span className="cursor-pointer text-2xl hover:myGreen">
            <CiSearch />
          </span>

          <NavLink to="/cart" className="relative cursor-pointer hover:myGreen">
            <BsCart2 className="text-2xl" />

            {cart.length > 0 && (
              <span className="absolute -top-2 -right-1 bg-red-600 text-white text-xs rounded-full px-1">
                {cart.length}
              </span>
            )}
          </NavLink>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          data-aos="fade-down"
          className="md:hidden bg-white shadow-lg p-4 space-y-4 text-gray-600 font-medium"
        >
          {["/", "/about", "/product", "/benefits", "/feedback", "/contact"].map((path, i) => (
            <NavLink
              key={path}
              to={path}
              className="block hover:text-green-600"
              onClick={() => setOpen(false)}   // closes menu
            >
              {["Home", "About", "Products", "Benefits", "Testimonials", "Contact"][i]}
            </NavLink>
          ))}

          {/* Icons */}
          <div className="pt-3 border-t flex gap-6">
            <span className="hover:text-green-600 cursor-pointer">
              <CiSearch />
            </span>

            <NavLink to="/cart" onClick={() => setOpen(false)}>
              <div className="relative cursor-pointer">
                <BsCart2 />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2">
                    {cart.length}
                  </span>
                )}
              </div>
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
