import React, { useState, useEffect } from "react";
import useGetDB from "../hooks/useGetDB";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export const CaesarCombinedSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const menuItems = [
    {
      id: "digital",
      tag: "Թվային քարտեր",
      title: "Evoca Digital քարտ",
      text: "Evoca Digital քարտն արդեն հասանելի է EvocaTOUCH հավելվածով: Ակտիվացրու այն հիմա և ընտրիր քո...",
    },
    {
      id: "gift",
      tag: "Նվեր քարտեր",
      title: "Evoca Gift Card",
      text: "Գնիր Evoca Gift Card, և լավագույն նվերը կլինի քոնը: Քարտը հարմար է բոլոր առիթների համար:",
    },
    {
      id: "touch",
      tag: "Նոր հավելված",
      title: "EvocaTOUCH 2",
      text: "Նոր հավելվածը հասանելի է App Store-ում և Google Play-ում: Կառավարիր քո ֆինանսները հեշտությամբ:",
    },
    {
      id: "payment",
      tag: "Օնլայն վճարումներ",
      title: "Արագ online վճարումներ",
      text: "Կատարեք ձեր կոմունալ և այլ վճարումները վայրկյանների ընթացքում մեր հարմարավետ համակարգով:",
    },
  ];

  return (
    <section className="w-full min-h-screen bg-[#7d2ae8] relative flex items-center justify-center py-20 overflow-hidden">
      {/* Background Decor Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[120%] bg-[#6a19d4] rounded-full blur-[120px] opacity-60" />

        {/* Floating Cubes and ZigZags */}
        <motion.div
          animate={{ y: [0, -30, 0], rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-[10%] left-[15%] w-16 h-16 border-2 border-pink-400 opacity-30 rotate-12"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-[20%] right-[10%] w-8 h-8 bg-yellow-400 rounded-sm opacity-40"
        />

        {/* Animated ZigZag Path */}
        <svg
          className="absolute top-[40%] left-[5%] opacity-30"
          width="100"
          height="50"
          viewBox="0 0 100 50"
        >
          <motion.path
            d="M0 25 L20 10 L40 40 L60 10 L80 40 L100 25"
            fill="none"
            stroke="#ec4899"
            strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </svg>

        {/* Dotted Circles */}
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] border border-white/10 rounded-full border-dashed animate-[spin_40s_linear_infinite]" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[1.2fr_1.8fr] gap-12 items-center">
        <div className="relative flex justify-center lg:justify-start pt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative z-20"
          >
            <img
              src="/cezr.webp"
              alt="Statue"
              className="w-full max-w-[450px] md:max-w-[550px] lg:max-w-[650px] h-auto object-contain drop-shadow-[0_50px_50px_rgba(0,0,0,0.5)]"
            />
            {/* Overlay ZigZag on Statue */}
            <motion.div
              animate={{ x: [-5, 5, -5], y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-[20%] left-[-20px] z-30"
            >
              <svg width="60" height="30" viewBox="0 0 60 30">
                <path
                  d="M0 15 L15 5 L30 25 L45 5 L60 15"
                  fill="none"
                  stroke="#ff00ff"
                  strokeWidth="5"
                />
              </svg>
            </motion.div>
          </motion.div>
        </div>

        <div className="flex flex-col space-y-12">
          <motion.h1
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white text-[clamp(2.5rem,5.5vw,4.8rem)] font-black leading-[1.1] text-center lg:text-left"
          >
            Լավագույնը <br /> Evocabank-ից
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="group relative bg-white rounded-[32px] p-8 min-h-[220px] transition-all duration-500 shadow-xl hover:-translate-y-2"
              >
                <span className="inline-block px-4 py-1.5 bg-[#f1f5f9] text-[#7d2ae8] text-xs font-bold rounded-lg mb-4">
                  {item.tag}
                </span>
                <h3 className="text-2xl font-black text-[#1a1a1a] mb-3 group-hover:text-[#7d2ae8]">
                  {item.title}
                </h3>
                <p className="text-[#64748b] text-[15px]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const RegistrationSection: React.FC = () => {
  const [currentImg, setCurrentImg] = useState(0);
  const { data: facesData } = useGetDB("faces");
  const faceImages = facesData
    ? Object.values(facesData).map((f: any) => f.img)
    : [];

  useEffect(() => {
    if (faceImages.length > 0) {
      const interval = setInterval(() => {
        setCurrentImg((prev) => (prev + 1) % faceImages.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [faceImages.length]);

  return (
    <section className="w-full bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative flex justify-center items-center h-[500px]">
          {/* Animated Background Shape */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-[400px] h-[400px] bg-[#7d2ae8] rounded-[80px] opacity-100 shadow-2xl"
          />

          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImg}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 1 }}
                className="absolute flex items-center justify-center"
              >
                <img
                  src={`https://www.evoca.am/img/temp/biometric/${faceImages[currentImg]}`}
                  className="w-[300px] md:w-[350px] h-auto object-contain z-20"
                  alt="Face"
                />

                {/* Scanning Animation Overlay */}
                <div className="absolute inset-0 z-30 flex items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-[80%] h-[80%] text-white/80"
                  >
                    <motion.path
                      d="M20,30 L50,15 L80,30 L80,70 L50,85 L20,70 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <motion.line
                      x1="10"
                      y1="50"
                      x2="90"
                      y2="50"
                      stroke="white"
                      strokeWidth="0.3"
                      animate={{ y1: [20, 80, 20], y2: [20, 80, 20] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    {[20, 50, 80].map((x, i) =>
                      [15, 50, 85].map((y, j) => (
                        <motion.circle
                          key={`${i}-${j}`}
                          cx={x}
                          cy={y}
                          r="1"
                          fill="white"
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{
                            duration: 2,
                            delay: (i + j) * 0.2,
                            repeat: Infinity,
                          }}
                        />
                      )),
                    )}
                  </svg>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-8 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-black text-[#1a1a1a]">
            Դարձիր Evocabank-ի հաճախորդ բիոմետրիկ նույնականացմամբ
          </h2>
          <p className="text-slate-500 text-lg">
            Սկանավորի՛ր QR կոդը, ներբեռնի՛ր EvocaTOUCH հարմարավետ հավելվածը և
            ստացի՛ր քո քարտը:
          </p>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <img
              src="https://www.evoca.am/img/biometric-section-QR-Code.png"
              className="w-40 h-40 shadow-2xl rounded-3xl"
            />
            <button className="px-12 py-5 bg-[#7d2ae8] text-white rounded-full font-black text-xl hover:scale-105 transition-all">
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
      <main className="w-full h-[800px] relative overflow-hidden rounded-bl-[150px]">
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
                  className="w-full h-full flex items-center px-[10%]"
                  style={{ backgroundColor: slide.background_color }}
                >
                  <div className="w-3/5 space-y-8 text-white z-10">
                    <h1 className="text-7xl font-black leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-2xl opacity-90">{slide.description}</p>
                    <button className="px-12 py-5 bg-white text-[#7d2ae8] rounded-full font-black text-xl">
                      {slide.button_text}
                    </button>
                  </div>
                  <img
                    src={slide.image_url}
                    className="w-2/5 h-[90%] object-contain"
                    alt="Hero"
                  />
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
      `}</style>
    </div>
  );
};

export default HomeMain;
