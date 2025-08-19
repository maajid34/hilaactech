import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import img1 from "../assets/keystone pc.jpg"
import img2 from "../assets/sundus.jpg"
import img3 from "../assets/hayaat.jpg"
import img4 from "../assets/greenvolt.jpg"
import partner1 from "../assets/greenvolt.png"
import partner2 from "../assets/hayat.png"
import partner3 from "../assets/sunduslogo.jpg"
import partner4 from "../assets/keystone.png"


function Project() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }, []);

  return (
    <>
      {/* Projects */}
      <section
        className="px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20"
        data-aos="fade-up"
      >
        <h1
          className="text-2xl sm:text-3xl md:text-4xl text-center font-bold mb-6 sm:mb-8"
          data-aos="fade-down"
        >
          Our Projects
        </h1>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* card 1 */}
          <div className="max-w-sm w-full mx-auto bg-white rounded-2xl shadow-md overflow-hidden border" data-aos="zoom-in">
            <img
              className="w-full h-48 object-cover"
              src={img1}
              alt="Keystone project"
              loading="lazy"
            />
            <div className="p-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                Keystone Project
              </h2>
              <a href="https://sundus.ltd" target="_blank" rel="noopener noreferrer">
                <button className="mt-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition">
                  Visit Website
                </button>
              </a>
            </div>
          </div>

          {/* card 2 */}
          <div className="max-w-sm w-full mx-auto bg-white rounded-2xl shadow-md overflow-hidden border" data-aos="zoom-in" data-aos-delay="100">
            <img
              className="w-full h-48 object-cover"
              src={img2}
              alt="Sundus Project"
              loading="lazy"
            />
            <div className="p-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                Sundus Project
              </h2>
              <a href="https://sundus.ltd" target="_blank" rel="noopener noreferrer">
                <button className="mt-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition">
                  Visit Website
                </button>
              </a>
            </div>
          </div>

          {/* card 3 */}
          <div className="max-w-sm w-full mx-auto bg-white rounded-2xl shadow-md overflow-hidden border" data-aos="zoom-in" data-aos-delay="200">
            <img
              className="w-full h-48 object-cover"
              src={img3}
              alt="Hayaat Projects"
              loading="lazy"
            />
            <div className="p-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                Hayaat Projects
              </h2>
              <a href="https://sundus.ltd" target="_blank" rel="noopener noreferrer">
                <button className="mt-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition">
                  Visit Website
                </button>
              </a>
            </div>
          </div>

          {/* card 4 */}
          <div className="max-w-sm w-full mx-auto bg-white rounded-2xl shadow-md overflow-hidden border sm:col-span-2 lg:col-span-1" data-aos="zoom-in" data-aos-delay="300">
            <img
              className="w-full h-48 object-cover"
              src={img4}
              alt="Green Volts / Sundus Website"
              loading="lazy"
            />
            <div className="p-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                Sundus Website
              </h2>
              <a href="https://sundus.ltd" target="_blank" rel="noopener noreferrer">
                <button className="mt-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition">
                  Visit Project
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="relative text-[#02133d] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8"
        style={{
          backgroundImage: "url(/your-pattern.png)",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
        data-aos="fade-up"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          <div className="space-y-1 sm:space-y-2" data-aos="fade-up" data-aos-delay="0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">10K+</h2>
            <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-widest">Happy Customers</p>
          </div>
          <div className="space-y-1 sm:space-y-2" data-aos="fade-up" data-aos-delay="100">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">20K+</h2>
            <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-widest">Works Completed</p>
          </div>
          <div className="space-y-1 sm:space-y-2" data-aos="fade-up" data-aos-delay="200">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">99+</h2>
            <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-widest">Expert Members</p>
          </div>
          <div className="space-y-1 sm:space-y-2" data-aos="fade-up" data-aos-delay="300">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">100%</h2>
            <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-widest">Satisfaction Rates</p>
          </div>
        </div>
      </section>

      {/* Partners (infinite logo scroll) */}
      <section
        className="relative bg-[#ffff]  text-white py-2 px-4 sm:px-5 md:px-8 sm:mx-[70px]"
        style={{
          backgroundImage: "url(/your-pattern.png)",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
        data-aos="fade-up"
      >
        <h1 className="text-black text-3xl text-center">Our Partnership</h1>
        <div className="relative w-full overflow-hidden mt-8 sm:mt-10 border-2 border-black">
          <div className="flex items-center gap-3 w-max animate-logo-marquee" data-aos="fade-up" data-aos-delay="100">
            {/* duplicate for seamless loop */}
            <img src={partner1} alt="Partner 1" className="h-16 sm:h-20 w-56 sm:w-80 object-contain" loading="lazy" />
            <img src={partner2} alt="Partner 2" className="h-16 sm:h-20 w-56 sm:w-80 object-contain" loading="lazy" />
            <img src={partner3} alt="Partner 3" className="h-16 sm:h-20 w-56 sm:w-30 object-contain" loading="lazy" />
            <img src={partner4} alt="Partner 4" className="h-16 sm:h-20 w-56 sm:w-80 object-contain" loading="lazy" />
            
            {/* repeat */}
           <img src={partner1} alt="Partner 1" className="h-16 sm:h-20 w-56 sm:w-80 object-contain" loading="lazy" />
            <img src={partner2} alt="Partner 2" className="h-16 sm:h-20 w-56 sm:w-80 object-contain" loading="lazy" />
            <img src={partner3} alt="Partner 3" className="h-16 sm:h-20 w-56 sm:w-30 object-contain" loading="lazy" />
            <img src={partner4} alt="Partner 4" className="h-16 sm:h-20 w-56 sm:w-80 object-contain" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Inline styles for the logo marquee */}
      <style>{`
        @keyframes logo-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-logo-marquee {
          animation: logo-marquee 20s linear infinite;
        }
      `}</style>
    </>
  );
}

export default Project;
