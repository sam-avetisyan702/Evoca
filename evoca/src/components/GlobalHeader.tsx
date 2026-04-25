import React from "react";
import useGetDB from "../hooks/useGetDB";
import { Link, useLocation } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";

const GlobalHeader: React.FC = () => {
  const { data: topnav } = useGetDB("topnav");
  const { data: bottomnav } = useGetDB("bottomnav");
  const location = useLocation();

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
    <header className="w-full bg-white sticky top-0 z-[100] shadow-sm">
      <div className="flex justify-between items-center px-4 md:px-[30px] border-b border-gray-100 h-[45px]">
        <div className="flex items-center gap-4 h-full overflow-hidden max-760px:hidden">
          {topnav &&
            Object.values(topnav).map((item: any, index: number) => {
              const isActive =
                location.pathname === item.link ||
                (location.pathname === "/" && index === 0);
              return (
                <Link
                  key={index}
                  to={item.link}
                  className={`font-bold transition-all h-full flex items-center border-t-2 whitespace-nowrap text-[12px] md:text-[13px]
                  ${index > 4 ? "max-[1200px]:hidden" : ""}
                  ${index > 2 ? "max-[1000px]:hidden" : ""}
                  max-[760px]:hidden ${
                    isActive
                      ? "border-[#8b5cf6] text-[#8b5cf6]"
                      : "border-transparent text-black hover:text-[#8b5cf6]"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex items-center gap-6">
            <Menu as="div" className="relative max-[1080px]:hidden">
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
                <Menu.Items className="absolute right-0 mt-2 w-48 bg-white shadow-xl rounded-b-lg overflow-hidden">
                  {dropdownOptions.map((opt, i) => (
                    <Menu.Item key={i}>
                      {({ active }) => (
                        <Link
                          to={opt.link}
                          className={`block px-5 py-2 text-[13px] font-bold text-right ${active ? "bg-purple-50 text-[#8b5cf6]" : "text-black"}`}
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
              <Menu.Button className="flex items-center gap-1 text-[#8b5cf6] text-[14px] font-bold outline-none group">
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
                <Menu.Items className="absolute right-0 mt-2 w-48 bg-white shadow-xl rounded-b-lg border border-gray-50 overflow-hidden">
                  {contactOptions.map((opt, i) => (
                    <Menu.Item key={i}>
                      {({ active }) => (
                        <Link
                          to={opt.link}
                          className={`block px-5 py-2 text-[13px] font-bold text-right ${active ? "bg-purple-50 text-[#8b5cf6]" : "text-black"}`}
                        >
                          {opt.title}
                        </Link>
                      )}
                    </Menu.Item>
                  ))}
                </Menu.Items>
              </Transition>
            </Menu>
          </div>

          <div className="flex items-center gap-3 md:gap-4 text-gray-700">
            <i className="fa-solid fa-location-dot cursor-pointer hover:text-[#8b5cf6] text-[15px]"></i>
            <i className="fa-solid fa-circle-question cursor-pointer hover:text-[#8b5cf6] text-[15px]"></i>
            <i className="fa-solid fa-globe cursor-pointer hover:text-[#8b5cf6] text-[15px]"></i>
            <i className="fa-solid fa-magnifying-glass cursor-pointer hover:text-[#8b5cf6] text-[15px]"></i>
            <i className="fa-solid fa-bars cursor-pointer hover:text-[#8b5cf6] text-[20px]"></i>
          </div>
        </div>
      </div>

      <div className="flex items-center px-4 md:px-[30px] h-[70px] md:h-[90px]">
        <div className="flex items-center justify-between w-full gap-4">
          <div className="flex items-center gap-[clamp(10px,2vw,40px)] flex-1 overflow-hidden">
            <Link to="/" className="shrink-0">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-[30px] md:h-[35px] lg:h-[42px] w-auto"
              />
            </Link>

            <nav className="flex items-center gap-[clamp(5px,1.2vw,20px)] flex-1  overflow-hidden">
              {bottomnav &&
                Object.values(bottomnav).map((item: any, index: number) => {
                  const navItems = Object.values(bottomnav);
                  const totalItems = navItems.length;

                  const responsiveClasses = [
                    "max-[1075px]:hidden",
                    "max-[910px]:hidden",
                    "max-[810px]:hidden",
                    "max-[760px]:hidden",
                    "max-[760px]:hidden",
                    "max-[760px]:hidden",
                    "max-[760px]:hidden",
                  ];

                  const hideClass =
                    responsiveClasses[totalItems - 1 - index] || "";

                  return (
                    <Link
                      key={index}
                      to={item.link}
                      className={`font-bold transition-all hover:text-[#8b5cf6] whitespace-nowrap text-[14px] lg:text-[15px] ${
                        location.pathname === item.link
                          ? "text-[#8b5cf6]"
                          : "text-[#1a1a1a]"
                      } ${hideClass}`}
                    >
                      {item.title}
                    </Link>
                  );
                })}
            </nav>
          </div>

          <div className="shrink-0">
            <Link
              to="/online-banking"
              className="bg-[#6b21ff] text-white px-4 md:px-7 py-2 md:py-2.5 rounded-full font-bold text-[12px] md:text-[15px] hover:bg-[#5a1cdb] transition-all shadow-md active:scale-95 whitespace-nowrap"
            >
              EvocaONLINE
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default GlobalHeader;
