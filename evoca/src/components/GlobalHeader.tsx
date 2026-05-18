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
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 45);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const visabar = [
    { title: "Քարտեր", link: "/cards/main" },
    { title: "Քարտերի տրամադրում և սպասարկում", link: "/cards/service" },
    { title: "Սոցիալական ապահովության վճարային քարտեր", link: "/cards/social" },
    { title: "Evoca Benefits", link: "/cards/evoca-benefits" },
  ];

  const mcGoldBar = [
    { title: "Քարտեր", link: "/mc-gold/main" },
    { title: "Քարտերի տրամադրում և սպասարկում", link: "/mc-gold/service" },
    {
      title: "Սոցիալական ապահովության վճարային քարտեր",
      link: "/mc-gold/social",
    },
    { title: "Evoca Benefits", link: "/mc-gold/evoca-benefits" },
  ];

  const visaGoldBar = [
    { title: "Քարտեր", link: "/visa-gold/main" },
    { title: "Քարտերի տրամադրում և սպասարկում", link: "/visa-gold/service" },
    {
      title: "Սոցիալական ապահովության վճարային քարտեր",
      link: "/visa-gold/social",
    },
    { title: "Evoca Benefits", link: "/visa-gold/evoca-benefits" },
  ];

  const depositsBar = [
    { title: "Ավանդներ", link: "/deposits" },
    { title: "Կարևոր տեղեկատվություն", link: "/deposits/info" },
  ];

  const calculationBar = [
    { title: "Հաշիվների բացում և սպասարկում", link: "/calculation" },
    { title: "Առարկայազուրկ մետաղական հաշիվներ", link: "/calculation/metal" },
    {
      title: "Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում",
      link: "/calculation/resident",
    },
  ];

  const transfersBar = [
    { title: "Դրամական փոխանցումներ", link: "/transfers" },
    { title: "Վճարային համակարգեր", link: "/transfers/systems" },
  ];

  const securitiesBar = [
    { title: "Ներդրումային ծառայություններ", link: "/securities" },
    { title: "Պարտատոմսեր", link: "/securities/bonds" },
    { title: "ՀԿԴ ծառայություններ", link: "/securities/hkd" },
    { title: "Ռեպո/Հակադարձ Ռեպո գործարքներ", link: "/securities/repo" },
    { title: "EvocaINVEST", link: "/securities/evocainvest" },
  ];

  const aboutUsBar = [
    { title: "Ընդհանուր", link: "/about-us" },
    { title: "Կառուցվածք", link: "/about-us/structure" },
    { title: "Բաժնետերեր", link: "/about-us/shareholders" },
    { title: "Ղեկավարություն", link: "/about-us/management" },
    { title: "Գործընկերներ", link: "/about-us/partners" },
    { title: "Մրցանակներ", link: "/about-us/awards" },
    { title: "Կարծիքներ", link: "/about-us/reviews" },
    { title: "CSR", link: "/about-us/csr" },
  ];

  const dropdownOptions = [
    { title: "ՓՄՁ վարկավորում", link: "/sme-loans" },
    { title: "Visa Infinite", link: "/cards" },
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

  const megaMenuData = [
    {
      title: "Վարկեր",
      links: [
        { name: "Վարկեր", url: "/individuals" },
        {
          name: "Վարկային պատմություն և սքոր",
          url: "/individuals/credit-score",
        },
        { name: "Կարևոր տեղեկատվություն", url: "/individuals/important-info" },
      ],
    },
    {
      title: "Քարտեր",
      links: [
        { name: "Քարտեր", url: "/cards" },
        { name: "Քարտերի տրամադրում և սպասարկում", url: "/cards/service" },
        {
          name: "Սոցիալական ապահովության վճարային քարտեր",
          url: "/cards/social",
        },
        { name: "Evoca Benefits", url: "/cards/evoca-benefits" },
      ],
    },
    {
      title: "Ավանդներ",
      links: [
        { name: "Ավանդներ", url: "/deposits" },
        { name: "Կարևոր տեղեկատվություն", url: "/deposits/info" },
      ],
    },
    {
      title: "Հաշիվներ",
      links: [
        { name: "Հաշիվների բացում և սպասարկում", url: "/accounts" },
        { name: "Առարկայազուրկ մետաղական հաշիվներ", url: "/accounts/metal" },
        {
          name: "Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում",
          url: "/accounts/non-resident",
        },
      ],
    },
    {
      title: "Փոխանցումներ",
      links: [
        { name: "Դրամական փոխանցումներ", url: "/transfers" },
        { name: "Վճարային համակարգեր", url: "/transfers/systems" },
      ],
    },
    {
      title: "Արժեթղթեր",
      links: [
        { name: "Ներդրումային ծառայություններ", url: "/securities" },
        { name: "Պարտատոմսեր", url: "/securities/bonds" },
        { name: "ՀԿԴ ծառայություններ", url: "/securities/hkd" },
        { name: "Ռեպո/Հակադարձ Ռեպո գործարքներ", url: "/securities/repo" },
        { name: "EvocaINVEST", url: "/evocainvest" },
      ],
    },
  ];

  const mainSubNav = [
    { title: "Վարկեր", link: "/individuals" },
    { title: "Քարտեր", link: "/cards" },
    { title: "Ավանդներ", link: "/deposits" },
    { title: "Հաշիվներ", link: "/accounts" },
    { title: "Փոխանցումներ", link: "/transfers" },
    { title: "Արժեթղթեր", link: "/securities" },
    { title: "EvocaSALARY", link: "/evoca-salary" },
  ];

  const careerSubNav = [
    { title: "Մշակույթ", link: "/career" },
    { title: "Առավելություններ", link: "/career/benefits" },
    { title: "Հաճախ տրվող հարցեր", link: "/career/faq" },
    {
      title: "Ինչպե՞ս ընդունվել աշխատանքի Evocabank-ում",
      link: "/career/how-to-apply",
    },
  ];

  const subNavDetails = [
    { title: "Վարկեր", link: "/individuals" },
    { title: "Վարկային պատմություն և սքոր", link: "/individuals/credit-score" },
    { title: "Կարևոր տեղեկատվություն", link: "/individuals/important-info" },
  ];

  const isHomePage = location.pathname === "/";
  const isIndividualsPath =
    location.pathname.startsWith("/individuals") ||
    (mainSubNav.some((opt) => location.pathname === opt.link) &&
      location.pathname !== "/evoca-salary");
  const isCareerPath = location.pathname.startsWith("/career");
  const isCardsPath = location.pathname.startsWith("/cards");
  const isMcGoldPath = location.pathname.startsWith("/mc-gold");
  const isVisaGoldPath = location.pathname.startsWith("/visa-gold");
  const isDepositsPath = location.pathname.startsWith("/deposits");
  const isCalculationPath = location.pathname.startsWith("/calculation");
  const isTransfersPath = location.pathname.startsWith("/transfers");
  const isSecuritiesPath = location.pathname.startsWith("/securities");
  const isAboutUsPath = location.pathname.startsWith("/about-us");
  const isSalaryPath = location.pathname === "/evoca-salary";

  const showSubHeader =
    !isHomePage &&
    !isSalaryPath &&
    (isIndividualsPath ||
      isCareerPath ||
      isCardsPath ||
      isMcGoldPath ||
      isVisaGoldPath ||
      isDepositsPath ||
      isCalculationPath ||
      isTransfersPath ||
      isSecuritiesPath ||
      isAboutUsPath);

  const activeSubNav = isCardsPath
    ? visabar
    : isMcGoldPath
      ? mcGoldBar
      : isVisaGoldPath
        ? visaGoldBar
        : isDepositsPath
          ? depositsBar
          : isCareerPath
            ? careerSubNav
            : isCalculationPath
              ? calculationBar
              : isTransfersPath
                ? transfersBar
                : isSecuritiesPath
                  ? securitiesBar
                  : isAboutUsPath
                    ? aboutUsBar
                    : subNavDetails;

  return (
    <>
      <Transition
        show={isMenuOpen}
        as={Fragment}
        enter="transition-opacity duration-300"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-300"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div className="fixed inset-0 z-[200] flex overflow-hidden">
          <div className="w-[30%] text-white p-10 flex flex-col relative max-[1024px]:w-full bg-[#6b21ff] min-[1024px]:bg-[#1a1a1a]">
            <div className="relative z-10">
              <nav className="flex flex-col gap-6 text-[20px] font-bold">
                <Link
                  to="/individuals"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[#8b5cf6] max-[1024px]:text-white hover:text-[#8b5cf6]"
                >
                  Անհատ
                </Link>
                <Link
                  to="/business"
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-[#8b5cf6]"
                >
                  Բիզնես
                </Link>
                <Link
                  to="/instant-payments"
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-[#8b5cf6]"
                >
                  Ակնթարթային վճարումներ
                </Link>
                <Link
                  to="/about-us"
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-[#8b5cf6]"
                >
                  Մեր մասին
                </Link>
                <Link
                  to="/news"
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-[#8b5cf6]"
                >
                  Նորություններ
                </Link>
                <Link
                  to="/blog"
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-[#8b5cf6]"
                >
                  Բլոգ
                </Link>
                <Link
                  to="/career"
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-[#8b5cf6]"
                >
                  Կարիերա
                </Link>
              </nav>
            </div>
          </div>
          <div className="w-[70%] bg-[#6b21ff] text-white p-12 relative overflow-y-auto max-[1024px]:hidden">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 text-white hover:rotate-90 transition-transform"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="grid grid-cols-2 gap-x-20 gap-y-16 mt-10">
              {megaMenuData.map((section, idx) => (
                <div key={idx}>
                  <h3 className="text-[24px] font-black mb-6">
                    {section.title}
                  </h3>
                  <div className="flex flex-col gap-4">
                    {section.links.map((link, lIdx) => (
                      <Link
                        key={lIdx}
                        to={link.url}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-[15px] font-medium hover:underline opacity-90"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Transition>

      <div
        className={`transition-all duration-300 ${isScrolled ? (showSubHeader ? "h-[110px] lg:h-[120px]" : "h-[60px] lg:h-[70px]") : showSubHeader ? "h-[155px] lg:h-[185px]" : "h-[105px] lg:h-[135px]"}`}
      />

      <header className="w-full bg-white fixed top-0 left-0 z-[100] shadow-sm transition-all duration-300">
        <div
          className={`flex justify-between items-center px-4 lg:px-[30px] border-b border-gray-100 transition-all duration-300 ease-in-out ${isScrolled ? "h-0 opacity-0 invisible overflow-hidden" : "h-[45px] opacity-100 visible"}`}
        >
          <div className="max-[1076px]:hidden lg:flex items-center gap-6 h-full">
            {topnav &&
              Object.values(topnav).map((item: any, index: number) => {
                let hideClass = "";
                if (index === 4) hideClass = "max-[1250px]:hidden";
                if (index === 3) hideClass = "max-[1150px]:hidden";
                return (
                  <Link
                    key={index}
                    to={item.link}
                    className={`font-bold transition-all h-full flex items-center border-b-2 text-[12px] lg:text-[13px] whitespace-nowrap ${hideClass} ${location.pathname === item.link || (isHomePage && index === 0) ? "border-b-2 border-[#8b5cf6] text-[#8b5cf6]" : "border-transparent text-gray-500 hover:text-[#8b5cf6]"}`}
                  >
                    {item.title}
                  </Link>
                );
              })}
          </div>
          <div className="flex items-center justify-end w-full lg:w-auto gap-4 lg:gap-6">
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center gap-1 text-[#8b5cf6] text-[14px] font-bold outline-none group max-[1192px]:hidden max-[1280px]:hidden">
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
              <Menu.Button className="flex items-center gap-1 text-[#8b5cf6] text-[13px] lg:text-[14px] font-bold outline-none group">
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
            <div className="flex items-center gap-3 lg:gap-4 text-gray-700">
              <i className="fa-solid fa-location-dot cursor-pointer hover:text-[#8b5cf6] text-[14px] lg:text-[16px]"></i>
              <i className="fa-solid fa-question cursor-pointer hover:text-[#8b5cf6] text-[14px] lg:text-[16px]"></i>
              <i className="fa-solid fa-globe cursor-pointer hover:text-[#8b5cf6] text-[14px] lg:text-[16px]"></i>
              <i className="fa-solid fa-magnifying-glass cursor-pointer hover:text-[#8b5cf6] text-[14px] lg:text-[16px]"></i>
              <i
                className="fa-solid fa-bars cursor-pointer hover:text-[#8b5cf6] text-[18px] lg:text-[22px]"
                onClick={() => setIsMenuOpen(true)}
              ></i>
            </div>
          </div>
        </div>

        <div
          className={`flex items-center px-4 lg:px-[30px] transition-all duration-300 ${isScrolled ? "h-[60px] lg:h-[70px]" : "h-[60px] lg:h-[90px]"}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4 lg:gap-10">
              <Link to="/" className="shrink-0">
                <img
                  src={isScrolled ? "/second-logo.png" : "/logo.png"}
                  alt="Logo"
                  className={`transition-all duration-300 w-auto ${isScrolled ? "h-[22px] lg:h-[28px]" : "h-[46px] lg:h-[38px]"}`}
                />
              </Link>
              <nav className="hidden lg:flex items-center gap-4 lg:gap-6">
                {bottomnav &&
                  Object.values(bottomnav).map((item: any, index: number) => {
                    let responsiveClass = "";
                    if (index === 6) responsiveClass = "max-[1350px]:hidden";
                    if (index === 5) responsiveClass = "max-[1250px]:hidden";
                    if (index === 4) responsiveClass = "max-[1150px]:hidden";
                    return (
                      <Link
                        key={index}
                        to={item.link}
                        className={`font-bold transition-all hover:text-[#8b5cf6] whitespace-nowrap text-[14px] lg:text-[15px] ${responsiveClass} ${location.pathname.startsWith(item.link) ? "text-[#8b5cf6]" : "text-[#1a1a1a]"}`}
                      >
                        {item.title}
                      </Link>
                    );
                  })}
              </nav>
            </div>
            <Link
              to="/online-banking"
              className={`bg-[#6b21ff] text-white rounded-full font-bold transition-all shadow-md active:scale-95 flex items-center justify-center ${isScrolled ? "px-4 py-1.5 text-[11px] lg:text-[13px]" : "px-5 lg:px-8 py-2 lg:py-3 text-[12px] lg:text-[15px]"}`}
            >
              EvocaONLINE
            </Link>
          </div>
        </div>

        {showSubHeader && (
          <div className="w-full bg-[#6b21ff] h-[50px] flex items-center px-4 lg:px-[30px] overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-4 lg:gap-8 h-full min-w-max">
              {activeSubNav.map((item, index) => (
                <Link
                  key={index}
                  to={item.link}
                  className={`text-white text-[12px] lg:text-[13.5px] font-bold transition-all hover:opacity-80 h-full flex items-center whitespace-nowrap px-4 lg:px-6 ${location.pathname === item.link ? "bg-[#4c15b8] border-b-2 border-white" : ""}`}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default GlobalHeader;
