import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Footer() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }, []);

  const year = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    // TODO: wire up your newsletter submit here
  };

  return (
    <footer
      className="bg-[#02133d] text-white py-12 sm:py-16 px-4 sm:px-6 mt-[100px]"
      style={{
        backgroundImage: "url(/your-pattern.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Company Logo and Description */}
        <div data-aos="fade-up">
          <div className="flex items-center gap-2 mb-4">
            <img src="/your-logo.png" alt="TopTech Logo" className="w-10 h-10" />
            <h1 className="text-2xl font-bold text-white">
              Top<span className="text-blue-500">tech</span>
            </h1>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            Monotonectally synergize granular top visualize strategic
            infomediaries afters task state of the art infrastructures digital
            agency in north
          </p>
          <a
            href="#"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-2 rounded-md transition"
          >
            Discover More →
          </a>
        </div>

        {/* Company Links */}
        <div data-aos="fade-up" data-aos-delay="100">
          <h3 className="text-lg font-bold mb-4">Company</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#" className="hover:text-blue-400">About</a></li>
            <li><a href="#" className="hover:text-blue-400">Our Team</a></li>
            <li><a href="#" className="hover:text-blue-400">Pricing Plan</a></li>
            <li><a href="#" className="hover:text-blue-400">Latest Blog</a></li>
            <li><a href="#" className="hover:text-blue-400">Careers</a></li>
          </ul>
        </div>

        {/* Services Links */}
        <div data-aos="fade-up" data-aos-delay="200">
          <h3 className="text-lg font-bold mb-4">Our Services</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#" className="hover:text-blue-400">IT Solutions</a></li>
            <li><a href="#" className="hover:text-blue-400">Cyber Security</a></li>
            <li><a href="#" className="hover:text-blue-400">Digital Marketing</a></li>
            <li><a href="#" className="hover:text-blue-400">Brand Identity</a></li>
            <li><a href="#" className="hover:text-blue-400">SEO Marketing</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div data-aos="fade-up" data-aos-delay="300">
          <h3 className="text-lg font-bold mb-4">Newsletter</h3>
          <p className="text-gray-300 text-sm mb-4">
            Subscribe to our Latest Newsletter
          </p>
          <form className="flex flex-col gap-3" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter Your E-Mail"
              className="p-2 rounded-md bg-transparent border border-gray-400 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div
        className="border-t border-blue-900 mt-10 sm:mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-400"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <p>© {year} Toptech. Designed By Dream IT Solution</p>
        <div className="flex gap-3 sm:gap-4">
          <a href="#" className="bg-gray-700 hover:bg-blue-600 p-2 rounded-full text-white">
            <i className="fab fa-facebook-f" />
          </a>
          <a href="#" className="bg-gray-700 hover:bg-blue-600 p-2 rounded-full text-white">
            <i className="fab fa-twitter" />
          </a>
          <a href="#" className="bg-gray-700 hover:bg-blue-600 p-2 rounded-full text-white">
            <i className="fab fa-linkedin-in" />
          </a>
          <a href="#" className="bg-gray-700 hover:bg-blue-600 p-2 rounded-full text-white">
            <i className="fab fa-pinterest-p" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
