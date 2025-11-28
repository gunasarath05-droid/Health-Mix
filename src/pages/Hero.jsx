import React, { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";

import hero from "../assets/unnamed 8.png";
import About from './About';
import Benefits from './Benefits';
import Product from './Product';
import Testimonials from './Testimonials';
import Offer from './Offer';
import Contact from './Contact';

const Hero = () => {

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out",
    });
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="w-full min-h-screen lightBg flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 items-center gap-10">

            {/* LEFT CONTENT */}
            <div>
              <h1
                data-aos="fade-up"
                className="text-4xl md:text-5xl font-bold leading-snug"
              >
                Natural Nutrition <br />
                for a <span className="myGreen">Healthier You</span>
              </h1>

              <p
                data-aos="fade-up"
                data-aos-delay="150"
                className="text-gray-600 py-4 text-lg leading-relaxed"
              >
                Premium health mix powder made from 100% natural ingredients. <br />
                Boost your immunity, improve digestion, and energize your day <br />
                with our handpicked blend of nuts, grains, and superfoods.
              </p>

              {/* CTA BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  data-aos="fade-up"
                  data-aos-delay="250"
                  className="px-6 py-3 border border-green-700 myGreenBg 
                             text-white font-semibold text-lg rounded-full 
                             hover:bg-green-800 transition"
                >
                  Shop All Products
                </button>

                <button
                  data-aos="fade-up"
                  data-aos-delay="350"
                  className="px-6 py-3 border border-green-700 font-semibold text-lg 
                             myGreen rounded-full hover:bg-green-100 transition"
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div
              className="flex justify-center"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <img
                src={hero}
                alt="Home-Product"
                className="w-full max-w-md md:max-w-lg object-contain"
              />
            </div>

          </div>
        </div>
      </section>

      {/* OTHER SECTIONS */}
      <About />
      <Benefits />
      <Product />
      <Testimonials />
      <Offer />
      <Contact />
    </>
  );
};

export default Hero;
