import React from "react";

const BlogMain: React.FC = () => {
  return (
    <div className="bg-[#f8f9fa] min-h-screen font-sans">
      <section className="max-w-[1440px] mx-auto p-4 md:p-10">
        <div className="flex flex-col md:flex-row items-stretch bg-white shadow-sm overflow-hidden mb-12">
          <div className="w-full md:w-1/2 p-8 md:p-20 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-[30px] h-[30px] bg-[#330066]" />
              <span className="text-[#330066] font-bold text-sm tracking-wider uppercase">
                Կենսակերպ
              </span>
            </div>
            <h1 className="text-5xl font-black text-black mb-8 leading-[1.1]">
              Monthly Recap
            </h1>
            <p className="text-gray-500 text-xl leading-relaxed max-w-md">
              Monthly Recap-ն օգնում է ամփոփել ամիսը, հասկանալ ձեռքբերումները,
              բացթողումները և փոքր քայլերով կատարել մեծ ու արդյունավետ
              փոփոխություններ։
            </p>
          </div>
          <div className="w-full md:w-1/2 relative min-h-[400px]">
            <div className="absolute top-0 right-0 w-12 h-12 border-t-[6px] border-r-[6px] border-[#ff00ff] z-10" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-[6px] border-l-[6px] border-[#ff00ff] z-10" />
            <img
              src="/780x585 (2).png"
              alt="Recap"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="bg-white shadow-sm overflow-hidden h-full">
              <div className="relative">
                <img
                  src="/616x462.jpg"
                  alt="Invest"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1.5 h-8 bg-[#330066]" />
                  <span className="text-[#330066] font-bold text-lg uppercase tracking-tight">
                    Ներդրումներ
                  </span>
                </div>
                <h2 className="text-3xl font-black text-black leading-tight mb-4">
                  EvocaINVEST. ինչպե՞ս կատարել գործարքներ
                </h2>
                <p className="text-gray-500 text-lg">
                  Այս բլոգում կներկայացնենք EvocaINVEST-ն, ինչպես նաև գործարքներ
                  կնքելու համար անհրաժեշտ գործիքները:
                </p>
                <p className="text-gray-300 mt-6 text-sm">23.04.2024</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 max-[1024px]:grid-cols-2 gap-6 max-[768px]:grid-cols-1">
            <div className="bg-white shadow-sm overflow-hidden">
              <img
                src="/450x295 (2).jpg"
                alt="Small 1"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1 h-4 bg-[#330066]" />
                  <span className="text-[#330066] font-bold text-xs uppercase">
                    Ներդրումներ
                  </span>
                </div>
                <h3 className="font-black text-sm leading-snug">
                  Ներդրումների կարելիներն ու չի կարելիները
                </h3>
                <p className="text-gray-300 mt-2 text-[10px]">23.04.2024</p>
              </div>
            </div>
            <div className="bg-white shadow-sm overflow-hidden">
              <img
                src="/450x295 (3).jpg"
                alt="Small 2"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1 h-4 bg-[#330066]" />
                  <span className="text-[#330066] font-bold text-xs uppercase">
                    Ներդրումներ
                  </span>
                </div>
                <h3 className="font-black text-sm leading-snug">
                  Փոքր քայլերով դեպի մեծ եկամուտներ
                </h3>
                <p className="text-gray-300 mt-2 text-[10px]">11.04.2024</p>
              </div>
            </div>
            <div className="bg-white shadow-sm overflow-hidden">
              <img
                src="/450x295 (4).jpg"
                alt="Small 3"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1 h-4 bg-[#330066]" />
                  <span className="text-[#330066] font-bold text-xs uppercase">
                    Բիզնես
                  </span>
                </div>
                <h3 className="font-black text-sm leading-snug">
                  Ինչպե՞ս սկսել բիզնես։ Guide from A to Z
                </h3>
                <p className="text-gray-300 mt-2 text-[10px]">05.01.2024</p>
              </div>
            </div>
            <div className="bg-white shadow-sm overflow-hidden">
              <img
                src="/450x295 (2).png"
                alt="Small 4"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1 h-4 bg-[#330066]" />
                  <span className="text-[#330066] font-bold text-xs uppercase">
                    Կենսակերպ
                  </span>
                </div>
                <h3 className="font-black text-sm leading-snug">
                  Նայիր շուրջդ և տես, թե որքան ավելորդ իրեր...
                </h3>
                <p className="text-gray-300 mt-2 text-[10px]">28.12.2023</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-stretch bg-white shadow-sm overflow-hidden mb-16">
          <div className="w-full md:w-1/2 relative min-h-[400px]">
            <div className="absolute top-0 left-0 w-12 h-12 border-t-[6px] border-l-[6px] border-black z-10" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-[6px] border-r-[6px] border-black z-10" />
            <img
              src="/780x585 (3).png"
              alt="New Year"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 p-8 md:p-20 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-[30px] h-[30px] bg-[#330066]" />
              <span className="text-[#330066] font-bold text-sm tracking-wider uppercase">
                Կենսակերպ
              </span>
            </div>
            <h2 className="text-4xl font-black text-black mb-8 leading-tight">
              Ամանորի քո Evocaգույն երազանքը
            </h2>
            <p className="text-gray-500 text-lg mb-6">
              Ավելի հաճելի է նվեր նվիրե՞լ, թե՞ ստանալ։ Բոլոր պատասխանները կգտնես
              բլոգում։
            </p>
            <p className="text-gray-300 text-sm">21.12.2023</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {[
            {
              img: "438x328 (2).jpg",
              title: "2021-ը դարձել է կինո պրեմիերաների մրցավազք",
              date: "01.02.2021",
            },
            {
              img: "438x328 (2).png",
              title: "2021-ի ամենասպասված 21 սերիալները",
              date: "18.01.2021",
            },
            {
              img: "438x328 (3).png",
              title: "Ապագայի ամենապահանջված մասնագիտությունները",
              date: "22.06.2020",
            },
          ].map((item, index) => (
            <div key={index} className="bg-white shadow-sm overflow-hidden">
              <img
                src={`/${item.img}`}
                alt="2021"
                className="w-full h-60 object-cover"
              />
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1.5 h-6 bg-[#330066]" />
                  <span className="text-[#330066] font-bold text-sm uppercase">
                    Կենսակերպ
                  </span>
                </div>
                <h4 className="font-black text-xl mb-4 leading-tight">
                  {item.title}
                </h4>
                <p className="text-gray-300 text-sm">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mb-20 relative">
          <div className="relative overflow-hidden h-[600px]">
            <img
              src="/1440x650.png"
              alt="Color psychology"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center px-4 md:px-20">
              <div className="bg-white p-12 md:p-16 max-w-2xl shadow-2xl relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-[30px] h-[30px] bg-[#330066]" />
                  <span className="text-[#330066] font-bold text-sm tracking-wider uppercase">
                    Կենսակերպ
                  </span>
                </div>
                <h2 className="text-4xl font-black mb-6 leading-tight">
                  Evoca-գույնի հոգեբանական նկարագիրը
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-6">
                  Գույնը մարքեթինգային գործիք է։ Այն ազդում է մարդու
                  հոգեբանության վրա։ Յուրաքանչյուր գույն ունի իր նշանակությունը:
                </p>
                <p className="text-gray-300 text-sm">15.11.2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogMain;
