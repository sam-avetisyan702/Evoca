import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import useGetDB from "../hooks/useGetDB";
import { MobileBankingSection } from "./HomeMain";

export const CardsSlider: React.FC = () => {
  const { data: cardsData, loading: cardsLoading } = useGetDB("cards");

  const cards = cardsData
    ? Array.isArray(cardsData)
      ? cardsData
      : Object.values(cardsData)
    : [];

  if (cardsLoading) {
    return (
      <div className="flex justify-center py-10">
        <div className="w-6 h-6 border-3 border-[#6b21ff] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <section className="py-16 w-full">
      <div className="container mx-auto px-4 md:px-[30px]">
        <h2 className="text-[24px] font-bold mb-10 text-[#1a1a1a]">
          Այլ քարտեր
        </h2>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={25}
          slidesPerView={1.5}
          breakpoints={{
            640: { slidesPerView: 2.5 },
            1024: { slidesPerView: 4.5 },
            1280: { slidesPerView: 5.5 },
          }}
          navigation
          className="pb-12 cards-slider-component"
        >
          {cards.map((card: any, index: number) => (
            <SwiperSlide key={index}>
              <div className="group cursor-pointer flex flex-col items-center">
                <div className="aspect-[1.58/1] w-full mb-4 overflow-hidden rounded-xl shadow-sm bg-gray-50">
                  <img
                    src={card.img}
                    alt={card.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="text-center font-bold text-[12px] uppercase text-gray-800 tracking-tight px-2">
                  {card.name}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

const VisaInfiniteMain: React.FC = () => {
  const { data: visaTextsData, loading: textsLoading } = useGetDB("visatexts");

  const visaTexts = visaTextsData
    ? Array.isArray(visaTextsData)
      ? visaTextsData
      : Object.values(visaTextsData)
    : [];

  return (
    <div className="w-full bg-white min-h-screen font-sans">
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="container mx-auto px-4 md:px-[30px] flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="w-full md:w-1/2 z-10">
            <h1 className="text-[36px] md:text-[48px] font-bold text-[#1a1a1a] mb-6">
              Visa Infinite
            </h1>
            <p className="text-[16px] md:text-[18px] text-[#4a4a4a] leading-relaxed max-w-[500px]">
              Visa Infinite-ը Visa վճարային համակարգի ամենաբարձր դասի քարտն է:
            </p>
          </div>
          <div className="w-full md:w-1/2 relative flex justify-center">
            <img
              src="/visa-infinite.png"
              alt="Visa Infinite Card"
              className="w-full max-w-[500px] object-contain drop-shadow-2xl transform md:rotate-[-5deg]"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-[30px]">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="w-full lg:w-3/5">
              <div className="space-y-6 text-[15px] md:text-[16px] text-[#333] leading-[1.7]">
                <p>
                  <span className="font-bold text-[#6b21ff]">
                    Visa Infinite
                  </span>{" "}
                  քարտը տալիս է բազմաթիվ արտոնություններ ոչ միայն Հայաստանում,
                  այլև ամբողջ աշխարհում, ներառյալ՝ քարտատիրոջ և նրա ընտանիքի
                  անդամների ճամփորդական ապահովագրություն, գնումների
                  ապահովագրություն, կոնսիերժ ծառայություն (Telegram, Viber),
                  անվճար մուտք ավելի քան 1,200 օդանավակայանի բիզնես սպասասրահներ
                  աշխարհի 450-ից ավելի քաղաքներում, Speed Pass ծառայություն,
                  ավելի քան 900 լյուքս դասի շքեղ հյուրանոցներում VIP հյուրի
                  կարգավիճակ և բազմաթիվ այլ արտոնություններ:
                </p>
                <p>
                  Մեր{" "}
                  <span className="font-bold text-[#6b21ff]">
                    Visa Infinite
                  </span>{" "}
                  գործընկերները կարող են ստանալ հատուկ արտոնյալ պայմաններով
                  վարկային սահմանաչափ: Սահմանաչափի համար կարելի է դիմել
                  EvocaTOUCH հավելվածի միջոցով, շաբաթվա բոլոր օրերին և ցանկացած
                  ժամի՝ առանց հավելյալ թղթաբանության ու ժամանակ կորցնելու կամ
                  այցելել Բանկի գլխավոր գրասենյակ կամ ցանկացած մասնաճյուղ:
                </p>
              </div>
            </div>

            <div className="w-full lg:w-2/5">
              <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-50 overflow-hidden">
                <div className="flex bg-[#6b21ff] p-4 gap-4 justify-center">
                  {["֏", "$", "€", "₽"].map((curr) => (
                    <span
                      key={curr}
                      className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm"
                    >
                      {curr}
                    </span>
                  ))}
                </div>
                <div className="p-2">
                  {[
                    {
                      val: "1%",
                      desc: "Կանխիկացում բանկի կանխիկացման կետերում",
                    },
                    {
                      val: "1.2%",
                      desc: "Կանխիկացում ԱրՔա անդամ բանկերի կանխիկացման կետերում",
                    },
                    {
                      val: "1.5%",
                      desc: "Կանխիկացում ԱրՔա անդամ չհանդիսացող բանկերի կանխիկացման կետերում",
                      min: "min 2,500 ֏",
                    },
                    { val: "100,000 ֏", desc: "Տարեկան սպասարկում" },
                    {
                      val: "300,000 ֏",
                      desc: "Տարեկան սպասարկում օտարերկրյա քաղաքացիների համար",
                    },
                  ].map((row, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center p-4 border-b border-gray-50 last:border-0"
                    >
                      <div className="flex flex-col">
                        <span className="text-[18px] font-bold text-[#6b21ff]">
                          {row.val}
                        </span>
                        {row.min && (
                          <span className="text-[10px] text-gray-400 font-medium">
                            {row.min}
                          </span>
                        )}
                      </div>
                      <span className="text-[13px] text-right text-gray-600 max-w-[220px]">
                        {row.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#fcfcfc]">
        <div className="container mx-auto px-4 md:px-[30px]">
          <h2 className="text-[28px] font-bold mb-12 text-[#1a1a1a]">
            Քարտի առավելությունները
          </h2>
          <div className="flex flex-col gap-10">
            {textsLoading ? (
              <div className="flex justify-center py-10">
                <div className="w-8 h-8 border-4 border-[#6b21ff] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              visaTexts.map((item: any, index: number) => (
                <div
                  key={index}
                  className="flex gap-8 items-start max-w-4xl border-b border-gray-100 pb-8 last:border-0 max-[1000px]:flex-col"
                >
                  <div className="w-20 h-20 shrink-0 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-gray-100">
                    <img
                      src={item.icon || "/default-icon.png"}
                      alt="icon"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-bold text-[#1a1a1a] text-[20px]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-gray-600 leading-[1.6]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <CardsSlider />
      <MobileBankingSection />
    </div>
  );
};

export default VisaInfiniteMain;
