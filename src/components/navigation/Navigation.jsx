import React, { useState } from "react";
import { Link } from "react-router";
import Menu from "../../utils/Menu";
import { IoSearch } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
import { RiMenu4Fill } from "react-icons/ri";
import { MdOutlineClose } from "react-icons/md";
import { FaRegUser } from "react-icons/fa6";
import { LuGitCompareArrows } from "react-icons/lu";
import { FiChevronRight } from "react-icons/fi";

import categories from "../../data/categories";

const mobileMenu = ["HOME", "DEMOS", "SHOP", "BLOG", "PORTFOLIO", "PAGES"];


const Navigation = () => {

  let [isToggle,setIsToggle] = useState(false);
  const [activeTab, setActiveTab] = useState("menu");
  const [openCategory, setOpenCategory] = useState("");

  let handleToggle = () => {
    setIsToggle(!isToggle);
  }

  const handleCategoryToggle = (title) => {
    setOpenCategory((prev) => (prev === title ? "" : title));
  };

  return (
    <div className="border-b border-b-black/10 px-5 lg:px-0 ">
      <div className="grid grid-cols-5 container py-3 lg:py-2 relative ">
        <div className="lg:col-span-1 col-span-2">
          <Link to="/">
            <img className="invert lg:w-2/3 w-[80%] " src="/images/logo.webp" alt="" />
          </Link>
        </div>
        <div className="hidden col-span-2 lg:flex items-center justify-center">
          <Menu />
        </div>
        <div className="hidden col-span-2 gap-6  lg:flex items-center justify-end">

          <form action="" className="flex items-center relative text-black/50">
            <input className="bg-[#F5F5F5] focus:outline-none rounded py-2.5 ps-5 pe-10 inline-block" type="text" placeholder="What are you looking for?" />
            <span className="absolute right-3 text-black"><IoSearch /></span>
          </form>

          <ul className="flex gap-5">
            <li> <span className="text-xl cursor-pointer"><FaRegHeart /></span> </li>
            <li> <span className="text-xl cursor-pointer"><IoCartOutline /></span> </li>
          </ul>

        </div>


        {/* mobile menu */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-xl cursor-pointer lg:hidden" onClick={handleToggle}><RiMenu4Fill /></div>
        {/* mobile menu end */}
      </div>


          

      {/* mobile device side bar */}
      <div className={`h-screen z-50 transition duration-500 ${isToggle ? 'translate-x-0' : '-translate-x-full'} lg:hidden bg-black/50 w-full fixed left-0 top-0`} onClick={handleToggle}>
        <div className="bg-white w-[82%] max-w-90 h-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          <div className="px-5 py-6 border-b border-black/10">
            <div className="relative text-black/45">
              <input
                className="w-full border border-black/10 focus:outline-none h-12 px-4 pr-11 text-black"
                type="text"
                placeholder="Search for products"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">
                <IoSearch />
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 border-b border-black/10">
            <button
              type="button"
              onClick={() => setActiveTab("menu")}
              className={`py-4 text-sm font-semibold tracking-wide ${
                activeTab === "menu"
                  ? "border-b-2 border-[#82ba2c] text-black"
                  : "text-black/45"
              }`}
            >
              MENU
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("categories")}
              className={`py-4 text-sm font-semibold tracking-wide ${
                activeTab === "categories"
                  ? "border-b-2 border-[#82ba2c] text-black"
                  : "text-black/45"
              }`}
            >
              CATEGORIES
            </button>
          </div>

          {activeTab === "menu" && (
            <ul>
              {mobileMenu.map((item) => (
                <li
                  key={item}
                  className="h-15.5 px-6 border-b border-black/10 flex items-center justify-between text-[15px] font-semibold text-black/85"
                >
                  <span>{item}</span>
                  {item === "PAGES" && <FiChevronRight className="text-black/50" />}
                </li>
              ))}
            </ul>
          )}

          {activeTab === "categories" && (
            <ul>
              {categories.map((category) => {
                const isOpen = openCategory === category.title;

                return (
                  <li key={category.title} className="border-b border-black/10">
                    <button
                      type="button"
                      onClick={() => handleCategoryToggle(category.title)}
                      className="w-full h-15.5 px-6 flex items-center justify-between text-[15px] font-semibold text-black/85"
                    >
                      <span>{category.title}</span>
                      <FiChevronRight className={`transition ${isOpen ? "rotate-90" : "rotate-0"}`} />
                    </button>

                    {isOpen && (
                      <ul className="pb-3">
                        {category.children?.map((child) => (
                          <li
                            key={child}
                            className="px-10 py-2 text-sm text-black/70 hover:text-black"
                          >
                            {child}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <div className="border-t border-black/10">
            <div className="h-15.5 px-6 border-b border-black/10 flex items-center gap-3 text-[15px] font-semibold text-black/85">
              <FaRegHeart className="text-black/65" />
              WISHLIST
            </div>
            <div className="h-15.5 px-6 border-b border-black/10 flex items-center gap-3 text-[15px] font-semibold text-black/85">
              <LuGitCompareArrows className="text-black/65" />
              COMPARE
            </div>
            <div className="h-15.5 px-6 flex items-center gap-3 text-[15px] font-semibold text-black/85">
              <FaRegUser className="text-black/65" />
              LOGIN / REGISTER
            </div>
          </div>
        </div>

        <span className="bg-white w-10 h-10 absolute right-3 top-3 flex items-center justify-center text-xl rounded cursor-pointer" onClick={handleToggle}><MdOutlineClose /></span>
      </div>
      {/* mobile device side bar end  */}


    </div>
  );
};

export default Navigation;
