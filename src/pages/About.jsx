import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import image from "../assets/Rectangle 7.png";
import image1 from "../assets/Rectangle 8.png";
import image2 from "../assets/Rectangle 9.png";
import image3 from "../assets/Rectangle 10.png";

import { FaRegHeart } from "react-icons/fa6";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { TbLeaf } from "react-icons/tb";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out",
    });
  }, []);

  return (
    <section className="py-12 px-4 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* LEFT IMAGES */}
        <div className="grid grid-cols-2 gap-4">
          {[image, image2, image3, image1].map((img, index) => (
            <img
              key={index}
              src={img}
              alt="product"
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className={`rounded-xl shadow-md ${
                index === 1 ? "mt-6" : index === 2 ? "-mt-6" : ""
              }`}
            />
          ))}
        </div>

        {/* RIGHT CONTENT */}
        <div className="space-y-6">
          <h1
            className="text-3xl md:text-4xl font-bold leading-snug"
            data-aos="fade-up"
          >
            OUR STORY OF <span className="myGreen">NATURAL WELLNESS</span>
          </h1>

          <p
            className="text-gray-700 text-lg"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Born from a passion for natural health and wellness, Healthmix
            Powder combines traditional wisdom with modern nutrition science.
            Our blend of premium nuts, grains, and superfoods provides essential
            nutrients for your family.
          </p>

          <p
            className="text-gray-700 text-lg"
            data-aos="fade-up"
            data-aos-delay="250"
          >
            We believe true health comes from nature’s bounty. Every ingredient
            is handpicked from trusted farmers and processed minimally to keep
            maximum nutrition.
          </p>

          {/* FEATURES */}
          <div className="space-y-6 pt-4">

            {/* FEATURE ONE */}
            <div
              className="flex items-center gap-6"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <span className="text-3xl p-5 rounded-full lightBg myGreen flex items-center justify-center">
                <TbLeaf />
              </span>
              <div>
                <h2 className="text-xl font-bold">100% NATURAL</h2>
                <p className="text-gray-600 text-sm">
                  No artificial additives or preservatives.
                </p>
              </div>
            </div>

            {/* FEATURE TWO */}
            <div
              className="flex items-center gap-6"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <span className="text-3xl p-5 rounded-full lightBg myGreen flex items-center justify-center">
                <IoShieldCheckmarkOutline />
              </span>
              <div>
                <h2 className="text-xl font-bold">Trusted Quality</h2>
                <p className="text-gray-600 text-sm">
                  Rigorous testing and quality assurance.
                </p>
              </div>
            </div>

            {/* FEATURE THREE */}
            <div
              className="flex items-center gap-6"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <span className="text-3xl p-5 rounded-full lightBg myGreen flex items-center justify-center">
                <FaRegHeart />
              </span>
              <div>
                <h2 className="text-xl font-bold">Family Health Formula</h2>
                <p className="text-gray-600 text-sm">
                  Perfect for all ages and lifestyles.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
