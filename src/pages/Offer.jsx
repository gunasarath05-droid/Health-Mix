"use client";

import React, { useEffect } from "react";
import { FaCircle } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";

const Offer = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <>
      <section className="myGreenBg">
        <div className="max-w-7xl mx-auto h-screen py-8 md:py-20 text-white">

          {/* Heading */}
          <div className="text-5xl text-center space-y-8">
            <h1
              className="font-bold"
              data-aos="fade-down"
            >
              Start Your Health Journey
            </h1>

            <h1
              className="font-bold text-amber-200"
              data-aos="fade-up"
            >
              Today!
            </h1>

            {/* Description */}
            <div
              className="text-3xl space-y-2"
              data-aos="zoom-in-up"
            >
              <p>Join thousands of satisfied customers who have transformed their lives</p>
              <p>with our premium health mix powder. Natural nutrition, incredible</p>
              <p>results.</p>
            </div>
          </div>

          {/* Buttons + Offer */}
          <div
            className="flex-row md:flex justify-center items-center text-center gap-8 py-20"
            data-aos="fade-up"
          >
            <button className="px-8 py-2 font-semibold bg-white border border-green-600 myGreen rounded-2xl">
              Shop Now - Free Shipping
            </button>

            <p className="text-2xl">
              Special Offer <br /> 20% off your first order
            </p>
          </div>

          {/* Bullet Points */}
          <div className="w-[70%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 justify-center text-center">

            <div
              className="flex space-x-1 items-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <p className="text-yellow-500">
                <FaCircle />
              </p>
              <p>Free shipping over ₹150</p>
            </div>

            <div
              className="flex space-x-1 items-center"
              data-aos="fade-up"
              data-aos-delay="350"
            >
              <p className="text-yellow-500">
                <FaCircle />
              </p>
              <p>30-day money back guarantee</p>
            </div>

            <div
              className="flex space-x-1 items-center"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <p className="text-yellow-500">
                <FaCircle />
              </p>
              <p>100% natural ingredients</p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Offer;
