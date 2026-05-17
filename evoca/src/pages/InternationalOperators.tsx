import React from "react";
import { Link, useNavigate } from "react-router-dom";

const InternationalOperators: React.FC = () => {
  const navigate = useNavigate();

  const operators = [
    { id: 1, title: "Goodline", image: "/goodline.png", slug: "goodline" },
    { id: 2, title: "Yota", image: "/yota.png", slug: "yota" },
    { id: 3, title: "Վրացական", image: "/georgian.png", slug: "georgian" },
    { id: 4, title: "Ռուսական", image: "/russian.png", slug: "russian" },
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
          <span className="text-[#1a1a1a]">Միջազգային բջջային օպերատորներ</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-16 uppercase tracking-wide">
          Միջազգային բջջային օպերատորներ
        </h1>

        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {operators.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/international-operators/${item.slug}`)}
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
};

export default InternationalOperators;
