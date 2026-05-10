import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MobileBankingSection } from "../components/HomeMain";

const TransfersMain: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const accordionData = [
    {
      title: "Ինչպես ուղարկել",
      content: (
        <ul className="list-disc ml-6 space-y-2 text-gray-700 text-[14px] lg:text-[15px]">
          <li>Մոտեցեք Բանկի ցանկացած մասնաճյուղ՝ ներկայացնելով անձնագիր:</li>
          <li>Նշեք ստացողի երկիրը, քաղաքը և անուն-ազգանունը:</li>
          <li>Մուտքագրեք գումարը և ստացեք փոխանցման հսկիչ կոդը:</li>
          <li>Կոդը հայտնեք ստացողին:</li>
        </ul>
      ),
    },
    {
      title: "Ինչպես ստանալ",
      content: (
        <ul className="list-disc ml-6 space-y-2 text-gray-700 text-[14px] lg:text-[15px]">
          <li>Ներկայացրեք անձը հաստատող փաստաթուղթ Բանկի մասնաճյուղում:</li>
          <li>Հայտնեք փոխանցման հսկիչ կոդը, գումարի չափը և արժույթը:</li>
          <li>Ստացեք գումարը վայրկյանների ընթացքում՝ առանց միջնորդավճարի:</li>
        </ul>
      ),
    },
    {
      title: "Սահմանաչափեր և ժամկետներ",
      content: (
        <p className="text-gray-700 text-[14px] lg:text-[15px] leading-relaxed">
          Փոխանցումները հասանելի են դառնում ուղարկելուց 1-10 րոպե անց: Առավելագույն սահմանաչափերը կախված են ընտրված վճարահաշվարկային համակարգից և ստացող երկրի օրենսդրությունից:
        </p>
      ),
    },
    {
      title: "Սակագներ",
      content: (
        <p className="text-gray-700 text-[14px] lg:text-[15px] leading-relaxed">
          Միջնորդավճարները սկսվում են 0.5%-ից՝ կախված համակարգից և ուղղությունից: Ստացողի համար գումարի կանխիկացումը միշտ անվճար է:
        </p>
      ),
    },
  ];

  const documents = [
    {
      title: "Արտարժույթով փոխանցումների իրականացման պայմաններ 01.02.2026",
      link: "#",
    },
    {
      title: "Արագ դրամական փոխանցումների տեղեկատվական ամփոփագիր 11.04.2024",
      link: "#",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-white font-sans">
      <section className="px-4 lg:px-[100px] py-10 lg:py-16 flex flex-col lg:flex-row items-center gap-10">
        <div className="w-full lg:w-1/2 bg-[#f8f9fa] p-8 lg:p-12 rounded-[40px] min-h-[400px] flex flex-col justify-center">
          <h1 className="text-[32px] lg:text-[45px] font-black text-[#1a1a1a] leading-tight mb-8 uppercase">
            Դրամական <br /> փոխանցումներ
          </h1>
          <p className="text-[15px] lg:text-[17px] text-gray-700 leading-relaxed max-w-[500px]">
            Կատարեք արագ դրամական փոխանցումներ աշխարհի ցանկացած կետից և ցանկացած կետ առանց հաշվի բացման:
            Evocabank-ի միջոցով Ձեր գումարը տեղ կհասնի րոպեների ընթացքում՝ ապահով և մատչելի պայմաններով:
          </p>
        </div>
        <div className="w-full lg:w-1/2">
          <img
            src="/780x585 (2).jpg"
            alt="Transfers"
            className="w-full h-auto rounded-[40px] object-cover shadow-sm"
          />
        </div>
      </section>

      <section className="px-4 lg:px-[100px] py-16">
        <div className="max-w-[1000px] space-y-6">
          <p className="text-[15px] lg:text-[17px] text-gray-800 leading-relaxed">
            Evocabank-ում գործում են միջազգային դրամական փոխանցումների ամենահայտնի համակարգերը: Դուք կարող եք
            ստանալ կամ ուղարկել գումար թե՛ մեր մասնաճյուղերում, թե՛ օնլայն եղանակով՝{" "}
            <span className="font-bold text-[#6b21ff]">EvocaTouch</span> հավելվածի միջոցով:
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0" />
              <p className="text-[15px] lg:text-base text-gray-800">
                Փոխանցումները կատարվում են ԱՄՆ դոլարով, Եվրոյով, ՌԴ ռուբլով և ՀՀ դրամով:
              </p>
            </div>
            <div className="flex gap-4">
              <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0" />
              <p className="text-[15px] lg:text-base text-gray-800">
                Գումարի ստացումն անվճար է բոլոր համակարգերով:
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full h-[300px] lg:h-[450px] overflow-hidden my-10">
        <img
          src="/1920x530 (1).jpg"
          alt="Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-6 text-center">
          <h2 className="text-white text-[22px] lg:text-[38px] font-black leading-tight max-w-[900px]">
            Ստացեք Ձեր փոխանցումները անմիջապես Ձեր քարտին կամ հաշվին՝ առանց Բանկ այցելելու:
          </h2>
        </div>
      </section>

      <section className="px-4 lg:px-[100px] py-10">
        <h3 className="text-[24px] lg:text-[28px] font-black text-[#1a1a1a] mb-10 uppercase tracking-wide">
          Անհրաժեշտ տեղեկատվություն
        </h3>
        <div className="space-y-4">
          {accordionData.map((item, index) => (
            <div
              key={index}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === index ? "border-[#6b21ff] shadow-md" : "border-gray-200"
              }`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between p-5 lg:p-7 text-left group"
              >
                <span
                  className={`text-[15px] lg:text-[17px] font-bold transition-colors uppercase ${
                    openIndex === index ? "text-[#6b21ff]" : "text-gray-500 group-hover:text-[#6b21ff]"
                  }`}
                >
                  {item.title}
                </span>
                <i
                  className={`fa-solid fa-chevron-down transition-transform duration-300 ${
                    openIndex === index ? "rotate-180 text-[#6b21ff]" : "text-gray-400 group-hover:text-[#6b21ff]"
                  }`}
                ></i>
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-[1000px] opacity-100 pb-7 px-7" : "max-h-0 opacity-0 pointer-events-none"
                }`}
              >
                <div className="pt-2 border-t border-gray-100">{item.content}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 lg:px-[100px] py-16">
        <h3 className="text-[28px] lg:text-[32px] font-black text-[#1a1a1a] mb-8 uppercase">Փաստաթղթեր</h3>
        <div className="grid grid-cols-1 gap-4">
          {documents.map((doc, idx) => (
            <Link
              key={idx}
              to={doc.link}
              className="flex items-center gap-4 p-5 lg:p-6 bg-[#f8f9fa] rounded-2xl hover:bg-gray-100 transition-all duration-300 group"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm group-hover:bg-[#6b21ff] transition-colors">
                <i className="fa-solid fa-file-pdf text-[#6b21ff] group-hover:text-white text-xl"></i>
              </div>
              <span className="text-[14px] lg:text-[16px] font-bold text-gray-800 flex-1">
                {doc.title}
              </span>
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 group-hover:border-[#6b21ff] group-hover:bg-[#6b21ff]/10 transition-all">
                <i className="fa-solid fa-arrow-down text-gray-400 group-hover:text-[#6b21ff] text-sm"></i>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <MobileBankingSection/>
    </div>
  );
};

export default TransfersMain;