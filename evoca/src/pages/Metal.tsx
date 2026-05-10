import type React from "react";
import { Link } from "react-router-dom";
import { MobileBankingSection } from "../components/HomeMain";
const Metal: React.FC = () => {
  const documents = [
    {
      title: "Տեղեկատվական ամփոփագիր (Բանկային հաշիվներ) 01.08.2022",
      link: "#",
    },
    {
      title: "Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025",
      link: "#",
    },
  ];

  return (
    <div className="w-full bg-white font-sans">
      <section className="px-4 lg:px-[100px] py-10 lg:py-16 flex flex-col lg:flex-row items-center gap-10">
        <div className="w-full lg:w-1/2 bg-[#f8f9fa] p-8 lg:p-12 rounded-[40px]">
          <h1 className="text-[32px] lg:text-[45px] font-black text-[#1a1a1a] leading-tight mb-8">
            Առարկայազուրկ <br /> մետաղական հաշիվներ
          </h1>
          <p className="text-[15px] lg:text-[17px] text-gray-700 leading-relaxed">
            Առաջարկում ենք բացել առարկայազուրկ մետաղական հաշիվներ, որոնք նախատեսված են անկանխիկ ոսկու
            հաշվառման համար: Այս ցպահանջ հաշիվները հնարավորություն են ընձեռում խնայողություններ կատարել
            անկանխիկ ոսկով, ինչպես նաև ավելացնել դրանք՝ միջազգային շուկայում ոսկու գնի բարձրացման շնորհիվ:
          </p>
        </div>
        <div className="w-full lg:w-1/2">
          <img
            src="/gold_bars_image.png"
            alt="Gold Bars"
            className="w-full h-auto rounded-[40px] shadow-sm"
          />
        </div>
      </section>

      <section className="px-4 lg:px-[100px] py-10">
        <h2 className="text-[28px] lg:text-[32px] font-black text-[#1a1a1a] mb-10">
          Հիմնական պայմաններ
        </h2>
        <ul className="space-y-6">
          <li className="flex gap-4">
            <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0" />
            <p className="text-[15px] lg:text-[16px] text-gray-800">
              Հաշիվներ ենք բացում ռեզիդենտ և ոչ ռեզիդենտ հաճախորդների համար, միայն{" "}
              <span className="text-[#6b21ff] font-bold underline cursor-pointer">999.9 հարգի ոսկով</span>, 
              առանց նվազագույն մնացորդի պահանջի: Մեզ մոտ կարելի է գնել անկանխիկ ոսկի՝ սկսած{" "}
              <span className="text-[#6b21ff] font-bold underline cursor-pointer">0.1 գրամից</span>{" "}
              (ոսկու գնանշումը կատարվում է դրամով)։ Մեր կայքում հրապարակվում են ոսկու գնանշման օրական 
              տվյալները, որոնք փոփոխվում են՝ կախված միջազգային շուկաներում ոսկու գնից:
            </p>
          </li>
          <li className="flex gap-4">
            <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0" />
            <p className="text-[15px] lg:text-[16px] text-gray-800">
              Հաշիվներում անկանխիկ ոսկին հաշվառում ենք դրամով՝ ՀՀ Կենտրոնական բանկի հայտարարած 
              հաշվարկային գնով և կշռային (գրամային) արտահայտությամբ՝ 0.01 գրամ ճշտությամբ կամ տրոյական 
              ունցիաներով՝ 0.001 տրոյական ունցիա ճշտությամբ (մեկ տրոյական ունցիան հավասար է 31.10348 գրամի):
            </p>
          </li>
          <li className="flex gap-4">
            <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0" />
            <p className="text-[15px] lg:text-[16px] text-gray-800">
              Մետաղական հաշիվ/ներ բացելիս ղեկավարվում ենք ՀՀ օրենսդրությամբ, ՀՀ Կենտրոնական բանկի 
              նորմատիվ ակտերով, որոշումներով, մեր ներքին իրավական ակտերով:
            </p>
          </li>
          <li className="flex gap-4">
            <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0" />
            <div>
              <p className="text-[15px] lg:text-[16px] font-bold text-[#6b21ff] mb-4">
                Այս հաշիվներով կարող ենք իրականացնել հետևյալ գործառնությունները՝
              </p>
              <ul className="space-y-4 ml-4">
                <li className="flex gap-3">
                  <span className="text-[#6b21ff] font-bold">—</span>
                  <p className="text-[14px] lg:text-[15px] text-gray-700">
                    հաշվի համալրում՝ բանկից անկանխիկ ոսկի գնելու և այն հաշվին մուտքագրելու, ինչպես նաև ձեր կամ 
                    այլ անձի՝ նույն բանկում կամ այլ բանկում առկա մետաղական հաշվից անկանխիկ ոսկի փոխանցելու միջոցով,
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#6b21ff] font-bold">—</span>
                  <p className="text-[14px] lg:text-[15px] text-gray-700">
                    հաշվի ելքագրում՝ հաշվին առկա անկանխիկ ոսկին բանկին վաճառելու, ինչպես նաև ձեր կամ այլ 
                    անձի՝ նույն բանկում կամ այլ բանկում առկա մետաղական հաշվին անկանխիկ ոսկի փոխանցելու միջոցով:
                  </p>
                </li>
              </ul>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0" />
            <p className="text-[15px] lg:text-[16px] text-gray-800">
              Մետաղական հաշիվները կարող են գրավադրվել:
            </p>
          </li>
          <li className="flex gap-4">
            <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0" />
            <div>
              <p className="text-[15px] lg:text-[16px] font-bold text-[#6b21ff] mb-4">
                Հաշիվ բացելու համար անհրաժեշտ փաստաթղթերը՝
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex gap-3 text-[14px] lg:text-[15px] text-gray-700">
                  <span className="text-[#6b21ff] font-bold">—</span> Դիմում՝ մեր ձևանմուշի համաձայն:
                </li>
                <li className="flex gap-3 text-[14px] lg:text-[15px] text-gray-700">
                  <span className="text-[#6b21ff] font-bold">—</span> Անձնագիր և սոցիալական քարտ կամ այն չունենալու մասին տեղեկանք, կամ միայն նույնականացման քարտ:
                </li>
                <li className="flex gap-3 text-[14px] lg:text-[15px] text-gray-700">
                  <span className="text-[#6b21ff] font-bold">—</span> Մեր պահանջով այլ փաստաթղթեր:
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </section>

      <section className="px-4 lg:px-[100px] py-6">
        <p className="text-[15px] lg:text-[16px] text-gray-800 flex flex-wrap gap-1">
          <span className="w-2 h-2 rounded-full bg-[#6b21ff] mt-2 shrink-0 mr-3" />
          Հաշիվներ բացելու համար կարող եք դիմել մեր Գլխամասային գրասենյակ և ցանկացած մասնաճյուղ: 
          Մետաղական հաշիվների սպասարկման, գործառնությունների կատարման սակագներին և պայմաններին 
          կարող եք ծանոթանալ <Link to="#" className="text-[#6b21ff] font-bold underline">այստեղ</Link>:
        </p>
      </section>

      <section className="px-4 lg:px-[100px] py-10 border-t border-gray-100">
        <p className="text-[15px] lg:text-[16px] text-gray-800 mb-6">
          Evocabank-ում նաև կարող եք ձեռք բերել ոսկու գրավով վարկեր՝ ամենահարմար պայմաններով: 
          <Link to="#" className="text-[#6b21ff] font-bold underline ml-1">Ոսկու գրավով վարկը</Link> տրամադրվում է 
          ոսկյա իրերի գրավադրմամբ անձնական, ընտանեկան, տնային կամ այլ օգտագործման համար նախատեսված, 
          ձեռնարկատիրական գործունեության հետ չկապված, ապրանքների (աշխատանքների, ծառայությունների) 
          պատվիրման կամ ձեռքբերման նպատակով:
        </p>
        <p className="text-[15px] lg:text-[16px] font-bold text-gray-900">
          Ուշադրություն. <span className="font-normal text-gray-700">Ավանդների հատուցումը երաշխավորող հիմնադրամը չի հատուցում մետաղական հաշիվները:</span>
        </p>
      </section>

      <section className="px-4 lg:px-[100px] py-12 bg-white">
        <h2 className="text-[28px] lg:text-[32px] font-black text-[#1a1a1a] mb-8">Փաստաթղթեր</h2>
        <div className="grid grid-cols-1 gap-4">
          {documents.map((doc, idx) => (
            <Link
              key={idx}
              to={doc.link}
              className="flex items-center gap-4 p-5 lg:p-6 bg-[#f8f9fa] rounded-2xl hover:bg-gray-100 transition-colors group"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm group-hover:bg-[#6b21ff] transition-colors">
                <i className="fa-solid fa-file-pdf text-[#6b21ff] group-hover:text-white text-xl"></i>
              </div>
              <span className="text-[14px] lg:text-[15px] font-bold text-gray-800 flex-1">
                {doc.title}
              </span>
              <i className="fa-solid fa-download text-gray-400 group-hover:text-[#6b21ff]"></i>
            </Link>
          ))}
        </div>
      </section>
      <MobileBankingSection/>
    </div>
  );
};

export default Metal;