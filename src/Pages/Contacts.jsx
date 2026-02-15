import React from 'react'
import { useState } from 'react';
import { SiFuturelearn } from "react-icons/si";
import { GiStumpRegrowth } from "react-icons/gi";
import { CiRepeat } from "react-icons/ci";
import { MdAccessTime } from "react-icons/md";


function Contacts() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);

    alert("Message sent successfully!");

    // reset form
    setFormData({
      fullName: "",
      email: "",
      contact: "",
      message: "",
    });
  };

  return (
    <div className='mt-[10vh] '>
      <div className='pt-10 bg-gray-100 p-5 '>
        <h1 className='text-5xl text-center font-bold  '>Contact Us</h1>
        <div className=' flex flex-col md:flex-row gap-5 md:gap-10 pt-10 md:px-10'>
          <div className='flex-1 flex flex-col items-center gap-2.5 px-10 py-20 bg-white rounded-md shadow hover:bg-black hover:text-white'>
            <SiFuturelearn size={70} />
            <h1 className='text-2xl font-bold'>Learn</h1>
          </div>
          <div className='flex-1 flex flex-col items-center gap-2.5 px-10 py-20 bg-white rounded-md shadow hover:bg-black hover:text-white'>
            <GiStumpRegrowth size={70} />
            <h1 className='text-2xl font-bold'>Grow</h1>
          </div>
          <div className='flex-1 flex flex-col items-center gap-2.5 px-10 py-20 bg-white rounded-md shadow hover:bg-black hover:text-white'>
            <CiRepeat size={70} />
            <h1 className='text-2xl font-bold'>Practice</h1>
          </div>
          <div className='flex-1 flex flex-col items-center gap-2.5 px-10 py-20 bg-white rounded-md shadow hover:bg-black hover:text-white'>
            <MdAccessTime size={70} />
            <div className='text-2xl font-bold text-center'>
              <h1>SUN - FRI : 9AM - 6PM</h1>
              <h1>SAT: Closed</h1>
            </div>
          </div>

        </div>
      </div>
      <div className='bg-gray-100 pt-5'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4809055668115!2d85.34317037541187!3d27.671527727070515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190536c1caa7%3A0xf92fcf603dac3960!2sSipalaya%20Info%20Tech%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1768581335180!5m2!1sen!2snp"
          width="100%"
          height="450"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>
      <div className='mt-10'>
        <div className='text-xl md:text-3xl text-center space-y-2.5 px-5 py-10 bg-black text-white'>
          <h1 className='font-bold'>Leave Us a Message</h1>
          <h1 className='text-justify md:text-center'>Please feel free to leave us a message about any inquery, our team will get in touch with you as soon as possible.</h1>
        </div>


        <div className=' space-y-2.5 mt-10'>
          <h1 className='text-xl font-bold text-justify px-10 '>We look forward to hearing from you and helping you succeed in your career.</h1>
          <div className='md:flex space-y-5 p-5'>
            <div className=' md:flex items-center px-5 '>

              <form
                onSubmit={handleSubmit}
                className=" space-y-4 "
              >

                {/* Full Name */}
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full border p-4 rounded outline-none focus:ring"
                />

                {/* Email */}
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border p-4 rounded outline-none focus:ring"
                />

                {/* Contact */}
                <input
                  type="tel"
                  name="contact"
                  placeholder="Contact Number"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className="w-full border p-4 rounded outline-none focus:ring"
                />

                {/* Message */}
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full border p-4 rounded outline-none focus:ring resize-none"
                ></textarea>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full md:w-1/5 bg-black text-white py-4 rounded hover:bg-gray-800 transition"
                >
                  Send Message
                </button>
              </form>
            </div>
            <div className='md:flex flex-col px-5 '>
              <div className='w-full px-8 pb-8 space-y-2.5 '>
                <h1 className='text-2xl font-bold '>Call us</h1>
                <div>
                  <p>+977 9851344071</p>
                  <p>+977 9851344071</p>
                </div>
              </div>
              <div className='w-full p-8 space-y-2.5 '>
                <h1 className='text-2xl font-bold'>Email us</h1>
                <div>
                  <p>info@sipalaya.com.np</p>
                  <p>sipalayainfotech01@gmail.com</p>
                </div>
              </div>
              <div className='w-full p-8  space-y-2.5 '>
                <h1 className='text-2xl font-bold'>Visit us</h1>
                <div>
                  <p>Near by CCRC College</p>
                  <p>Balkumari-Bridge Koteshwor,<br /> Kathmandu</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Contacts