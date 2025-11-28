"use client";

import React, { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const Testimonials = () => {

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const Feedback = [
    {
      id: 1,
      message:
        "HealthMix Powder has been a game-changer for our family's morning routine. My kids love the taste, and I love knowing they're getting essential nutrients. It's convenient, healthy, and delicious!",
      img: "src/assets/feedback/Ellipse 20.png",
      name: "Sarah",
      work: "Working Mother",
    },
    {
      id: 2,
      message:
        "I've tried many health supplements, but HealthMix Powder stands out. The natural ingredients give me sustained energy for my workouts, and the digestive benefits are noticeable. Highly recommended!",
      img: "src/assets/feedback/Ellipse 18.png",
      name: "Alex",
      work: "Fitness Enthuasit",
    },
    {
      id: 3,
      message:
        "At 68, I'm always looking for ways to maintain my health naturally. HealthMix Powder has improved my energy levels and digestion significantly. The quality and taste are excellent!",
      img: "src/assets/feedback/Ellipse 20.png",
      name: "Tara",
      work: "Retired Teacher",
    },
    {
      id: 4,
      message:
        "With my hectic schedule, HealthMix Powder is perfect for quick, nutritious meals. It mixes well, tastes great, and keeps me full and energized throughout my busy days. Worth every penny!",
      img: "src/assets/feedback/Ellipse 20.png",
      name: "Anu",
      work: "Busy Professional",
    },
  ];

  return (
    <>
      <section className="py-8 bg-amber-100">
        <div className="max-w-7xl mx-auto">

          {/* Title */}
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold" data-aos="fade-down">
              What Our <span className="myGreen">Customers Say</span>
            </h1>
            <p className="text-gray-600" data-aos="fade-up">
              Join thousands of satisfied customers who have transformed their health and wellness <br />
              journey with HealthMix Powder.
            </p>
          </div>

          {/* Feedback Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-4 py-10">
            {Feedback.map((feed, index) => (
              <div
                key={feed.id}
                className="bg-white p-4 rounded-2xl border border-gray-100 shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300 space-y-4"
                data-aos="zoom-in"
                data-aos-delay={index * 150} // stagger animation
              >
                <p className="flex space-x-1 text-lg text-yellow-500">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </p>

                <p className="text-justify">" {feed.message} "</p>

                <div className="flex space-x-2">
                  <img src={feed.img} alt={feed.name} />
                  <div>
                    <h1 className="font-semibold">{feed.name}</h1>
                    <p className="text-sm text-gray-600">{feed.work}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div
            className="w-[70%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 justify-center text-center"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div>
              <h1 className="myGreen text-4xl font-bold">4.9/5</h1>
              <p className="text-gray-600">Average Rating</p>
            </div>

            <div>
              <h1 className="myGreen text-4xl font-bold">10,000+</h1>
              <p className="text-gray-600">Happy Customers</p>
            </div>

            <div>
              <h1 className="myGreen text-4xl font-bold">98%</h1>
              <p className="text-gray-600">Would Recommend</p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Testimonials;
