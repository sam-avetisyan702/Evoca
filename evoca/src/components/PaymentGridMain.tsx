import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentGrid: React.FC = () => {
  const navigate = useNavigate();

  const paymentItems = [
    { id: 1, title: "EVOCABANK", image: "/evoca.png", link: "/evocabank" },
    {
      id: 2,
      title: "ՄԻՋԱԶԳԱՅԻՆ ԲՋՋԱՅԻՆ ՕՊԵՐԱՏՈՐՆԵՐ",
      image: "/international.png",
      link: "/international-operators",
    },
    {
      id: 3,
      title: "ԿՈՄՈՒՆԱԼ ՎՃԱՐՈՒՄՆԵՐ",
      image: "/utility.png",
      link: "/utilities",
    },
    {
      id: 4,
      title: "ԻՆՏԵՐՆԵՏ ԵՎ TV",
      image: "/internettv.png",
      link: "/internet-tv",
    },
    {
      id: 5,
      title: "ՃՈ ՎՃԱՐՆԵՐ",
      image: "/roadpolice.png",
      link: "/road-police",
    },
    {
      id: 6,
      title: "ՎԱՐԿԱՅԻՆ ԿԱԶՄԱԿԵՐՊՈՒԹՅՈՒՆՆԵՐ",
      image: "/loan.png",
      link: "/loan-organizations",
    },
    { id: 7, title: "ՄԻՋՈՑԱՌՈՒՄՆԵՐ", image: "/event.png", link: "#" },
  ];

  return (
    <div className="bg-[#f8f7fd] min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-16 uppercase tracking-wide">
          Գլխավոր
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {paymentItems.map((item) => (
            <div
              key={item.id}
              onClick={() => item.link !== "#" && navigate(item.link)}
              className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center 
                         shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] 
                         transition-all duration-300 cursor-pointer min-h-[280px]
                         hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)]
                         hover:transform hover:-translate-y-1"
            >
              <div className="w-24 h-24 mb-8 flex items-center justify-center">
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
              <p className="text-[#5d22d5] font-black text-center text-sm md:text-base tracking-wider leading-snug px-4">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentGrid;
