import React from 'react'
import { Routes, Route } from "react-router-dom";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Product from "./pages/Product";
import Benefits from "./pages/Benefits";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import ScrollManager from './components/ScrollManager';
import { CartProvider } from "./context/CartContext";
import Cart from "./pages/Cart";

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  return (
    <>
      <CartProvider>
        <ScrollManager />
        <Navbar />

        <div className='pt-16'>
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Product />} />
            <Route path="/benefits" element={<Benefits />} />
            <Route path="/feedback" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />

            {/* Cart Page Route */}
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>

        <Footer />
      </CartProvider>
    </>
  )
}

export default App;
