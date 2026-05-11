import React, { useState } from "react";
import { ChevronDown, ChevronUp, Phone, Mail, MapPin } from "lucide-react";
import { LatestNews } from "./HomeMain";
export const HeroSection = () => {
  return (
    <div className="bg-[#F3F4F6] rounded-bl-[100px] pt-16 pb-24 px-8 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
      <div className="max-w-xl">
        <h1 className="text-[#1A1A1A] text-4xl md:text-5xl font-bold mb-8 leading-tight">
          Ներդրումային <br /> ծառայություններ
        </h1>
        <p className="text-[#4B5563] text-lg leading-relaxed">
          Evocabank-ն առաջարկում է ներդրումային ծառայություններ և տալիս եկամտի
          նոր աղբյուրների հնարավորություն՝ ձեր պահանջներին և ցանկություններին
          համապատասխան:
        </p>
      </div>
      <div className="w-full max-w-[500px]">
        <img
          src="/780x585 (3).jpg"
          alt="Investment growth"
          className="w-full h-auto object-contain rounded-2xl"
        />
      </div>
    </div>
  );
};

const SecuritiesMain: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>("rules");

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const AccordionItem = ({
    id,
    title,
    children,
  }: {
    id: string;
    title: string;
    children: React.ReactNode;
  }) => (
    <div className="border border-[#E5E7EB] rounded-2xl mb-4 overflow-hidden">
      <button
        onClick={() => toggleSection(id)}
        className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="text-[#1A1A1A] font-bold text-lg">{title}</span>
        {openSection === id ? (
          <ChevronUp className="text-[#6C2BD9]" size={24} />
        ) : (
          <ChevronDown className="text-[#6C2BD9]" size={24} />
        )}
      </button>
      {openSection === id && (
        <div className="p-6 bg-white border-t border-[#E5E7EB]">{children}</div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans w-full overflow-x-hidden">
      <HeroSection />

      <div className="max-w-[1400px] mx-auto px-8 md:px-20 py-16">
        <div className="max-w-5xl">
          <div className="mb-16">
            <p className="text-[#4B5563] mb-8 leading-relaxed">
              Բանկն իր հաճախորդներին ներդրումային ծառայություններ է մատուցում
              ինչպես տեղական այնպես էլ միջազգային շուկաներում: Բանկի կողմից
              առաջարկվող ծառայությունները հասանելի են իրավաբանական և ֆիզիկական
              անձ հանդիսացող հաճախորդներին:
            </p>

            <h3 className="text-[#6C2BD9] font-bold text-xl mb-6">
              Ինչպե՞ս դառնալ հաճախորդ.
            </h3>
            <p className="text-[#4B5563] mb-6">
              Ներդրումային ծառայություններից օգտվելու համար անհրաժեշտ է Բանկում
              ունենալ ընթացիկ բանկային հաշիվ, որի բացման համար պահանջվող
              փաստաթղթերին կարող եք ծանոթանալ{" "}
              <a href="#" className="text-[#6C2BD9] underline">
                այստեղ
              </a>
              :
            </p>
            <p className="text-[#4B5563] mb-10 font-medium">
              Բրոքերային հաշվի բացման համար անհրաժեշտ է այցելել Բանկի
              գլխամասային գրասենյակ:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div>
                <h4 className="text-[#6C2BD9] font-bold mb-2">Հասցե՝</h4>
                <div className="flex items-center gap-2 text-[#4B5563]">
                  <MapPin size={16} />
                  <span>Երևան, Հանրապետության 44/2</span>
                </div>
              </div>
              <div>
                <h4 className="text-[#6C2BD9] font-bold mb-2">Հետադարձ կապ՝</h4>
                <div className="flex items-center gap-2 text-[#4B5563] mb-1">
                  <Phone size={16} />
                  <span>010 271 451, 374 33 603055</span>
                </div>
                <div className="flex items-center gap-2 text-[#6C2BD9] mt-2">
                  <Mail size={16} />
                  <a
                    href="mailto:investsecurities@evoca.am"
                    className="underline font-medium"
                  >
                    investsecurities@evoca.am
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 mb-16 bg-gray-50 border-l-4 border-[#6C2BD9] rounded-r-lg">
            <p className="text-sm leading-relaxed uppercase">
              <span className="text-[#6400dc] font-bold"> ՈՒՇԱԴՐՈՒԹՅՈՒՆ. </span>
              Ֆինանսական շուկաներում գործարքների իրականացման հետ կապված ՌԻՍԿԸ
              ԿՐՈՒՄ Է ՀԱՃԱԽՈՐԴԸ: Բանկը չի ՓՈԽՀԱՏՈՒՑՈՒՄ հաճախորդի վնասները, եթե
              դրանք չեն պատճառվել Բանկի կողմից անբարեխիղճ վարքագծի արդյունքում:
            </p>
          </div>

          <h2 className="text-[#1A1A1A] text-2xl font-bold mb-8 uppercase tracking-wider">
            Անհրաժեշտ տեղեկատվություն
          </h2>

          <AccordionItem
            id="rules"
            title="Ներդրումային ծառայությունների մատուցման կանոններ"
          >
            <div className="space-y-6">
              <div>
                <h5 className="text-[#6C2BD9] font-bold mb-3">
                  Արժեթղթերի շուկայում Բրոքերային ծառայությունների մատուցման
                  կանոններ
                </h5>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  Այս կանոնները սահմանում են մեր հաճախորդների կողմից մեզ
                  ներկայացված արժեթղթերով գործարքների կնքման պատվերների
                  ընդունման/հաղորդման, հաճախորդների հետ կապի իրականացման,
                  հաճախորդների հաշվին արժեթղթերով գործարքների կատարման կարգն ու
                  պայմանները...
                </p>
              </div>
              <div>
                <h5 className="text-[#6C2BD9] font-bold mb-3">
                  Արժեթղթերի Պահառուական գործունեության կանոններ
                </h5>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  Այս կանոնները սահմանում են արժեթղթերի հաշիվների հետ կատարվող
                  գործառնությունների ցանկը, ծառայությունների մատուցման/կատարման
                  կարգն ու պայմանները, պահառության հետ կապված
                  հարաբերությունները...
                </p>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem id="rates" title="Ծառայությունների մատուցման սակագներ">
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-[#6C2BD9] underline">
                  Տեղական և Ռուսական շուկաներում ծառայությունների մատուցման
                  սակագներ
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6C2BD9] underline">
                  Միջազգային շուկաներում ծառայությունների մատուցման սակագներ
                </a>
              </li>
            </ul>
          </AccordionItem>

          <AccordionItem id="extra" title="Լրացուցիչ տեղեկատվություն">
            <ul className="space-y-4 text-[#6C2BD9] underline">
              <li>
                <a href="#">
                  «Արժեթղթերով գործարքներ կնքելու նպատակով պատվերների ընդունման
                  և կատարման» ընթացակարգ
                </a>
              </li>
              <li>
                <a href="#">«Շահերի բախման սահմանափակման» ընթացակարգ</a>
              </li>
              <li>
                <a href="#">Ֆոնդային բորսաներ</a>
              </li>
              <li>
                <a href="#">Տեղեկացումներ հնարավոր ռիսկերի վերաբերյալ</a>
              </li>
            </ul>
          </AccordionItem>
        </div>

        <LatestNews />
      </div>
    </div>
  );
};

export default SecuritiesMain;
