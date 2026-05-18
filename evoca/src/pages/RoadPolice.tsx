import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

const RoadPolice: React.FC = () => {
  const { ticketSlug } = useParams<{ ticketSlug: string }>();
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  if (!ticketSlug) {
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
            <span className="text-[#9691b4]">ՃՈ վճարներ</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-16 uppercase tracking-wide">
            ՃՈ վճարներ
          </h1>

          <div className="flex justify-center max-w-4xl mx-auto">
            <Link
              to="/road-police/speed-cameras"
              className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center 
                         shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] transition-all duration-300 
                         cursor-pointer w-full sm:w-[320px] min-h-[260px] border-2 border-transparent 
                         hover:shadow-[0_20px_60px_-15px_rgba(93,34,213,0.1)] hover:transform hover:-translate-y-1"
            >
              <div className="w-28 h-24 mb-6 flex items-center justify-center">
                <img
                  src="/roadpolice.png"
                  alt="Արագաչափեր և տեսախցիկներ"
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://via.placeholder.com/150";
                  }}
                />
              </div>
              <p className="text-[#1a1a1a] font-bold text-center text-base px-2 leading-snug">
                Արագաչափեր և<br />
                տեսախցիկներ
              </p>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (ticketSlug === "speed-cameras") {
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
              to="/road-police"
              className="hover:text-[#5d22d5] transition-colors"
            >
              ՃՈ վճարներ
            </Link>
            <span>/</span>
            <span className="text-[#9691b4]">Արագաչափեր և տեսախցիկներ</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-center text-[#1a1a1a] mb-12 uppercase tracking-wide">
            Արագաչափեր և տեսախցիկներ
          </h1>

          <div className="max-w-md mx-auto bg-white rounded-[40px] p-8 md:p-10 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                  * Որոշման համար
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
                Շարունակել
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default RoadPolice;
