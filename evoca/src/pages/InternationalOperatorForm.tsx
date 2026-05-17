import React, { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

const InternationalOperatorForm: React.FC = () => {
  const { operatorName } = useParams<{ operatorName: string }>();
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");

  const getOperatorDetails = (slug: string | undefined) => {
    switch (slug?.toLowerCase()) {
      case "goodline":
        return { title: "Goodline", label: "Goodline", isSubMenu: false };
      case "yota":
        return { title: "Yota", label: "Yota", isSubMenu: false };
      case "georgian":
        return { title: "Վրացական", label: "Վրացական", isSubMenu: true };
      case "russian":
        return { title: "Ռուսական", label: "Ռուսական", isSubMenu: false };
      default:
        return { title: "Օպերատոր", label: "Օպերատոր", isSubMenu: false };
    }
  };

  const currentOperator = getOperatorDetails(operatorName);

  const georgianSubOperators = [
    { id: 1, title: "Geocell", image: "/geocell.png", slug: "geocell" },
    { id: 2, title: "Magti", image: "/magti.png", slug: "magti" },
    { id: 3, title: "Magti", image: "/magti.png", slug: "magti-2" },
  ];

  if (currentOperator.isSubMenu) {
    return (
      <div className="bg-[#fcfbfe] min-h-screen flex flex-col font-sans">
        <div className="px-4 py-6 md:py-10 max-w-7xl mx-auto w-full flex-grow">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-20 font-medium">
            <Link
              to="/instant-payments"
              className="hover:text-[#e441c2] transition-colors"
            >
              Գլխավոր
            </Link>
            <span>/</span>
            <Link
              to="/international-operators"
              className="hover:text-[#e441c2] transition-colors"
            >
              Միջազգային բջջային օպերատորներ
            </Link>
            <span>/</span>
            <span className="text-[#9691b4]">{currentOperator.label}</span>
          </div>

          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-black text-[#1d1147] tracking-tight uppercase">
              {currentOperator.title}
            </h1>
          </div>

          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {georgianSubOperators.map((item) => (
              <div
                key={item.id}
                onClick={() =>
                  navigate(`/international-operators/${item.slug}`)
                }
                className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center 
                           shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] 
                           transition-all duration-300 cursor-pointer 
                           w-full sm:w-[calc(50%-12px)] lg:w-[260px]
                           min-h-[240px] border-2 border-transparent
                           hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)]
                           hover:transform hover:-translate-y-1"
              >
                <div className="w-32 h-20 mb-6 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://via.placeholder.com/150";
                    }}
                  />
                </div>
                <p className="text-[#1a1a1a] font-bold text-center text-base px-2">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const getSubOperatorTitle = (slug: string | undefined) => {
    if (slug === "geocell") return "Geocell";
    if (slug === "magti" || slug === "magti-2") return "Magti";
    return currentOperator.title;
  };

  const getSubOperatorLabel = (slug: string | undefined) => {
    if (slug === "geocell") return "Geocell";
    if (slug === "magti" || slug === "magti-2") return "Magti";
    return currentOperator.label;
  };

  const isGeorgianSub =
    operatorName === "geocell" ||
    operatorName === "magti" ||
    operatorName === "magti-2";

  return (
    <div className="bg-[#fcfbfe] min-h-screen flex flex-col justify-between font-sans">
      <div className="px-4 py-6 md:py-10 max-w-7xl mx-auto w-full flex-grow">
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs md:text-sm text-[#a39bc4] mb-12 md:mb-20 font-medium">
          <Link
            to="/instant-payments"
            className="hover:text-[#e441c2] transition-colors"
          >
            Գլխավոր
          </Link>
          <span>/</span>
          <Link
            to="/international-operators"
            className="hover:text-[#e441c2] transition-colors"
          >
            Միջազգային բջջային օպերատորներ
          </Link>
          {isGeorgianSub && (
            <>
              <span>/</span>
              <Link
                to="/international-operators/georgian"
                className="hover:text-[#e441c2] transition-colors"
              >
                Վրացական
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-[#9691b4]">
            {getSubOperatorLabel(operatorName)}
          </span>
        </div>

        <div className="max-w-4xl mx-auto text-center mb-10 md:mb-14">
          <h1 className="text-3xl md:text-5xl font-black text-[#1d1147] tracking-tight">
            {getSubOperatorTitle(operatorName)}
          </h1>
        </div>

        <div className="max-w-[460px] mx-auto bg-white rounded-[32px] p-8 md:p-10 shadow-[0_20px_50px_rgba(93,34,213,0.03)] border border-[#f1effb]">
          <div className="mb-8">
            <label className="block text-xs md:text-sm font-semibold text-[#6a5f93] text-center mb-3">
              * Հեռախոսահամար
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full bg-[#f8f7fd] text-[#1d1147] font-bold text-center py-3.5 px-5 rounded-2xl border-2 border-transparent focus:border-[#a370f7] focus:bg-white outline-none transition-all text-base md:text-lg shadow-inner"
            />
          </div>

          <button className="w-full bg-[#651fff] hover:bg-[#5316df] text-white font-extrabold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-[#651fff]/20 text-sm md:text-base tracking-wide uppercase active:scale-[0.99]">
            Շարունակել
          </button>
        </div>
      </div>
    </div>
  );
};

export default InternationalOperatorForm;
