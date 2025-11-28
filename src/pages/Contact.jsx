"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

import { FaFacebookF, FaInstagram, FaLocationDot, FaYoutube } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";

// Validation Schema
const schema = Yup.object().shape({
  firstName: Yup.string().required("First name is required").min(2),
  lastName: Yup.string().required("Last name is required").min(1),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9+ ]+$/, "Only numbers and + allowed")
    .required("Phone number required"),
  subject: Yup.string().required("Subject is required"),
  message: Yup.string().required("Message is required").max(500),
});

export default function Contact() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
    alert("Message submitted successfully!");
    reset();
  };

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center space-y-4" data-aos="fade-up">
          <h1 className="text-2xl font-semibold">
            Get In <span className="myGreen">Touch</span>
          </h1>
          <p className="text-gray-600">
            Have questions about our products or need personalized nutrition advice?
            <br />
            We’d love to hear from you and help you on your wellness journey.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8">

          {/* Form Card */}
          <div
            className="border border-gray-300 p-6 rounded-xl bg-white space-y-4 shadow-sm"
            data-aos="fade-right"
          >
            <h1 className="text-xl font-semibold">Send Us a Message</h1>
            <p className="text-sm text-gray-600">
              Fill out the form below and we’ll respond within 24 hours.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label>First Name</label>
                  <input
                    {...register("firstName")}
                    type="text"
                    placeholder="John"
                    className="w-full rounded-xl bg-gray-100 px-4 py-2  focus:outline-1 focus:outline-green-700"
                  />
                  <p className="text-red-600 text-sm">{errors.firstName?.message}</p>
                </div>

                <div>
                  <label>Last Name</label>
                  <input
                    {...register("lastName")}
                    type="text"
                    placeholder="Doe"
                    className="w-full rounded-xl bg-gray-100 px-4 py-2 focus:outline-1 focus:outline-green-700"
                  />
                  <p className="text-red-600 text-sm">{errors.lastName?.message}</p>
                </div>
              </div>

              {/* Email */}
              <div>
                <label>Email</label>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="john@example.com"
                  className="w-full rounded-xl bg-gray-100 px-4 py-2 focus:outline-1 focus:outline-green-700"
                />
                <p className="text-red-600 text-sm">{errors.email?.message}</p>
              </div>

              {/* Phone */}
              <div>
                <label>Phone Number</label>
                <input
                  {...register("phone")}
                  type="text"
                  placeholder="+123456789"
                  className="w-full rounded-xl bg-gray-100 px-4 py-2 focus:outline-1 focus:outline-green-700"
                />
                <p className="text-red-600 text-sm">{errors.phone?.message}</p>
              </div>

              {/* Subject */}
              <div>
                <label>Subject</label>
                <input
                  {...register("subject")}
                  type="text"
                  placeholder="Product Inquiry"
                  className="w-full rounded-xl bg-gray-100 px-4 py-2 focus:outline-1 focus:outline-green-700"
                />
                <p className="text-red-600 text-sm">{errors.subject?.message}</p>
              </div>

              {/* Message */}
              <div>
                <label className="flex justify-between">
                  Message <span className="text-sm text-gray-500">0–500</span>
                </label>
                <textarea
                  {...register("message")}
                  rows={4}
                  placeholder="Tell us how we can help you..."
                  className="w-full rounded-xl bg-gray-100 px-4 py-2 focus:outline-1 focus:outline-green-700"
                />
                <p className="text-red-600 text-sm">{errors.message?.message}</p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full myGreenBg text-white py-3 rounded-xl font-semibold hover:opacity-90"
              >
                Send Message
              </button>

            </form>
          </div>

          {/* Contact Info */}
          <div
            className="border border-gray-300 p-6 rounded-xl bg-white space-y-4 shadow-sm"
            data-aos="fade-left"
          >

            <div>
              <h1 className="text-xl font-semibold mb-4">Contact Information</h1>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="p-2 lightBg myGreen rounded-full text-xl">
                  <FaLocationDot />
                </div>
                <div>
                  <h2 className="font-bold">Address</h2>
                  <p className="text-sm text-gray-600">
                    Egmore, <br />
                    Chennai 600024
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="p-2 lightBg myGreen rounded-full text-xl">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h2 className="font-bold">Phone</h2>
                  <p className="text-sm text-gray-600">
                    6369946795 <br />
                    Mon–Fri, 9AM–6PM
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-2 lightBg myGreen rounded-full text-xl">
                  <MdOutlineMail />
                </div>
                <div>
                  <h2 className="font-bold">Email</h2>
                  <p className="text-sm text-gray-600">
                    support@healthmixpowder.com <br />
                    hello@healthmixpowder.com
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h1 className="text-xl font-semibold">Follow Us</h1>
              <div className='flex space-x-4 items-center text-white pt-4 '>
                <p className='p-2 lightBg myGreen rounded-full text-lg'> <FaFacebookF />  </p>
                <p className='p-2 lightBg myGreen rounded-full text-lg'><FaInstagram /> </p>
                <p className='p-2 lightBg myGreen rounded-full text-lg'><FaYoutube /></p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center py-20 px-8 lightBg rounded-4xl">
              <p className="myGreen text-2xl mb-2">
                <FaLocationDot />
              </p>

              <h1 className="myGreen font-semibold text-lg mb-1">
                Interactive Map
              </h1>

              <p className="myGreen text-sm">
                Visit our store location
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
