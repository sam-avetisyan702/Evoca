import React from "react";

import { Link, useNavigate } from "react-router-dom";

const EvocaBank: React.FC = () => {
  const navigate = useNavigate();

  const options = [
    {
      id: 1,

      title: "Վարկի մարում",

      image: "/Account-Replenishment.png",

      link: "/evocabank/repayment",
    },

    {
      id: 2,

      title: "Հաշվի համալրում",

      image: "/Account-Replenishment.png",

      link: "/evocabank/account-replenishment",
    },

    {
      id: 3,

      title: "Քարտի համալրում",

      image: "/cardtocard.png",

      link: "/evocabank/card-replenishment",
    },
  ];

  return (
    <div className="bg-[#f8f7fd] min-h-screen px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-sm text-[#7e7e7e] mb-12 font-medium">
          <Link
            to="/instant-payments"
            className="hover:text-[#5d22d5] transition-colors"
          >
            Գլխավոր
          </Link>

          <span>/</span>

          <span className="text-[#1a1a1a]">EVOCABANK</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-black text-center text-[#5d22d5] mb-16 uppercase tracking-wide">
          EVOCABANK
        </h1>

        <div className="flex flex-wrap justify-center gap-6">
          {options.map((item) => (
            <div
              key={item.id}
              onClick={() => item.link !== "#" && navigate(item.link)}
              className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center

                         shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)]

                         transition-all duration-300 cursor-pointer

                         w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]

                         min-h-[280px] border-2 border-transparent

                         hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)]

                         hover:transform hover:-translate-y-1"
            >
              <div className="w-24 h-24 mb-8 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[200px] h-[200px] object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;

                    target.src = "https://via.placeholder.com/150";
                  }}
                />
              </div>

              <p className="text-[#1a1a1a] font-bold text-center text-lg px-2">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EvocaBank;
