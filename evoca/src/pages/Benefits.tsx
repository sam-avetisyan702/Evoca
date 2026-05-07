import React from "react";
import useGetDB from "../hooks/useGetDB";

const Benefits: React.FC = () => {
  const { data: advantages } = useGetDB("advantages");

  return (
    <div className="w-full bg-white">
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/benefits-banner.jpg"
            alt="Benefits"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 md:px-[30px] relative z-10">
          <div className="bg-white/90 backdrop-blur-sm p-8 md:p-12 max-w-[600px]">
            <h1 className="text-[32px] md:text-[48px] font-black text-[#1a1a1a] mb-4">
              Առավելություններ
            </h1>
            <p className="text-[16px] md:text-[18px] text-gray-700 leading-relaxed">
              Միացի՛ր թիմին, որի ամենամեծ ակտիվը ներգրավված և երջանիկ
              աշխատակիցներն են։
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4 md:px-[30px]">
        <h2 className="text-[28px] md:text-[36px] font-black text-[#1a1a1a] mb-12 uppercase italic">
          Մեր առավելությունները
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 items-stretch">
          {advantages &&
            Object.values(advantages).map((item: any, index: number) => (
              <div
                key={index}
                className="grid grid-rows-[auto_1fr] items-start text-center group"
              >
                <div className="flex justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                  <div className="w-24 h-24">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-[15px] md:text-[16px] font-bold text-gray-800 leading-snug max-w-[280px]">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </section>

      <section className="py-16 md:py-28 px-4 bg-[#fcfcfc] border-t border-gray-100">
        <div className="max-w-[850px] mx-auto">
          <h2 className="text-2xl md:text-4xl font-black text-[#330066] text-center mb-12 md:mb-16 uppercase italic">
            Դառնալ թիմի անդամ
          </h2>

          <form className="space-y-8 md:space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <input
                type="text"
                placeholder="Անուն *"
                className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] transition-colors text-sm md:text-base font-medium"
                required
              />
              <input
                type="text"
                placeholder="Ազգանուն *"
                className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] transition-colors text-sm md:text-base font-medium"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <div className="flex items-center gap-4 border-b border-gray-300 py-3">
                <span className="text-gray-500 font-bold text-sm md:text-base">
                  +374
                </span>
                <input
                  type="tel"
                  placeholder="Հեռախոսահամար *"
                  className="w-full bg-transparent outline-none text-sm md:text-base font-medium"
                  required
                />
              </div>
              <input
                type="email"
                placeholder="Էլ. հասցե"
                className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] text-sm md:text-base font-medium"
              />
            </div>

            <div className="grid grid-cols-1 gap-8">
              <input
                type="text"
                placeholder="Facebook սոց. կայքում անձնական էջի հղում"
                className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] text-sm md:text-base font-medium"
              />
              <input
                type="text"
                placeholder="LinkedIn սոց. կայքում անձնական էջի հղում"
                className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] text-sm md:text-base font-medium"
              />
            </div>

            <textarea
              placeholder="Ուղեկցող նամակ"
              className="w-full border-b border-gray-300 py-3 bg-transparent outline-none focus:border-[#330066] min-h-[100px] md:min-h-[120px] resize-none text-sm md:text-base font-medium"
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

            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] items-center gap-6 md:gap-8 pt-4">
              <div className="bg-gray-50 px-6 md:px-8 py-4 md:py-5 border border-gray-200 rounded text-xl md:text-3xl font-serif tracking-[0.4em] italic select-none text-[#330066] text-center">
                CSYZZ5
              </div>
              <input
                type="text"
                placeholder="Մուտքագրեք ծածկագիրը*"
                className="w-full border-b border-gray-300 py-3 outline-none focus:border-[#330066] text-sm md:text-base font-medium"
                required
              />
            </div>

            <div className="flex flex-col items-center pt-10">
              <button
                type="submit"
                className="bg-[#6b21ff] text-white px-12 py-4 rounded-full font-bold text-[16px] shadow-lg hover:bg-[#5a1cd9] transition-all active:scale-95"
              >
                Ես ուզում եմ աշխատել Evoca-ում :)
              </button>
              <p className="text-[12px] text-gray-400 mt-4 italic">
                Թարմացվել է՝ 02/04/2026 22:58
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Benefits;
