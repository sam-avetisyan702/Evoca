import React, { useState, useEffect } from "react";
import useGetDB from "../hooks/useGetDB";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const CalculatorSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"loan" | "deposit">("loan");
  const [loanAmount, setLoanAmount] = useState<number>(0);
  const [loanMonths, setLoanMonths] = useState<number>(1);
  const [loanPercent, setLoanPercent] = useState<number>(1);
  const [depAmount, setDepAmount] = useState<number>(0);
  const [depPercent, setDepPercent] = useState<number>(1);
  const [depDays, setDepDays] = useState<number>(91);

  const calculateDeposit = () => {
    const dailyRate = depPercent / 100 / 365;
    const dailyProfit = depAmount * dailyRate;
    const totalProfit = (depAmount * depPercent * depDays) / 36500;
    const netProfit = totalProfit * 0.9;
    return {
      daily: dailyProfit.toFixed(2),
      total: totalProfit.toFixed(2),
      net: netProfit.toFixed(2),
    };
  };

  return (
    <section className="w-full py-20 px-6 bg-[#fcfcfc]">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-[48px] font-black mb-12 text-[#333]">Հաշվիչներ</h2>
        <div className="bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="flex p-4 gap-4 border-b border-gray-50">
            <button
              onClick={() => setActiveTab("loan")}
              className={`px-12 py-3 rounded-2xl font-bold transition-all ${activeTab === "loan" ? "bg-gray-50 text-[#5d16d1]" : "text-gray-400"}`}
            >
              Վարկ
            </button>
            <button
              onClick={() => setActiveTab("deposit")}
              className={`px-12 py-3 rounded-2xl font-bold transition-all ${activeTab === "deposit" ? "bg-gray-50 text-[#5d16d1]" : "text-gray-400"}`}
            >
              Ավանդ
            </button>
          </div>
          <div className="p-10 lg:p-16">
            {activeTab === "loan" ? (
              <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-16">
                <div className="space-y-12">
                  <div className="relative">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                      <span className="text-gray-800 font-bold text-lg">
                        Վարկի գումար
                      </span>
                      <input
                        type="text"
                        value={loanAmount.toLocaleString()}
                        readOnly
                        className="text-right text-2xl font-black outline-none w-full text-[#333]"
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50000000"
                      step="100000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full h-1 accent-[#5d16d1] appearance-none bg-gray-100 rounded-full cursor-pointer"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                        <span className="text-gray-800 font-bold">Ժամկետ</span>
                        <span className="text-xl font-black">
                          {loanMonths} ամիս
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="1200"
                        value={loanMonths}
                        onChange={(e) => setLoanMonths(Number(e.target.value))}
                        className="w-full h-1 accent-[#5d16d1] appearance-none bg-gray-100 rounded-full cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                        <span className="text-gray-800 font-bold">
                          Տոկոսադրույք
                        </span>
                        <span className="text-xl font-black">
                          {loanPercent} %
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="36"
                        value={loanPercent}
                        onChange={(e) => setLoanPercent(Number(e.target.value))}
                        className="w-full h-1 accent-[#5d16d1] appearance-none bg-gray-100 rounded-full cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-end items-center lg:items-end">
                  <p className="text-[12px] text-gray-400 mb-8 text-center lg:text-right">
                    Բոլոր հաշվարկները կրում են մոտավոր բնույթ:
                  </p>
                  <button className="w-full max-w-[280px] py-5 bg-[#5d16d1] text-white rounded-3xl font-black text-xl shadow-xl">
                    Հաշվել
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.8fr] gap-16">
                <div className="space-y-12">
                  <div className="relative">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                      <span className="text-gray-800 font-bold">
                        Ներդրվող գումար
                      </span>
                      <span className="text-2xl font-black">
                        {depAmount.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50000000"
                      step="100000"
                      value={depAmount}
                      onChange={(e) => setDepAmount(Number(e.target.value))}
                      className="w-full h-1 accent-[#5d16d1] appearance-none bg-gray-100 rounded-full cursor-pointer"
                    />
                  </div>
                  <div className="relative">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                      <span className="text-gray-800 font-bold">
                        Տոկոսադրույք
                      </span>
                      <span className="text-2xl font-black">
                        {depPercent} %
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="36"
                      value={depPercent}
                      onChange={(e) => setDepPercent(Number(e.target.value))}
                      className="w-full h-1 accent-[#5d16d1] appearance-none bg-gray-100 rounded-full cursor-pointer"
                    />
                  </div>
                </div>
                <div className="space-y-6 pt-4">
                  <div className="flex justify-between items-start gap-10 border-b border-gray-50 pb-6">
                    <span className="text-gray-500 text-sm font-bold">
                      Օրական տոկոսագումար
                    </span>
                    <span className="text-2xl font-black">
                      {Number(calculateDeposit().daily).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-start gap-10 border-b border-gray-50 pb-6">
                    <span className="text-gray-500 text-sm font-bold">
                      Ընդհանուր եկամուտ
                    </span>
                    <span className="text-2xl font-black">
                      {Number(calculateDeposit().total).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const MobileBankingSection: React.FC = () => {
  return (
    <section className="w-full bg-[#5d16d1] py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
        <div className="relative flex justify-center items-center">
          <div className="relative z-10 w-full max-w-[600px]">
            <img
              src="https://www.evoca.am/img/main-laptop.png"
              alt="Laptop"
              className="w-full h-auto"
            />
            <div className="absolute top-[8%] left-[12%] w-[76%] h-[72%] overflow-hidden bg-black rounded-sm">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/KwAgMHEx8ys?autoplay=1&mute=1&loop=1&playlist=KwAgMHEx8ys&controls=0"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                className="object-cover scale-110"
              ></iframe>
            </div>
          </div>
          <div className="absolute -right-4 bottom-0 z-20 w-[140px] md:w-[220px]">
            <img
              src="https://www.evoca.am/img/main-phone.png"
              alt="Phone"
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>
        <div className="text-white space-y-8">
          <h2 className="text-5xl lg:text-7xl font-black leading-tight text-center lg:text-left">
            Օնլայն և մոբայլ բանկինգ
          </h2>
          <p className="text-lg opacity-90 leading-relaxed font-medium max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            Evocabank-ը արագ, պարզ և նորարար ծառայություններ մատուցող բանկ է,
            որն առանձնանում է տեղեկատվական նորագույն տեխնոլոգիաների ակտիվ
            կիրառմամբ:
          </p>
          <div className="flex justify-center lg:justify-start">
            <button className="px-12 py-5 bg-white text-[#5d16d1] rounded-full font-black text-xl hover:scale-105 transition-all">
              Դառնալ հաճախորդ
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8 pt-6">
            <div className="bg-white p-2 rounded-2xl">
              <img
                src="https://www.evoca.am/img/biometric-section-QR-Code.png"
                className="w-24 h-24"
                alt="QR"
              />
            </div>
            <div className="space-y-4">
              <p className="text-sm font-bold opacity-70 uppercase text-center sm:text-left">
                Ներբեռնել հավելվածը
              </p>
              <div className="flex gap-4">
                <a href="#">
                  <img
                    src="https://www.evoca.am/img/app-store.svg"
                    className="h-10"
                    alt="App Store"
                  />
                </a>
                <a href="#">
                  <img
                    src="https://www.evoca.am/img/google-play.svg"
                    className="h-10"
                    alt="Google Play"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PowerfulInteractiveCard: React.FC<{ src: string; alt: string }> = ({
  src,
  alt,
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-full max-w-[500px] mx-auto cursor-pointer"
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ transform: "translateZ(80px)" }}
        className="w-full h-auto drop-shadow-2xl select-none"
      />
    </motion.div>
  );
};

export const CardSelectionSection: React.FC = () => {
  const { data: cardsData } = useGetDB("cards");
  const [activeId, setActiveId] = useState<number>(1);
  const cards = cardsData ? Object.values(cardsData) : [];
  const activeCard: any = cards.find((c: any) => c.id === activeId) || cards[0];

  return (
    <section className="w-full py-12 px-4 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="hidden md:grid grid-cols-[1fr_2fr_1fr] lg:grid-cols-[1fr_2fr_1fr] gap-10 items-center">
          <div className="flex lg:flex flex-col items-center space-y-6 max-h-[600px] overflow-y-auto scrollbar-hide py-10 order-1">
            {cards.map((card: any) => (
              <div
                key={card.id}
                onClick={() => setActiveId(card.id)}
                className={`flex flex-col items-center gap-2 cursor-pointer transition-all duration-300 ${
                  activeId === card.id
                    ? "scale-105 opacity-100"
                    : "opacity-40 grayscale hover:grayscale-0"
                }`}
              >
                <img
                  src={card.img.startsWith("http") ? card.img : `/${card.img}`}
                  alt={card.text}
                  className="w-24 h-auto rounded-xl shadow-sm"
                />
              </div>
            ))}
          </div>
          <div className="lg:col-span-2 flex flex-col lg:flex-row items-center justify-center gap-10 order-2">
            <div className="perspective-2000 w-full max-w-[450px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard?.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <PowerfulInteractiveCard
                    src={
                      activeCard?.img.startsWith("http")
                        ? activeCard.img
                        : `/${activeCard?.img}`
                    }
                    alt={activeCard?.text}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col items-center lg:items-start space-y-6 text-center lg:text-left">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-800">
                {activeCard?.text}
              </h2>
              <button className="px-10 py-4 bg-[#5d16d1] text-white rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-all">
                Պատվիրել օնլայն
              </button>
            </div>
          </div>
        </div>
        <div className="md:hidden">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={true}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {cards.map((card: any) => (
              <SwiperSlide key={card.id}>
                <div className="flex flex-col items-center text-center space-y-6 px-4">
                  <div className="w-full max-w-[280px]">
                    <img
                      src={
                        card.img.startsWith("http") ? card.img : `/${card.img}`
                      }
                      alt={card.text}
                      className="w-full h-auto drop-shadow-xl rounded-lg"
                    />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {card.text}
                  </h2>
                  <button className="px-8 py-3 bg-[#5d16d1] text-white rounded-full font-bold">
                    Պատվիրել օնլայն
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .swiper-button-next, .swiper-button-prev { color: #5d16d1 !important; transform: scale(0.5); }
        .swiper-pagination-bullet-active { background: #5d16d1 !important; }
      `}</style>
    </section>
  );
};

const FloatingModel = ({ type, top, left, delay, color }: any) => {
  const renderModel = () => {
    switch (type) {
      case "pyramid":
        return (
          <div className="relative w-12 h-12 perspective-1000 rotate-12">
            <div
              className={`w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-b-[45px] ${color} opacity-80 shadow-xl`}
            />
          </div>
        );
      case "sphere":
        return (
          <div
            className={`w-10 h-10 rounded-full ${color} shadow-[inset_-5px_-5px_15px_rgba(0,0,0,0.3)] blur-[1px]`}
          />
        );
      case "torus":
        return (
          <div
            className={`w-12 h-12 rounded-full border-[10px] border-double ${color} opacity-70`}
          />
        );
      case "zigzag":
        return (
          <div className="flex space-x-[-5px]">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`w-6 h-2 ${color} rotate-45 transform`} />
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="absolute z-0 pointer-events-none"
      style={{ top, left }}
      animate={{
        y: [0, -30, 0],
        rotate: [0, 360],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        delay,
        ease: "linear",
      }}
    >
      {renderModel()}
    </motion.div>
  );
};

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

  return (
    <section className="w-full min-h-screen bg-[#5d16d1] relative flex items-center justify-center py-20 overflow-hidden">
      <FloatingModel
        type="pyramid"
        top="15%"
        left="10%"
        delay={0}
        color="border-b-purple-300"
      />
      <FloatingModel
        type="sphere"
        top="20%"
        left="80%"
        delay={2}
        color="bg-yellow-400"
      />
      <FloatingModel
        type="torus"
        top="60%"
        left="5%"
        delay={1}
        color="border-pink-400"
      />
      <FloatingModel
        type="zigzag"
        top="75%"
        left="85%"
        delay={3}
        color="bg-magenta-500"
      />

      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.img
          initial={{ opacity: 0, x: -150 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          src="/cezr.webp"
          className="absolute bottom-0 left-[-50px] w-[400px] md:w-[600px] lg:w-[950px] h-auto object-contain mix-blend-luminosity brightness-50 contrast-125 lg:brightness-75 lg:contrast-100 filter grayscale(100%)"
        />
        <div className="absolute inset-0 bg-[#5d16d1]/40 mix-blend-multiply hidden lg:block" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="hidden lg:block lg:col-span-5" />
          <div className="lg:col-span-7 flex flex-col space-y-12">
            <h1 className="text-white text-5xl lg:text-8xl font-black leading-tight text-center lg:text-left">
              Լավագույնը <br /> Evocabank-ից
            </h1>
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-[45px] p-8 shadow-2xl hover:-translate-y-2 transition-all flex flex-col justify-between min-h-[260px]"
                >
                  <div>
                    <span className="inline-block px-4 py-1 bg-purple-50 text-[#5d16d1] text-[10px] font-extrabold rounded-full mb-4 uppercase">
                      {item.tag}
                    </span>
                    <h3 className="text-xl font-black mb-2">{item.title}</h3>
                    <p className="text-gray-500 text-sm">{item.text}</p>
                  </div>
                  <div className="flex justify-end">
                    <div className="w-10 h-10 border-2 border-gray-100 rounded-full flex items-center justify-center group-hover:bg-[#5d16d1] group-hover:text-white transition-all">
                      →
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="block md:hidden">
              <Swiper
                spaceBetween={20}
                slidesPerView={1.2}
                centeredSlides
                grabCursor
              >
                {menuItems.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="bg-white rounded-[45px] p-8 shadow-xl flex flex-col justify-between min-h-[300px]">
                      <div>
                        <span className="inline-block px-4 py-1 bg-purple-50 text-[#5d16d1] text-[10px] font-extrabold rounded-full mb-4 uppercase">
                          {item.tag}
                        </span>
                        <h3 className="text-xl font-black mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-500 text-sm">{item.text}</p>
                      </div>
                      <div className="flex justify-end">
                        <div className="w-10 h-10 border-2 border-[#5d16d1] text-[#5d16d1] rounded-full flex items-center justify-center">
                          →
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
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
        () => setCurrentImg((p) => (p + 1) % faceImages.length),
        3000,
      );
      return () => clearInterval(interval);
    }
  }, [faceImages.length]);

  return (
    <section className="w-full bg-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative flex justify-center items-center h-[500px]">
          <div
            className="absolute w-[400px] lg:w-[500px] h-[400px] lg:h-[500px] bg-[#5d16d1] rounded-tl-[50%] rounded-tr-[50%]"
            style={{ clipPath: "polygon(50% 0%, 100% 40%, 50% 100%, 0% 40%)" }}
          />
          <div className="relative z-10 w-[280px] lg:w-[350px] h-[350px] lg:h-[450px] rounded-tl-[50%] rounded-tr-[50%] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                src={`https://www.evoca.am/img/temp/biometric/${faceImages[currentImg]}`}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>
        <div className="space-y-8 text-center lg:text-left">
          <h2 className="text-4xl lg:text-5xl font-black leading-tight">
            Դարձիր Evocabank-ի հաճախորդ բիոմետրիկ նույնականացմամբ
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-10">
            <img
              src="https://www.evoca.am/img/biometric-section-QR-Code.png"
              className="w-32 h-32 p-2 bg-white shadow-2xl rounded-3xl"
            />
            <button className="px-12 py-5 bg-[#5d16d1] text-white rounded-full font-black text-xl">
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
  const slides = content ? Object.values(content) : [];

  return (
    <div className="w-full font-['Montserrat'] bg-white">
      <main className="w-full h-[750px] relative overflow-hidden rounded-bl-[100px] lg:rounded-bl-[180px]">
        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          className="h-full"
        >
          {slides.map((slide: any, index: number) => (
            <SwiperSlide key={index}>
              <div
                className="w-full h-full flex flex-col lg:flex-row items-center justify-center lg:justify-between px-6 md:px-[10%]"
                style={{ backgroundColor: slide.background_color }}
              >
                <div className="w-full lg:w-1/2 h-[300px] lg:h-full order-1 lg:order-2">
                  <img
                    src={slide.image_url}
                    className="w-full h-full object-contain scale-110"
                    alt="Hero"
                  />
                </div>
                <div className="w-full lg:w-1/2 space-y-6 text-white z-10 text-center lg:text-left order-2 lg:order-1 mt-6 lg:mt-0">
                  <h1 className="text-4xl lg:text-7xl font-black">
                    {slide.title}
                  </h1>
                  <p className="text-lg lg:text-2xl opacity-90">
                    {slide.description}
                  </p>
                  <button className="px-12 py-5 bg-white text-[#5d16d1] rounded-full font-black text-xl shadow-xl">
                    {slide.button_text}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </main>

      <RegistrationSection />
      <CaesarCombinedSection />
      <CardSelectionSection />
      <CalculatorSection />
      <MobileBankingSection />

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .swiper-pagination-bullet { background: white !important; width: 12px; height: 12px; opacity: 0.5; }
        .swiper-pagination-bullet-active { width: 40px; border-radius: 6px; opacity: 1; }
        .perspective-2000 { perspective: 2000px; }
      `}</style>
    </div>
  );
};

export default HomeMain;
