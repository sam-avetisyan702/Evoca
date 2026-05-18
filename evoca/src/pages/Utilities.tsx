import React from "react";
import { Link, useParams } from "react-router-dom";

const Utilities: React.FC = () => {
  const { utilitySlug } = useParams<{ utilitySlug: string }>();

  const mainUtilities = [
    { id: 1, title: "Հեռախոս", image: "/phone (1).png", slug: "phone" },
    { id: 2, title: "Լույս", image: "/electricity.png", slug: "electricity" },
    { id: 3, title: "Ջուր", image: "/water.png", slug: "water" },
    { id: 4, title: "Գազի սպառում", image: "/gas.png", slug: "gas-consumption" },
    { id: 5, title: "Գազի սպասարկում", image: "/gas-service.png", slug: "gas-service" },
    { id: 6, title: "Ինտերնետ և TV", image: "/internettv.png", slug: "internet-tv" },
  ];

  const phoneOperators = [
    { id: 1, title: "Ֆիքսված հեռախոսակապ", image: "/beeline.png", slug: "beeline-fixed", heading: "Beeline" },
    { id: 2, title: "Ղարաբաղ Տելեկոմ Ֆիքսված հեռախոսակապ", image: "/karabakh.png", slug: "karabakh-fixed", heading: "Ղարաբաղ Տելեկոմ" },
  ];

  const internetProviders = [
    { id: 1, title: "HyperNet", image: "/hypernet.png", slug: "hypernet", heading: "HyperNet" },
    { id: 2, title: "Team Ինտերնետ", image: "/team_internet.png", slug: "team-internet", heading: "Team Ինտերնետ" },
    { id: 3, title: "VivaCell MTS Internet", image: "/vivacell_internet.png", slug: "vivacell-internet", heading: "VivaCell MTS Internet" },
    { id: 4, title: "Ucom Ֆիքսված կապ", image: "/ucom_fixed.png", slug: "ucom-fixed", heading: "Ucom Ֆիքսված կապ" },
    { id: 5, title: "Rostelecom", image: "/rostelecom.png", slug: "rostelecom", heading: "Rostelecom" },
    { id: 6, title: "Interactive TV", image: "/interactive_tv.png", slug: "interactive-tv-brand", heading: "Interactive TV" },
    { id: 7, title: "CTV", image: "/ctv.png", slug: "ctv", heading: "CTV" },
    { id: 8, title: "YOURnet", image: "/yournet.png", slug: "yournet", heading: "YOURnet" },
    { id: 9, title: "Arpinet", image: "/arpinet.png", slug: "arpinet", heading: "Arpinet" },
    { id: 10, title: "KT Internet", image: "/kt_internet.png", slug: "kt-internet", heading: "KT Internet" },
    { id: 11, title: "Armcom", image: "/armcom.png", slug: "armcom", heading: "Armcom" },
    { id: 12, title: "Interlink", image: "/interlink.png", slug: "interlink", heading: "Interlink" },
  ];

  const activePhone = phoneOperators.find(o => utilitySlug === o.slug);
  const activeInternet = internetProviders.find(p => utilitySlug === p.slug);

  if (!utilitySlug) {
    return (
      <div className="bg-[#f8f7fd] min-h-screen px-4 py-8 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-16 font-medium">
            <Link to="/instant-payments" className="hover:text-[#e441c2] transition-colors">Գլխավոր</Link>
            <span>/</span>
            <span className="text-[#9691b4]">Կոմունալ վճարումներ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1d1147] mb-16 uppercase tracking-wide">Կոմունալ վճարումներ</h1>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {mainUtilities.map((item) => (
              <Link
                key={item.id}
                to={`/utilities/${item.slug}`}
                className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] transition-all duration-300 cursor-pointer w-full sm:w-[calc(50%-12px)] lg:w-[260px] min-h-[240px] border-2 border-transparent hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)] hover:transform hover:-translate-y-1"
              >
                <div className="w-32 h-20 mb-6 flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="max-w-full max-h-full object-contain" onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/150"; }} />
                </div>
                <p className="text-[#1a1a1a] font-bold text-center text-base px-2">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (utilitySlug === "phone") {
    return (
      <div className="bg-[#f8f7fd] min-h-screen px-4 py-8 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-16 font-medium">
            <Link to="/instant-payments" className="hover:text-[#e441c2] transition-colors">Գլխավոր</Link>
            <span>/</span>
            <Link to="/utilities" className="hover:text-[#e441c2] transition-colors">Կոմունալ վճարումներ</Link>
            <span>/</span>
            <span className="text-[#9691b4]">Հեռախոս</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1d1147] mb-16 uppercase tracking-wide">Հեռախոս</h1>
          <div className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto">
            {phoneOperators.map((item) => (
              <Link
                key={item.id}
                to={`/utilities/${item.slug}`}
                className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] transition-all duration-300 cursor-pointer w-full sm:w-[calc(50%-12px)] lg:w-[280px] min-h-[240px] border-2 border-transparent hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)] hover:transform hover:-translate-y-1"
              >
                <div className="w-32 h-20 mb-6 flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="max-w-full max-h-full object-contain" onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/150"; }} />
                </div>
                <p className="text-[#1a1a1a] font-bold text-center text-base px-2">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (utilitySlug === "internet-tv") {
    return (
      <div className="bg-[#f8f7fd] min-h-screen px-4 py-8 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-16 font-medium">
            <Link to="/instant-payments" className="hover:text-[#e441c2] transition-colors">Գլխավոր</Link>
            <span>/</span>
            <Link to="/utilities" className="hover:text-[#e441c2] transition-colors">Կոմունալ վճարումներ</Link>
            <span>/</span>
            <span className="text-[#9691b4]">Ինտերնետ և TV</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1d1147] mb-16 uppercase tracking-wide">Ինտերնետ և TV</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {internetProviders.map((item) => (
              <Link
                key={item.id}
                to={`/utilities/${item.slug}`}
                className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] transition-all duration-300 cursor-pointer min-h-[240px] border-2 border-transparent hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)] hover:transform hover:-translate-y-1"
              >
                <div className="w-32 h-20 mb-6 flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="max-w-full max-h-full object-contain" onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/150"; }} />
                </div>
                <p className="text-[#1a1a1a] font-bold text-center text-base px-2">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const currentSelection = activePhone || activeInternet;

  if (currentSelection) {
    return (
      <div className="bg-[#f8f7fd] min-h-screen px-4 py-8 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-16 font-medium">
            <Link to="/instant-payments" className="hover:text-[#e441c2] transition-colors">Գլխավոր</Link>
            <span>/</span>
            <Link to="/utilities" className="hover:text-[#e441c2] transition-colors">Կոմունալ վճարումներ</Link>
            <span>/</span>
            <Link to={activePhone ? "/utilities/phone" : "/utilities/internet-tv"} className="hover:text-[#e441c2] transition-colors">
              {activePhone ? "Հեռախոս" : "Ինտերնետ և TV"}
            </Link>
            <span>/</span>
            <span className="text-[#9691b4]">{currentSelection.heading}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1d1147] mb-16 uppercase tracking-wide">{currentSelection.heading}</h1>
          <div className="max-w-md mx-auto bg-white rounded-[40px] p-8 md:p-10 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 mb-4 flex items-center justify-center">
                <img src={currentSelection.image} alt={currentSelection.title} className="max-w-full max-h-full object-contain" onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/150"; }} />
              </div>
              <p className="text-gray-500 font-medium text-sm text-center">{currentSelection.title}</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Պայմանագրի համար / Համար</label>
                <input type="text" placeholder="Մուտքագրեք համարը" className="w-full px-6 py-4 rounded-2xl bg-[#f8f7fd] border-2 border-transparent focus:border-[#5d22d5] focus:bg-white outline-none font-bold text-lg text-gray-800 transition-all duration-200" />
              </div>
              <button type="submit" className="w-full py-4 bg-[#5d22d5] hover:bg-[#4b19b0] text-white font-black text-lg rounded-2xl shadow-lg transition-all duration-200 uppercase tracking-wider">Հաջորդիվ</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f8f7fd] min-h-screen px-4 py-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-16 font-medium">
          <Link to="/instant-payments" className="hover:text-[#e441c2] transition-colors">Գլխավոր</Link>
          <span>/</span>
          <Link to="/utilities" className="hover:text-[#e441c2] transition-colors">Կոմունալ վճարումներ</Link>
          <span>/</span>
          <span className="text-[#9691b4]">{utilitySlug}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-center text-[#1d1147] mb-16 uppercase tracking-wide">
          {mainUtilities.find(u => u.slug === utilitySlug)?.title || "Վճարում"}
        </h1>
        <div className="max-w-md mx-auto bg-white rounded-[40px] p-8 md:p-10 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)]">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Բաժանորդային քարտ / Համար</label>
              <input type="text" className="w-full px-6 py-4 rounded-2xl bg-[#f8f7fd] border-2 border-transparent focus:border-[#5d22d5] focus:bg-white outline-none font-bold text-lg text-gray-800 transition-all duration-200" />
            </div>
            <button type="submit" className="w-full py-4 bg-[#5d22d5] hover:bg-[#4b19b0] text-white font-black text-lg rounded-2xl shadow-lg transition-all duration-200 uppercase tracking-wider">Հաջորդիվ</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Utilities;