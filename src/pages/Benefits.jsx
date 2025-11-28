import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import { FaRegHeart } from "react-icons/fa6";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { BsLightningCharge } from "react-icons/bs";
import { TbMoodKid } from "react-icons/tb";

const Benefits = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out",
    });
  }, []);

  return (
    <section className="py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center space-y-2">
          <h1
            data-aos="fade-up"
            className="text-2xl md:text-3xl font-bold"
          >
            Why Choose <span className="myGreen">Health Mix Powder</span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-gray-600 text-lg"
          >
            Discover our range of carefully crafted health mixes, each designed<br />
            to support specific nutritional needs and your wellness journey.
          </p>
        </div>

        {/* FEATURE CARDS */}
        <div
          className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12"
        >
          {/* Card 1 */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-center space-y-3"
          >
            <p className="p-5 mx-auto w-fit lightBg myGreen rounded-full text-3xl font-bold">
              <IoShieldCheckmarkOutline />
            </p>
            <h1 className="text-xl font-bold">Boosts Immunity</h1>
            <p className="text-gray-600 text-sm">
              No artificial additives or preservatives.
              <br />Naturally supports immune health.
            </p>
          </div>

          {/* Card 2 */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-center space-y-3"
          >
            <p className="p-5 mx-auto w-fit lightBg myGreen rounded-full text-3xl font-bold">
              <FaRegHeart />
            </p>
            <h1 className="text-xl font-bold">Improves Digestion</h1>
            <p className="text-gray-600 text-sm">
              Helps maintain healthy digestion.
              <br />Rich in fiber and natural nutrients.
            </p>
          </div>

          {/* Card 3 */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="text-center space-y-3"
          >
            <p className="p-5 mx-auto w-fit lightBg myGreen rounded-full text-3xl font-bold">
              <BsLightningCharge />
            </p>
            <h1 className="text-xl font-bold">Increases Energy</h1>
            <p className="text-gray-600 text-sm">
              A natural source of energy.
              <br />Boosts stamina and vitality.
            </p>
          </div>

          {/* Card 4 */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="text-center space-y-3"
          >
            <p className="p-5 mx-auto w-fit lightBg myGreen rounded-full text-3xl font-bold">
              <TbMoodKid />
            </p>
            <h1 className="text-xl font-bold">Kid's Nutrition</h1>
            <p className="text-gray-600 text-sm">
              Rich in vitamins and minerals.
              <br />Perfect for growing children.
            </p>
          </div>
        </div>

        {/* HIGHLIGHT SECTION */}
        <div
          data-aos="fade-up"
          className="py-10 px-6 md:px-20 lightBg rounded-3xl shadow-lg text-center space-y-4"
        >
          <h1 className="text-3xl font-bold">
            Scientifically Formulated for Optimal Health
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-gray-700 text-lg"
          >
            Our health mix powder is developed by nutritionists and backed by research.
            Every serving provides essential vitamins, minerals, healthy fats, and
            protein — all with zero artificial additives.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 py-8 gap-6">

            <div data-aos="fade-up" data-aos-delay="200" className="space-y-1">
              <h1 className="text-6xl font-bold myGreen">15+</h1>
              <p className="text-gray-600 text-sm">Natural Ingredients</p>
            </div>

            <div data-aos="fade-up" data-aos-delay="300" className="space-y-1">
              <h1 className="text-6xl font-bold myGreen">100%</h1>
              <p className="text-gray-600 text-sm">Preservative Free</p>
            </div>

            <div data-aos="fade-up" data-aos-delay="400" className="space-y-1">
              <h1 className="text-6xl font-bold myGreen">50k</h1>
              <p className="text-gray-600 text-sm">Happy Customers</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Benefits;
