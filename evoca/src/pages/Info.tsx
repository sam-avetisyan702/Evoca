import React, { useState } from "react";

const Info: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const sections = [
    {
      title:
        "Բանկի կողմից առաջարկվող ավանդատեսակների տարեկան տոկոսային եկամտաբերության աղյուսակներ",
      content: (
        <div className="space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-200 text-[13px]">
              <thead>
                <tr className="bg-[#6b21ff] text-white">
                  <th className="border border-gray-300 p-2">Արժույթ</th>
                  <th className="border border-gray-300 p-2">91-180 օր (ԱՏ)</th>
                  <th className="border border-gray-300 p-2">
                    91-180 օր (ՏՏԵ)
                  </th>
                  <th className="border border-gray-300 p-2">
                    181-365 օր (ԱՏ)
                  </th>
                  <th className="border border-gray-300 p-2">
                    181-365 օր (ՏՏԵ)
                  </th>
                  <th className="border border-gray-300 p-2">
                    366-545 օր (ԱՏ)
                  </th>
                  <th className="border border-gray-300 p-2">
                    366-545 օր (ՏՏԵ)
                  </th>
                </tr>
              </thead>
              <tbody className="text-center">
                <tr>
                  <td className="border border-gray-300 p-2 font-bold">AMD</td>
                  <td className="border border-gray-300 p-2">8.50%</td>
                  <td className="border border-gray-300 p-2">8.77%</td>
                  <td className="border border-gray-300 p-2">9.50%</td>
                  <td className="border border-gray-300 p-2">9.84%</td>
                  <td className="border border-gray-300 p-2">9.75%</td>
                  <td className="border border-gray-300 p-2">10.11%</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-300 p-2 font-bold">USD</td>
                  <td className="border border-gray-300 p-2">3.50%</td>
                  <td className="border border-gray-300 p-2">3.55%</td>
                  <td className="border border-gray-300 p-2">4.00%</td>
                  <td className="border border-gray-300 p-2">4.06%</td>
                  <td className="border border-gray-300 p-2">4.25%</td>
                  <td className="border border-gray-300 p-2">4.32%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[12px] text-gray-500 italic">
            *ԱՏ - Անվանական Տոկոսադրույք, ՏՏԵ - Տարեկան Տոկոսային
            Եկամտաբերություն:
          </p>
        </div>
      ),
    },
    {
      title:
        "Օտարերկրյա Հաշիվների Հարկման Համապատասխանության ակտի (FATCA) ծանուցում",
      content: (
        <div className="text-[14px] leading-relaxed text-gray-800 space-y-4">
          <p>
            «ԷՎՈԿԱԲԱՆԿ» ՓԲԸ-ն Հայաստանի Հանրապետության և Ամերիկայի Միացյալ
            Նահանգների միջև «Օտարերկրյա հաշիվների հարկային համապատասխանության
            ակտի» (Foreign Account Tax Compliance Act - FATCA) կիրարկմանն
            օժանդակելու նպատակով համագործակցության մասին համաձայնագրի
            պահանջներից ելնելով, իրավասու է հաճախորդներից պահանջել լրացուցիչ
            տեղեկատվություն և փաստաթղթեր՝ ԱՄՆ հարկատու հանդիսանալու հանգամանքը
            պարզելու համար:
          </p>
          <div className="grid grid-cols-1 gap-2 pt-2">
            <a href="#" className="text-[#6b21ff] hover:underline font-medium">
              • Իրավաբանական անձ հաճախորդների ինքնահայտարարագրման ձև (FATCA)
            </a>
            <a href="#" className="text-[#6b21ff] hover:underline font-medium">
              • Ֆիզիկական անձ հաճախորդների ինքնահայտարարագրման ձև (FATCA)
            </a>
          </div>
        </div>
      ),
    },
    {
      title: "Տոկոսագումարների հաշվարկման ներկայացուցչական օրինակներ",
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">
            Տոկոսագումարների հաշվարկման բանաձևն է՝
          </p>
          <div className="bg-gray-900 text-white p-6 rounded-2xl text-center font-mono text-[18px]">
            I = (P × t / 365 × r) - 10%
            <div className="text-[12px] text-gray-400 mt-2">
              (եկամտային հարկ)
            </div>
          </div>
        </div>
      ),
    },
  ];

  const docs = [
    { title: "Տեղեկատվական ամփոփագիր (Քարտեր)", date: "30.08.2022" },
    { title: "Տեղեկատվական ամփոփագիր (Ավանդներ)", date: "15.01.2026" },
    {
      title: "Համալիր բանկային ծառայությունների մատուցման պայմաններ",
      date: "16.05.2025",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-[#6b21ff] selection:text-white">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-[32px] md:text-[42px] font-black text-[#1a1a1a] tracking-tight mb-4">
            Կարևոր <span className="text-[#6b21ff]">տեղեկատվություն</span>
          </h1>
          <div className="h-1.5 w-24 bg-[#6b21ff] rounded-full mx-auto md:mx-0"></div>
        </div>

        {/* Այս բլոկը ավելացվեց ամենադիմացից որպես առանձին DIV */}
        <div className="mb-12 bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
          <h2 className="text-[22px] font-bold text-[#1a1a1a] mb-6">
            Ընդհանուր դրույթներ
          </h2>
          <div className="text-[14px] leading-relaxed text-gray-700 space-y-4">
            <p>
              «ԷՎՈԿԱԲԱՆԿ» ԲԲԸ-ն (այսուհետ՝ Բանկ) իրականացնում է իրավաբանական և
              ֆիզիկական անձանցից (ռեզիդենտ, ոչ ռեզիդենտ) ժամկետային ավանդների
              (այսուհետ՝ Ավանդ) ներգրավում:
            </p>
            <p>
              Ավանդները ներգրավվում են՝ ՀՀ դրամով, ԱՄՆ դոլարով, Եվրոյով և ՌԴ
              ռուբլով:
            </p>
            <p>
              Ավանդներն ընդունվում են ինչպես կանխիկ այնպես էլ անկանխիկ եղանակով:
              Ավանդների դիմաց հաշվեգրվող տոկոսագումարների վճարումն իրականացվում
              է ինչպես կանխիկ, այնպես էլ անկանխիկ եղանակով:
            </p>
            <p>
              Ֆիզիկական անձ հաճախորդի կողմից Ավանդի ներդրումը ձևակերպվում է
              Բանկի կողմից սահմանված ձևի Հայտ-պայմանագիրը ստորագրելով և/կամ
              էլեկտրոնային հայտ ներկայացնելով:
            </p>
            <p>
              Ֆիզիկական անձ հանդիսացող Ավանդատուների ավանդները երաշխավորվում են
              համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը
              երաշխավորելու մասին» ՀՀ օրենքի:
            </p>
            <p>
              Ավանդի գումարի վերադարձը կատարվում է Ավանդի պայմանագրի վերջին օրը,
              իսկ եթե տվյալ օրը ոչ աշխատանքային է, ապա հաջորդ աշխատանքային օրը:
            </p>
            <p>
              Հաշվեգրված տոկոսների վճարումը իրականացվում է համաձայն Հաճախորդի
              կողմից Հայտ-պայմանագրում նշված տոկոսների վճարման պարբերականության:
            </p>
            <p>
              Արտարժույթով ներդրված ավանդների դիմաց հաշվեգրված տոկոսագումարները
              ավանդատուի ցանկությամբ կարող են վճարվել այն արտարժույթով, որով
              ներգրավվել է ավանդը, ինչպես նաև ՀՀ դրամով:
            </p>
            <p>
              Ավանդատուն կարող է իր ներդրված ավանդի 90% չափով ստանալ վարկ կամ
              օվերդրաֆտ` իր ժամկետային ավանդի ապահովվածությամբ:
            </p>
          </div>
        </div>

        {/* Accordion Sections */}
        <div className="space-y-6 mb-20">
          {sections.map((section, idx) => (
            <div
              key={idx}
              className={`group bg-white rounded-[24px] border-2 transition-all duration-500 overflow-hidden ${
                openIndex === idx
                  ? "border-[#6b21ff] shadow-2xl shadow-[#6b21ff]/10"
                  : "border-transparent shadow-md hover:shadow-lg"
              }`}
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full px-8 py-6 flex justify-between items-center text-left"
              >
                <span
                  className={`text-[17px] font-bold tracking-wide transition-colors duration-300 ${openIndex === idx ? "text-[#6b21ff]" : "text-[#1a1a1a] group-hover:text-[#6b21ff]"}`}
                >
                  {section.title}
                </span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${openIndex === idx ? "bg-[#6b21ff] text-white rotate-180" : "bg-gray-100 text-gray-400"}`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              <div
                className={`transition-all duration-500 ease-in-out ${openIndex === idx ? "max-h-[2000px] opacity-100 border-t border-gray-100" : "max-h-0 opacity-0"}`}
              >
                <div className="p-8 bg-white">{section.content}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Documents Section */}
        <div className="relative">
          <div
            className="absolute inset-0 flex items-center"
            aria-hidden="true"
          >
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center mb-10">
            <span className="px-6 bg-[#fafafa] text-[22px] font-black text-[#1a1a1a] flex items-center gap-2">
              <svg
                className="w-6 h-6 text-[#6b21ff]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Փաստաթղթեր
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {docs.map((doc, idx) => (
              <div
                key={idx}
                className="group relative bg-white p-6 rounded-[20px] shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer overflow-hidden"
              >
                <div className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#6b21ff]/10 flex items-center justify-center text-[#6b21ff] group-hover:bg-[#6b21ff] group-hover:text-white transition-colors duration-300">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a] text-[15px] leading-tight mb-1 group-hover:text-[#6b21ff] transition-colors">
                      {doc.title}
                    </h3>
                    <p className="text-[12px] text-gray-400 font-medium">
                      {doc.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;
