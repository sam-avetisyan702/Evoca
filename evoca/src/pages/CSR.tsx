import React from "react";
import { LatestNews } from "../components/HomeMain";

const CSR: React.FC = () => {
  return (
    <>
      <div className="w-full min-h-screen bg-white">
        <div className="p-4 md:p-[60px]">
          <div className="flex flex-col lg:flex-row bg-[#F4F4F5] p-6 md:p-[30px] rounded-2xl lg:rounded-[24px] gap-8 justify-between items-center">
            <div className="w-full lg:w-1/2">
              <h1 className="text-[24px] md:text-[28px] font-black text-gray-800 mb-6 lg:mb-12 uppercase tracking-wide font-sans text-left leading-tight">
                Կորպորատիվ <br className="hidden md:block" />
                Սոցիալական <br className="hidden md:block" />
                Պատասխանատվություն <br className="hidden md:block" />
              </h1>
              <p className="text-[16px] md:text-[20px] text-gray-800 font-sans text-left leading-relaxed">
                Մենք մեծ կարևորություն ենք տալիս CSR-ին՝ ապահովելով մեր
                գործունեության դրական ազդեցությունը թե՛ հասարակության, թե՛
                շրջակա միջավայրի վրա:
              </p>
            </div>
            <div className="w-full lg:w-auto flex justify-center">
              <img
                className="w-full max-w-[600px] h-auto rounded-xl object-cover"
                src="/780x585 (7).png"
                alt=""
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center px-4 md:px-[60px]">
          <div className="flex flex-col max-w-[1200px] w-full">
            <div className="flex justify-center items-center py-6 md:py-[30px]">
              <p className="text-[16px] md:text-[20px] text-gray-800 font-bold text-left leading-relaxed">
                <span className="text-[#6400E3]">Evocabank</span>-ում Կորպորատիվ
                սոցիալական պատասխանատվությունը կարևորագույն արժեք է, որն
                արտացոլվում է Բանկի գրեթե բոլոր նախաձեռնություններում։ Բանկը
                շարունակաբար աջակցություն է ցուցաբերում հանրության տարբեր
                խմբերին և հասարակական նախաձեռնություններին հետևյալ ոլորտներում`
              </p>
            </div>

            <div className="pl-4 md:pl-[50px] space-y-3 text-left text-gray-800 font-medium text-[15px] md:text-[18px]">
              <li className="list-disc">Նորագույն տեխնոլոգիաների զարգացում,</li>
              <li className="list-disc">
                Երիտասարդության կրթական, գիտական և մշակութային
                նախաձեռնություններ,
              </li>
              <li className="list-disc">
                Հասարակական կարևոր նշանակություն ունեցող նախաձեռնություններ,
              </li>
              <li className="list-disc">
                Հասարակության առավել խոցելի խմբեր, մասնավորապես՝ ծնողազուրկ կամ
                հատուկ խնամքի տակ գտնվող երեխաներ:
              </li>
            </div>

            <div className="pl-0 md:pl-[30px] text-left">
              <p className="mt-8 mb-12 font-bold text-[16px] md:text-[20px] text-gray-800 leading-relaxed">
                Մեր բոլորի կողմից Կորպորատիվ սոցիալական պատասխանատվությանն
                ուղղված յուրաքանչյուր փոքրիկ քայլ վկայում է աշխարհն ավելի
                լուսավոր ու գեղեցիկ դարձնելու կարևորության մասին։
              </p>
            </div>
          </div>
        </div>

        <LatestNews />
      </div>
    </>
  );
};

export default CSR;
