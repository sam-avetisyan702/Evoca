import React from "react";

const ImportantInfo: React.FC = () => {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 py-10 font-sans text-[#333]">
      <h1 className="text-3xl font-bold text-center mb-12">
        Կարևոր տեղեկատվություն
      </h1>

      <section className="mb-12">
        <h2 className="text-2xl font-black mb-6">Ուշադրություն</h2>
        <ul className="space-y-4">
          <li className="flex gap-3">
            <span className="text-[#6b21ff] mt-1.5">•</span>
            <p>
              Տոկոսագումարների գծով հաշվարկները կատարվում են 365 օրացուցային
              օրերի համար: Եթե վճարման օրը ոչ աշխատանքային է, ապա վճարում եք
              դրան հաջորդող աշխատանքային օրվա ընթացքում:
            </p>
          </li>
          <li className="flex gap-3 text-[#1a1a1a] font-semibold">
            <span className="text-[#6b21ff] mt-1.5">•</span>
            <p>
              Հիփոթեքային վարկերի դեպքում Դուք իրավունք ունեք ժամկետից շուտ
              իրականացնել վարկի մասնակի կամ ամբողջական մարում, որի դեպքում Բանկի
              կողմից տույժեր չեն կիրառվում:
            </p>
          </li>
          <li className="flex gap-3">
            <span className="text-[#6b21ff] mt-1.5">•</span>
            <p>
              Վարկի մարման ժամանակացույցը խախտելու դեպքում վարկի ժամկետանց մասի
              վրա կարող է կիրառվել ՀՀ կենտրոնական բանկի կողմից սահմանված
              բանկային տոկոսի հաշվարկային դրույքը:
            </p>
          </li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-black mb-6">
          Լողացող տոկոսադրույքի հաշվարկման կարգ
        </h2>
        <p className="mb-6">
          Լողացող տոկոսադրույքի կիրառման դեպքում անվանական տոկոսադրույքի
          հաշվարկն իրականացվում է հետևյալ բանաձևով` S<sub>L</sub> = S
          <sub>F</sub> + S<sub>V</sub>, որտեղ՝
        </p>
        <div className="grid gap-4 ml-6 mb-8">
          <p>
            <strong>
              S<sub>L</sub>
            </strong>{" "}
            - Լողացող տոկոսադրույք,
          </p>
          <p>
            <strong>
              S<sub>F</sub>
            </strong>{" "}
            - Լողացող տոկոսադրույքի հաստատուն բաղադրիչ,
          </p>
          <p>
            <strong>
              S<sub>V</sub>
            </strong>{" "}
            - Լողացող տոկոսադրույքի փոփոխուն բաղադրիչ:
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-6 text-center">
          Անցյալ և ներկա փոփոխական բաղադրիչների արժեքները
        </h2>
        <div className="overflow-x-auto shadow-lg rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8f9fa] border-b">
                <th className="p-4 font-bold text-sm text-gray-600">Ամսաթիվ</th>
                <th className="p-4 font-bold text-sm text-gray-600">ՀՀ դրամ</th>
                <th className="p-4 font-bold text-sm text-gray-600">
                  ԱՄՆ դոլար
                </th>
                <th className="p-4 font-bold text-sm text-gray-600">Եվրո</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: "01/02/2026", amd: "7.5%", usd: "1.0%", eur: "0.0%" },
                { date: "01/08/2025", amd: "8.0%", usd: "1.0%", eur: "0.0%" },
                { date: "01/02/2025", amd: "8.5%", usd: "1.0%", eur: "0.0%" },
                { date: "01/08/2024", amd: "9.0%", usd: "1.0%", eur: "0.0%" },
                { date: "01/02/2024", amd: "9.0%", usd: "1.0%", eur: "0.0%" },
              ].map((row, i) => (
                <tr
                  key={i}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 text-sm font-medium">{row.date}</td>
                  <td className="p-4 text-sm text-[#6b21ff] font-bold">
                    {row.amd}
                  </td>
                  <td className="p-4 text-sm font-medium">{row.usd}</td>
                  <td className="p-4 text-sm font-medium">{row.eur}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-black mb-8">
          Բանկի հետ համագործակցող ապահովագրական ընկերությունների ցանկ
        </h2>
        <div className="overflow-x-auto shadow-md rounded-lg">
          <table className="w-full text-sm">
            <thead className="bg-[#f3f4f6]">
              <tr>
                <th className="p-4 border">№</th>
                <th className="p-4 border text-left">Անվանում</th>
                <th className="p-4 border text-left">Գտնվելու վայր</th>
                <th className="p-4 border text-left">Հեռախոս</th>
                <th className="p-4 border text-left">Էլ. փոստ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border text-center">1</td>
                <td className="p-4 border font-bold">«ԻՆԳՈ ԱՐՄԵՆԻԱ» ԱՓԲԸ</td>
                <td className="p-4 border">ք. Երևան, Հանրապետության 51, 53</td>
                <td className="p-4 border">+374 10 543134</td>
                <td className="p-4 border text-blue-600">
                  info@ingoarmenia.am
                </td>
              </tr>
              <tr>
                <td className="p-4 border text-center">2</td>
                <td className="p-4 border font-bold">«ԷՖԵՍ» ԱՓԲԸ</td>
                <td className="p-4 border">ՀՀ, ք. Երևան, Զարոբյան 11</td>
                <td className="p-4 border">+374 10 700 800</td>
                <td className="p-4 border text-blue-600">info@efes.am</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-16 p-6 bg-[#f8f7ff] rounded-2xl flex items-center justify-between border border-[#e0d4ff]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#6b21ff] rounded-xl flex items-center justify-center text-white">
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
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-lg">Փաստաթղթեր</h4>
            <p className="text-gray-500 text-sm">
              Տեղեկատվական ամփոփագիր (Վարկային պրոդուկտներ) 07.04.2026
            </p>
          </div>
        </div>
        <button className="bg-white border border-[#6b21ff] text-[#6b21ff] px-6 py-2 rounded-lg font-bold hover:bg-[#6b21ff] hover:text-white transition-all">
          Ներբեռնել
        </button>
      </div>

      <p className="text-right text-gray-400 text-xs mt-8">
        Թարմացվել է՝ 01/04/2026 11:30
      </p>
    </div>
  );
};

export default ImportantInfo;
