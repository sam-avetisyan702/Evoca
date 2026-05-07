import React, { useState } from "react";

const NewsMain: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("Բոլորը");

  const filters = [
    "Բոլորը",
    "Բանկային",
    "Պրոդուկտներ",
    "Նորարարություններ",
    "Կենսակերպ",
    "Մրցանակներ",
    "CSR",
    "Այլ",
  ];

  const mortgagePromo = {
    title: "Ձեռք բեր քո երազանքների բնակարանը 12%-ով",
    subtitle: "ՀԻՓՈԹԵՔԱՅԻՆ ՎԱՐԿ՝ ԱՎԵԼԻ ՑԱԾՐ ՏՈԿՈՍԱԴՐՈՒՅՔՈՎ",
    description:
      "Մինչև մայիսի 20-ը Evocabank-ի ԱՀԸ ծրագրով ձեռք բեր բնակարան երկրորդային շուկայից 12%-ով՝ նախկին 13%-ի փոխարեն:",
    date: "26.03.2025",
    category: "Պրոդուկտներ",
    image: "/780x585 (1).png",
  };

  const heroItem = {
    id: 1,
    title:
      "Evocabank-ը և Proparco-AFD-ն ստորագրել են 20 մլն եվրոյի վարկային համաձայնագիր",
    date: "06.05.2026",
    category: "Բանկային",
    image: "/780x585.png",
    excerpt:
      "Evocabank-ը և Proparco-AFD-ն ստորագրել են 20 մլն եվրոյի վարկային համաձայնագիր նպաստելով Հայաստանում կանանց ձեռներեցությանը և վերականգնվող էներգիայի զարգացմանը:",
  };

  const topGridItems = [
    {
      id: 2,
      title: "2 նոր մրցանակ Evocabank-ին Global...",
      date: "30.01.2025",
      category: "Մրցանակներ",
      image: "/616x462.png",
    },
    {
      id: 3,
      title: "Համագործակցության նոր ֆորմատ Evoca-ի...",
      date: "20.01.2025",
      category: "Բանկային",
      image: "/450x295.png",
    },
    {
      id: 4,
      title: "Evocabank-ը և IFC-ն համագործակցության...",
      date: "11.12.2024",
      category: "Բանկային",
      image: "/450x295 (1).png",
    },
    {
      id: 5,
      title: "2 նոր մրցանակ Global Business and Finance...",
      date: "01.02.2024",
      category: "Մրցանակներ",
      image: "/438x328.png",
    },
  ];

  const midHeroItem = {
    id: 6,
    title: "Վճարիր Evoca Mastercard-ով և մասնակցիր մեքենայի խաղարկությանը",
    date: "Recent",
    category: "Պրոդուկտներ",
    image: "/616x462.png",
    excerpt:
      "Կատարիր անկանխիկ վճարումներ Evoca Mastercard-ով և շահիր IM LS6 RWD էլեկտրական մեքենա և այլ մրցանակներ:",
  };

  const bottomGridItems = [
    {
      id: 7,
      title: "Evocabank-ն մասնակցել է Miami-Dubai Chamber of Commerce 2-ին",
      date: "04.02.2025",
      category: "Բանկային",
      image: "/438x328 (1).png",
    },
    {
      id: 8,
      title: "Evocabank. 2024 թվականի ամփոփում",
      date: "17.01.2025",
      category: "Բանկային",
      image: "/450x295.png",
    },
    {
      id: 9,
      title: "Evocabank-ը կներգրավի 10 մլն ԱՄՆ դոլար BSTDB-ից",
      date: "31.10.2024",
      category: "Բանկային",
      image: "/450x295 (1).png",
    },
  ];

  return (
    <div className="bg-white min-h-screen font-sans">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 py-10 pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-4 text-[13px] text-gray-400">
          <span>⌂</span> <span>›</span> <span>Նորություններ</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl lg:text-[42px] font-black text-gray-900 mb-8 tracking-tighter">
          Նորություններ
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap gap-2.5 mb-[52px] items-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-[22px] py-[9px] rounded-full text-sm font-semibold transition-all ${
                activeFilter === f
                  ? "bg-[#7B2FF7] text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 mb-16">
          <div className="flex flex-col justify-center lg:pr-[52px] py-6 lg:py-[52px]">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-4 h-4 bg-[#7B2FF7] rounded-[3px]" />
              <span className="text-[#7B2FF7] font-bold text-sm uppercase tracking-wide">
                {heroItem.category}
              </span>
            </div>
            <h2 className="text-2xl lg:text-[30px] font-black text-gray-900 leading-tight mb-5">
              {heroItem.title}
            </h2>
            <p className="text-[15px] text-gray-600 leading-[1.75] mb-6">
              {heroItem.excerpt}
            </p>
            <span className="text-sm text-gray-400 font-medium">
              {heroItem.date}
            </span>
          </div>
          <div className="relative order-first lg:order-last overflow-hidden">
            <div className="absolute top-5 -left-2 w-7 h-7 bg-[#7B2FF7] z-10" />
            <div className="absolute bottom-5 -right-2 w-7 h-7 bg-[#7B2FF7] z-10" />
            <img
              src={heroItem.image}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Mid Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 mb-16">
          <div className="cursor-pointer">
            <div className="relative mb-6">
              <div className="absolute top-0 -left-2.5 w-[30px] h-[30px] bg-[#e3007e] z-10" />
              <img
                src={midHeroItem.image}
                alt=""
                className="w-full aspect-video object-cover"
              />
            </div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 bg-[#e3007e]" />
              <span className="text-[#7B2FF7] font-bold text-base">
                {midHeroItem.category}
              </span>
            </div>
            <h2 className="text-xl lg:text-[28px] font-extrabold mb-4 text-gray-900">
              {midHeroItem.title}
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              {midHeroItem.excerpt}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {topGridItems.map((item) => (
              <div key={item.id} className="cursor-pointer">
                <img
                  src={item.image}
                  alt=""
                  className="w-full aspect-4/3 object-cover mb-3"
                />
                <div className="flex items-center gap-1.5 mb-1 text-[#7B2FF7]">
                  <div className="w-[3px] h-3.5 bg-[#7B2FF7]" />
                  <span className="font-bold text-[12px]">{item.category}</span>
                </div>
                <h3 className="text-sm font-bold leading-tight mb-1 text-gray-900 line-clamp-2">
                  {item.title}
                </h3>
                <span className="text-[12px] text-gray-400">{item.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* --- MORTGAGE PROMO (Fixed Corners) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center mb-20">
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative inline-block">
              {/* Pink Corners Inside the Relative Wrapper */}
              <div className="absolute -top-4 -right-4 w-[30px] h-[30px] border-t-[6px] border-r-[6px] border-[#ff00ff] z-10" />
              <div className="absolute -bottom-4 -left-4 w-[30px] h-[30px] border-b-[6px] border-l-[6px] border-[#ff00ff] z-10" />

              <div className="relative bg-white border border-gray-100 p-4 sm:p-10">
                <img
                  src={mortgagePromo.image}
                  alt="House"
                  className="w-full max-w-[470px] block"
                />
              </div>
            </div>
          </div>

          <div className="py-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-6 h-6 bg-[#ff00ff]" />
              <span className="text-black font-bold text-base">
                {mortgagePromo.category}
              </span>
            </div>
            <h2 className="text-2xl lg:text-[42px] font-black leading-tight lg:leading-[1.1] mb-6">
              {mortgagePromo.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {mortgagePromo.description}
            </p>
            <span className="text-gray-400 text-sm">{mortgagePromo.date}</span>
          </div>
        </div>

        {/* Bottom List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {bottomGridItems.map((item) => (
            <div key={item.id} className="cursor-pointer flex flex-col group">
              <div className="overflow-hidden mb-4 aspect-4/3 bg-gray-100">
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-1 h-[18px] bg-[#7B2FF7]" />
                <span className="text-[#7B2FF7] font-bold text-[13px]">
                  {item.category}
                </span>
              </div>
              <h3 className="text-[17px] font-extrabold text-gray-900 leading-snug mb-2 group-hover:text-[#7B2FF7] transition-colors">
                {item.title}
              </h3>
              <span className="text-[13px] text-gray-400 font-medium">
                {item.date}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-24 bg-[#7B2FF7] text-white px-5 py-3 rounded-full text-[13px] font-bold z-[999] cursor-pointer hidden lg:flex items-center gap-2 shadow-lg">
        Գրեք մեզ, մենք օնլայն ենք ! 🌿
      </div>

      <div className="fixed bottom-6 right-6 w-[52px] h-[52px] rounded-full bg-[#d4c5f9] flex items-center justify-center z-[999] cursor-pointer text-[22px] shadow-md">
        📞
      </div>
    </div>
  );
};

export default NewsMain;
