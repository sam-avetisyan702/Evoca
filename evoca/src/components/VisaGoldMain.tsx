import React from "react";
import { MobileBankingSection } from "./HomeMain";
import { CardsSlider } from "./VisaInfiniteMain";
const VisaGoldMain: React.FC = () => {
  const features = [
    { label: "Կանխիկացում բանկի կանխիկացման կետերում", value: "0.2%" },
    {
      label: "Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում",
      value: "0.8%",
    },
    {
      label: "Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում",
      value: "1%",
      min: "min 1,500 ֏",
    },
    { label: "Տարեկան սպասարկում", value: "15,000 ֏" },
    {
      label: "Տարեկան սպասարկում օտարերկրյա քաղաքացիների համար",
      value: "75,000 ֏",
    },
  ];

  return (
    <div className="bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-[60px] pt-16 pb-24 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#1a1a1a] mb-6">
            Visa Gold
          </h1>
          <p className="text-[#6b21ff] font-medium text-[18px]">
            Նոր քարտերի թողարկումը դադարեցված է 25.11.2024 թվականից
          </p>
        </div>
        <div className="flex-1 flex justify-end">
          <img
            src="/visaGold.png"
            alt="Visa Gold Card"
            className="w-full max-w-[500px] drop-shadow-2xl h-auto"
          />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-[60px] pb-24 flex flex-col lg:flex-row gap-16">
        <div className="flex-1 space-y-6 text-[#444] text-[16px] leading-relaxed">
          <p className="font-bold text-[#6b21ff]">
            Նոր քարտերի թողարկումը դադարեցված է 25.11.2024 թվականից։
          </p>
          <p>
            Visa Gold քարտը Visa International միջազգային վճարահաշվարկային
            համակարգի պրեմիում դասի չիպային քարտ է, որն ապահովում է Ձեր
            հարմարավետությունն ու ընդգծում Ձեր կարգավիճակը:
          </p>
          <p>
            Աշխարհի ցանկացած կետում Ձեր ֆինանսական միջոցները 24/7 սկզբունքով
            հասանելի կլինեն: Դուք կկարողանաք բանկոմատի միջոցով Evoca Visa Gold
            քարտից գումար կանխիկացնել և անկանխիկ վճարումներ կատարել աշխարհի
            բոլոր այն սպասարկման և առևտրի կետերում, որտեղ փակցված կլինի Visa
            տարբերանշանը:
          </p>
        </div>

        <div className="flex-1">
          <div className="bg-white rounded-2xl shadow-[0_10px_50px_rgba(0,0,0,0.08)] overflow-hidden">
            <div className="p-4 flex gap-2 border-b border-gray-100">
              {["֏", "$", "€", "₽"].map((curr, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-[14px] font-bold ${curr === "֏" ? "bg-[#6b21ff]" : "bg-[#8e49ff]"}`}
                >
                  {curr}
                </div>
              ))}
            </div>
            <div className="divide-y divide-gray-100">
              {features.map((item, index) => (
                <div
                  key={index}
                  className="p-6 flex items-start justify-between gap-4"
                >
                  <div className="flex-1">
                    <p className="text-[14px] text-gray-600 leading-snug">
                      {item.label}
                    </p>
                  </div>
                  <div className="text-right">
                    {item.min && (
                      <p className="text-[10px] text-gray-400 uppercase">
                        {item.min}
                      </p>
                    )}
                    <p className="text-[24px] font-bold text-[#6b21ff]">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[400px] md:h-[527px] overflow-hidden flex items-center justify-center">
        <img
          src="/1920x527 (1).jpg"
          alt="Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h2 className="text-white text-[24px] md:text-[36px] font-bold leading-tight">
            Evoca Visa Gold քարտը ճամփորդության ողջ ընթացքում կլինի Ձեր հուսալի
            ուղեկիցը և կընդգծի Ձեր յուրահատուկ կարգավիճակը:
          </h2>
        </div>
      </div>

      <CardsSlider />
      <MobileBankingSection />
    </div>
  );
};

export default VisaGoldMain;
