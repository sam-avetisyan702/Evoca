import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useGetDB from "../hooks/useGetDB";

const AboutUsMain = () => {
  const { data: historyFromDB } = useGetDB("history");
  const [activeIndex, setActiveIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 6;

  const historyData = historyFromDB
    ? Object.keys(historyFromDB)
        .map((key) => ({
          ...(historyFromDB as any)[key],
          id: key,
        }))
        .sort((a, b) => b.year - a.year)
    : [];

  const totalPages = Math.ceil(historyData.length / itemsPerPage);
  const currentItems = historyData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const values = [
    {
      title: "Ազնվություն",
      desc: "Մենք ազնիվ ենք գործում բոլոր հարաբերություններում:",
    },
    {
      title: "Նորարարություն",
      desc: "Մենք շարունակաբար ներդնում և կիրառում ենք նորարարություններ՝ առաջարկելով հաճախորդներին լավագույն լուծումները:",
    },
    {
      title: "Հուսալիություն",
      desc: "Մենք կայուն ենք և հուսալի թե' հաճախորդների, և թե' գործընկերների համար:",
    },
    {
      title: "Թափանցիկություն",
      desc: "Մենք բաց ենք և թափանցիկ հանրության առջև՝ պահպանելով բանկային գաղտնիքը:",
    },
    {
      title: "Հաճախորդների վստահություն",
      desc: "Հաճախորդները մեր գործունեության կենտրոնում են: Մենք գնահատում ենք ձեր վստահությունը:",
    },
    {
      title: "Հարմարավետություն",
      desc: "Մենք ձգտում ենք բարելավել հաճախորդների կենսակերպը՝ դարձնելով այն առավել հարմարավետ:",
    },
    {
      title: "Գործարար հեղինակություն",
      desc: "Բարի համբավը մեր ամենաթանկ և անփոխարինելի ակտիվն է:",
    },
    {
      title: "Թիմային ոգի",
      desc: "Մենք համախմբել ենք լավագույն թիմը՝ մեր հաճախորդներին լավագույն սպասարկում ապահովելու համար:",
    },
  ];

  return (
    <div className="bg-white font-sans text-[#333] selection:bg-[#6c24d8] selection:text-white overflow-x-hidden">
      <section className="py-16 px-6 md:px-16 lg:px-32 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-[#1a1a1a]">
          Ընդհանուր տեղեկատվություն
        </h1>
        <div className="flex flex-col min-[1001px]:grid min-[1001px]:grid-cols-2 gap-12 items-start">
          <div className="order-2 min-[1001px]:order-1 space-y-6 text-[17px] leading-[1.8] text-[#444]">
            <p>
              <span className="text-[#6c24d8] font-semibold">Evocabank</span>-ը
              արագ, պարզ և նորարար ծառայություններ մատուցող բանկ է, որն
              առանձնանում է տեղեկատվական նորագույն տեխնոլոգիաների ակտիվ
              կիրառմամբ:
            </p>
            <p>
              Մենք հատուկ ուշադրություն ենք դարձնում մոբայլ ծառայությունների
              զարգացմանը:
            </p>
            <p>
              Մենք աշխատում ենք{" "}
              <span className="font-semibold italic">mobile-first</span>{" "}
              ֆորմատով՝ յուրաքանչյուր նոր ծառայություն նախագծելիս նախևառաջ հաշվի
              ենք առնում դրա՝ հավելվածով օգտագործման հարմարավետությունը:
            </p>
            <p>Աշխարհը թվային է դառնում, և մենք պատրաստ ենք դրան:</p>
          </div>
          <div className="order-1 min-[1001px]:order-2 w-full rounded-xl overflow-hidden shadow-sm">
            <img
              src="/780x570.png"
              alt="Evoca Branding"
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#6c24d8] py-24 px-6 md:px-16 lg:px-32 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-10">Մեր տեսլականը</h2>
          <div className="flex items-start gap-8">
            <div className="w-16 h-[3px] bg-white mt-6 opacity-80"></div>
            <p className="text-2xl md:text-3xl font-light leading-relaxed max-w-4xl">
              Լինել ամենանորարար և առաջադեմ բանկային ծառայություններ մատուցող
              ֆինանսական հաստատությունը Հայաստանում, որի բոլոր ծառայություններից
              հնարավոր կլինի օգտվել առանց բանկ այցելելու:
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 lg:px-32 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Մեր առաքելությունը</h2>
        <div className="relative">
          <img
            src="/946x430.jpg"
            alt="Mission"
            className="w-full rounded-sm shadow-md"
          />
          <div className="md:absolute bottom-[-40px] left-45 bg-[#f8f9fb] p-10 md:max-w-2xl border-l-[6px] border-[#6c24d8] shadow-lg">
            <p className="text-lg text-[#333] mb-4">
              Նորագույն տեխնոլոգիաների ակտիվ կիրառմամբ մատուցել ֆինանսական
              ծառայությունները պարզ, արագ և հարմարավետ եղանակով՝ գործելով
              mobile-first ձևաչափով:
            </p>
            <p className="text-lg text-[#333]">
              Մենք մշտապես կատարելագործում ենք մեր ծառայությունները՝ դարձնելով
              մարդկանց կյանքն ավելի հարմարավետ:
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 md:px-16 lg:px-32 max-w-7xl mx-auto mt-16 overflow-hidden">
        <h2 className="text-4xl font-bold mb-20 text-center">
          Բանկի պատմությունը
        </h2>

        <div className="relative mb-28 max-w-5xl mx-auto">
          <div className="absolute top-[42px] left-[-5%] w-[110%] h-[2px] bg-gray-200"></div>

          <div className="relative flex justify-between items-center px-4">
            <button
              onClick={handlePrev}
              disabled={currentPage === 0}
              className={`absolute left-[-60px] z-20 p-3 rounded-full border bg-white shadow-md transition-all duration-300 ${currentPage === 0 ? "opacity-0 invisible" : "hover:bg-gray-50 hover:scale-110 active:scale-95"}`}
            >
              <ChevronLeft className="text-[#6c24d8]" size={28} />
            </button>

            <div className="flex justify-between w-full relative z-10 transition-all duration-700 ease-in-out">
              {currentItems.map((item, index) => {
                const globalIndex = currentPage * itemsPerPage + index;
                const isActive = activeIndex === globalIndex;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center cursor-pointer group transition-transform duration-500 hover:scale-110"
                    onClick={() => setActiveIndex(globalIndex)}
                  >
                    <span
                      className={`text-xl font-bold mb-4 transition-all duration-500 ${isActive ? "text-[#6c24d8] scale-125" : "text-gray-300"}`}
                    >
                      {item.year}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-full border-4 transition-all duration-500 ${
                        isActive
                          ? "bg-[#6c24d8] border-[#6c24d8] scale-150 shadow-[0_0_15px_rgba(108,36,216,0.5)]"
                          : "bg-white border-gray-200 group-hover:border-[#6c24d8]"
                      }`}
                    ></div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleNext}
              disabled={currentPage === totalPages - 1}
              className={`absolute right-[-60px] z-20 p-3 rounded-full border bg-white shadow-md transition-all duration-300 ${currentPage === totalPages - 1 ? "opacity-0 invisible" : "hover:bg-gray-50 hover:scale-110 active:scale-95"}`}
            >
              <ChevronRight className="text-[#6c24d8]" size={28} />
            </button>
          </div>
        </div>

        <div className="relative min-h-[500px]">
          {historyData.map((item, idx) => (
            <div
              key={item.id}
              className={`absolute inset-0 flex flex-col min-[1001px]:flex-row items-center gap-12 p-8 md:p-12 rounded-[2.5rem] transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                activeIndex === idx
                  ? "opacity-100 translate-x-0 scale-100 pointer-events-auto"
                  : "opacity-0 translate-x-20 scale-95 pointer-events-none"
              } min-[1001px]:bg-[#f4f6f9]/60`}
            >
              <div className="flex-1 order-2 min-[1001px]:order-1 bg-white p-10 rounded-3xl shadow-sm border border-white/50 backdrop-blur-sm">
                <p className="text-[18px] leading-[1.9] text-[#444] font-medium italic">
                  {item.text}
                </p>
              </div>
              <div className="flex-1 order-1 min-[1001px]:order-2 w-[400px] h-[293px] shadow-2xl">
                <img
                  src={`/${item.img || "450x330.png"}`}
                  alt="History"
                  className="w-[400px] h-[293px] p-4 rounded-3xl min-[1001px]:p-0 transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 lg:px-32 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16">
          Հիմնական արժեքները և սկզբունքները
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 gap-x-12">
          {values.map((v, i) => (
            <div key={i} className="space-y-4">
              <h4 className="text-[#6c24d8] text-2xl font-bold">{v.title}</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 lg:px-32 bg-[#fafafa]">
        <div className="max-w-5xl mx-auto space-y-24">
          <div>
            <h2 className="text-3xl font-bold mb-8">Բանկի բրենդբուքը</h2>
            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img
                src="/52.png"
                alt="Brandbook"
                className="w-full transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <button className="bg-white text-[#6c24d8] px-10 py-4 rounded-full font-bold shadow-xl hover:bg-[#6c24d8] hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500">
                  Տեսնել ավելին
                </button>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-8">
              Բանկի կորպորատիվ գույները
            </h2>
            <div className="space-y-8">
              {[
                {
                  c: "bg-white border shadow-inner",
                  l: "Սպիտակը խորհրդանշում է Նորը:",
                },
                {
                  c: "bg-gray-500 shadow-lg",
                  l: "Մոխրագույնը խորհրդանշում է Նորագույն տեխնոլոգիաների կիրառումը:",
                },
                {
                  c: "bg-[#6c24d8] shadow-lg",
                  l: "Մանուշակագույնը երիտասարդության, ստեղծարարության և նորարարության գույնն է:",
                },
              ].map((color, i) => (
                <div key={i} className="flex items-center gap-8 group">
                  <div
                    className={`w-10 h-10 rounded-full transition-transform duration-300 group-hover:scale-125 ${color.c}`}
                  ></div>
                  <p className="text-gray-600 font-semibold text-lg">
                    {color.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 lg:px-32">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/QTuqGz3USRE"
              title="Evocabank"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsMain;
