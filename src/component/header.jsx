import React from "react";
import { useState } from "react";
import { FaChevronDown, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {

  const [isOpen,setIsopen] = useState(false)

  const handleIsopen = () =>{
    setIsopen(true)
  }
  const handleIsClose = () =>{
    setIsopen(false)
  }
  return (
    <>

    <nav className="fixed top-0 left-0 w-full z-40 flex items-center justify-between px-8 py-4 shadow-md bg-white">
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <img src="/images/logo2.png" alt="Logo" className="w-15 h-10 hidden mt:flex" />
        <h1 className="text-3xl font-semibold text-gray-900">
          Hilaac<span className="text-blue-600 font-bold">Tech</span>
        </h1>
      </div>

      {/* Middle: Navigation Links */}
      <ul className="sm:flex items-center gap-6 text-[17px] text-blue-950 font-medium hidden">
        <Link to="/"><li className="hover:text-blue-600 cursor-pointer flex items-center">
          Home
          <FaChevronDown className="text-xs ml-1" />
        </li>
        </Link>
        <Link to="/about"><li className="hover:text-blue-600 cursor-pointer flex items-center">
          About
          <FaChevronDown className="text-xs ml-1" />
        </li>
        </Link>
        <Link to="/service"><li className="hover:text-blue-600 cursor-pointer flex items-center">
          Service
          <FaChevronDown className="text-xs ml-1" />
        </li>
        </Link>
        <Link to="/project"><li className="hover:text-blue-600 cursor-pointer flex items-center">
         Our Projects
          <FaChevronDown className="text-xs ml-1" />
        </li>
        </Link>
        <li className="hover:text-blue-600 cursor-pointer flex items-center">
          Blog
          <FaChevronDown className="text-xs ml-1" />
        </li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>



{/* lacagta */}             
                     
      {/* Right: Search and CTA */}
      <div className="mt:flex items-center gap-6 hidden">
        <FaSearch className="text-gray-600 hover:text-blue-600 cursor-pointer" />
        <button className="bg-blue-600 text-white px-5 text-lg py-2 rounded-md hover:bg-blue-700 transition">
          Get A Quote
        </button>
      </div>
      <div  className="sm:hidden">
       <i style={{display: isOpen == true ? "none" : ""}} onClick={handleIsopen} class="fas fa-bars text-3xl"></i>
       <i style={{display: isOpen == false ? "none" : "block"}} onClick={handleIsClose} class="fas fa-bars text-3xl"></i>
      </div>
    </nav>



{/* mobilenavigation */}
    <nav style={{display: isOpen == true ? "block" : "" }} className=" sm:hidden mt-[10px]  w-full h-[360px] z-40   px-8 py-4 hidden shadow-md bg-[#487fd7]">


      {/* mobile navigation */}
        
  <ul className="text-[17px]  text-blue-950 font-medium  mt-[50px] ">
        <Link to="/"><li className="hover:text-blue-600 cursor-pointer flex items-center mb-5 text-2xl font-semibold">
          Home
          <FaChevronDown className=" ml-1 text-2xl font-semibold" />
        </li>
        </Link>
        <Link to="/about"><li className="hover:text-blue-600 cursor-pointer flex items-center mb-5 text-2xl font-semibold">
          About
          <FaChevronDown className="text-xl font-semibold ml-1" />
        </li>
        </Link>
        <Link to="/service"><li className="hover:text-blue-600 cursor-pointer flex items-center mb-5 text-2xl font-semibold">
          Service
          <FaChevronDown className="text-xl ml-1" />
        </li>
        </Link>
        <Link to="/project"><li className="hover:text-blue-600 cursor-pointer flex items-center mb-5 text-2xl font-semibold">
         Our Projects
          <FaChevronDown className="text-xl font-semibold ml-1" />
        </li>
        </Link>
        <li className="hover:text-blue-600 cursor-pointer flex items-center mb-5 text-2xl font-semibold">
          Blog
          <FaChevronDown className="text-xl ml-1" />
        </li>
        <li className="hover:text-blue-600 cursor-pointer flex items-center mb-5 text-2xl font-semibold">Contact
          <FaChevronDown className="text-xl ml-1" />
        </li>
 </ul>

{/* lacagta */}             
                     
      {/* Right: Search and CTA */}
   
   
    </nav>
    </>

  );
}

export default Navbar;
