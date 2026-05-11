import React from "react";
import { HeroSection } from "../components/SecuritiesMain";

const Evocainvest: React.FC = () => {
  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      <HeroSection />

      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="flex flex-col items-center text-center space-y-16 max-w-[950px] mx-auto">
          <div className="space-y-8">
            <p className="text-[#1A1A1A] text-[22px] md:text-[24px] leading-[1.8]">
              <span className="font-bold">Evocainvest</span>-ը հարթակ է, որը
              հնարավորություն է տալիս իրականացնելու արժեթղթերով գործարքներ
              աշխարհի ավելի քան{" "}
              <span className="font-bold">
                30 երկրների ֆոնդային բորսաներում
              </span>{" "}
              (NYSE, NASDAQ, LSE, Deutsche Borse և այլն):
            </p>

            <p className="text-[#1A1A1A] text-[22px] md:text-[24px] leading-[1.8]">
              Հավելվածի միջոցով հնարավոր է գնել և վաճառել{" "}
              <span className="font-bold">
                բաժնետոմսեր, պարտատոմսեր, ETF-ներ
              </span>{" "}
              և այլ արժեթղթեր:
            </p>
          </div>

          <div className="w-full space-y-10">
            <h3 className="text-[#6C2BD9] text-[24px] md:text-[26px] font-black uppercase tracking-wider">
              ՀԱՐԹԱԿԻ ԱՌԱՎԵԼՈՒԹՅՈՒՆՆԵՐՆ ԵՆ՝
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-left max-w-[850px] mx-auto">
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-[#6C2BD9] rounded-full mt-2.5 shrink-0" />
                <p className="text-[#1A1A1A] text-[20px] font-medium">
                  Գործարքների իրականացում իրական ժամանակում (Real-time)
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-[#6C2BD9] rounded-full mt-2.5 shrink-0" />
                <p className="text-[#1A1A1A] text-[20px] font-medium">
                  Մատչելի միջնորդավճարներ
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-[#6C2BD9] rounded-full mt-2.5 shrink-0" />
                <p className="text-[#1A1A1A] text-[20px] font-medium">
                  Պորտֆելի կառավարում և մոնիթորինգ 24/7 ռեժիմով
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-[#6C2BD9] rounded-full mt-2.5 shrink-0" />
                <p className="text-[#1A1A1A] text-[20px] font-medium">
                  Պարզ և հարմարավետ ինտերֆեյս
                </p>
              </div>
            </div>
          </div>

          <div className="pt-10">
            <p>
              <span className="text-[#6400dc] font-bold">ՈւՇԱԴՐՈՒԹՅՈՒՆ․</span>{" "}
              ֆինանսական շուկաներում գործարքների իրականացման հետ կապված ՌԻՍԿԸ
              ԿՐՈՒՄ Է <br />
              ՀԱՃԱԽՈՐԴԸ: Բանկը ՉԻ ՓՈԽՀԱՏՈՒՑԵԼՈՒ հաճախորդի վնասները, եթե դրանք
              չեն պատճառվել Բանկի կողմից <br />
              անբարեխիղճ վարքագծի արդյունքում։ <br />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Evocainvest;
