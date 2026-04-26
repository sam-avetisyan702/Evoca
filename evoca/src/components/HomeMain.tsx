import React, { useState, useEffect } from "react";
import useGetDB from "../hooks/useGetDB";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const personImages = [
  "https://www.evoca.am/img/temp/biometric/face1.png",
  "https://www.evoca.am/img/temp/biometric/face2.png",
  "https://www.evoca.am/img/temp/biometric/face3.png",
];

export const RegistrationSection: React.FC = () => {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % personImages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative flex justify-center items-center h-[400px] md:h-[500px]">
          <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-[#7d2ae8] clip-triangle z-0"></div>

          <div className="absolute w-[320px] h-[320px] md:w-[420px] md:h-[420px] animate-faceContainerRotate opacity-20 z-0">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <polygon
                points="50,5 95,80 5,80"
                fill="none"
                stroke="#7d2ae8"
                strokeWidth="0.5"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          {personImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 z-10 ${
                index === currentImg ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="relative w-[80%] h-[80%] flex items-center justify-center">
                <img
                  src={img}
                  alt="Person"
                  className="max-w-full h-auto object-contain"
                />
                <div className="absolute inset-0 animate-gridPulse flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-[85%] h-[85%]">
                    <path
                      d="M30,30 L50,20 L70,30 L80,50 L70,70 L50,80 L30,70 L20,50 Z"
                      fill="none"
                      stroke="#7d2ae8"
                      strokeWidth="0.4"
                      opacity="0.6"
                    />
                    {[30, 50, 70, 80, 20].map((pos, i) => (
                      <circle key={i} cx={pos} cy={pos} r="1" fill="#7d2ae8" />
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col space-y-6 text-center md:text-left items-center md:items-start">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight">
            Դարձիր Evocabank-ի հաճախորդ բիոմետրիկ նույնականացմամբ
          </h2>
          <p className="text-lg text-slate-600 max-w-xl">
            Սկանավորիր QR կոդը, ներբեռնիր EvocaTOUCH հարմարավետ հավելվածը,
            ստեղծիր քո հաշիվը և ստացիր քարտ։
          </p>

          <div className="flex flex-col items-center md:items-start gap-8 pt-4 w-full">
            <div className="p-4 bg-white border border-gray-100 shadow-2xl rounded-3xl">
              <img
                src="https://www.evoca.am/img/biometric-section-QR-Code.png"
                alt="QR Code"
                className="w-32 h-32 md:w-40 md:h-40"
              />
            </div>
            {/* Կոճակը տեղափոխվեց ներքև */}
            <div className="w-full flex justify-center md:justify-start">
              <button className="bg-[#7d2ae8] text-white font-bold px-12 py-3 rounded-full hover:bg-[#6a24c5] transition-all shadow-lg active:scale-95">
                Իմանալ ավելին
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .clip-triangle {
          clip-path: polygon(50% 100%, 0 0, 100% 0);
          border-radius: 20px;
        }
      `}</style>
    </section>
  );
};

const HomeMain: React.FC = () => {
  const { data: content } = useGetDB("content");

  return (
    <>
      <main className="w-full h-[550px] md:h-[650px] lg:h-[750px] overflow-hidden relative">
        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          effect="fade"
          speed={1200}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="h-full w-full"
        >
          {content &&
            Object.values(content).map((slide: any, index: number) => {
              const isDarkText =
                slide.background_color === "#ffffff" ||
                slide.background_color === "#fff" ||
                slide.background_color === "#e4dfff" ||
                slide.background_color === "#ffdcfb";

              return (
                <SwiperSlide key={index}>
                  <div
                    className="w-full h-full flex flex-col md:flex-row items-center justify-between px-6 md:px-[8%] lg:px-[12%] relative gap-6"
                    style={{ backgroundColor: slide.background_color }}
                  >
                    <div
                      className={`z-20 w-full md:flex-1 text-center md:text-left transition-all duration-700 ${isDarkText ? "text-[#1a1a1a]" : "text-white"}`}
                    >
                      <h1 className="text-[clamp(1.8rem,5vw,4.5rem)] font-black mb-4 md:mb-6 leading-[1.1] animate-contentFadeUp">
                        {slide.title}
                      </h1>
                      <p className="text-[clamp(0.9rem,2vw,1.4rem)] mb-6 md:mb-10 opacity-90 font-medium max-w-[550px] mx-auto md:mx-0 leading-relaxed animate-contentFadeUp animation-delay-200">
                        {slide.description}
                      </p>
                      <button
                        className={`px-8 md:px-12 py-3 md:py-4 rounded-full font-bold text-[clamp(0.85rem,1.5vw,1.1rem)] transition-all hover:scale-105 active:scale-95 animate-contentFadeUp animation-delay-400 shadow-lg ${isDarkText ? "bg-[#6b21ff] text-white" : "bg-white text-black"}`}
                      >
                        {slide.button_text}
                      </button>
                    </div>

                    <div className="z-10 w-full md:w-1/2 h-[45%] md:h-full flex justify-center md:justify-end items-end relative overflow-hidden">
                      <img
                        src={slide.image_url}
                        alt={slide.title}
                        className="h-full md:h-[85%] w-auto object-contain select-none animate-imageSlideIn"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
        </Swiper>

        <style>{`
          .swiper-pagination { text-align: left !important; padding-left: 8% !important; bottom: 40px !important; z-index: 60 !important; }
          @media (max-width: 768px) { .swiper-pagination { text-align: center !important; padding-left: 0 !important; bottom: 25px !important; } }
          .swiper-pagination-bullet { width: 10px; height: 10px; background: #8b5cf6 !important; opacity: 0.3; margin: 0 6px !important; transition: all 0.4s ease; border-radius: 50%; }
          .swiper-pagination-bullet-active { opacity: 1; width: 35px; border-radius: 10px; }
          
          @keyframes contentFadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes imageSlideIn { from { opacity: 0; transform: scale(0.95) translateX(30px); } to { opacity: 1; transform: scale(1) translateX(0); } }
          @keyframes faceContainerRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes gridPulse { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.8; transform: scale(1.05); } }
          
          .animate-contentFadeUp { animation: contentFadeUp 0.8s cubic-bezier(0.2, 1, 0.3, 1) forwards; }
          .animate-imageSlideIn { animation: imageSlideIn 1.2s cubic-bezier(0.2, 1, 0.3, 1) forwards; }
          .animate-faceContainerRotate { animation: faceContainerRotate 25s linear infinite; }
          .animate-gridPulse { animation: gridPulse 3s ease-in-out infinite; }
          .animation-delay-200 { animation-delay: 0.2s; }
          .animation-delay-400 { animation-delay: 0.4s; }
          .swiper-slide:not(.swiper-slide-active) * { opacity: 0; }
        `}</style>
      </main>

      <RegistrationSection />
    </>
  );
};

export default HomeMain;
