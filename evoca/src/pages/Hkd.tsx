import React from "react";
import { HeroSection } from "../components/SecuritiesMain";
import { LatestNews } from "../components/HomeMain";
const Hkd: React.FC = () => {
  return (
    <>
      <div className="">
        <HeroSection />
        <div className="flex justify-center items-center">
          <p className="p-[20px] text-[#4B5563] text-[17px] max-[1024px]:text-[15px] max-[850px]:text-[13px]">
            ՀՀ Կենտրոնական Դեպոզիտարիան հաճախորդների սպասարկումը իրականացնում է
            բացառապես Հաշվի <br />
            Օպերատորների միջնորդությամբ:
            <br />
            <br />
            Հաշվի Օպերատորը ՀՀ Կենտրոնական Դեպոզիտարիայի հետ կնքած պայմանագրի
            հիման վրա <br /> միջնորդավորում է ՀՀ Կենտրոնական Դեպոզիտարիայի
            կողմից մատուցվող ծառայությունները:
            <br />
            <br />
            Evocabank-ը, որպես ՀՀ Կենտրոնական Դեպոզիտարիայի Հաշվի Օպերատոր և
            կարգավորվող շուկայի <br />
            հաշվարկային համակարգի անդամ (ԿՇՀՀԱ), մատուցում է ռեեստրավարման և
            պահառության ծառայություններ՝ <br />
            ապահովելով դրանց մատուցումը ինչպես Բանկի Գլխամասային գրասենյակում,
            այնպես էլ՝ մասնաճյուղերում։ <br />
            <br />
            <br />
            <a className="text-[#6400dc] font-bold border border-b-2 border-t-0 border-[#6400dc] border-l-0 border-r-0">
              Հայաստանի կենտրոնական դեպոզիտարիայի կողմից մատուցվող
              ծառայությունների միջնորդավորման <br /> գործունեության սակագներ
            </a>
            <br />
            <br />
            <a className="text-[#6400dc] font-bold border border-b-2 border-t-0 border-[#6400dc] border-l-0 border-r-0">
              Հայաստանի կենտրոնական դեպոզիտարիայի կողմից մատուցվող
              ծառայությունների միջնորդավորման <br /> գործունեության կանոններ
            </a>
          </p>
        </div>
        <LatestNews />
      </div>
    </>
  );
};

export default Hkd;
