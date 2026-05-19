import React from "react";
import { Link } from "react-router-dom";
import { CustomAccordion } from "./Resident";

const ShareHolders: React.FC = () => {
  return (
    <>
      <div className="flex flex-col pl-[100px] pr-[100px] md:pl-[40px] md:pr-[40px] sm:pl-[16px] sm:pr-[16px] w-full bg-white">
        <h1 className="text-[35px] font-bold text-gray-800 mb-4 mt-4 font-sans uppercase tracking-wide">
          Բաժնետերեր
        </h1>

        <div className="flex max-[700px]:flex-col gap-6 items-start w-full mb-10">
          <div className="flex-shrink-0">
            <img
              className="w-[305px] h-[381px] object-cover rounded-xl"
              src="/Mareta Gevorkyan Evocabank.png"
              alt=""
            />
          </div>
          <div className="flex-1 w-full text-left lg:ml-4">
            <h1 className="text-[#6400dc] font-bold text-[25px] mb-4 font-sans">
              Մարետա Գևորկյան
            </h1>
            <p className="font-sans text-[16px] text-gray-800 mb-4 leading-relaxed max-w-[850px]">
              Մարետա Գևորկյանը միանձնյա տիրապետում է Evocabank-ի բաժնետոմսերի
              100%-ին։
              <br />
              Նա ծնվել է Դիլիջանում, ավարտել Դիլիջանի միջնակարգ դպրոցը,
              այնուհետև՝ Երևանի պետական մանկավարժական ակադեմիան:
              <br />
              2008 թվականից բնակվելով Շվեյցարիայում` նա ակտիվորեն ներգրավված է
              բանկային, տարածքային զարգացման և սոցիալական նախաձեռնություններում՝
              նպաստելով Հայաստանի կայուն զարգացմանը:
              <br />
              Նշում. Բանկն անուղղակի նշանակալից մասնակից չունի:
            </p>
            <p className="text-[16px] text-gray-800 font-sans">
              <span className="font-bold"> Նշում. </span>Բանկն անուղղակի
              նշանակալից մասնակից չունի:
            </p>
          </div>
        </div>

        <div className="w-full mb-8 max-w-[1200px]">
          <CustomAccordion/>
        </div>

        <div className="w-full bg-white py-6 max-w-[1200px] mb-10">
          <h2 className="text-[25px] font-bold text-gray-800 mb-6 font-sans uppercase tracking-wide">
            Փաստաթղթեր
          </h2>
          <div className="flex flex-col gap-3 w-full">
            <Link
              to="#"
              className="w-full flex items-center gap-4 p-5 bg-[#f3f1fa] rounded-xl hover:bg-[#e8e4f7] transition-colors group"
            >
              <div className="text-[#6400dc] text-2xl flex items-center justify-center bg-white w-12 h-12 rounded-xl shadow-sm group-hover:bg-[#6400dc] group-hover:text-white transition-colors">
                <i className="fa-solid fa-file-pdf"></i>
              </div>
              <span className="text-[16px] font-bold text-gray-800 font-sans">
                Կանոնադրություն
              </span>
            </Link>

            <Link
              to="#"
              className="w-full flex items-center gap-4 p-5 bg-[#f3f1fa] rounded-xl hover:bg-[#e8e4f7] transition-colors group"
            >
              <div className="text-[#6400dc] text-2xl flex items-center justify-center bg-white w-12 h-12 rounded-xl shadow-sm group-hover:bg-[#6400dc] group-hover:text-white transition-colors">
                <i className="fa-solid fa-file-pdf"></i>
              </div>
              <span className="text-[16px] font-bold text-gray-800 font-sans">
                Բանկային գործունեության լիցենզիա
              </span>
            </Link>

            <Link
              to="#"
              className="w-full flex items-center gap-4 p-5 bg-[#f3f1fa] rounded-xl hover:bg-[#e8e4f7] transition-colors group"
            >
              <div className="text-[#6400dc] text-2xl flex items-center justify-center bg-white w-12 h-12 rounded-xl shadow-sm group-hover:bg-[#6400dc] group-hover:text-white transition-colors">
                <i className="fa-solid fa-file-pdf"></i>
              </div>
              <span className="text-[16px] font-bold text-gray-800 font-sans">
                Բանկի Գրանցման վկայականը
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShareHolders;
