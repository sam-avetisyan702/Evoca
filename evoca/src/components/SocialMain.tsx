import React from "react";
import { MobileBankingSection } from "./HomeMain";
const SocialMain: React.FC = () => {
  return (
    <div className="social-main w-full font-sans pb-20">
      <div className="max-w-[1400px] mx-auto px-4 md:px-10 pt-10">
        <div className="bg-[#f2f0f9] rounded-[40px] md:rounded-[60px] overflow-hidden flex flex-col lg:flex-row items-center min-h-[500px]">
          <div className="flex-1 p-8 md:p-12 lg:p-16">
            <h1 className="text-[28px] sm:text-[35px] md:text-[45px] lg:text-[50px] font-black text-[#1a1a1a] leading-tight mb-8">
              Սոցիալական <br />
              ապահովության <br />
              վճարային քարտեր
            </h1>
            <div className="space-y-4 text-[14px] md:text-[15px] text-[#444] leading-relaxed max-w-[500px]">
              <p>
                Կենսաթոշակառուներին առաջարկում ենք ARCA կենսաթոշակային վճարային
                քարտեր՝ միայն կենսաթոշակների գումարների սպասարկման նպատակով:
              </p>
              <p>
                Քարտերը տրամադրում ենք Սոցիալական ապահովության պետական
                ծառայության հետ 2011թ. հունվարի 21-ին կնքված պայմանագրի
                համաձայն:
              </p>
            </div>
          </div>
          <div className="flex-1 w-full lg:h-full self-stretch">
            <img
              src="/780x585.jpg"
              alt="Hero"
              className="w-full h-full object-cover aspect-video lg:aspect-auto"
            />
          </div>
        </div>

        <div className="mt-16 px-6 max-w-[1000px] mx-auto">
          <div className="space-y-6 text-[15px] text-[#333] leading-[1.8]">
            <p>
              Քարտերը տրամադրում և սպասարկում ենք մեր կողմից հաստատված
              Կենսաթոշակային քարտերի տրամադրման և սպասարկման սակագների համաձայն:
            </p>
            <p>
              Քարտերի ստացման դիմում կարող եք ներկայացնել մեր Գլխամասային
              գրասենյակ կամ ցանկացած մասնաճյուղ:
            </p>
            <p>
              Վճարային քարտերի տրամադրմանը, սպասարկմանը և օգտագործմանը վերաբերող
              մանրամասն տեղեկատվությանը կարող եք ծանոթանալ{" "}
              <a href="#" className="text-[#6b21ff] underline font-bold">
                այստեղ
              </a>
              :
            </p>
            <p className="text-[#1a1a1a]">
              <span className="font-bold">Ծանոթագրություն</span> -
              Կենսաթոշակառու՝ անձ, ում կենսաթոշակը վճարվում է անկանխիկ եղանակով,
              Բանկում բացված բանկային հաշվին փոխանցելու միջոցով: Կենսաթոշակ՝
              կենսաթոշակ, պատվովճար, դրամական օգնություն և սոցիալական
              ապահովության այլ ծրագրերով նախատեսված դրամական վճարների գումարը:
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-[24px] md:text-[28px] font-black text-[#1a1a1a] mb-4">
              Վճարային քարտերով կատարվող գործառնություններ
            </h2>
            <h4 className="text-[#6b21ff] font-bold mb-6">
              Վճարային քարտերով կարող եք՝
            </h4>
            <ul className="space-y-5">
              {[
                "Կանխիկացնել Ձեր քարտային հաշվին առկա միջոցները բանկոմատներից (ATM) և կանխիկացման կետերից (POS տերմինալներից):",
                "Կատարել անկանխիկ վճարումներ առևտրի և սպասարկման կետերում (ապրանքների կամ ծառայությունների դիմաց՝ խանութներում, ռեստորաններում, հյուրանոցներում և սպասարկման այլ կետերում):",
                "Կատարել կոմունալ վճարումներ՝ բանկոմատների միջոցով կամ օնլայն (www.arca.am-ում գրանցելով վիրտուալ քարտ):",
                "Օնլայն գործարքներ կատարել (վճարումներ, գնումներ):",
                "Քարտից քարտ գումար փոխանցել՝ բանկոմատների միջոցով կամ օնլայն:",
                "Մեր online բանկինգ ծառայությունից օգտվելու պարագայում դուք հնարավորություն կունենաք առանց մեզ այցելելու կատարել դրամական միջոցների համալրում (ընթացիկ հաշվից՝ քարտային հաշվին) և անմիջապես տնօրինել այդ գումարները՝ Ձեր քարտի միջոցով:",
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#6b21ff] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-[15px] text-[#333] leading-relaxed">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[15px] leading-relaxed">
              <span className="text-[#6b21ff] font-bold">Նշում.</span> Քարտային
              հաշվով կատարվող դրամական շարժը վերահսկելու նպատակով ակտիվացնում
              ենք SMS-տեղեկացում ծառայությունը (դուք կարող եք դիմում գրել և
              հրաժարվել SMS տեղեկացումների ծառայությունից): Օնլայն վճարումներ
              իրականացնելիս կարող եք օգտվել 3D Secure ծառայությունից:
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-[24px] md:text-[28px] font-black text-[#1a1a1a] mb-4">
              Օգտակար տեղեկատվություն
            </h2>
            <h4 className="text-[#6b21ff] font-bold mb-6">
              Քարտային վճարումներ կատարելիս անհրաժեշտ է հիշել՝
            </h4>
            <ul className="space-y-5">
              {[
                "Քարտերով կարող եք վճարումներ կատարել այն առևտրի ու սպասարկման կետերում, որտեղ փակցված է տվյալ քարտային համակարգի լոգոտիպը:",
                "Քարտով վճարում կատարելիս՝ մինչև անդորրագիրը ստորագրելը, հավաստիացեք, որ անդորրագրում նշված գումարը համապատասխանում է ձեր գործարքի գումարին:",
                "Քարտով վճարելիս միշտ պահեք քարտը ձեր տեսադաշտում:",
                "Եթե հրաժարվում եք գնումից, ապա պահանջեք չեղյալ համարել (VOID) ձեր վճարումը և պահեք համապատասխան անդորրագիրը մինչև հերթական քաղվածքի ստացումը՝ համոզվելու, որ հաշվից գանձում չի կատարվել:",
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#6b21ff] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-[15px] text-[#333] leading-relaxed">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16">
            <h2 className="text-[24px] md:text-[28px] font-black text-[#1a1a1a] mb-6">
              Զգուշացում
            </h2>
            <ul className="space-y-5">
              {[
                "Ապահովեք ձեր PIN ծածկագրի գաղտնիությունը (այն պետք է պահպանել գաղտնի և հասանելի չդարձնել այլ անձանց): PIN ծածկագրով կատարված բոլոր գործառնությունների պատասխանատվությունը կրում եք դուք: Մենք պատասխանատվություն չենք կրում ձեր PIN ծածկագիրը երրորդ անձանց հասանելի դառնալու հետևանքով վճարային քարտի ոչ օրինական և ձեր կողմից չարտոնված օգտագործման համար:",
                "Քարտի կորստի կամ գողության դեպքում անմիջապես զանգահարեք մեզ (+374 10) 605555 հեռախոսահամարով կամ «Արմենիան Քարտ» վճարահաշվարկային համակարգի (+374 10) 592222 հեռախոսահամարով՝ հայտնելով քարտի ստացման դիմումի մեջ ձեր կողմից նշված գաղտնաբառը: Զանգից անմիջապես հետո քարտի գործողությունը կդադարեցվի:",
                "Քարտի կորստի կամ գողության մասին ՄԵԶ տեղեկացնելու հետաձգումը կարող է հանգեցնել ձեր քարտով այլ անձանց կողմից գործարքների կատարմանը:",
                "Մենք պատասխանատվություն չենք կրում ձեզ հասցրած այն վնասի համար, որը կատարվել է քարտը կորցնելու և մեզ հայտնելու միջև ընկած ժամանակահատվածում:",
                "Դուք պատասխանատվություն եք կրում քարտով կատարված բոլոր գործառնությունների համար մինչև այն պահը, երբ տեղեկացնում եք մեզ կորստի կամ գողության պատճառով քարտի գործողությունը դադարեցնելու անհրաժեշտության մասին:",
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#6b21ff] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-[15px] text-[#333] leading-relaxed">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16">
            <h2 className="text-[24px] md:text-[28px] font-black text-[#1a1a1a] mb-8">
              Փաստաթղթեր
            </h2>
            <div className="space-y-4">
              {[
                { name: "Տեղեկատվական ամփոփագիր (Քարտեր) 30.08.2022" },
                {
                  name: "Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025",
                },
              ].map((doc, i) => (
                <div
                  key={i}
                  className="flex items-center p-5 bg-[#f8f9fa] rounded-2xl border border-gray-100 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 mr-4 flex-shrink-0">
                    <img
                      src="/file-installer.png"
                      alt="pdf"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[15px] font-bold text-[#1a1a1a] group-hover:text-[#6b21ff] transition-colors">
                    {doc.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-[100px]">
        <MobileBankingSection />
      </div>
    </div>
  );
};

export default SocialMain;
