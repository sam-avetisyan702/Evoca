import React, { useEffect, useState } from "react";
import useGetDB from "../hooks/useGetDB";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface VideoItem {
  url: string;
  title?: string;
}

const CareerMain: React.FC = () => {
  const { data } = useGetDB("videos");
  const [videos, setVideos] = useState<VideoItem[]>([]);

  useEffect(() => {
    if (data) {
      setVideos(Object.values(data) as VideoItem[]);
    }
  }, [data]);

  const teamCards = [
    {
      words: "Թրենդային Պահանջված Ուրախ",
      name: "Հարություն Սահակյան",
      pos: "Սպասարկման մասնագետ",
    },
    {
      words: "Դինամիկ Պրպտող Զարգացող",
      name: "Լիլիթ Գաբոյան",
      pos: "Գլխավոր ֆինանսական տնօրեն",
    },
    {
      words: "Կրեատիվ Նորարար Մանուշակագույն",
      name: "Ալլա Զաքարյան",
      pos: "Վճարային գործիքների մասնագետ",
    },
    {
      words: "Գույներ Էմոցիաներ Նորարարություն",
      name: "Գայանե Առաքելյան",
      pos: "Մասնաճյուղի կառավարիչ",
    },
  ];

  return (
    <div className="bg-[#fcfcfc] min-h-screen font-sans overflow-x-hidden">
      <section className="relative w-full h-[400px] md:h-[634px]">
        <img
          src="/1920x634.jpg"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto h-full flex items-center px-4 md:px-10">
          <div className="bg-white/95 p-6 md:p-16 max-w-[95%] md:max-w-[650px] shadow-2xl relative">
            <h1 className="text-[#330066] text-3xl md:text-6xl font-black mb-4 md:mb-8 uppercase italic leading-none">
              Մշակույթ
            </h1>
            <p className="text-gray-700 text-sm md:text-xl leading-relaxed font-medium">
              Evoca-ում աշխատելը հաճելի է: Առօրյան լցված է
              նորարարություններով... Այստեղ տաղանդները անընդհատ զարգանում են ու
              կատարելագործվում:
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl mb-[20px] font-bold text-gray-900 text-left">
            Ինչու՞ աշխատել Evoca-ում
          </h2>
          <p className="text-gray-600 text-base md:text-xl text-left mb-[30px] leading-relaxed">
            «Բացահայտի՛ր, թե ինչն է Evoca-ն դարձնում այդքան յուրահատուկ:
            Աշխատակիցներն ուրախ են, <br className="hidden md:block" />{" "}
            մոտիվացված, իսկ առավելությունների մեծ փաթեթն օգնում է հոգ տանել
            իրենց և ընտանիքների <br className="hidden md:block" /> մասին»
          </p>

          <div className="w-full relative h-[300px] sm:h-[450px] md:h-[600px] overflow-hidden rounded-sm shadow-2xl">
            <img
              src="/evoca-girl.jpg"
              alt="Join Team"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 md:w-16 md:h-16 border-t-4 border-r-4 border-[#ff00ff]" />
            <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 w-10 h-10 md:w-16 md:h-16 border-b-4 border-l-4 border-[#ff00ff]" />
          </div>
        </div>
      </section>

      <section className="bg-[#6400dc] py-16 md:py-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4">
          <h2 className="text-white text-2xl md:text-3xl font-black mb-8 md:mb-16 text-center uppercase tracking-[0.2em] md:tracking-[0.3em] italic">
            Մշակույթ
          </h2>
          <p className="text-white text-sm md:text-lg leading-relaxed font-medium text-center mb-12 md:mb-16 px-2">
            Մշակույթ Evoca-ում մենք ոչ միայն անում ենք այն, ինչ սիրում ենք, այլ
            նաև կյանքից վերցնում ենք ամեն ինչ. Անընդհատ{" "}
            <br className="hidden md:block" /> սովորում ենք, մեր փորձը կիսում
            ենք գործընկերների հետ, սպորտով ենք զբաղվում և հանգստանում: Միացեք{" "}
            <br className="hidden md:block" /> մեզ!
          </p>

          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1.1}
            centeredSlides={true}
            loop={true}
            navigation={true}
            pagination={{ clickable: true }}
            breakpoints={{
              516: { slidesPerView: 1.2, spaceBetween: 25 },
              768: { slidesPerView: 1.5 },
              1024: { slidesPerView: 2.2 },
            }}
            className="culture-swiper !pb-14"
          >
            {videos.map((video, idx) => (
              <SwiperSlide key={idx}>
                {({ isActive }) => (
                  <div
                    className={`aspect-video bg-black rounded-sm overflow-hidden shadow-2xl border border-white/10 transition-all duration-500 ${
                      isActive ? "scale-100 opacity-100" : "scale-90 opacity-40"
                    }`}
                  >
                    <iframe
                      width="100%"
                      height="100%"
                      src={video.url}
                      title={`Evoca Video ${idx}`}
                      frameBorder="0"
                      allowFullScreen
                    ></iframe>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-[#fcfcfc] px-4 overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-xl md:text-3xl font-black text-[#330066] text-center mb-16 md:mb-24 uppercase italic tracking-tight">
            Հարցրու՛ մեր թիմին. «Ինչպիսի՞ն է Evoca-ն՝ 3 բառով»
          </h2>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1.1}
            centeredSlides={true}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            breakpoints={{
              516: { slidesPerView: 1.2, centeredSlides: false },
              768: { slidesPerView: 2, centeredSlides: false },
              1280: { slidesPerView: 3, centeredSlides: false },
            }}
            className="team-swiper !px-2 md:!px-10 !pb-20"
          >
            {teamCards.map((c, i) => (
              <SwiperSlide key={i} className="h-auto">
                <div className="bg-white p-8 md:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.05)] border-t-[6px] border-[#330066] relative min-h-[300px] md:min-h-[350px] flex flex-col h-full mx-2">
                  <div className="text-7xl md:text-9xl text-[#330066] absolute top-2 right-4 opacity-[0.05] italic font-serif pointer-events-none">
                    "
                  </div>
                  <p className="text-[#330066] font-black text-lg md:text-2xl mb-8 md:mb-12 italic leading-tight flex-grow">
                    {c.words}
                  </p>
                  <div className="border-l-4 border-[#ff00ff] pl-4 md:pl-5 mt-auto">
                    <p className="font-bold text-gray-900 text-base md:text-lg">
                      {c.name}
                    </p>
                    <p className="text-gray-400 text-[10px] md:text-xs mt-1 uppercase font-bold tracking-widest">
                      {c.pos}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="py-16 md:py-28 px-4 bg-[#fcfcfc]">
        <div className="max-w-[850px] mx-auto">
          <h2 className="text-2xl md:text-4xl font-black text-[#330066] text-center mb-12 md:mb-16 uppercase italic">
            Դառնալ թիմի անդամ
          </h2>
          <form className="space-y-8 md:space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <input
                type="text"
                placeholder="Անուն *"
                className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] transition-colors text-sm md:text-base"
                required
              />
              <input
                type="text"
                placeholder="Ազգանուն *"
                className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] transition-colors text-sm md:text-base"
                required
              />
            </div>

            <div className="flex items-center gap-4 border-b border-gray-300 py-3">
              <span className="text-gray-500 font-bold text-sm md:text-base">
                +374
              </span>
              <input
                type="tel"
                placeholder="Հեռախոսահամար *"
                className="w-full bg-transparent outline-none focus:border-[#330066] text-sm md:text-base"
                required
              />
            </div>

            <input
              type="email"
              placeholder="Էլ. հասցե"
              className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] text-sm md:text-base"
            />
            <input
              type="text"
              placeholder="Facebook սոց. կայքում անձնական էջի հղում"
              className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] text-sm md:text-base"
            />
            <input
              type="text"
              placeholder="LinkedIn սոց. կայքում անձնական էջի հղում"
              className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] text-sm md:text-base"
            />

            <textarea
              placeholder="Ուղեկցող նամակ"
              className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] min-h-[100px] md:min-h-[120px] resize-none text-sm md:text-base"
            />

            <div className="flex justify-between items-center border-b border-gray-300 py-6 md:py-8">
              <span className="text-gray-400 font-bold uppercase text-[9px] md:text-[10px] tracking-widest">
                Վերբեռնեք ձեր ռեզյումեն *
              </span>
              <label className="cursor-pointer bg-gray-100 p-4 md:p-5 rounded-full hover:bg-[#330066] hover:text-white transition-all group">
                <input type="file" className="hidden" />
                <svg
                  className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4v16m8-8H4"
                  ></path>
                </svg>
              </label>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 pt-4">
              <div className="bg-gray-50 px-6 md:px-8 py-4 md:py-5 border border-gray-200 rounded text-xl md:text-3xl font-serif tracking-[0.4em] italic select-none text-[#330066]">
                CSYZZ5
              </div>
              <input
                type="text"
                placeholder="Մուտքագրեք ծածկագիրը*"
                className="w-full md:flex-1 border-b border-gray-300 py-3 outline-none focus:border-[#330066] text-sm md:text-base"
                required
              />
            </div>
          </form>
        </div>
      </section>

      <style>{`
        .culture-swiper .swiper-button-next, .culture-swiper .swiper-button-prev,
        .team-swiper .swiper-button-next, .team-swiper .swiper-button-prev {
          display: none !important;
        }
        @media (min-width: 1024px) {
          .culture-swiper .swiper-button-next, .culture-swiper .swiper-button-prev,
          .team-swiper .swiper-button-next, .team-swiper .swiper-button-prev {
            display: flex !important;
            color: #330066 !important;
          }
          .culture-swiper .swiper-button-next, .culture-swiper .swiper-button-prev {
            color: white !important;
          }
        }
        .team-swiper .swiper-pagination-bullet-active {
          background: #330066 !important;
        }
        .culture-swiper .swiper-pagination-bullet-active {
          background: white !important;
        }
      `}</style>
    </div>
  );
};

export default CareerMain;
