import React from "react";
import { FaEye, FaBullseye, FaGem } from "react-icons/fa";
import img1 from "../assets/vission.jpg"
import img2 from "../assets/mission.jpg"
import img3 from "../assets/corevalue_main.webp"

function Features() {
  return (
    <section id="features" className="bg-gray-50 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2
          className="mb-8 sm:mb-10 md:mb-12 text-2xl sm:text-3xl md:text-4xl font-bold text-center text-blue-600"
          data-aos="fade-down"
        >
          Vision, Mission &amp; Core Values
        </h2>

        {/* Vision */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 md:gap-10 mb-10 md:mb-12">
          <div
            className="w-full lg:w-1/2 bg-white p-5 sm:p-6 rounded shadow-md border-l-4 border-blue-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            data-aos="fade-right"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <FaEye className="text-xl sm:text-2xl text-gray-700 shrink-0" />
              <div>
                <h4 className="text-lg sm:text-xl font-semibold text-blue-600 mb-2">
                  Vision
                </h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  Create highly skilled business opportunity for Somali business
                  workers, technical workforce and online services with the best
                  standards and availability of quality systems and services for
                  our customers.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2" data-aos="fade-left">
            <img
              src={img1}
              alt="Vision"
              loading="lazy"
              className="rounded w-full h-56 sm:h-64 md:h-72 lg:h-[300px] object-cover"
            />
          </div>
        </div>

        {/* Mission */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-6 sm:gap-8 md:gap-10 mb-10 md:mb-12">
          <div className="w-full lg:w-1/2" data-aos="fade-right">
            <img
              src={img2}
              alt="Mission"
              loading="lazy"
              className="rounded w-full h-56 sm:h-64 md:h-72 lg:h-[300px] object-cover"
            />
          </div>

          <div
            className="w-full lg:w-1/2 bg-white p-5 sm:p-6 rounded shadow-md border-l-4 border-blue-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            data-aos="fade-left"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <FaBullseye className="text-xl sm:text-2xl text-gray-700 shrink-0" />
              <div>
                <h4 className="text-lg sm:text-xl font-semibold text-blue-600 mb-2">
                  Mission
                </h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  Providing services to clients in a reliable, durable and
                  excellent manner in all areas of our service and operations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 md:gap-10">
          <div
            className="w-full lg:w-1/2 bg-white p-5 sm:p-6 rounded shadow-md border-l-4 border-blue-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            data-aos="fade-right"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <FaGem className="text-xl sm:text-2xl text-gray-700 shrink-0" />
              <div>
                <h4 className="text-lg sm:text-xl font-semibold text-blue-600 mb-2">
                  Core Values
                </h4>
                <ul className="text-gray-600 list-disc list-inside space-y-1 text-sm sm:text-base">
                  <li>
                    <b>Customer satisfaction</b> and reliance through improved
                    performance.
                  </li>
                  <li>
                    Upholding the <b>safety and dignity</b> of its workers and
                    customers.
                  </li>
                  <li>
                    <b>Commitment</b> and trusteeship.
                  </li>
                  <li>
                    Networking and <b>transparency</b>, performance and team
                    working, flexibility and honesty.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2" data-aos="fade-left">
            <img
              src={img3}
              alt="Core Values"
              loading="lazy"
              className="rounded w-full h-56 sm:h-64 md:h-72 lg:h-[300px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
