import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MobileBankingSection } from "../components/HomeMain";

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

interface CustomAccordionProps {
  items?: AccordionItem[];
}

export const CustomAccordion: React.FC<CustomAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const defaultItems: AccordionItem[] = [
    {
      title: "Առավելություններ",
      content: (
        <ul className="list-disc ml-6 space-y-2 text-gray-700 text-[14px] lg:text-[15px]">
          <li>Հաշիվների բացում ՀՀ դրամով և արտարժույթով,</li>
          <li>Հաշիվների սպասարկում ժամանակակից հեռակառավարման համակարգերով,</li>
          <li>Արագ և անվտանգ փոխանցումներ թե՛ ՀՀ տարածքում, թե՛ արտերկիր,</li>
          <li>Անձնական մենեջերի աջակցություն և անհատական մոտեցում:</li>
        </ul>
      ),
    },
    {
      title: "Ֆիզիկական անձանց հաշվի բացման պայմաններ",
      content: (
        <p className="text-gray-700 text-[14px] lg:text-[15px] leading-relaxed">
          Հաշիվները բացվում են ՀՀ դրամով, ԱՄՆ դոլարով, Եվրոյով, ՌԴ խորհրդային
          ռուբլով և այլ արտարժույթներով: Հաշվի բացումն իրականացվում է անվճար,
          եթե այլ բան նախատեսված չէ տվյալ պահին գործող սակագներով:
        </p>
      ),
    },
    {
      title: "Ֆիզիկական անձանց հաշվի բացման անհրաժեշտ փաստաթղթեր",
      content: (
        <ul className="list-disc ml-6 space-y-2 text-gray-700 text-[14px] lg:text-[15px]">
          <li>Անձը հաստատող փաստաթուղթ (Անձնագիր կամ Նույնականացման քարտ),</li>
          <li>
            Հանրային ծառայությունների համարանիշ (Սոցիալական քարտ) կամ տեղեկանք
            ՀԾՀ չունենալու վերաբերյալ,
          </li>
          <li>
            Ոչ ռեզիդենտների դեպքում՝ անձնագրի նոտարական թարգմանություն (ըստ
            անհրաժեշտության):
          </li>
        </ul>
      ),
    },
    {
      title: "Իրավաբանական անձանց փաստաթղթերի ցանկ",
      content: (
        <p className="text-gray-700 text-[14px] lg:text-[15px]">
          Իրավաբանական անձանց համար պահանջվում են կանոնադրությունը, պետական
          ռեգիստրի վկայականը, ՀՎՀՀ-ն, տնօրենի անձնագիրը և բաժնետերերի վերաբերյալ
          տեղեկատվություն:
        </p>
      ),
    },
    {
      title: "Սակագներ",
      content: (
        <p className="text-gray-700 text-[14px] lg:text-[15px]">
          Բանկային հաշիվների սպասարկման սակագները կարող եք ներբեռնել ներքևի
          «Փաստաթղթեր» բաժնից:
        </p>
      ),
    },
    {
      title: "Հաշվի բացման փուլեր",
      content: (
        <div className="space-y-3 text-gray-700 text-[14px] lg:text-[15px]">
          <p>1. Դիմումի ներկայացում (առցանց կամ մասնաճյուղում),</p>
          <p>2. Փաստաթղթերի ուսումնասիրություն բանկի կողմից,</p>
          <p>3. Հաճախորդի նույնականացում,</p>
          <p>4. Հաշվի ակտիվացում և պայմանագրերի ստորագրում:</p>
        </div>
      ),
    },
  ];

  const currentItems = items || defaultItems;

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 mt-[50px]">
      {currentItems.map((item, index) => (
        <div
          key={index}
          className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
            openIndex === index
              ? "border-[#6b21ff] shadow-md"
              : "border-gray-200"
          }`}
        >
          <button
            onClick={() => toggleAccordion(index)}
            className="w-full flex items-center justify-between p-5 lg:p-7 text-left group"
          >
            <span
              className={`text-[15px] lg:text-[17px] font-bold transition-colors uppercase ${
                openIndex === index
                  ? "text-[#6b21ff]"
                  : "text-gray-500 group-hover:text-[#6b21ff]"
              }`}
            >
              {item.title}
            </span>
            <i
              className={`fa-solid fa-chevron-down transition-transform duration-300 ${
                openIndex === index
                  ? "rotate-180 text-[#6b21ff]"
                  : "text-gray-400 group-hover:text-[#6b21ff]"
              }`}
            ></i>
          </button>
          <div
            className={`transition-all duration-300 ease-in-out ${
              openIndex === index
                ? "max-h-[1000px] opacity-100 pb-7 px-7"
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            <div className="pt-2 border-t border-gray-100">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Resident: React.FC = () => {
  const documents = [
    { title: "Տեղեկատվական ամփոփագիր (Բանկային հաշիվներ) 19.02.26" },
    {
      title: "Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025",
    },
    { title: "Բանկային հաշիվների բացման սակագներ և դրույքներ 01.02.2026թ." },
  ];

  return (
    <div className="w-full bg-white">
      <section className="px-4 lg:px-[100px] py-10 lg:py-16 flex flex-col lg:flex-row items-center gap-10">
        <div className="w-full lg:w-1/2 bg-[#f8f9fa] p-8 lg:p-12 rounded-[40px] min-h-[400px] flex flex-col justify-center text-left">
          <h1 className="text-[32px] lg:text-[45px] font-black text-[#1a1a1a] leading-tight mb-8 uppercase">
            Հաշիվների բացում և <br /> սպասարկում
          </h1>
          <p className="text-[15px] lg:text-[17px] text-gray-700 leading-relaxed max-w-[500px]">
            Առաջարկում ենք բացել դրամային և արտարժութային ընթացիկ բանկային
            հաշիվներ, որոնց սպասարկումն իրականացնում ենք մեր սակագների համաձայն:
          </p>
        </div>
        <div className="w-full lg:w-1/2">
          <img
            src="/780x585 (5).png"
            alt="Evocabank Interior"
            className="w-full h-auto rounded-[40px] object-cover shadow-sm"
          />
        </div>
      </section>

      <section className="px-4 lg:px-[100px] py-16 bg-white">
        <h3 className="text-[24px] lg:text-[28px] font-black text-[#1a1a1a] mb-10 uppercase tracking-wide">
          Անհրաժեշտ տեղեկատվություն
        </h3>
        <CustomAccordion />
      </section>

      <section className="px-4 lg:px-[100px] py-16">
        <h3 className="text-[28px] lg:text-[32px] font-black text-[#1a1a1a] mb-8 uppercase">
          Փաստաթղթեր
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {documents.map((doc, idx) => (
            <Link
              key={idx}
              to="#"
              className="flex items-center gap-4 p-5 lg:p-6 bg-[#f8f9fa] rounded-2xl hover:bg-gray-100 transition-all duration-300 group"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm group-hover:bg-[#6b21ff] transition-colors">
                <i className="fa-solid fa-file-lines text-[#6b21ff] group-hover:text-white text-xl"></i>
              </div>
              <span className="text-[14px] lg:text-[16px] font-bold text-gray-800 flex-1">
                {doc.title}
              </span>
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 group-hover:border-[#6b21ff] group-hover:bg-[#6b21ff]/10">
                <i className="fa-solid fa-arrow-down text-gray-400 group-hover:text-[#6b21ff] text-sm"></i>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <MobileBankingSection />
    </div>
  );
};

export default Resident;
