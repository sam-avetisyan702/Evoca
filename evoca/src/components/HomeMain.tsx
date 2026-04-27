import React from "react";
import useGetDB from "../hooks/useGetDB";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export const CaesarCombinedSection: React.FC = () => {
  const menuItems = [
    {
      id: "digital",
      tag: "թվային քարտ",
      title: "Evoca Digital քարտ",
      text: "Evoca Digital քարտին կարող ես պատվիրել EvocaTOUCH հավելվածով, ներբեռնելով այն App Store-ից և Google Play-ից:",
    },
    {
      id: "gift",
      tag: "նվեր քարտ",
      title: "Evoca Gift Card",
      text: "Գնիր Evoca Gift Card, և լավագույն նվերը պատրաստ է, քանի որ քո մտերիմն է ընտրում իրեն անհրաժեշտ նվերը:",
    },
    {
      id: "touch",
      tag: "նոր հավելված",
      title: "EvocaTOUCH 2",
      text: "EvocaTOUCH 2-ը պարզապես բանկային հավելված չէ, այլ ֆինանսական գործիք, որի օգնությամբ կյանքդ դառնալու է առավել հարմարավետ:",
    },
    {
      id: "payment",
      tag: "օնլայն վճարումներ",
      title: "Արագ օնլայն վճարումներ",
      text: "Կատարիր քո վճարումները վայրկյանների ընթացքում Evocabank-ի օնլայն տիրույթում՝ արագ և անվտանգ ռեժիմով՝ շուրջօրյա 24/7:",
    },
  ];

  const details = [...Array(30)];

  return (
    <section className="w-full min-h-screen bg-[#5d16d1] relative flex items-center justify-center py-12 md:py-20 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-20">
          {[...Array(64)].map((_, i) => (
            <div
              key={i}
              className="border-[0.5px] border-white/30 flex items-center justify-center"
            >
              <div className="w-[2px] h-[2px] bg-white rounded-full"></div>
            </div>
          ))}
        </div>

        {details.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              scale: [1, 1.5, 1],
              rotate: [0, 180],
            }}
            transition={{ duration: 5 + Math.random() * 10, repeat: Infinity }}
            className="absolute text-white/40 font-bold"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          >
            {i % 4 === 0 ? (
              <div className="w-12 h-1 bg-white/30 rotate-45" />
            ) : i % 4 === 1 ? (
              <div className="w-6 h-6 border-2 border-pink-400/40 rounded-sm" />
            ) : i % 4 === 2 ? (
              <svg
                width="40"
                height="20"
                viewBox="0 0 40 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M0 10 L10 0 L20 10 L30 0 L40 10" />
              </svg>
            ) : (
              <div className="text-xl">×</div>
            )}
          </motion.div>
        ))}

        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between py-10 opacity-30">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="w-full flex justify-around overflow-hidden whitespace-nowrap"
            >
              {[...Array(10)].map((_, j) => (
                <span
                  key={j}
                  className="text-white/10 text-8xl font-black select-none"
                >
                  EVOCA
                </span>
              ))}
            </div>
          ))}
        </div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] border-[2px] border-dashed border-white/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] border-[2px] border-white/10 rounded-full"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] px-4 md:px-12 grid grid-cols-1 lg:grid-cols-[1.1fr_1.9fr] gap-8 md:gap-12 items-center">
        <div className="absolute lg:relative bottom-[-20px] left-[-40px] lg:bottom-auto lg:left-auto w-[85%] sm:w-[70%] md:w-[60%] lg:w-full z-0 lg:z-10 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
          >
            <img
              src="/cezr.webp"
              alt="Statue"
              className="w-full h-auto object-contain opacity-40 lg:opacity-100 scale-100 lg:scale-125 origin-left-bottom filter grayscale brightness-75 contrast-150 mix-blend-overlay lg:mix-blend-normal"
            />
          </motion.div>
        </div>

        <div className="flex flex-col space-y-8 md:space-y-12 relative z-20">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-[2.8rem] md:text-[4.5rem] font-black leading-tight text-center lg:text-left drop-shadow-2xl"
          >
            Լավագույնը <br className="hidden lg:block" /> Evocabank-ից
          </motion.h1>

          <div className="hidden min-[801px]:grid grid-cols-2 gap-6">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="group relative bg-white/95 backdrop-blur-md rounded-[45px] p-10 min-h-[280px] transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.3)] hover:-translate-y-2 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#5d16d1]/10 rounded-full blur-2xl group-hover:bg-[#5d16d1]/20 transition-all" />
                <div className="relative z-10">
                  <span className="inline-block px-5 py-1.5 bg-purple-50 text-[#5d16d1] text-[11px] font-extrabold rounded-full mb-5 uppercase tracking-wider">
                    {item.tag}
                  </span>
                  <h3 className="text-2xl font-black text-[#1a1a1a] mb-4 group-hover:text-[#5d16d1] transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-[15px] leading-relaxed line-clamp-3">
                    {item.text}
                  </p>
                </div>
                <div className="flex justify-end mt-4 relative z-10">
                  <div className="w-12 h-12 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center cursor-pointer group-hover:bg-[#5d16d1] group-hover:border-[#5d16d1] transition-all duration-300">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-black group-hover:text-white transition-colors"
                    >
                      <path
                        d="M5 12h14M12 5l7 7-7 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="block min-[801px]:hidden w-full px-2">
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1.1}
              className="pb-14"
              breakpoints={{
                500: { slidesPerView: 1.3 },
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 1.8 },
              }}
            >
              {menuItems.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="bg-white/95 backdrop-blur-md rounded-[40px] p-8 min-h-[260px] shadow-xl flex flex-col justify-between h-full">
                    <div>
                      <span className="inline-block px-4 py-1 bg-purple-50 text-[#5d16d1] text-[10px] font-bold rounded-full mb-4 uppercase">
                        {item.tag}
                      </span>
                      <h3 className="text-xl font-black text-[#1a1a1a] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-4">
                        {item.text}
                      </p>
                    </div>
                    <div className="flex justify-end mt-4">
                      <div className="w-10 h-10 border-2 border-gray-100 rounded-full flex items-center justify-center">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="black"
                          strokeWidth="3"
                        >
                          <path
                            d="M5 12h14M12 5l7 7-7 7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export const RegistrationSection: React.FC = () => {
  const [currentImg, setCurrentImg] = React.useState(0);
  const { data: facesData } = useGetDB("faces");
  const faceImages = facesData
    ? Object.values(facesData).map((f: any) => f.img)
    : [];

  React.useEffect(() => {
    if (faceImages.length > 0) {
      const interval = setInterval(() => {
        setCurrentImg((prev) => (prev + 1) % faceImages.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [faceImages.length]);

  return (
    <section className="w-full bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="relative flex justify-center items-center h-[350px] md:h-[500px]">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-[280px] md:w-[400px] h-[280px] md:h-[400px] bg-[#5d16d1] rounded-[80px] shadow-2xl"
          />
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImg}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.8 }}
                className="absolute flex items-center justify-center"
              >
                {faceImages[currentImg] && (
                  <img
                    src={`https://www.evoca.am/img/temp/biometric/${faceImages[currentImg]}`}
                    className="w-[240px] md:w-[350px] h-auto object-contain z-20"
                    alt="Face"
                  />
                )}
                <div className="absolute inset-0 z-30 flex items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-[85%] h-[85%] text-white/50"
                  >
                    <motion.path
                      d="M20,30 L50,15 L80,30 L80,70 L50,85 L20,70 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                      animate={{ pathLength: [0, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </svg>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-tight">
            Դարձիր Evocabank-ի հաճախորդ բիոմետրիկ նույնականացմամբ
          </h2>
          <p className="text-gray-500 text-lg">
            Սկանավորի՛ր QR կոդը, ներբեռնի՛ր EvocaTOUCH հարմարավետ հավելվածը և
            ստացի՛ր քո քարտը:
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <img
              src="https://www.evoca.am/img/biometric-section-QR-Code.png"
              className="w-32 h-32 md:w-40 md:h-40 shadow-xl rounded-[30px] bg-white p-3"
              alt="QR"
            />
            <button className="px-12 py-5 bg-[#5d16d1] text-white rounded-full font-black text-xl hover:shadow-2xl transition-all active:scale-95">
              Իմանալ ավելին
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const HomeMain: React.FC = () => {
  const { data: content } = useGetDB("content");

  return (
    <div className="w-full">
      <main className="w-full h-[650px] md:h-[800px] relative overflow-hidden rounded-bl-[100px] md:rounded-bl-[180px]">
        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          className="h-full w-full"
        >
          {content &&
            Object.values(content).map((slide: any, index: number) => (
              <SwiperSlide key={index}>
                <div
                  className="w-full h-full flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-[10%]"
                  style={{ backgroundColor: slide.background_color }}
                >
                  <div className="w-full md:w-1/2 space-y-6 text-white z-10">
                    <h1 className="text-4xl md:text-7xl font-black leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-2xl opacity-90">
                      {slide.description}
                    </p>
                    <button className="px-12 py-5 bg-white text-[#5d16d1] rounded-full font-black text-xl shadow-xl">
                      {slide.button_text}
                    </button>
                  </div>
                  <div className="hidden md:block w-1/2 h-[80%]">
                    <img
                      src={slide.image_url}
                      className="w-full h-full object-contain"
                      alt="Hero"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      </main>
      <RegistrationSection />
      <CaesarCombinedSection />
      <style>{`
        .swiper-pagination-bullet { background: white !important; width: 12px; height: 12px; }
        .swiper-pagination-bullet-active { width: 40px; border-radius: 6px; }
        .swiper-pagination { bottom: 40px !important; }
      `}</style>
    </div>
  );
};

export default HomeMain;
