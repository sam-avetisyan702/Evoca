import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

const Organisations: React.FC = () => {
  const { orgSlug, typeSlug } = useParams<{
    orgSlug: string;
    typeSlug: string;
  }>();
  const [inputValue, setInputValue] = useState("");

  const organizations = [
    {
      id: 1,
      title: "Բլեսս",
      image: "/bless.png",
      slug: "bless",
      heading: "Բլեսս",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 2,
      title: "Պրեմիում Կրեդիտ",
      image: "/premiumcredit.png",
      slug: "premium-credit",
      heading: "Պրեմիում Կրեդիտ",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 3,
      title: "ՖԻՆՔԱ",
      image: "/finca-logo.png",
      slug: "finca",
      heading: "ՖԻՆՔԱ",
      fieldLabel: "ՀԾՀ (Սոց. քարտ) կամ ՀՎՀՀ",
    },
    {
      id: 4,
      title: "Միկրո Կապիտալ",
      image: "/MikroKapital-Logo.png",
      slug: "micro-kapital",
      heading: "Միկրո Կապիտալ",
      fieldLabel: "Պայմանագրի համար",
    },
  ];

  const subTypes = [
    { id: 1, title: "Հերթական մարում", slug: "regular" },
    { id: 2, title: "Վարկի մայր գումարի մարում", slug: "early" },
  ];

  const activeOrg = organizations.find((o) => orgSlug === o.slug);
  const activeType = subTypes.find((t) => typeSlug === t.slug);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  if (!orgSlug) {
    return (
      <div className="bg-[#f8f7fd] min-h-screen px-4 py-8 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-16 font-medium">
            <Link
              to="/instant-payments"
              className="hover:text-[#5d22d5] transition-colors"
            >
              Գլխավոր
            </Link>
            <span>/</span>
            <span className="text-[#9691b4]">Վարկային կազմակերպություններ</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-16 uppercase tracking-wide">
            Վարկային կազմակերպություններ
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {organizations.map((item) => (
              <Link
                key={item.id}
                to={`/loan-organizations/${item.slug}`}
                className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center 
                           shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] transition-all duration-300 
                           cursor-pointer min-h-[240px] border-2 border-transparent 
                           hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)] hover:transform hover:-translate-y-1"
              >
                <div className="w-32 h-20 mb-6 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://via.placeholder.com/150";
                    }}
                  />
                </div>
                <p className="text-[#1a1a1a] font-bold text-center text-base px-2">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeOrg && !typeSlug) {
    return (
      <div className="bg-[#f8f7fd] min-h-screen px-4 py-8 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-16 font-medium">
            <Link
              to="/instant-payments"
              className="hover:text-[#5d22d5] transition-colors"
            >
              Գլխավոր
            </Link>
            <span>/</span>
            <Link
              to="/loan-organizations"
              className="hover:text-[#5d22d5] transition-colors"
            >
              Վարկային կազմակերպություններ
            </Link>
            <span>/</span>
            <span className="text-[#9691b4]">{activeOrg.heading}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-16 uppercase tracking-wide">
            {activeOrg.heading}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {subTypes.map((type) => (
              <Link
                key={type.id}
                to={`/loan-organizations/${activeOrg.slug}/${type.slug}`}
                className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center 
                           shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] transition-all duration-300 
                           cursor-pointer min-h-[240px] border-2 border-transparent 
                           hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)] hover:transform hover:-translate-y-1"
              >
                <div className="w-32 h-20 mb-6 flex items-center justify-center">
                  <img
                    src={activeOrg.image}
                    alt={activeOrg.title}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://via.placeholder.com/150";
                    }}
                  />
                </div>
                <p className="text-[#1a1a1a] font-bold text-center text-base px-2">
                  {type.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeOrg && activeType) {
    return (
      <div className="bg-[#f8f7fd] min-h-screen px-4 py-8 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-16 font-medium">
            <Link
              to="/instant-payments"
              className="hover:text-[#5d22d5] transition-colors"
            >
              Գլխավոր
            </Link>
            <span>/</span>
            <Link
              to="/loan-organizations"
              className="hover:text-[#5d22d5] transition-colors"
            >
              Վարկային կազմակերպություններ
            </Link>
            <span>/</span>
            <Link
              to={`/loan-organizations/${activeOrg.slug}`}
              className="hover:text-[#5d22d5] transition-colors"
            >
              {activeOrg.heading}
            </Link>
            <span>/</span>
            <span className="text-[#9691b4]">{activeType.title}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-16 uppercase tracking-wide">
            {activeType.title}
          </h1>

          <div className="max-w-md mx-auto bg-white rounded-[40px] p-8 md:p-10 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 mb-4 flex items-center justify-center">
                <img
                  src={activeOrg.image}
                  alt={activeOrg.title}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://via.placeholder.com/150";
                  }}
                />
              </div>
              <p className="text-gray-500 font-medium text-sm text-center">
                {activeOrg.title}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                  * {activeOrg.fieldLabel}
                </label>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-[#f8f7fd] border-2 border-transparent 
                             focus:border-[#5d22d5] focus:bg-white outline-none font-bold text-lg 
                             text-gray-800 transition-all duration-200"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#5d22d5] hover:bg-[#4b19b0] text-white font-black text-lg 
                           rounded-2xl shadow-lg transition-all duration-200 uppercase tracking-wider"
              >
                Չեղարկել
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default Organisations;
