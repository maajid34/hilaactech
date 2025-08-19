

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
function Service() {
       useEffect(() => {
        AOS.init({ duration: 1000, once: true }); // run on first scroll only
      }, []);
  return (
    <section
      id="service"
      className="relative bg-[#02133d] text-white overflow-hidden rounded-tr-[30px] rounded-bl-[30px]"
      style={{
        backgroundImage: "url(/your-background.png)",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="px-4 sm:px-6 md:px-8 py-14 sm:py-16 md:py-20 lg:py-24">
        {/* Section Header */}
        <div className="max-w-7xl mx-auto text-center mb-10 sm:mb-14 md:mb-16">
          <p className="text-blue-300 uppercase text-xs sm:text-sm tracking-wide">
            Our Service
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 leading-snug">
            Ensuring Your Success Trusted <br className="hidden sm:block" /> IT
            Services Source
          </h2>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
          {/* Card 1 */}
          <div
            className="bg-white hover:bg-blue-600 transition-all duration-300 rounded-lg p-6 text-black hover:text-white group"
            data-aos="fade-up"
          >
            <div className="flex justify-between items-center mb-4">
              <i className="fas fa-pen-nib text-3xl text-blue-600 group-hover:text-white"></i>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-blue-600">
                01
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2">Graphic Design</h3>
            <p className="text-sm sm:text-[15px] leading-relaxed">
              Monotonectally synergize grants to business visualize strategic
              infomediaries
            </p>
            <div className="mt-4">
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="bg-white hover:bg-blue-600 transition-all duration-300 rounded-lg p-6 text-black hover:text-white group"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="flex justify-between items-center mb-4">
              <i className="fas fa-cloud text-3xl text-blue-600 group-hover:text-white"></i>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-blue-600">
                02
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2">Cloud Solutions</h3>
            <p className="text-sm sm:text-[15px] leading-relaxed">
              Monotonectally synergize grants to business visualize strategic
              infomediaries
            </p>
            <div className="mt-4">
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>

          {/* Card 3 */}
          <div
            className="bg-white hover:bg-blue-600 transition-all duration-300 rounded-lg p-6 text-black hover:text-white group"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="flex justify-between items-center mb-4">
              <i className="fas fa-code text-3xl text-blue-600 group-hover:text-white"></i>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-blue-600">
                03
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2">WP Development</h3>
            <p className="text-sm sm:text-[15px] leading-relaxed">
              Monotonectally synergize grants to business visualize strategic
              infomediaries
            </p>
            <div className="mt-4">
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>

          {/* Card 4 */}
          <div
            className="bg-white hover:bg-blue-600 transition-all duration-300 rounded-lg p-6 text-black hover:text-white group"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="flex justify-between items-center mb-4">
              <i className="fas fa-bullhorn text-3xl text-blue-600 group-hover:text-white"></i>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-blue-600">
                04
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2">Digital Marketing</h3>
            <p className="text-sm sm:text-[15px] leading-relaxed">
              Monotonectally synergize grants to business visualize strategic
              infomediaries
            </p>
            <div className="mt-4">
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>

          {/* Card 5 */}
          <div
            className="bg-white hover:bg-blue-600 transition-all duration-300 rounded-lg p-6 text-black hover:text-white group"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div className="flex justify-between items-center mb-4">
              <i className="fas fa-cubes text-3xl text-blue-600 group-hover:text-white"></i>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-blue-600">
                05
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2">
              3D Vector Illustration
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed">
              Monotonectally synergize grants to business visualize strategic
              infomediaries
            </p>
            <div className="mt-4">
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>

          {/* Card 6 */}
          <div
            className="bg-white hover:bg-blue-600 transition-all duration-300 rounded-lg p-6 text-black hover:text-white group"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <div className="flex justify-between items-center mb-4">
              <i className="fas fa-server text-3xl text-blue-600 group-hover:text-white"></i>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full group-hover:bg-white group-hover:text-blue-600">
                06
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2">Hosting Services</h3>
            <p className="text-sm sm:text-[15px] leading-relaxed">
              Monotonectally synergize grants to business visualize strategic
              infomediaries
            </p>
            <div className="mt-4">
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Optional overlay */}
      <div className="pointer-events-none absolute inset-0 bg-black/10" />
    </section>
  );
}

export default Service;
