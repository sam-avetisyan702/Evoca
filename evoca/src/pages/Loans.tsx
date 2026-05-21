import React, { useState } from "react";
import useGetDB from "../hooks/useGetDB";

interface Feature {
  label: string;
  value: string;
  subtext?: string;
}

interface CardItem {
  id: number;
  title: string;
  image: string;
  description: string;
  category: string;
  features?: Feature[];
}

const Loans: React.FC = () => {
  const { data: cards, loading } = useGetDB<CardItem>("loanscards");
  const [filter, setFilter] = useState("Բոլորը");
  const [selectedCard, setSelectedCard] = useState<CardItem | null>(null);

  const categories = [
    { label: "Բոլորը", value: "Բոլորը", icon: null },
    { label: "Պրեմիում", value: "Premium", icon: null },
    { label: "Նվեր քարտեր", value: "Gift", icon: null },
    { label: "Թվային քարտեր", value: "Digital", icon: null },
    { label: "arca", value: "arca", icon: "arca-icon.png" },
    { label: "visa", value: "visa", icon: "visa-icon.png" },
    { label: "mastercard", value: "mastercard", icon: "mastercard-icon.png" },
    { label: "unionpay", value: "unionpay", icon: "unionpay-icon.png" },
  ];

  const filteredCards = (cards || []).filter((card) => {
    if (filter === "Բոլորը") return true;
    if (["Premium", "Gift", "Digital"].includes(filter)) {
      return card.category === filter;
    }
    return (
      card.title?.toLowerCase().includes(filter.toLowerCase()) ||
      card.image?.toLowerCase().includes(filter.toLowerCase())
    );
  });

  if (loading) {
    return (
      <div className="pt-40 text-center font-bold text-[#6b21ff]">
        Բեռնվում է...
      </div>
    );
  }

  if (selectedCard) {
    return (
      <div className="max-w-[1000px] mx-auto px-4 md:px-10 py-14 font-sans text-black bg-white min-h-screen">
        <button
          onClick={() => setSelectedCard(null)}
          className="flex items-center gap-2 text-[#6b21ff] font-bold mb-8 group"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
          Հետ վերադառնալ
        </button>

        <div className="w-full max-w-[500px] mx-auto mb-10">
          <img
            src={`/${selectedCard.image?.replace(/^\//, "")}`}
            alt={selectedCard.title}
            className="w-full h-auto drop-shadow-2xl object-contain"
          />
        </div>

        <h1 className="text-[36px] md:text-[44px] font-black text-gray-900 mb-6 leading-tight text-center lg:text-left">
          {selectedCard.title}
        </h1>

        <p className="text-gray-600 text-[17px] md:text-[19px] leading-relaxed mb-12 border-b border-gray-100 pb-10">
          {selectedCard.description}
        </p>

        {selectedCard.features && selectedCard.features.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 bg-[#fdfbff] border border-[#6b21ff]/10 rounded-[28px] p-8 md:p-10 shadow-sm">
            {selectedCard.features.map((feat, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  idx !== selectedCard.features!.length - 1 &&
                  "border-b sm:border-b-0 sm:border-r border-gray-100 pb-6 sm:pb-0 sm:pr-4"
                }`}
              >
                <span className="text-[13px] text-gray-400 uppercase font-extrabold tracking-wider mb-2 block">
                  {feat.label}
                </span>
                <span className="text-[32px] md:text-[38px] font-black text-[#6b21ff] leading-none block">
                  {feat.value}
                </span>
                {feat.subtext && (
                  <span className="text-[14px] mt-3 font-semibold text-gray-700 block leading-tight">
                    {feat.subtext}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-10 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 md:px-[30px]">
        <h1 className="text-[32px] md:text-[40px] font-bold text-[#1a1a1a] mb-12">
          Քարտեր
        </h1>

        <div className="flex flex-wrap gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`h-10 px-6 rounded-full flex items-center justify-center transition-all font-medium text-[14px] ${
                filter === cat.value
                  ? "bg-[#6b21ff] text-white"
                  : "bg-[#f2f2f2] text-[#666] hover:bg-gray-200"
              }`}
            >
              {cat.icon ? (
                <img
                  src={`/${cat.icon}`}
                  alt={cat.label}
                  className="h-4 object-contain"
                />
              ) : (
                cat.label
              )}
            </button>
          ))}
        </div>

        <div className="space-y-32">
          {filteredCards.length === 0 ? (
            <p className="text-center text-gray-400 text-[16px]">
              Քարտեր չեն գտնվել
            </p>
          ) : (
            filteredCards.map((card) => (
              <div
                key={card.id}
                className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16"
              >
                <div className="w-full lg:w-[450px] shrink-0">
                  <img
                    src={`/${card.image?.replace(/^\//, "")}`}
                    alt={card.title}
                    className="w-full h-auto drop-shadow-xl max-[1024px]:w-[350px] h-[226px]"
                  />
                </div>

                <div className="flex-1">
                  <h2 className="text-[32px] md:text-[42px] font-bold text-[#1a1a1a] mb-6">
                    {card.title}
                  </h2>
                  <p className="text-[16px] text-[#444] mb-10 leading-relaxed max-w-2xl">
                    {card.description}
                  </p>

                  {card.features && card.features.length > 0 && (
                    <div className="flex flex-wrap gap-x-12 gap-y-8 mb-12">
                      {card.features.map((feat, idx) => (
                        <div key={idx} className="max-w-[200px]">
                          <p className="text-[13px] text-gray-500 mb-1 font-medium">
                            {feat.label}
                          </p>
                          <p className="text-[28px] md:text-[34px] font-bold text-[#6b21ff] leading-none mb-2">
                            {feat.value}
                          </p>
                          {feat.subtext && (
                            <p className="text-[12px] text-gray-600 leading-tight">
                              {feat.subtext}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setSelectedCard(card);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="bg-[#f0eaff] text-[#6b21ff] px-8 py-3 rounded-full font-bold text-[15px] flex items-center gap-2 hover:bg-[#6b21ff] hover:text-white transition-all"
                  >
                    Մանրամասն
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Loans;
