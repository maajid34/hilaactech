

import { FaCheckCircle } from "react-icons/fa";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import heroImg from "../assets/sticket.png"
import Features from "./feature";

function About() {
     useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // run on first scroll only
  }, []);

  return (
    <>
    <section id="about" className="bg-white py-20 px-6 mt-[100px]">
      <h1 className="text-center text-blue-900 text-4xl font-poppins mb-[30px] font-extrabold">
        About Us
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Sticker-style Image */}
        <div className="relative w-full flex justify-center">
          <div className="rounded-[2rem] p-4 bg-blue-100 shadow-xl transform rotate-2">
            <img
              
              src={heroImg}
              alt="About Sticker"
              className="w-[600px] h-[600px] rounded-xl"
            />
          </div>
        </div>

        {/* About Text */}
        <div data-aos="fade-left" data-aos-duration="1000">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">Who We Are</h2>
          <p className="text-gray-700 text-lg mb-6">
            AQOONMAAL DEVELOPERS OF VARIATION AND NEW COACHING FOR EMPOWERMENT —
            is non-political and non-governmental and a professional consultant
            firm founded by intellectual youth as multi-operators and online
            service providers after feeling the need of business community,
            humanitarian organizations, and the community in system development,
            capacity building, and delivery of online service. Advance
            Consultant was established in Jan 2020 as multi-operators and online
            service providers, gaining rich experience and establishing stable
            and credible business relationships with customers within and
            outside Somalia. With rich experience in dealing with all types of
            unique business, including both large and small orders, we have
            developed extensive contacts with many local and international
            organizations working in Somalia. Consequently, we are able to
            please our customers anywhere in the world. "Customers foremost and
            service first" are our top priorities. We sincerely hope to expand
            our business through cooperation with individuals and organizations
            working all over Somalia. Ensuring high-quality products and
            services, competitive prices, and prompt delivery, we look forward
            to cooperating with you in the near future.
          </p>

          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl" />
              <span>10+ Years of Experience in ICT Consulting</span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl" />
              <span>Certified and Dedicated Team</span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-600 text-xl" />
              <span>24/7 Client Support Services</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  
    <Features />

    </>
  );
}

export default About;
