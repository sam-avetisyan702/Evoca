import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

export const GlobalFooter: React.FC = () => {
  return (
    <footer className="bg-[#f8f9fa] pt-16 pb-8 px-6 font-sans">
      <div className="max-w-[1250px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <img
              src="/evoca-bank.png"
              alt="Evocabank"
              className="h-10 w-fit object-contain"
            />
            <div className="text-[#333] text-[15px] leading-relaxed">
              <p>ք. Երևան, 0010,</p>
              <p>Հանրապետության 44/2</p>
            </div>
            <div className="mt-4">
              <p className="text-[13px] text-gray-500 max-w-[250px] leading-snug">
                Evocabank-ը վերահսկվում է Հայաստանի Հանրապետության Կենտրոնական
                բանկի կողմից
              </p>
              <p className="text-[11px] text-gray-400 mt-4 uppercase tracking-wider">
                1990 - 2026, © ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-[#1a1a1a] font-bold text-lg mb-6">
              Բանկի մասին
            </h4>
            <ul className="flex flex-col gap-3 text-[#333] text-[15px] font-medium">
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Մեր մասին
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Ղեկավարություն
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Բաժնետերեր
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Հաշվետվություններ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Իրավական ակտեր
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Սակագներ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Օտարվող գույք
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Կառուցապատողներ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Գործընկեր ավտոսրահներ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Սակագների արխիվ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#1a1a1a] font-bold text-lg mb-6">
              Օգտակար հղումներ
            </h4>
            <ul className="flex flex-col gap-3 text-[#333] text-[15px] font-medium">
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Հաճախորդի իրավունքները
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Հաճախորդի ռեզիդենտության չափանիշներ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Կարգավորում
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Գաղտնիության քաղաքականություն
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Ֆին. հաշտարար
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#7d2ae8] transition-colors">
                  Ֆինանսական հանցագործությունների կանխարգելում
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <h4 className="text-[#1a1a1a] font-bold text-lg mb-6">
                Այլ հղումներ
              </h4>
              <ul className="flex flex-col gap-3 text-[#333] text-[15px] font-medium mb-8">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#7d2ae8] transition-colors"
                  >
                    EvocaONLINE
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#7d2ae8] transition-colors"
                  >
                    Պահատուփեր
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#7d2ae8] transition-colors"
                  >
                    Հաճախ տրվող հարցեր
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#7d2ae8] transition-colors"
                  >
                    Հայտարարություններ
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#7d2ae8] transition-colors"
                  >
                    Dibrary
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#7d2ae8] transition-colors"
                  >
                    Բուկլետներ
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#7d2ae8] transition-colors"
                  >
                    Հետադարձ կապ
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#7d2ae8] transition-colors"
                  >
                    Կայքի քարտեզ
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#7d2ae8] transition-colors"
                >
                  <FaFacebookF size={20} />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#7d2ae8] transition-colors"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#7d2ae8] transition-colors"
                >
                  <FaPinterestP size={20} />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#7d2ae8] transition-colors"
                >
                  <FaYoutube size={20} />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#7d2ae8] transition-colors"
                >
                  <FaLinkedinIn size={20} />
                </a>
              </div>
              <div className="flex gap-3 mt-2">
                <img
                  src="/app-store.png"
                  alt="App Store"
                  className="h-11 cursor-pointer"
                />
                <img
                  src="/play-market.png"
                  alt="Google Play"
                  className="h-7 mt-[8px] cursor-pointer"
                />
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href="#"
                  className="text-[#7d2ae8] font-bold text-[15px] hover:underline"
                >
                  Բանկի հասցեները և աշխատաժամերը
                </a>
                <a
                  href="#"
                  className="text-[#7d2ae8] font-bold text-[15px] hover:underline"
                >
                  Կապ մեզ հետ
                </a>
                <p className="text-[#7d2ae8] font-black text-xl tracking-wide">
                  +374 10 605555
                </p>
                <p className="text-[#7d2ae8] font-black text-xl tracking-wide">
                  8444
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex border-t border-gray-200 pt-8 mt-8">
          <div className="">
            <p className="text-[8px] text-gray-400 mt-8 leading-relaxed">
              Հարգելի' այցելու, Կայքի որեւէ տեղեկատվության վերաբերյալ տարբեր
              լեզուներում անհամապատասխանություն, ինչպես նաեւ ռուսերեն եւ
              անգլերեն լեզուներում ոչ <br /> ամբողջական նյութ տեսնելու դեպքում
              խնդրում ենք առաջնորդվել հայերեն տարբերակով: "Էվոկաբանկ" ԲԲԸ-ն
              պատասխանատվություն չի կրում իր <br />
              ինտերնետային կայքում հղված այլ անձանց ինտերնետային կայքերի
              բովանդակության ստույգության եւ արժանահավատության, այնտեղ տեղադրված
              գովազդների,
              <br /> ինչպես նաեւ երրորդ անձանց կողմից այդ կայքերում տեղադրված
              տեղեկատվության օգտագործման հնարավոր հետեւանքների համար:
              <br />
            </p>
          </div>
          <div className="flex flex-wrap ml-[20px] mt-[20px] items-center justify-between gap-4 opacity-60 grayscale hover:grayscale-0 transition-all">
            <img src="/partner-1.png" alt="partner" className="h-9" />
            <img src="/partner-2.png" alt="partner" className="h-9" />
            <img src="/partner-6 (1).png" alt="" className="h-9" />
            <img src="/partner-3.png" alt="partner" className="h-9" />
            <img src="/partner-4.png" alt="partner" className="h-9" />
            <img src="/partner-5.png" alt="partner" className="h-9" />
            <img src="/partner-6.png" alt="partner" className="h-9" />
            <img src="/partner-7.png" alt="partner" className="h-9" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default GlobalFooter;
