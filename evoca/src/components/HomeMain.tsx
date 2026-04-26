import React from "react";
import useGetDB from "../hooks/useGetDB";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HomeMain: React.FC = () => {
  const { data: content } = useGetDB("content");

  return (
    <main className="w-full h-[550px] md:h-[650px] lg:h-[750px] overflow-hidden relative">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        effect="fade"
        speed={1200}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="h-full w-full"
      >
        {content && Object.values(content).map((slide: any, index: number) => {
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
                <div className={`z-20 w-full md:flex-1 text-center md:text-left transition-all duration-700 ${isDarkText ? "text-[#1a1a1a]" : "text-white"}`}>
                  <h1 className="text-[clamp(1.8rem,5vw,4.5rem)] font-black mb-4 md:mb-6 leading-[1.1] animate-contentFadeUp">
                    {slide.title}
                  </h1>
                  <p className="text-[clamp(0.9rem,2vw,1.4rem)] mb-6 md:mb-10 opacity-90 font-medium max-w-[550px] mx-auto md:mx-0 leading-relaxed animate-contentFadeUp animation-delay-200">
                    {slide.description}
                  </p>
                  <button className={`px-8 md:px-12 py-3 md:py-4 rounded-full font-bold text-[clamp(0.85rem,1.5vw,1.1rem)] transition-all hover:scale-105 active:scale-95 animate-contentFadeUp animation-delay-400 shadow-lg ${
                    isDarkText ? "bg-[#6b21ff] text-white" : "bg-white text-black"
                  }`}>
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
        .swiper-pagination {
          text-align: left !important;
          padding-left: 8% !important;
          bottom: 40px !important;
          z-index: 50 !important;
        }
        @media (max-width: 768px) {
          .swiper-pagination { 
            text-align: center !important; 
            padding-left: 0 !important;
            bottom: 25px !important;
          }
        }
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #8b5cf6 !important;
          opacity: 0.3;
          margin: 0 6px !important;
          transition: all 0.4s ease;
          border-radius: 50%;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 35px;
          border-radius: 10px;
        }
        @keyframes contentFadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes imageSlideIn {
          from { opacity: 0; transform: scale(0.95) translateX(30px); }
          to { opacity: 1; transform: scale(1) translateX(0); }
        }
        .animate-contentFadeUp { animation: contentFadeUp 0.8s cubic-bezier(0.2, 1, 0.3, 1) forwards; }
        .animate-imageSlideIn { animation: imageSlideIn 1.2s cubic-bezier(0.2, 1, 0.3, 1) forwards; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .swiper-slide:not(.swiper-slide-active) * { opacity: 0; }
      `}</style>
    </main>
  );
};

export default HomeMain;