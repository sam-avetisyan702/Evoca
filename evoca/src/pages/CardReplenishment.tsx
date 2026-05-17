import React, { useState } from "react";
import { Link } from "react-router-dom";

const CardReplenishment: React.FC = () => {
  const [cardNumber, setCardNumber] = useState("");

  return (
    <div className="bg-[#f8f7fd] min-h-screen px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-sm text-[#7e7e7e] mb-16 font-medium">
          <Link to="/" className="hover:text-[#5d22d5] transition-colors">
            Գլխավոր
          </Link>
          <span>/</span>
          <Link
            to="/evocabank"
            className="hover:text-[#5d22d5] transition-colors"
          >
            EVOCABANK
          </Link>
          <span>/</span>
          <span className="text-[#1a1a1a]">Քարտի համալրում</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-8 uppercase tracking-wide">
          Քարտի համալրում
        </h1>

        <div className="max-w-md mx-auto bg-white rounded-[32px] p-8 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)]">
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#7e7e7e] text-center mb-3">
              Քարտի համար
            </label>
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="____ ____ ____ ____"
              className="w-full bg-[#f8f7fd] text-[#1a1a1a] font-medium text-center py-3.5 px-4 rounded-xl border border-transparent focus:border-[#5d22d5] focus:bg-white outline-none transition-all"
            />
          </div>

          <button className="w-full bg-[#5d22d5] hover:bg-[#4b1ab3] text-white font-bold py-3.5 px-4 rounded-xl transition-colors shadow-lg shadow-[#5d22d5]/20">
            Շարունակել
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardReplenishment;
