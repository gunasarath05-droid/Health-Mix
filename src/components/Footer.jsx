import React, { useEffect } from 'react'
import { FaFacebookF, FaInstagram, FaLocationDot, FaYoutube } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <>
      <div className='footerBg'>
        <div className='max-w-7xl mx-auto pt-8 px-4 '>
          <div className='text-white text-sm'>
            <div className='flex flex-col sm:flex-col md:flex-row justify-between gap-12'>

              {/* Column 1 */}
              <div className='space-y-4' data-aos="fade-up">
                <h1 className='myGreen font-bold text-xl'>HealthMix Powder</h1>
                <p>
                  Natural nutrition for a healthier you. <br />
                  Premium health mix powder made <br />
                  from 100% natural ingredients to <br />
                  support your family's wellness journey.
                </p>

                <div className='space-y-3 py-2'>
                  {/* Phone */}
                  <div className="flex items-center gap-2">
                    <div className=" myGreen text-lg">
                      <FaPhoneAlt />
                    </div>
                    <p className="text-white text-sm">6369946795</p>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-2">
                    <div className=" myGreen text-lg">
                      <MdOutlineMail />
                    </div>
                    <p className="text-white text-sm">support@healthmixpowder.com</p>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2">
                    <div className=" myGreen text-lg">
                      <FaLocationDot />
                    </div>
                    <p className='text-white text-sm'>Egmore, Chennai</p>
                  </div>
                </div>
              </div>

              {/* Column 2 */}
              <div className='space-y-4' data-aos="fade-up" data-aos-delay="200">
                <h1 className='font-semibold text-lg'>Quick Links</h1>
                <ul className='space-y-1'>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>About Us</li>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>Our Products</li>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>Health Benefits</li>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>Customer Reviews</li>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>Contact Us</li>
                </ul>
              </div>

              {/* Column 3 */}
              <div className='space-y-4' data-aos="fade-up" data-aos-delay="300">
                <h1 className='font-semibold text-lg'>Support</h1>
                <ul className='space-y-1'>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>FAQ</li>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>Shopping Info</li>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>Returns & Refunds</li>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>Privacy & Policy</li>
                  <li className='hover:ml-1 duration-300 cursor-pointer'>Terms & Conditions</li>
                </ul>
              </div>

              {/* Column 4 */}
              <div className='space-y-4' data-aos="fade-up" data-aos-delay="400">
                <h1 className='myGreen font-bold text-lg'>Stay Updated</h1>
                <p>
                  Subscribe to our newsletter for health tips, <br />
                  special offers, and product updates.
                </p>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                  <input
                    type="email"
                    placeholder='Enter Email'
                    className='px-3 py-2 w-full bg-gray-300 text-gray-800 focus:outline-green-700 rounded-xl'
                  />
                  <p className='myGreenBg py-2 px-1 rounded-xl text-center cursor-pointer hover:scale-105 duration-300'>
                    Subscribe
                  </p>
                </div>

                {/* Social icons */}
                <div className='flex space-x-3 items-center text-white pt-6'>
                  <p className='p-2 bg-gray-600 rounded-full hover:scale-110 duration-300 cursor-pointer'>
                    <FaFacebookF />
                  </p>
                  <p className='p-2 bg-gray-600 rounded-full hover:scale-110 duration-300 cursor-pointer'>
                    <FaInstagram />
                  </p>
                  <p className='p-2 bg-gray-600 rounded-full hover:scale-110 duration-300 cursor-pointer'>
                    <FaYoutube />
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Divider */}
          <div className='border-b pt-8 text-gray-500'></div>

          {/* Bottom section */}
          <div className='py-4 md:flex md:justify-between text-center md:text-left'>
            <p className='text-sm text-gray-400'>© 2024 HealthMix Powder. All rights reserved.</p>

            <div className='flex gap-4 text-sm text-gray-400 justify-center md:justify-start mt-2 md:mt-0'>
              <p className='hover:text-white duration-300 cursor-pointer'>Privacy Policy</p>
              <p className='hover:text-white duration-300 cursor-pointer'>Terms of Service</p>
              <p className='hover:text-white duration-300 cursor-pointer'>Cookie Policy</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer
