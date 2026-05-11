import React, { useState } from "react";
import { LatestNews } from "../components/HomeMain";

const EvocaSalary: React.FC = () => {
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
          Փոխանցումները հասանելի են դառնում ուղարկելուց 1-10 րոպե անց:
          Առավելագույն սահմանաչափերը կախված են ընտրված վճարահաշվարկային
          համակարգից և ստացող երկրի օրենսդրությունից:
        </p>
      ),
    },
    {
      title: "Սակագներ",
      content: (
        <p className="text-gray-700 text-[14px] lg:text-[15px] leading-relaxed">
          Միջնորդավճարները սկսվում են 0.5%-ից՝ կախված համակարգից և
          ուղղությունից: Ստացողի համար գումարի կանխիկացումը միշտ անվճար է:
        </p>
      ),
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 py-8 md:py-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <div className="w-full lg:w-1/2 space-y-6 md:space-y-8 order-2 lg:order-1 text-center lg:text-left">
            <div className="space-y-4">
              <h2 className="text-[#1A1A1A] text-[32px] md:text-[45px] lg:text-[55px] font-[900] leading-tight uppercase">
                EVOCA <br className="hidden md:block" />
                ԱՇԽԱՏԱՎԱՐՁԱՅԻՆ <br className="hidden md:block" />
                ՆԱԽԱԳԻԾ
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-gray-600 text-[15px] md:text-[18px] leading-relaxed mx-auto lg:mx-0 max-w-[550px]">
                Քո աշխատավարձը կարող է քեզ տալ շատ ավելին։{" "}
                <br className="hidden md:block" /> Պարզապես պետք է ընտրել
                Evocabank-ը։
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/2 order-2 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[400px] md:max-w-[600px]">
              <img
                src="/780x585 (6).png"
                alt="Evoca Salary Illustration"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-24 space-y-16 md:space-y-24">
          <section className="space-y-6 px-2 md:px-0">
            <h3 className="text-[#6C2BD9] text-[18px] md:text-[22px] font-black uppercase tracking-[0.15em] md:tracking-[0.2em]">
              ԻՆՉ Է EVOCASALARY-Ն
            </h3>
            <p className="text-[#1A1A1A] text-[15px] md:text-[18px] leading-[1.6] md:leading-[1.8] text-justify">
              EvocaSalary-ն աշխատավարձային նախագիծ է, որն ընկերությունների
              աշխատակիցներին հնարավորություն է տալիս ստանալ աշխատավարձը
              Evocabank-ի քարտերով և օգտվել բազմաթիվ արտոնություններից:
              Աշխատավարձային նախագծի շրջանակներում Բանկն առաջարկում է հատուկ
              սակագներով և պայմաններով բանկային ծառայությունների լայն փաթեթ, որը
              մշակված է աշխատակիցների ֆինանսական կարիքները հնարավորինս
              արդյունավետ բավարարելու համար:
            </p>
          </section>

          <section className="space-y-10 md:space-y-12 px-2 md:px-0">
            <h3 className="text-[#6C2BD9] text-[18px] md:text-[22px] font-black uppercase tracking-[0.15em] md:tracking-[0.2em]">
              ԱՌԱՎԵԼՈՒԹՅՈՒՆՆԵՐԸ
            </h3>
            <div className="grid grid-cols-1 gap-x-12 lg:gap-x-16 gap-y-10 md:gap-y-12">
              <div className="border-l-[3px] border-[#6C2BD9] pl-6 md:pl-8 py-2 group">
                <p className="text-[#1A1A1A] font-black text-[18px] md:text-[20px] mb-2 md:mb-3 uppercase tracking-tight">
                  0% սպասարկման վճար
                </p>
                <p className="text-gray-500 text-[14px] md:text-[16px] leading-[1.6]">
                  Visa Gold կամ MasterCard Gold քարտերի տրամադրում և տարեկան
                  սպասարկում՝ 0 ՀՀ դրամ: Քարտերը տրամադրվում են առանց նվազագույն
                  մնացորդի պահանջի:
                </p>
              </div>

              <div className="border-l-[3px] border-[#6C2BD9] pl-6 md:pl-8 py-2 group">
                <p className="text-[#1A1A1A] font-black text-[18px] md:text-[20px] mb-2 md:mb-3 uppercase tracking-tight">
                  Արտոնյալ տոկոսադրույքներ
                </p>
                <p className="text-gray-500 text-[14px] md:text-[16px] leading-[1.6]">
                  Հատուկ ցածր տոկոսադրույքներ վարկային գծերի, օվերդրաֆտների և
                  սպառողական վարկերի համար: Վարկերը տրամադրվում են արագացված
                  ընթացակարգով:
                </p>
              </div>

              <div className="border-l-[3px] border-[#6C2BD9] pl-6 md:pl-8 py-2 group">
                <p className="text-[#1A1A1A] font-black text-[18px] md:text-[20px] mb-2 md:mb-3 uppercase tracking-tight">
                  Անվճար Mobile Banking
                </p>
                <p className="text-gray-500 text-[14px] md:text-[16px] leading-[1.6]">
                  EvocaTouch հավելվածի անվճար տրամադրում և սպասարկում: Հավելվածի
                  միջոցով կարող եք կառավարել Ձեր հաշիվները 24/7 ռեժիմով:
                </p>
              </div>

              <div className="border-l-[3px] border-[#6C2BD9] pl-6 md:pl-8 py-2 group">
                <p className="text-[#1A1A1A] font-black text-[18px] md:text-[20px] mb-2 md:mb-3 uppercase tracking-tight">
                  Cashback և զեղչեր
                </p>
                <p className="text-gray-500 text-[14px] md:text-[16px] leading-[1.6]">
                  Օգտվեք Evocabank-ի գործընկեր կազմակերպությունների ցանցում
                  գործող բացառիկ զեղչերից և Cashback (հետվճար) համակարգից:
                </p>
              </div>

              <div className="border-l-[3px] border-[#6C2BD9] pl-6 md:pl-8 py-2 group">
                <p className="text-[#1A1A1A] font-black text-[18px] md:text-[20px] mb-2 md:mb-3 uppercase tracking-tight">
                  Արագ և Պարզ ձևակերպում
                </p>
                <p className="text-gray-500 text-[14px] md:text-[16px] leading-[1.6]">
                  Աշխատավարձային քարտերի պատվիրումն ու ստացումը կատարվում է
                  առավելագույնս սեղմ ժամկետներում՝ պարզեցված համակարգով:
                </p>
              </div>

              <div className="border-l-[3px] border-[#6C2BD9] pl-6 md:pl-8 py-2 group">
                <p className="text-[#1A1A1A] font-black text-[18px] md:text-[20px] mb-2 md:mb-3 uppercase tracking-tight">
                  Անվճար Կանխիկացում
                </p>
                <p className="text-gray-500 text-[14px] md:text-[16px] leading-[1.6]">
                  Evocabank-ի բանկոմատներից և սպասարկման կետերից աշխատավարձային
                  միջոցների կանխիկացումը կատարվում է 0% միջնորդավճարով:
                </p>
              </div>
            </div>
          </section>

          <LatestNews />
          <section className="py-8 md:py-10 px-2 md:px-0">
            <h3 className="text-[20px] md:text-[28px] font-black text-[#1a1a1a] mb-8 md:mb-10 uppercase tracking-wide">
              Անհրաժեշտ տեղեկատվություն
            </h3>
            <div className="space-y-4">
              {accordionData.map((item, index) => (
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
                      className={`text-[14px] md:text-[17px] font-bold transition-colors uppercase ${
                        openIndex === index
                          ? "text-[#6b21ff]"
                          : "text-gray-500 group-hover:text-[#6b21ff]"
                      }`}
                    >
                      {item.title}
                    </span>
                    <i
                      className={`fa-solid fa-chevron-down text-[12px] md:text-[14px] transition-transform duration-300 ${
                        openIndex === index
                          ? "rotate-180 text-[#6b21ff]"
                          : "text-gray-400 group-hover:text-[#6b21ff]"
                      }`}
                    ></i>
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      openIndex === index
                        ? "max-h-[1000px] opacity-100 pb-5 md:pb-7 px-5 md:px-7"
                        : "max-h-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="pt-2 border-t border-gray-100">
                      {item.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default EvocaSalary;
