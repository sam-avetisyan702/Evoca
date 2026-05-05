import React, { useState, useEffect } from "react";
import useGetDB from "../hooks/useGetDB";
import { Link, useLocation } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";

const GlobalHeader: React.FC = () => {
  const { data: topnav } = useGetDB("topnav");
  const { data: bottomnav } = useGetDB("bottomnav");
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 45);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dropdownOptions = [
    { title: "ՓՄՁ վարկավորում", link: "/sme-loans" },
    { title: "Visa Infinite", link: "/visa-infinite" },
    { title: "MasterCard Gold", link: "/mc-gold" },
    { title: "Visa Gold", link: "/visa-gold" },
  ];

  const contactOptions = [
    { title: "+374 10 605555", link: "tel:+37410605555" },
    { title: "+374 98 205555", link: "tel:+37498205555" },
    { title: "+374 99 605555", link: "tel:+37499605555" },
    { title: "8444", link: "tel:8444" },
    { title: "Պատվիրել զանգ", link: "/callback" },
  ];

  return (
    <>
      <div
        className={`transition-all duration-300 ${isScrolled ? "h-[60px] md:h-[70px]" : "h-[105px] md:h-[135px]"}`}
      />

      <header className="w-full bg-white fixed top-0 left-0 z-[100] shadow-sm transition-all duration-300">
        {/* Հեռացվել է overflow-hidden-ը այստեղից */}
        <div
          className={`flex justify-between items-center px-4 md:px-[30px] border-b border-gray-100 transition-all duration-300 ease-in-out ${
            isScrolled
              ? "h-0 opacity-0 invisible overflow-hidden"
              : "h-[45px] opacity-100 visible"
          }`}
        >
          <div className="hidden md:flex items-center gap-4 h-full">
            {topnav &&
              Object.values(topnav).map((item: any, index: number) => {
                const isActive =
                  location.pathname === item.link ||
                  (location.pathname === "/" && index === 0);
                return (
                  <Link
                    key={index}
                    to={item.link}
                    className={`font-bold transition-all h-full flex items-center border-b-2 text-[12px] md:text-[13px] whitespace-nowrap
                    ${index > 4 ? "hidden xl:flex" : ""}
                    ${index > 2 ? "hidden min-[1165px]:flex" : ""}
                    ${isActive ? "border-[#8b5cf6] text-[#8b5cf6]" : "border-transparent text-black hover:text-[#8b5cf6]"}`}
                  >
                    {item.title}
                  </Link>
                );
              })}
          </div>

          <div className="flex items-center justify-end w-full md:w-auto gap-4 md:gap-6">
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center gap-1 text-[#8b5cf6] text-[14px] font-bold outline-none group">
                Առցանց հայտեր
                <svg
                  className="w-3 h-3 transition-transform group-ui-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Menu.Button>
              <Transition
                as={Fragment}
                enter="transition duration-100"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
              >
                {/* z-index ավելացվեց ավելի բարձր */}
                <Menu.Items className="absolute right-0 mt-2 w-56 bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-100 z-[110]">
                  {dropdownOptions.map((opt, i) => (
                    <Menu.Item key={i}>
                      {({ active }) => (
                        <Link
                          to={opt.link}
                          className={`block px-5 py-3 text-[13px] font-bold text-right border-b border-gray-50 last:border-none ${active ? "bg-purple-50 text-[#8b5cf6]" : "text-black"}`}
                        >
                          {opt.title}
                        </Link>
                      )}
                    </Menu.Item>
                  ))}
                </Menu.Items>
              </Transition>
            </Menu>

            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center gap-1 text-[#8b5cf6] text-[13px] md:text-[14px] font-bold outline-none group">
                Հետադարձ կապ
                <svg
                  className="w-3 h-3 transition-transform group-ui-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Menu.Button>
              <Transition
                as={Fragment}
                enter="transition duration-100"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
              >
                <Menu.Items className="absolute right-0 mt-2 w-56 bg-white shadow-2xl rounded-lg border border-gray-100 overflow-hidden z-[110]">
                  {contactOptions.map((opt, i) => (
                    <Menu.Item key={i}>
                      {({ active }) => (
                        <Link
                          to={opt.link}
                          className={`block px-5 py-3 text-[13px] font-bold text-right border-b border-gray-50 last:border-none ${active ? "bg-purple-50 text-[#8b5cf6]" : "text-black"}`}
                        >
                          {opt.title}
                        </Link>
                      )}
                    </Menu.Item>
                  ))}
                </Menu.Items>
              </Transition>
            </Menu>

            <div className="flex items-center gap-3 md:gap-4 text-gray-700">
              <i className="fa-solid fa-globe cursor-pointer hover:text-[#8b5cf6] text-[14px] md:text-[16px]"></i>
              <i className="fa-solid fa-magnifying-glass cursor-pointer hover:text-[#8b5cf6] text-[14px] md:text-[16px]"></i>
              <i className="fa-solid fa-bars cursor-pointer hover:text-[#8b5cf6] text-[18px] md:text-[22px]"></i>
            </div>
          </div>
        </div>

        <div
          className={`flex items-center px-4 md:px-[30px] transition-all duration-300 ${isScrolled ? "h-[60px] md:h-[70px]" : "h-[60px] md:h-[90px]"}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4 lg:gap-10">
              <Link to="/" className="shrink-0">
                <img
                  src="/logo.png"
                  alt="Logo"
                  className={`transition-all duration-300 w-auto ${isScrolled ? "h-[22px] md:h-[28px]" : "h-[26px] md:h-[38px]"}`}
                />
              </Link>

              <nav className="hidden md:flex items-center gap-4 lg:gap-6">
                {bottomnav &&
                  Object.values(bottomnav).map((item: any, index: number) => (
                    <Link
                      key={index}
                      to={item.link}
                      className={`font-bold transition-all hover:text-[#8b5cf6] whitespace-nowrap text-[14px] lg:text-[15px] ${
                        location.pathname === item.link
                          ? "text-[#8b5cf6]"
                          : "text-[#1a1a1a]"
                      } ${index > 4 ? "hidden min-[1165px]:block" : ""}`}
                    >
                      {item.title}
                    </Link>
                  ))}
              </nav>
            </div>

            <div className="flex items-center">
              <Link
                to="/online-banking"
                className={`bg-[#6b21ff] text-white rounded-full font-bold transition-all shadow-md active:scale-95 whitespace-nowrap flex items-center justify-center ${
                  isScrolled
                    ? "px-4 py-1.5 text-[11px] md:text-[13px]"
                    : "px-5 md:px-8 py-2 md:py-3 text-[12px] md:text-[15px]"
                }`}
              >
                EvocaONLINE
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default GlobalHeader;