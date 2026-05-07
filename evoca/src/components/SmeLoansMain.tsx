import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { MobileBankingSection } from "./HomeMain";
import useGetDB from "../hooks/useGetDB";

const SmeLoansMain: React.FC = () => {
  const { data: sliderData, loading } = useGetDB("sliderdata");

  const slides = sliderData
    ? Array.isArray(sliderData)
      ? sliderData
      : Object.values(sliderData)
    : [];

  return (
    <div className="w-full bg-white">
      <section className="py-12 md:py-20 container mx-auto px-4 md:px-[30px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-[28px] md:text-[36px] font-black mb-4 uppercase leading-tight text-[#1a1a1a]">
              Փոքր և միջին բիզնեսի <br className="hidden md:block" />{" "}
              վարկավորումներ
            </h1>
            <p className="text-[15px] md:text-[16px] text-gray-500 leading-relaxed mb-8 max-w-[500px]">
              Առաջարկում ենք փոքր և միջին բիզնես վարկեր: Լրացրեք Online հայտը և
              Ձեր անհատական բիզնես խորհրդատուն կապ կհաստատի Ձեզ հետ:
            </p>
            <button className="bg-[#6b21ff] text-white px-8 py-3 rounded-full font-bold text-[14px] uppercase tracking-wide hover:bg-[#5a1cd9] transition-all shadow-lg active:scale-95">
              Դիմել հիմա
            </button>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative group">
              <img
                src="/560x400.png"
                alt="Business Loans"
                className="w-full h-auto rounded-[30px] shadow-xl relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#6b21ff]/5 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#330066]/5 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#fcfcfc] overflow-hidden border-y border-gray-50">
        <div className="container mx-auto px-4 md:px-[30px] mb-10">
          <div className="flex flex-col items-start">
            <h2 className="text-[24px] md:text-[28px] font-black text-[#1a1a1a] uppercase italic">
              Այլ վարկեր
            </h2>
            <div className="w-12 h-1 bg-[#6b21ff] mt-2 rounded-full"></div>
          </div>
        </div>

        <div className="px-4 md:px-[30px]">
          {slides.length > 0 ? (
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1.3}
              loop={slides.length > 1}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true, dynamicBullets: true }}
              navigation={true}
              breakpoints={{
                640: { slidesPerView: 2.5 },
                1024: { slidesPerView: 3.5 },
                1440: { slidesPerView: 4.5 },
              }}
              className="pb-16 evocago-slider"
            >
              {slides.map((item: any, index: number) => (
                <SwiperSlide key={index}>
                  <div className="flex flex-col group cursor-pointer h-full">
                    <div className="w-full aspect-square rounded-[24px] overflow-hidden shadow-sm mb-4 border border-gray-100 relative">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="text-center px-1">
                      <h4 className="text-[14px] md:text-[15px] font-bold text-gray-700 group-hover:text-[#6b21ff] transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : loading ? (
            <div className="flex justify-center py-10">
              <div className="w-8 h-8 border-2 border-[#6b21ff] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="text-center py-10 text-gray-400 text-sm">
              Տվյալներ չկան
            </div>
          )}
        </div>
      </section>

      <MobileBankingSection />
    </div>
  );
};

export default SmeLoansMain;
