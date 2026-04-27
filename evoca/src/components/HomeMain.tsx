import React, { useState, useEffect, useRef } from "react";
import useGetDB from "../hooks/useGetDB";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

// --- Քարտի Հզոր 3D Շարժման Կոմպոնենտ ---
const PowerfulInteractiveCard: React.FC<{ src: string; alt: string }> = ({
  src,
  alt,
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-full max-w-[550px] cursor-grab active:cursor-grabbing"
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ transform: "translateZ(100px)" }}
        className="w-full h-auto drop-shadow-[0_50px_50px_rgba(0,0,0,0.3)] select-none"
      />
      {/* Փայլի էֆեկտ քարտի վրա */}
      <motion.div
        style={{
          transform: "translateZ(120px)",
          opacity: useTransform(x, [-0.5, 0.5], [0.1, 0.4]),
        }}
        className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none rounded-2xl"
      />
    </motion.div>
  );
};

// --- Քարտերի Ընտրության Բաժին ---
export const CardSelectionSection: React.FC = () => {
  const { data: cardsData } = useGetDB("cards");
  const [activeId, setActiveId] = useState<number>(1);

  const cards = cardsData ? Object.values(cardsData) : [];
  const activeCard: any = cards.find((c: any) => c.id === activeId) || cards[0];

  return (
    <section className="w-full py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.5fr_1fr] gap-12 items-center">
        {/* Ձախ մաս - Փոքր քարտերի ցուցակ */}
        <div className="flex md:flex-col flex-row gap-6 overflow-auto scrollbar-hide max-h-[600px] p-4 order-2 lg:order-1 justify-center lg:justify-start">
          {cards.map((card: any) => (
            <motion.div
              key={card.id}
              whileHover={{ scale: 1.1, x: 15 }}
              onClick={() => setActiveId(card.id)}
              className={`cursor-pointer min-w-[120px] md:w-40 p-1 rounded-2xl transition-all duration-300 border-4 ${
                activeId === card.id
                  ? "border-[#5d16d1] shadow-2xl scale-110"
                  : "border-transparent opacity-40 grayscale hover:grayscale-0 hover:opacity-100"
              }`}
            >
              <img
                src={`/${card.img}`}
                alt={card.text}
                className="w-full h-auto rounded-lg"
              />
            </motion.div>
          ))}
        </div>

        {/* Մեջտեղի մաս - Մեծ քարտի 3D շարժում */}
        <div className="flex justify-center items-center perspective-2000 order-1 lg:order-2">
          <AnimatePresence mode="wait">
            {activeCard && (
              <motion.div
                key={activeCard.id}
                initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                transition={{ duration: 0.6, type: "spring" }}
              >
                <PowerfulInteractiveCard
                  src={`/${activeCard.img}`}
                  alt={activeCard.text}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Աջ մաս - Տեքստ և Կոճակ */}
        <div className="flex flex-col items-center lg:items-start space-y-10 order-3 text-center lg:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard?.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-5xl md:text-7xl font-black text-[#1a1a1a] leading-tight">
                {activeCard?.text}
              </h2>
            </motion.div>
          </AnimatePresence>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#4a0eb1" }}
            whileTap={{ scale: 0.95 }}
            className="px-14 py-6 bg-[#5d16d1] text-white rounded-[22px] font-black text-xl shadow-2xl transition-all"
          >
            Պատվիրել օնլայն
          </motion.button>
        </div>
      </div>
    </section>
  );
};

// --- Քո մնացած բաժինները ---

export const CaesarCombinedSection: React.FC = () => {
  const menuItems = [
    {
      id: "digital",
      tag: "թվային քարտ",
      title: "Evoca Digital քարտ",
      text: "Evoca Digital քարտին կարող ես պատվիրել EvocaTOUCH հավելվածով...",
    },
    {
      id: "gift",
      tag: "նվեր քարտ",
      title: "Evoca Gift Card",
      text: "Գնիր Evoca Gift Card, և լավագույն նվերը պատրաստ է...",
    },
    {
      id: "touch",
      tag: "նոր հավելված",
      title: "EvocaTOUCH 2",
      text: "EvocaTOUCH 2-ը պարզապես բանկային հավելված չէ...",
    },
    {
      id: "payment",
      tag: "օնլայն վճարումներ",
      title: "Արագ օնլայն վճարումներ",
      text: "Կատարիր քո վճարումները վայրկյանների ընթացքում...",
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
      </div>

      <div className="relative z-10 w-full max-w-[1400px] px-4 md:px-12 grid grid-cols-1 lg:grid-cols-[1.1fr_1.9fr] gap-12 items-center">
        <div className="absolute lg:relative bottom-[-20px] left-[-40px] w-[85%] lg:w-full z-0 lg:z-10 pointer-events-none">
          <motion.img
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            src="/cezr.webp"
            className="w-full h-auto object-contain scale-100 lg:scale-125 origin-left-bottom"
          />
        </div>
        <div className="flex flex-col space-y-12 relative z-20">
          <h1 className="text-white text-[2.8rem] md:text-[4.5rem] font-black leading-tight text-center lg:text-left drop-shadow-2xl">
            Լավագույնը <br className="hidden lg:block" /> Evocabank-ից
          </h1>
          <div className="grid grid-cols-2 gap-6 hidden min-[801px]:grid">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="group relative bg-white/95 backdrop-blur-md rounded-[45px] p-10 min-h-[280px] shadow-xl hover:-translate-y-2 transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="relative z-10">
                  <span className="inline-block px-5 py-1.5 bg-purple-50 text-[#5d16d1] text-[11px] font-extrabold rounded-full mb-5 uppercase">
                    {item.tag}
                  </span>
                  <h3 className="text-2xl font-black mb-4 group-hover:text-[#5d16d1] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-[15px] leading-relaxed line-clamp-3">
                    {item.text}
                  </p>
                </div>
                <div className="flex justify-end mt-4">
                  <div className="w-12 h-12 border-2 rounded-full flex items-center justify-center group-hover:bg-[#5d16d1] group-hover:text-white transition-all">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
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
      const interval = setInterval(
        () => setCurrentImg((prev) => (prev + 1) % faceImages.length),
        3000,
      );
      return () => clearInterval(interval);
    }
  }, [faceImages.length]);

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative flex justify-center items-center h-[350px] md:h-[500px]">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-[280px] md:w-[400px] h-[280px] md:h-[400px] bg-[#5d16d1] rounded-[80px] shadow-2xl"
          />
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImg}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8 }}
              src={`https://www.evoca.am/img/temp/biometric/${faceImages[currentImg]}`}
              className="relative z-10 w-[240px] md:w-[350px] h-auto object-contain"
            />
          </AnimatePresence>
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            Դարձիր Evocabank-ի հաճախորդ
          </h2>
          <p className="text-gray-500 text-lg">
            Սկանավորի՛ր QR կոդը և ներբեռնի՛ր EvocaTOUCH հավելվածը:
          </p>
          <div className="flex items-center gap-8">
            <img
              src="https://www.evoca.am/img/biometric-section-QR-Code.png"
              className="w-32 h-32 md:w-40 md:h-40 shadow-xl rounded-[30px] p-3 bg-white"
            />
            <button className="px-12 py-5 bg-[#5d16d1] text-white rounded-full font-black text-xl hover:shadow-2xl transition-all">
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
    <div className="w-full selection:bg-[#5d16d1]/10 selection:text-[#5d16d1]">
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
                  className="w-full h-full flex flex-col md:flex-row items-center px-6 md:px-[10%]"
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
      <CardSelectionSection />

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .swiper-pagination-bullet { background: white !important; width: 12px; height: 12px; }
        .swiper-pagination-bullet-active { width: 40px; border-radius: 6px; }
        .perspective-2000 { perspective: 2000px; }
      `}</style>
    </div>
  );
};

export default HomeMain;
