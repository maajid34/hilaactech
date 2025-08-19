import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaBriefcase, FaUsers, FaHeadset } from "react-icons/fa";
// If your image is inside src/assets, import it like this:
import heroImg from "../assets/sticket.png"
import About from "./about";
import Service from "./service";
import Project from "./project";

function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // run on first scroll only
  }, []);

  return (
    <>
    <section className="relative w-full bg-[#071a38] text-white pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* Left Text Content */}
        <div className="space-y-6" data-aos="fade-right">
          <p className="text-sm uppercase text-blue-400 tracking-wide">
            Hilaac Tech Solution
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            BUSINESS INNOVATION
            <br />
            WITH IT EXPERT
          </h1>
          <p className="text-gray-300 max-w-lg">
            Professionally optimize interdependent intellectual interoperable
            connect best practices. Progressively fabricate done.
          </p>
          <div className="flex gap-4 pt-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition">
              Let's Talk
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition">
              Read More
            </button>
          </div>
        </div>

        {/* Right Hero Image */}
        <div className="relative" data-aos="fade-left">
          <img
            src={heroImg}
            // src="images/stikcet.png"
            alt="Hero Person"
            className="w-full max-w-md mx-auto rounded-[50%]"
          />
        </div>
      </div>

      {/* Floating Info Cards */}
      <div className="absolute bottom-[-50px] left-1/2 -translate-x-1/2 w-full max-w-6xl px-6 grid grid-cols-1 md:grid-cols-3 gap-6 z-20">
        <div className="bg-white text-center text-black p-6 rounded-lg shadow-lg" data-aos="fade-up" data-aos-delay="100">
          <FaBriefcase className="text-3xl text-blue-600 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">18+ Year Experience</h3>
          <p className="text-sm text-gray-600">Monotonically synergize grants to business visualize strategic infomediaries</p>
        </div>

        <div className="bg-white text-center text-black p-6 rounded-lg shadow-lg" data-aos="fade-up" data-aos-delay="300">
          <FaUsers className="text-3xl text-blue-600 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">Dedicated Members</h3>
          <p className="text-sm text-gray-600">Monotonically synergize grants to business visualize strategic infomediaries</p>
        </div>

        <div className="bg-white text-center text-black p-6 rounded-lg shadow-lg" data-aos="fade-up" data-aos-delay="500">
          <FaHeadset className="text-3xl text-blue-600 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">Valuable Supports</h3>
          <p className="text-sm text-gray-600">Monotonically synergize grants to business visualize strategic infomediaries</p>
        </div>
      </div>
    </section>
    <div>
<About />
    </div>
     <div>
<Service />
    </div>
     <div>
<Project />
    </div>
    </>
  );
}

export default Home;
