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
import { useNavigate } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "swiper/css";

const CalculatorSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"loan" | "deposit">("loan");
  const [loanAmount, setLoanAmount] = useState<number>(0);
  const [loanMonths, setLoanMonths] = useState<number>(1);
  const [loanPercent, setLoanPercent] = useState<number>(1);
  const [depAmount, setDepAmount] = useState<number>(0);
  const [depPercent, setDepPercent] = useState<number>(1);
  const [depDays] = useState<number>(91);
  const [showLoanModal, setShowLoanModal] = useState<boolean>(false);

  const calculateLoan = () => {
    const r = loanPercent / 12 / 100;
    let monthlyPayment = 0;

    if (r === 0) {
      monthlyPayment = loanAmount / loanMonths;
    } else {
      monthlyPayment =
        (loanAmount * r * Math.pow(1 + r, loanMonths)) /
        (Math.pow(1 + r, loanMonths) - 1);
    }

    const totalPayment = monthlyPayment * loanMonths;
    const totalInterest = totalPayment - loanAmount;

    return {
      monthly:
        isNaN(monthlyPayment) || !isFinite(monthlyPayment)
          ? "0"
          : monthlyPayment.toFixed(0),
      interest:
        isNaN(totalInterest) || !isFinite(totalInterest)
          ? "0"
          : totalInterest.toFixed(0),
      total:
        isNaN(totalPayment) || !isFinite(totalPayment)
          ? "0"
          : totalPayment.toFixed(0),
    };
  };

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

  const loanResults = calculateLoan();

  return (
    <section className="w-full py-20 px-6 bg-[#fcfcfc] relative">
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
                        className="text-right text-2xl font-black outline-none w-full text-[#333] bg-transparent"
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
                        max="120"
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
                  <button
                    onClick={() => setShowLoanModal(true)}
                    className="w-full max-w-[280px] py-5 bg-[#5d16d1] text-white rounded-3xl font-black text-xl shadow-xl hover:bg-[#4c10b0] transition-colors"
                  >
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

      {showLoanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-[500px] bg-white rounded-[32px] p-8 relative shadow-[0_30px_60px_rgba(0,0,0,0.1)]">
            <button
              onClick={() => setShowLoanModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <h3 className="text-[24px] font-black text-gray-800 mb-8 text-left">
              Հաշվարկի արդյունք
            </h3>

            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-500 font-medium">Ամսական վճար</span>
                <span className="text-[22px] font-black text-gray-800">
                  {Number(loanResults.monthly).toLocaleString()} ֏
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-500 font-medium">Տոկոսագումար</span>
                <span className="text-[22px] font-black text-gray-800">
                  {Number(loanResults.interest).toLocaleString()} ֏
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-500 font-medium">
                  Ընդհանուր գումար
                </span>
                <span className="text-[22px] font-black text-[#5d16d1]">
                  {Number(loanResults.total).toLocaleString()} ֏
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowLoanModal(false)}
              className="w-full mt-8 py-4 bg-[#5d16d1] text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-[#4c10b0] transition-colors"
            >
              Փակել
            </button>
          </div>
        </div>
      )}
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
export const MobileBankingSection: React.FC = () => {
  return (
    <section className="w-full bg-[#5d16d1] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden rounded-l-[200px] rounded-b-[0px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-10 items-center">
        <div className="relative flex justify-center items-center w-full min-w-0">
          <div className="relative z-10 w-full max-w-[620px]">
            <img
              src="/laptop.png"
              alt="Laptop"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="z-20 w-[80px] sm:w-[110px] md:w-[130px] lg:w-[150px]">
            <img
              src="/phone.png"
              alt="Phone"
              className="w-full h-auto object-contain drop-shadow-2xl transition-transform"
            />
          </div>
        </div>

        <div className="text-white w-full min-w-0">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] text-center lg:text-left break-words">
            Օնլայն և մոբայլ բանկինգ
          </h2>

          <p className="text-base sm:text-lg opacity-90 leading-relaxed font-medium max-w-xl mt-6 sm:mt-8 text-center lg:text-left break-words">
            Evocabank-ը արագ, պարզ և նորարար ծառայություններ մատուցող բանկ է,
            որն առանձնանում է տեղեկատվական նորագույն տեխնոլոգիաների ակտիվ
            կիրառմամբ:
          </p>

          <div className="flex justify-center lg:justify-start mt-8">
            <button className="px-8 sm:px-12 py-4 sm:py-5 bg-white text-[#5d16d1] rounded-full font-black text-base sm:text-xl transition-transform hover:scale-105 cursor-pointer shadow-lg">
              Դառնալ հաճախորդ
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-6 sm:gap-8 pt-10">
            <div className="bg-white p-2 rounded-2xl shrink-0 shadow-md">
              <img
                src="/bankqr.png"
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover"
                alt="QR"
              />
            </div>

            <div className="space-y-4">
              <p className="text-sm font-bold opacity-70 uppercase text-center sm:text-left tracking-wider">
                Ներբեռնել հավելվածը
              </p>

              <div className="flex items-center justify-center sm:justify-start gap-4 flex-wrap">
                <a href="#" className="hover:opacity-80 transition-opacity">
                  <img
                    src="/app-store.png"
                    className="h-10 sm:h-12 object-contain"
                    alt="App Store"
                  />
                </a>

                <a href="#" className="hover:opacity-80 transition-opacity">
                  <img
                    src="/play-market.png"
                    className="h-10 sm:h-12 object-contain border border-white/20 rounded-lg"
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
export const PartnersImageSection: React.FC = () => {
  const { data: sponsers, loading } = useGetDB("sponsers");

  const partners = sponsers
    ? Object.values(sponsers).filter((p: any) => p && p.img)
    : [];

  const getImagePath = (imgName: string) => {
    if (!imgName) return "";
    if (imgName.startsWith("http")) return imgName;
    return imgName.startsWith("/") ? imgName : `/${imgName}`;
  };

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
          <div className="lg:col-span-4 space-y-8 z-10">
            <h2 className="text-5xl font-black text-[#333] tracking-tight">
              Գործընկերներ
            </h2>
            <p className="text-gray-500 leading-relaxed text-md max-w-sm">
              Դարձե՛ք Evocabank-ի Գործընկեր և եկեք միասին գնանք դեպի գունեղ նոր
              իրականություն: Դառնալով Evoca ընտանիքի անդամ՝ Դուք մուտք կգործեք
              ժամանակակից և յուրահատուկ աշխարհ:
            </p>
            <button className="bg-[#f2e7fe] text-[#7d2ae8] px-8 py-4 rounded-full font-bold text-sm flex items-center space-x-2 hover:bg-[#7d2ae8] hover:text-white transition-all group shadow-sm">
              <span>Բոլոր գործընկերները</span>
              <span className="text-lg group-hover:translate-x-1 transition-transform">
                ›
              </span>
            </button>
          </div>

          <div className="lg:col-span-8 relative flex items-center min-h-[450px]">
            <div className="w-full bg-[#f8f9fb] rounded-r-[120px] rounded-l-[50px] md:rounded-l-[180px] py-20 pl-10 md:pl-56 pr-12 relative z-20 md:ml-20 overflow-hidden h-[400px] flex items-center">
              <div className="absolute left-[30px] md:left-[60px] bottom-0 z-30 hidden md:flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-[300px] h-[300px] border-[2px] border-dotted border-yellow-400 rounded-full animate-[spin_20s_linear_infinite] opacity-30"></div>
                  <div className="absolute w-[340px] h-[340px] border-[2px] border-dotted border-yellow-400 rounded-full animate-[spin_25s_linear_infinite_reverse] opacity-40"></div>
                  <div className="absolute w-[380px] h-[380px] border-[2px] border-dotted border-yellow-400 rounded-full animate-[spin_30s_linear_infinite] opacity-50"></div>
                  <div className="absolute w-[420px] h-[420px] border-[2px] border-dotted border-yellow-400 rounded-full animate-[spin_35s_linear_infinite_reverse] opacity-40"></div>
                  <div className="absolute w-[460px] h-[460px] border-[2px] border-dotted border-yellow-400 rounded-full animate-[spin_40s_linear_infinite] opacity-30"></div>

                  <img
                    src="https://lightscamerasocial.com/images/footer-rock.png"
                    alt="Hand"
                    className="h-[380px] object-contain drop-shadow-2xl relative z-10 translate-y-4"
                  />
                </div>
              </div>

              {loading ? (
                <div className="h-32 w-full flex items-center justify-center text-[#7d2ae8] animate-pulse font-medium">
                  Բեռնվում է...
                </div>
              ) : partners.length > 0 ? (
                <div className="relative group/nav w-full">
                  <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={50}
                    slidesPerView={1}
                    navigation={{
                      nextEl: ".custom-next",
                      prevEl: ".custom-prev",
                    }}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    breakpoints={{
                      640: { slidesPerView: 2 },
                      1024: { slidesPerView: 3 },
                    }}
                    className="partners-swiper !static"
                  >
                    {partners.map((partner: any, index: number) => (
                      <SwiperSlide key={index}>
                        <div className="flex items-center justify-center h-28 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer transform hover:scale-105">
                          <img
                            src={getImagePath(partner.img)}
                            alt={partner.name || ""}
                            className="max-h-full max-w-[150px] object-contain"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "https://via.placeholder.com/150?text=Logo";
                            }}
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  <button className="custom-prev absolute left-[-20px] top-1/2 -translate-y-1/2 z-40 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[#7d2ae8] text-xl font-bold opacity-0 group-hover/nav:opacity-100 transition-opacity hover:bg-[#7d2ae8] hover:text-white">
                    ‹
                  </button>
                  <button className="custom-next absolute right-[-10px] top-1/2 -translate-y-1/2 z-40 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[#7d2ae8] text-xl font-bold opacity-0 group-hover/nav:opacity-100 transition-opacity hover:bg-[#7d2ae8] hover:text-white">
                    ›
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .partners-swiper .swiper-button-disabled {
          display: none;
        }
      `}</style>
    </section>
  );
};

interface NewsCard {
  id: number;
  category: string;
  title: string;
  date: string;
  image: string;
  categoryColor: string;
}

export const LatestNews: React.FC = () => {
  const navigate = useNavigate();

  const news: NewsCard[] = [
    {
      id: 1,
      category: "Կենսակերպ",
      title: "Evocabank-ը մասնակցում է CCF 2026-ին",
      date: "17.04.2026",
      image: "/career.png",
      categoryColor: "bg-green-500",
    },
    {
      id: 2,
      category: "Բանկային",
      title: "Կարեն Եղիազարյանը` IMF և WBG Spring Meetings 2026-ին",
      date: "13.04.2026",
      image: "/karen.png",
      categoryColor: "bg-purple-600",
    },
    {
      id: 3,
      category: "Կենսակերպ",
      title: "Evoca-ն մասնակցում է Leasing Expo 2026-ին",
      date: "09.04.2026",
      image: "/leasing-expo.png",
      categoryColor: "bg-green-500",
    },
  ];

  const Card = ({ item }: { item: NewsCard }) => (
    <div className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer h-full border border-gray-50">
      <div className="relative h-[220px] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      <div className="p-8 space-y-4">
        <div className="flex items-center gap-3">
          <span className={`w-1 h-4 ${item.categoryColor} rounded-full`}></span>
          <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
            {item.category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-[#333] leading-snug min-h-[56px] group-hover:text-[#7d2ae8] transition-colors">
          {item.title}
        </h3>
        <p className="text-gray-400 text-sm font-medium">{item.date}</p>
      </div>
    </div>
  );

  return (
    <section className="py-24 bg-[#f8f9fb]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-[#333]">
            Վերջին նորությունները
          </h2>
          <button
            onClick={() => navigate("/news")}
            className="hidden md:flex bg-white text-[#333] px-8 py-4 rounded-2xl font-bold text-sm items-center gap-2 hover:bg-[#7d2ae8] hover:text-white transition-all group shadow-sm"
          >
            Բոլոր նորությունները
            <span className="text-lg group-hover:translate-x-1 transition-transform">
              ›
            </span>
          </button>
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-8">
          {news.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>

        <div className="lg:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1.1}
            autoplay={{ delay: 4000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2.1 },
            }}
            className="news-swiper !pb-14"
          >
            {news.map((item) => (
              <SwiperSlide key={item.id}>
                <Card item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-8 md:hidden flex justify-center">
          <button
            onClick={() => navigate("/news")}
            className="w-full bg-white text-[#333] py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm hover:bg-[#7d2ae8] hover:text-white transition-all"
          >
            Բոլոր նորությունները
            <span className="text-lg">›</span>
          </button>
        </div>
      </div>

      <style>{`
        .news-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #d1d4db;
          opacity: 1;
        }
        .news-swiper .swiper-pagination-bullet-active {
          background: #7d2ae8;
          width: 24px;
          border-radius: 4px;
          transition: all 0.3s;
        }
        .news-swiper .swiper-pagination {
          bottom: 0 !important;
        }
      `}</style>
    </section>
  );
};

const CURRENCY_DATA = [
  { code: "AMD", name: "ՀՀ Դրամ", buy: 1, sell: 1, img: "arm.png" },
  { code: "USD", name: "ԱՄՆ Դոլար", buy: 368, sell: 372, img: "usa.webp" },
  { code: "EUR", name: "Եվրո", buy: 427, sell: 439, img: "eur.webp" },
  {
    code: "RUB",
    name: "Ռուսական Ռուբլի",
    buy: 4.82,
    sell: 5.05,
    img: "ru.webp",
  },
  { code: "GBP", name: "Ֆունտ Ստերլինգ", buy: 490, sell: 505, img: "brt.png" },
  {
    code: "CHF",
    name: "Շվեյցարական Ֆրանկ",
    buy: 461,
    sell: 477,
    img: "sw.png",
  },
  { code: "CNY", name: "Չինական Յուան", buy: 52, sell: 57, img: "ch.webp" },
  { code: "AED", name: "ԱՄԷ Դիրհամ", buy: 98, sell: 103, img: "aed.svg" },
  { code: "JPY", name: "Ճապոնական Են", buy: 2.25, sell: 2.48, img: "jpy.webp" },
  {
    code: "KZT",
    name: "Ղազախական Տենգե",
    buy: 0.75,
    sell: 0.85,
    img: "kzt.jpg",
  },
  {
    code: "BYN",
    name: "Բելառուսական Ռուբլի",
    buy: 125,
    sell: 140,
    img: "byn.svg",
  },
];

const GOLD_DATA = [
  { purity: "375", price: "20,000" },
  { purity: "500", price: "26,700" },
  { purity: "583", price: "31,100" },
  { purity: "750", price: "40,000" },
  { purity: "875", price: "46,700" },
  { purity: "900", price: "48,000" },
  { purity: "958", price: "51,100" },
  { purity: "999", price: "53,300" },
];

export const EvocaExchange: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"cash" | "non-cash" | "gold">(
    "cash",
  );
  const [amount, setAmount] = useState<string>("0");
  const [fromCurr, setFromCurr] = useState(CURRENCY_DATA[0]);
  const [toCurr, setToCurr] = useState(CURRENCY_DATA[1]);
  const [result, setResult] = useState<string>("0");
  const [openFrom, setOpenFrom] = useState(false);
  const [openTo, setOpenTo] = useState(false);

  useEffect(() => {
    const numAmount = parseFloat(amount.replace(/,/g, "")) || 0;
    if (fromCurr.code === toCurr.code) {
      setResult(numAmount.toLocaleString());
    } else {
      const inAmd = numAmount * fromCurr.buy;
      const final = inAmd / toCurr.sell;
      setResult(final.toLocaleString(undefined, { maximumFractionDigits: 2 }));
    }
  }, [amount, fromCurr, toCurr]);

  const CurrencySelector = ({ selected, onSelect, isOpen, setIsOpen }: any) => (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 font-black text-[#7d2ae8] text-xl outline-none"
      >
        <span>{selected.code}</span>
        <span
          className={`text-[12px] transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-3 w-36 bg-white border border-gray-100 shadow-2xl rounded-[20px] z-50 py-3 max-h-[250px] overflow-y-auto">
          {CURRENCY_DATA.map((c) => (
            <button
              key={c.code}
              className="w-full text-right px-5 py-2 hover:bg-[#f2e7fe] font-bold text-gray-700 text-sm"
              onClick={() => {
                onSelect(c);
                setIsOpen(false);
              }}
            >
              {c.code}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-[#f8f9fb] rounded-[50px] p-8 md:p-12">
          <div className="mb-10 max-w-3xl">
            <p className="text-[#333] font-bold text-[18px] leading-relaxed">
              20,000 ԱՄՆ դոլարից ավել կամ դրան համարժեք այլ արտարժույթի
              փոխարկման դեպքում գործարքը հաստատվում է Բանկի հայեցողությամբ և
              Բանկի կողմից որոշված փոխարժեքով: 100,000 դրամ կամ դրան համարժեք
              արտարժույթից ավելի փոխանակման գործարքների իրականացման համար
              անհրաժեշտ է ներկայացնել անձը հաստատող փաստաթուղթ:
            </p>
          </div>

          <div className="flex space-x-8 border-b border-gray-200 mb-10 overflow-x-auto whitespace-nowrap">
            {[
              { id: "cash", label: "Կանխիկ" },
              { id: "non-cash", label: "Անկանխիկ" },
              { id: "gold", label: "Ոսկու փոխարժեք" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 text-[16px] font-black transition-all ${
                  activeTab === tab.id
                    ? "text-[#7d2ae8] border-b-4 border-[#7d2ae8]"
                    : "text-gray-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className={`grid grid-cols-1 ${activeTab === "gold" ? "xl:grid-cols-1" : "xl:grid-cols-2"} gap-10`}
          >
            <div className="bg-white rounded-[35px] p-6 shadow-sm min-h-[450px]">
              {activeTab === "gold" ? (
                <div className="max-w-2xl mx-auto space-y-4">
                  <div className="grid grid-cols-2 text-[11px] font-bold text-gray-400 uppercase px-4 border-b pb-2">
                    <span>Հարգ</span>
                    <span className="text-right">Սակագին (AMD)</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto pr-2">
                    {GOLD_DATA.map((g) => (
                      <div
                        key={g.purity}
                        className="grid grid-cols-2 py-4 border-b border-gray-50 px-4 font-black text-[#333]"
                      >
                        <span>{g.purity}</span>
                        <span className="text-right">{g.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 text-[11px] font-bold text-gray-400 uppercase px-4 border-b pb-2">
                    <span className="invisible">Արժույթ</span>
                    <span className="text-center">Առք</span>
                    <span className="text-center">Վաճառք</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto pr-2">
                    {CURRENCY_DATA.slice(1).map((curr) => (
                      <div
                        key={curr.code}
                        className="grid grid-cols-3 items-center py-4 border-b border-gray-50 px-2"
                      >
                        <div className="flex items-center space-x-3 font-black">
                          <img
                            src={`/${curr.img}`}
                            alt={curr.code}
                            className="w-7 h-7 rounded-full object-cover shadow-sm"
                            onError={(e) =>
                              (e.currentTarget.style.display = "none")
                            }
                          />
                          <span>{curr.code}</span>
                        </div>
                        <div className="text-center font-black text-[#333]">
                          <span className="text-red-500 text-[10px] mr-1">
                            ▼
                          </span>
                          {curr.buy}
                        </div>
                        <div className="text-center font-black text-[#333]">
                          <span className="text-green-500 text-[10px] mr-1">
                            ▲
                          </span>
                          {curr.sell}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {activeTab !== "gold" && (
              <div className="bg-white p-10 rounded-[45px] shadow-sm space-y-12 flex flex-col justify-center">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                    Ունեմ
                  </label>
                  <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
                    <input
                      type="text"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full text-3xl font-black text-[#333] outline-none"
                    />
                    <CurrencySelector
                      selected={fromCurr}
                      onSelect={setFromCurr}
                      isOpen={openFrom}
                      setIsOpen={setOpenFrom}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                    Կստանամ
                  </label>
                  <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
                    <input
                      type="text"
                      value={result}
                      readOnly
                      className="w-full text-3xl font-black text-gray-300 outline-none"
                    />
                    <CurrencySelector
                      selected={toCurr}
                      onSelect={setToCurr}
                      isOpen={openTo}
                      setIsOpen={setOpenTo}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col space-y-8">
          <div>
            <h2 className="text-[36px] font-black text-[#333] leading-tight">
              Մեր հասցեները
            </h2>
            <p className="text-gray-400 font-bold mt-2">
              Բանկի հասցեները, աշխատաժամերը, բանկոմատները
            </p>
          </div>
          <div className="relative flex-1 min-h-[300px] flex items-center justify-center bg-[#f8f9fb] rounded-[40px] overflow-hidden">
            <img
              src="/map.png"
              alt="Map"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <img
              src="/map-pin.png"
              alt="Pin"
              className="relative w-28 h-38 z-10 drop-shadow-2xl"
            />
          </div>
          <button className="w-full bg-[#f2e7fe] py-6 px-8 rounded-[30px] flex items-center justify-between group hover:bg-[#7d2ae8] transition-all">
            <span className="text-[#7d2ae8] group-hover:text-white font-black text-xl">
              Դիտել քարտեզը
            </span>
            <span className="text-[#7d2ae8] group-hover:text-white text-2xl font-light">
              ›
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const TestimonialsSection: React.FC = () => {
  const { data: reviewsData } = useGetDB("reviews");
  const reviews = reviewsData ? Object.values(reviewsData) : [];

  return (
    <section className="py-24 bg-white relative overflow-hidden flex items-center min-h-[750px]">
      <div className="absolute top-[10%] left-[5%] w-32 md:w-40 opacity-80 animate-float-slow pointer-events-none">
        <img src="/ok.png" alt="" className="w-full" />
      </div>
      <div className="absolute bottom-[15%] left-[10%] w-28 md:w-36 opacity-70 animate-float-random pointer-events-none">
        <img src="/z-purple.png" alt="" className="w-full" />
      </div>
      <div className="absolute top-[20%] right-[5%] w-24 md:w-32 opacity-70 animate-float-reverse pointer-events-none">
        <img src="/z-violet.png" alt="" className="w-full" />
      </div>
      <div className="absolute bottom-[10%] right-[12%] w-32 md:w-44 opacity-80 animate-float-fast pointer-events-none">
        <img src="/like.png" alt="" className="w-full" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10 w-full">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={50}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          className="testimonials-swiper !pb-24"
        >
          {reviews.map((item: any, index: number) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center text-center max-w-5xl mx-auto px-4">
                <div className="flex items-center justify-center space-x-10 mb-12">
                  <span className="text-[#7d2ae8] text-[120px] font-serif leading-none select-none">
                    “
                  </span>
                  <div className="transform scale-[2.2] md:scale-[3]">
                    <img
                      src="/stars.png"
                      alt="rating stars"
                      className="h-10 object-contain"
                    />
                  </div>
                  <span className="text-[#7d2ae8] text-[120px] font-serif leading-none select-none">
                    ”
                  </span>
                </div>

                <p className="text-[24px] md:text-[36px] font-bold text-[#111] leading-[1.2] mb-16 italic tracking-tight">
                  {item.text}
                </p>

                <div className="flex flex-col items-center">
                  <h4 className="text-[#7d2ae8] font-black text-4xl uppercase tracking-tighter">
                    {item.author}
                  </h4>
                  <div className="w-24 h-[5px] bg-[#7d2ae8] my-6 rounded-full opacity-40"></div>
                  <p className="text-gray-400 font-bold text-[16px] uppercase tracking-[0.4em]">
                    {item.position}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(40px, -60px) rotate(8deg); }
          50% { transform: translate(-30px, 30px) rotate(-8deg); }
          75% { transform: translate(50px, 40px) rotate(5deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }

        @keyframes float-reverse {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(-50px, 40px) rotate(-12deg); }
          50% { transform: translate(40px, -50px) rotate(12deg); }
          75% { transform: translate(-20px, -30px) rotate(-5deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }

        .animate-float-slow { animation: float 14s ease-in-out infinite; }
        .animate-float-fast { animation: float-reverse 9s ease-in-out infinite; }
        .animate-float-random { animation: float 16s ease-in-out infinite; animation-delay: 3s; }
        .animate-float-reverse { animation: float-reverse 18s ease-in-out infinite; animation-delay: 1.5s; }

        .testimonials-swiper .swiper-pagination-bullet {
          width: 16px;
          height: 16px;
          background: #f0f0f0;
          opacity: 1;
          margin: 0 12px !important;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .testimonials-swiper .swiper-pagination-bullet-active {
          background: #7d2ae8;
          transform: scale(1.6);
          border-radius: 4px;
        }
      `}</style>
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
      <PartnersImageSection />
      <LatestNews />
      <EvocaExchange />
      <TestimonialsSection />
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
            .swiper-pagination-bullet { background: white !important; width: 12px; height: 12px; opacity: 0.5; }
            .swiper-pagination-bullet-active { width: 40px; border-radius: 6px; opacity: 1; }
            .perspective-2000 { perspective: 2000px; }
          `,
        }}
      />
    </div>
  );
};

export default HomeMain;
