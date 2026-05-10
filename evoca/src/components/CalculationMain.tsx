import React, { useState } from "react";
import { ChevronDown, FileText, Download } from "lucide-react";
import { MobileBankingSection } from "./HomeMain";

interface InfoCollapseProps {
  title: string;
  children: React.ReactNode;
}

const InfoCollapse: React.FC<InfoCollapseProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
      >
        <span
          className={`text-[17px] font-bold transition-colors ${isOpen ? "text-[#6b21ff]" : "text-[#1a1a1a]"}`}
        >
          {title}
        </span>
        <div
          className={`p-1 rounded-full transition-all duration-300 ${isOpen ? "bg-[#f8f7ff] rotate-180" : ""}`}
        >
          <ChevronDown
            className={`w-5 h-5 ${isOpen ? "text-[#6b21ff]" : "text-gray-400"}`}
          />
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[3000px] opacity-100 pb-8" : "max-h-0 opacity-0"
        }`}
      >
        <div className="text-[15px] text-gray-700 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

const EvocaPage: React.FC = () => {
  const documents = [
    {
      title: "Տեղեկատվական ամփոփագիր (Բանկային հաշիվներ) 19.02.26",
      link: "#",
    },
    {
      title: "Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025",
      link: "#",
    },
    {
      title: "Բանկային հաշիվների բացման սակագներ և դրույքներ 01.02.2026թ.",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      <main>
        <div className="px-4 md:px-12 py-6 text-[12px] text-gray-400 flex items-center gap-2">
          <span>Անհատ</span> <span>›</span> <span>Հաշիվներ</span> <span>›</span>{" "}
          <span className="text-gray-600">Հաշիվների բացում և սպասարկում</span>
        </div>
        <section className="px-4 md:px-12 py-12 flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <h1 className="text-[42px] font-black text-[#1a1a1a] leading-tight mb-8">
              Հաշիվների բացում և սպասարկում
            </h1>
            <p className="text-[16px] text-gray-600 max-w-lg leading-relaxed">
              Առաջարկում ենք բացել դրամային և արտարժութային ընթացիկ բանկային
              հաշիվներ, որոնց սպասարկումն իրականացնում ենք մեր սակագների
              համաձայն: Մեզ մոտ հաշիվներ կարող են բացել Հայաստանի ռեզիդենտ և ոչ
              ռեզիդենտ ֆիզիկական անձիք:
            </p>
          </div>
          <div className="flex-1 w-full max-w-[780px]">
            <img
              src="780x585 (1).jpg"
              alt="Evoca Interior"
              className="rounded-[40px] w-full h-auto object-cover shadow-lg"
            />
          </div>
        </section>

        <section className="px-4 md:px-12 py-10">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-[15px] leading-relaxed text-gray-700">
              Մեր և ձեր պայմանագրային փոխհարաբերությունները կարգավորվում են
              ՀԱՄԱԼԻՐ ԲԱՆԿԱՅԻՆ ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐԻ ՄԱՏՈՒՑՄԱՆ ՊԱՅՄԱՆՆԵՐՈՎ, որը
              հրապարակային առաջարկ (օֆերտա) է և ձեր կողմից համարվում է ընդունված
              այն պահից, երբ առձեռն կամ հեռակառավարման համակարգերի միջոցով մեզ
              եք ներկայացնում պատշաճ լրացված և վավերացված բանկային
              ծառայություններից օգտվելու հայտ/դիմում: Համալիր բանկային
              ծառայությունների մատուցման պայմաններին կարող եք ծանոթանալ{" "}
              <a href="#" className="text-[#6b21ff] underline font-bold">
                այստեղ
              </a>
              :
            </p>
          </div>
        </section>

        <section className="relative w-full h-[530px] my-12 overflow-hidden flex items-center justify-center">
          <img
            src="1920x530.jpg"
            alt="Office"
            className="absolute inset-0 w-full h-full object-cover brightness-50"
          />
          <div className="relative z-10 text-center px-4 max-w-4xl">
            <h2 className="text-white text-[32px] md:text-[40px] font-black leading-tight">
              Հաշիվներ բացելու նպատակով կարող եք դիմել մեր Գլխամասային գրասենյակ
              կամ ցանկացած մասնաճյուղ (բացառությամբ «Էրեբունի» -ի):
            </h2>
          </div>
        </section>

        <section className="px-4 md:px-12 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[28px] font-black mb-10 text-gray-800 tracking-tight uppercase">
              Անհրաժեշտ տեղեկատվություն
            </h2>

            <div className="space-y-2">
              <InfoCollapse title="Օտարերկրյա Հաշիվների Հարկման Համապատասխանության ակտի (FATCA) ծանուցում">
                <p>FATCA-ի վերաբերյալ մանրամասն տեղեկատվություն...</p>
              </InfoCollapse>

              <InfoCollapse title="Տոկոսագումարների հաշվարկման ներկայացուցչական օրինակ">
                <div className="space-y-6">
                  <p>
                    Ավանդի տոկոսագումարները հաշվարկվում են օրական կտրվածքով՝
                    ավանդի փաստացի մնացորդի նկատմամբ:
                  </p>
                  <div className="bg-gray-900 rounded-2xl p-8 text-center">
                    <p className="text-[#7eff38] font-mono text-[20px] mb-4">
                      I = (P × r × t) / 365
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-gray-400 text-[12px]">
                      <p>
                        <span className="text-white font-bold block text-[14px]">
                          I
                        </span>{" "}
                        հաշվեգրված տոկոս
                      </p>
                      <p>
                        <span className="text-white font-bold block text-[14px]">
                          P
                        </span>{" "}
                        ավանդի գումար
                      </p>
                      <p>
                        <span className="text-white font-bold block text-[14px]">
                          r
                        </span>{" "}
                        տարեկան տոկոսադրույք
                      </p>
                      <p>
                        <span className="text-white font-bold block text-[14px]">
                          t
                        </span>{" "}
                        օրերի քանակ
                      </p>
                    </div>
                  </div>
                </div>
              </InfoCollapse>
            </div>
          </div>
        </section>

        <section className="px-4 md:px-12 py-16 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[28px] font-black mb-10 text-gray-800 tracking-tight uppercase">
              Փաստաթղթեր
            </h2>
            <div className="space-y-4">
              {documents.map((doc, index) => (
                <a
                  key={index}
                  href={doc.link}
                  className="flex items-center justify-between p-5 bg-[#f3f4f6] hover:bg-[#ebedf0] transition-colors rounded-xl group"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <FileText
                        className="w-8 h-8 text-[#6b21ff]"
                        strokeWidth={1.5}
                      />
                      <Download className="w-3 h-3 text-[#6b21ff] absolute bottom-0 right-0 bg-[#f3f4f6] group-hover:bg-[#ebedf0] rounded-full" />
                    </div>
                    <span className="text-[15px] font-bold text-[#1a1a1a]">
                      {doc.title}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <MobileBankingSection/>
      </main>
    </div>
  );
};

export default EvocaPage;
