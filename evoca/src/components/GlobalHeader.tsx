import React from "react";
import useGetDB from "../hooks/useGetDB";
import { Link, useLocation } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";

const GlobalHeader: React.FC = () => {
  const { data: topnav } = useGetDB("topnav");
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
    <div className="global-top-header flex justify-between items-center px-[30px] border-b border-gray-100">
      <div className="part1 flex items-center gap-4">
        {topnav &&
          Object.values(topnav).map((item: any, index: number) => {
            const isActive = location.pathname === item.link;
            return (
              <Link
                key={index}
                to={item.link}
                className={`text-[13px] font-bold transition-all py-[10px] border-t-2 ${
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

      <div className="part2 flex items-center gap-6">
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
            <Menu.Items className="absolute right-0 mt-0 w-48 bg-white rounded-b-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] z-50 focus:outline-none overflow-hidden border border-gray-50 border-t-0">
              <div className="py-2">
                {dropdownOptions.map((option, idx) => (
                  <Menu.Item key={idx}>
                    {({ active }) => (
                      <Link
                        to={option.link}
                        className={`block px-6 py-2 text-[13px] font-bold text-right transition-colors ${
                          active ? "bg-gray-50 text-[#8b5cf6]" : "text-black"
                        }`}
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
            <Menu.Items className="absolute right-0 mt-0 w-48 bg-white rounded-b-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] z-50 focus:outline-none overflow-hidden border border-gray-50 border-t-0">
              <div className="py-4">
                {contactOptions.map((option, idx) => (
                  <Menu.Item key={idx}>
                    {({ active }) => (
                      <Link
                        to={option.link}
                        className={`block px-6 py-2 text-[14px] font-bold text-right transition-colors ${
                          active ? "bg-gray-50 text-[#8b5cf6]" : "text-black"
                        }`}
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

        <div className="icons flex items-center gap-4 text-[15px] text-gray-800">
          <i className="fa-solid fa-location-dot hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
          <i className="fa-solid fa-circle-question hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
          <i className="fa-solid fa-globe hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
          <i className="fa-solid fa-magnifying-glass hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
          <i className="fa-solid fa-bars text-[20px] hover:text-[#8b5cf6] cursor-pointer transition-colors"></i>
        </div>
      </div>
    </div>
  );
};

export default GlobalHeader;
