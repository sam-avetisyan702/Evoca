import React, { useState } from "react";
import useGetDB from "../hooks/useGetDB";
import { IoIosArrowDown } from "react-icons/io";

const FAQ: React.FC = () => {
  const { data: faqData } = useGetDB("faq");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-white">
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/faq-banner.jpg"
            alt="FAQ"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 md:px-[30px] relative z-10">
          <div className="bg-white/90 backdrop-blur-sm p-8 md:p-12 max-w-[600px]">
            <h1 className="text-[32px] md:text-[48px] font-black text-[#1a1a1a] mb-4">
              Հաճախ տրվող հարցեր
            </h1>
          </div>
        </div>
      </section>
      <section className="py-20 container mx-auto px-4 md:px-[100px] max-w-[1200px]">
        <h2 className="text-[28px] md:text-[32px] font-black text-[#1a1a1a] mb-6">
          Հարցերի ցանկ
        </h2>
        <p className="text-gray-600 mb-12 max-w-[800px] leading-relaxed">
          Բացահայտիր, թե ինչն է Evoca-ն դարձնում այդքան յուրահատուկ:
          Աշխատակիցներն ուրախ են, մոտիվացված, իսկ առավելությունների մեծ փաթեթն
          օգնում է հոգ տանել իրենց և ընտանիքների մասին:
        </p>

        <div className="space-y-4">
          {faqData &&
            Object.values(faqData).map((item: any, index: number) => (
              <div
                key={index}
                className={`border-2 rounded-[20px] overflow-hidden transition-all duration-300 ${
                  openIndex === index
                    ? "border-[#6b21ff] bg-white shadow-md"
                    : "border-gray-100 bg-[#fcfcfc]"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-6 text-left outline-none"
                >
                  <span
                    className={`text-[15px] md:text-[17px] font-bold pr-4 ${
                      openIndex === index ? "text-[#6b21ff]" : "text-gray-800"
                    }`}
                  >
                    {item.question}
                  </span>
                  <IoIosArrowDown
                    className={`text-2xl transition-transform duration-300 ${
                      openIndex === index
                        ? "rotate-180 text-[#6b21ff]"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    openIndex === index
                      ? "grid-rows-[1fr] opacity-100 pb-6"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pt-2 text-gray-600 leading-relaxed text-[15px]">
                      {item.answer}
                    </div>
                  </div>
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

export default FAQ;
