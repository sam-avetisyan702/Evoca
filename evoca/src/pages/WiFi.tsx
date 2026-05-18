import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

const WiFi: React.FC = () => {
  const { providerSlug } = useParams<{ providerSlug: string }>();
  const [inputValue, setInputValue] = useState("");

  const wifiProviders = [
    {
      id: 1,
      title: "HyperNet",
      image: "/hypernet.png",
      slug: "hypernet",
      heading: "HyperNet",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 2,
      title: "Team Ինտերնետ",
      image: "/beeline.png",
      slug: "team-internet",
      heading: "Team Ինտերնետ",
      fieldLabel: "Հեռախոսահամար կամ Պայմանագիր",
    },
    {
      id: 3,
      title: "VivaCell MTS Internet",
      image: "/vivacell.png",
      slug: "vivacell-internet",
      heading: "VivaCell MTS Internet",
      fieldLabel: "Հեռախոսահամար",
    },
    {
      id: 4,
      title: "Ucom Ֆիքսված կապ",
      image: "/ucom.png",
      slug: "ucom-fixed",
      heading: "Ucom Ֆիքսված կապ",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 5,
      title: "Rostelecom",
      image: "/rostelecom.png",
      slug: "rostelecom",
      heading: "Rostelecom",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 6,
      title: "Interactive TV",
      image: "/interactive.png",
      slug: "interactive-tv-brand",
      heading: "Interactive TV",
      fieldLabel: "Բաժանորդային կոդ",
    },
    {
      id: 7,
      title: "CTV",
      image: "/ctv.png",
      slug: "ctv",
      heading: "CTV",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 8,
      title: "YOURnet",
      image: "/yournet.png",
      slug: "yournet",
      heading: "YOURnet",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 9,
      title: "Arpinet",
      image: "/arpinet.png",
      slug: "arpinet",
      heading: "Arpinet",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 10,
      title: "KT Internet",
      image: "/karabakh (1).png",
      slug: "kt-internet",
      heading: "KT Internet",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 11,
      title: "Armcom",
      image: "/armcom.png",
      slug: "armcom",
      heading: "Armcom",
      fieldLabel: "Պայմանագրի համար",
    },
    {
      id: 12,
      title: "Interlink",
      image: "/interlinknew.png",
      slug: "interlink",
      heading: "Interlink",
      fieldLabel: "Պայմանագրի համար",
    },
  ];

  const activeProvider = wifiProviders.find((p) => providerSlug === p.slug);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(`Provider: ${activeProvider?.heading}, Value: ${inputValue}`);
  };

  if (!providerSlug) {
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
            <span className="text-[#9691b4]">Ինտերնետ և TV</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-16 uppercase tracking-wide">
            Ինտերնետ և TV
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {wifiProviders.map((item) => (
              <Link
                key={item.id}
                to={`/internet-tv/${item.slug}`}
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

  if (activeProvider) {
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
              to="/internet-tv"
              className="hover:text-[#5d22d5] transition-colors"
            >
              Ինտերնետ և TV
            </Link>
            <span>/</span>
            <span className="text-[#9691b4]">{activeProvider.heading}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-16 uppercase tracking-wide">
            {activeProvider.heading}
          </h1>

          <div className="max-w-md mx-auto bg-white rounded-[40px] p-8 md:p-10 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 mb-4 flex items-center justify-center">
                <img
                  src={activeProvider.image}
                  alt={activeProvider.title}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://via.placeholder.com/150";
                  }}
                />
              </div>
              <p className="text-gray-500 font-medium text-sm text-center">
                {activeProvider.title}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                  {activeProvider.fieldLabel}
                </label>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Մուտքագրեք տվյալը"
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
                Հաջորդիվ
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default WiFi;
