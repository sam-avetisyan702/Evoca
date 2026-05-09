import React from "react";
import { MobileBankingSection } from "./HomeMain";
import { CardsSlider } from "./VisaInfiniteMain";
const McGoldMain: React.FC = () => {
  return (
    <div className="w-full overflow-x-hidden bg-white text-[#333] font-sans">
      <section className="bg-[#f8f9fb] px-4 sm:px-6 lg:px-24 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight break-words">
              Mastercard Gold
            </h1>

            <p className="text-base sm:text-lg text-gray-500 italic mt-5 leading-relaxed break-words">
              Ընդգծիր կարգավիճակդ քո Mastercard Gold քարտով:
            </p>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end min-w-0">
            <img
              src="/415x261 (24).png"
              alt="Mastercard Gold"
              className="w-full max-w-[450px] h-auto object-contain drop-shadow-xl rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-24 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-10 xl:gap-16">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap border-b border-gray-200 mb-8 gap-y-2">
              <button className="border-b-2 border-purple-600 pb-4 font-bold text-purple-600 px-4 text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap">
                Քարտի մասին
              </button>

              <button className="text-gray-400 pb-4 px-4 text-xs sm:text-sm hover:text-purple-600 transition-colors whitespace-nowrap">
                Սակագներ և դրույթներ
              </button>
            </div>

            <div className="space-y-6 text-[15px] sm:text-[17px] leading-relaxed break-words">
              <p>
                <strong className="text-purple-700">
                  Mastercard Gold քարտը
                </strong>{" "}
                Mastercard միջազգային վճարահաշվարկային համակարգի պրեմիում դասի
                չիպային քարտ է, որն ունի դրամական միջոցների անվտանգության
                ապահովման բարձր մակարդակ:
              </p>

              <p>
                Քարտը կարող ես պատվիրել և ստանալ առանց Բանկ այցելելու՝{" "}
                <strong>EvocaTOUCH</strong> հավելվածի միջոցով՝ նշելով այն
                հասցեն, որտեղից կցանկանաս ստանալ քարտը:
              </p>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-[28px] sm:rounded-[35px] border border-gray-100 shadow-[0_10px_50px_rgba(0,0,0,0.05)] p-6 sm:p-8 lg:p-10 h-full">
              <div className="flex flex-wrap gap-3 mb-10">
                {["֏", "$", "€", "₽"].map((curr) => (
                  <button
                    key={curr}
                    className="w-10 h-10 flex items-center justify-center bg-purple-600 text-white rounded-full text-sm font-bold shadow-md transition-transform hover:scale-105"
                  >
                    {curr}
                  </button>
                ))}
              </div>

              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
                  <div className="text-2xl sm:text-3xl font-black text-purple-700 whitespace-nowrap">
                    0%
                  </div>

                  <div className="text-left sm:text-right text-xs sm:text-sm text-gray-500 leading-relaxed max-w-full sm:max-w-[220px] break-words">
                    Կանխիկացում բանկի կանխիկացման կետերում մինչև 1 մլն ֏
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
                  <div className="text-2xl sm:text-3xl font-black text-purple-700 whitespace-nowrap">
                    15,000 ֏
                  </div>

                  <div className="text-left sm:text-right text-xs sm:text-sm text-gray-500 break-words">
                    Տարեկան սպասարկում
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative w-full min-h-[350px] sm:min-h-[420px] flex items-center justify-center text-center px-4 sm:px-8 py-12 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url('/1920x527.jpg')",
        }}
      >
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-md border border-white/20 rounded-[28px] p-6 sm:p-10">
          <h2 className="text-white text-xl sm:text-2xl md:text-4xl font-extrabold leading-snug break-words">
            Պատվիրիր քո Mastercard Gold քարտը EvocaTOUCH հավելվածի օգնությամբ և
            ստացիր այն անվճար առաքմամբ
          </h2>
        </div>
      </section>

      <CardsSlider />
      <MobileBankingSection />
    </div>
  );
};

export default McGoldMain;
