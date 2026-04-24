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
    <>
      <div className="global-top-header flex justify-between items-center px-[30px] border-b border-gray-100 bg-white overflow-hidden">
        <div className="part1 flex items-center gap-[clamp(10px,2vw,16px)]">
          {topnav &&
            Object.values(topnav).map((item: any, index: number) => {
              const isActive =
                location.pathname === item.link ||
                (location.pathname === "/" && index === 0);
              return (
                <Link
                  key={index}
                  to={item.link}
                  className={`font-bold transition-all py-[10px] border-t-2 whitespace-nowrap 
                  text-[clamp(10px,1.2vw,14px)] 
                  max-[750px]:hidden ${
                    isActive
                      ? "border-[#8b5cf6] text-[#8b5cf6]"
                      : "border-transparent text-black hover:text-[#333]"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
        </div>

        <div className="part2 flex items-center gap-6">
          <div className="hidden min-[1100px]:flex items-center gap-6">
            <Menu as="div" className="relative inline-block text-left">
              <Menu.Button className="flex items-center gap-2 text-[#8b5cf6] text-[15px] font-bold hover:opacity-80 transition-all outline-none py-[10px]">
                Առցանց հայտեր
                <svg
                  className="w-3 h-3"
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
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-0 w-48 bg-white rounded-b-xl shadow-lg z-50 focus:outline-none border border-t-0">
                  <div className="py-2">
                    {dropdownOptions.map((option, idx) => (
                      <Menu.Item key={idx}>
                        {({ active }) => (
                          <Link
                            to={option.link}
                            className={`block px-6 py-2 text-[13px] font-bold text-right ${active ? "bg-gray-50 text-[#8b5cf6]" : "text-black"}`}
                          >
                            {option.title}
                          </Link>
                        )}
                      </Menu.Item>
                    ))}
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>

            <Menu as="div" className="relative inline-block text-left">
              <Menu.Button className="flex items-center gap-2 text-[#8b5cf6] text-[15px] font-bold hover:opacity-80 transition-all outline-none py-[10px]">
                Հետադարձ կապ
                <svg
                  className="w-3 h-3"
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
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-0 w-48 bg-white rounded-b-xl shadow-lg z-50 focus:outline-none border border-t-0">
                  <div className="py-4">
                    {contactOptions.map((option, idx) => (
                      <Menu.Item key={idx}>
                        {({ active }) => (
                          <Link
                            to={option.link}
                            className={`block px-6 py-2 text-[14px] font-bold text-right ${active ? "bg-gray-50 text-[#8b5cf6]" : "text-black"}`}
                          >
                            {option.title}
                          </Link>
                        )}
                      </Menu.Item>
                    ))}
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>

          <div className="icons flex items-center gap-4 text-[15px] text-gray-800">
            <i className="fa-solid fa-location-dot hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
            <i className="fa-solid fa-globe hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
            <i className="fa-solid fa-magnifying-glass hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
            <i className="fa-solid fa-bars text-[20px] hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
          </div>
        </div>
      </div>

      <div className="global-bottom-header px-[30px] flex items-center h-[80px] bg-white overflow-hidden">
        <div className="bottom-part1 flex items-center justify-between w-full">
          <div className="flex items-center gap-[clamp(15px,3vw,32px)]">
            <div className="logo shrink-0">
              <img src="/logo.png" alt="logo" className="h-8 md:h-10 w-auto" />
            </div>
            <nav className="flex items-center gap-[clamp(10px,2vw,24px)] max-[750px]:hidden">
              {bottomnav &&
                Object.values(bottomnav).map((item: any, index: number) => {
                  const isBottomActive = location.pathname === item.link;
                  return (
                    <Link
                      key={index}
                      to={item.link}
                      className={`font-bold transition-all hover:text-[#8b5cf6] whitespace-nowrap 
                      text-[clamp(12px,1.4vw,16px)] ${
                        isBottomActive ? "text-[#8b5cf6]" : "text-black"
                      }`}
                    >
                      {item.title}
                    </Link>
                  );
                })}
            </nav>
          </div>
          <div className="">
            <button className="bg-[#6400dc] w-[145.6px] h-[36px] rounded-[20px] text-white font-bold">EvocaONLINE</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default GlobalHeader;
