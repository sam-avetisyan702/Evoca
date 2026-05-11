import React, { useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import { HeroSection } from "../components/SecuritiesMain";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  isOpenDefault?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({
  title,
  children,
  isOpenDefault = false,
}) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);

  return (
    <div className="border-b border-[#e5e7eb] w-full bg-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 px-2 hover:bg-gray-50 transition-colors group"
      >
        <span className="text-[#1A1A1A] font-bold text-lg md:text-xl text-left flex-1 pl-4 uppercase tracking-tight">
          {title}
        </span>
        <div
          className={`transition-transform duration-300 text-[#6C2BD9] ${isOpen ? "rotate-180" : ""}`}
        >
          <ChevronDown size={28} strokeWidth={2.5} />
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[5000px] opacity-100 pb-10" : "max-h-0 opacity-0"}`}
      >
        <div className="px-2 text-left">{children}</div>
      </div>
    </div>
  );
};

const TableRow = ({
  label,
  values,
  isBold = false,
}: {
  label: string;
  values: string[];
  isBold?: boolean;
}) => (
  <tr className="border-b border-gray-100 last:border-none">
    <td className="py-4 px-4 text-left text-gray-500 font-medium w-1/3">
      {label}
    </td>
    {values.map((val, i) => (
      <td
        key={i}
        className={`py-4 px-4 text-left text-[#1A1A1A] ${isBold ? "font-bold text-[#6C2BD9]" : ""}`}
      >
        {val}
      </td>
    ))}
  </tr>
);

const DocumentIcon = ({
  label,
  type,
}: {
  label: string;
  type: "check" | "plus" | "amd" | "usd" | "eur";
}) => {
  const getBadge = () => {
    switch (type) {
      case "check":
        return (
          <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-white border-2 border-green-500 rounded-full flex items-center justify-center text-green-500 font-bold">
            ✓
          </div>
        );
      case "plus":
        return (
          <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-white border-2 border-gray-400 rounded-full flex items-center justify-center text-gray-500 font-bold">
            +
          </div>
        );
      case "amd":
        return (
          <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-white border-2 border-[#6C2BD9] rounded-full flex items-center justify-center text-[#6C2BD9] font-bold">
            ֏
          </div>
        );
      case "usd":
        return (
          <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-white border-2 border-[#6C2BD9] rounded-full flex items-center justify-center text-[#6C2BD9] font-bold">
            $
          </div>
        );
      case "eur":
        return (
          <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-white border-2 border-[#6C2BD9] rounded-full flex items-center justify-center text-[#6C2BD9] font-bold">
            €
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 group cursor-pointer w-32 shrink-0">
      <span className="text-[10px] font-black text-[#6C2BD9] text-center h-8 flex items-end uppercase leading-tight">
        {label}
      </span>
      <div className="w-16 h-20 border-2 border-gray-200 rounded-lg bg-[#F9FAFB] relative group-hover:border-[#6C2BD9] transition-colors">
        <div className="mt-4 mx-auto w-10 border-b border-gray-200 group-hover:border-[#6C2BD9]"></div>
        <div className="mt-2 mx-auto w-10 border-b border-gray-200 group-hover:border-[#6C2BD9]"></div>
        {getBadge()}
      </div>
    </div>
  );
};

const Bonds: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <HeroSection />

      <div className="max-w-[1100px] mx-auto px-4 py-16 text-left">
        <div className="space-y-8 mb-20">
          <p className="text-lg text-[#1A1A1A] leading-relaxed">
            Առաջին անգամ հայաստանյան ֆինանսական համակարգում{" "}
            <span className="text-[#6C2BD9] font-bold">Evocabank</span>-ը
            իրականացրել է իր կողմից թողարկված պարտատոմսերի օնլայն տեղաբաշխում{" "}
            <span className="text-[#6C2BD9] font-bold">EvocaTOUCH</span>{" "}
            հավելվածի միջոցով:
          </p>
          <h3 className="text-[#6C2BD9] font-bold text-2xl leading-snug">
            Պարտատոմսերը պահանջված և բարձր եկամտաբեր ֆինանսական գործիքներ են:
            Դրանք ապահով են և ունեն մի շարք առավելություններ՝
          </h3>
          <ul className="space-y-6">
            <li className="flex justify-start items-start gap-4">
              <div className="w-2.5 h-2.5 bg-[#6C2BD9] rounded-full mt-2 shrink-0" />
              <p className="text-gray-700">
                Անվանական պարտատոմսերով ներգրավված դրամական միջոցները համարվում
                են երաշխավորված բանկային ավանդ և ՀՀ օրենսդրությամբ սահմանված
                չափերով երաշխավորված են «Ավանդների հատուցումը երաշխավորող
                հիմնադրամ»-ի կողմից:
              </p>
            </li>
            <li className="flex justify-start items-start gap-4">
              <div className="w-2.5 h-2.5 bg-[#6C2BD9] rounded-full mt-2 shrink-0" />
              <p className="text-gray-700">
                ՀՀ ֆոնդային բորսայում ցուցակված պարտատոմսերից ստացված
                եկամուտները ազատվում են եկամտային հարկից և ոչ ռեզիդենտի
                շահութահարկից՝ ապահովելով ավելի բարձր եկամտաբերություն:
              </p>
            </li>
          </ul>
        </div>

        <h2 className="text-3xl font-black text-[#1A1A1A] mb-10 tracking-tight uppercase">
          ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ
        </h2>

        <div className="border-t border-gray-200">
          <Accordion title="Ընթացիկ թողարկում" isOpenDefault={true}>
            <div className="border-2 border-[#E9D5FF] rounded-[32px] p-8 mb-10 bg-white overflow-x-auto">
              <h4 className="text-center text-[#6C2BD9] font-black text-xl mb-8 uppercase">
                Թողարկվող Պարտատոմսերի Պայմաններ
              </h4>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#F5F3FF]">
                    <th className="py-4 px-4 text-left border-b border-gray-200 font-bold">
                      Դաս
                    </th>
                    <th
                      className="py-4 px-4 text-left border-b border-gray-200 font-bold"
                      colSpan={2}
                    >
                      Անվանական արժեկտրոնային
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <TableRow
                    label="Անվանական արժեք"
                    values={["10,000 ՀՀ դրամ", "100 ԱՄՆ դոլար"]}
                  />
                  <TableRow
                    label="Ընդհանուր ծավալ"
                    values={["3,000,000,000 ՀՀ դրամ", "15,000,000 ԱՄՆ դոլար"]}
                  />
                  <TableRow
                    label="Քանակ"
                    values={["300,000 հատ", "150,000 հատ"]}
                  />
                  <TableRow
                    label="Շրջանառության ժամկետ"
                    values={["36 ամիս", "36 ամիս"]}
                  />
                  <TableRow
                    label="Տարեկան տոկոսադրույք"
                    values={["10%", "5%"]}
                    isBold={true}
                  />
                  <TableRow
                    label="Պարբերականություն"
                    values={["Եռամսյակային", "Եռամսյակային"]}
                  />
                </tbody>
              </table>
              <p className="mt-8 text-center text-gray-500 text-sm italic">
                Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի
                03.07.2024թ-ի թիվ 1/254 Ա որոշմամբ:
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10">
              <DocumentIcon label="Ծրագրային ազդագիր" type="check" />
              <DocumentIcon label="Պայմաններ ՀՀ Դրամով" type="amd" />
              <DocumentIcon label="Պայմաններ ԱՄՆ Դոլարով" type="usd" />
            </div>
          </Accordion>

          <Accordion title="ՏԱՍՆԵՐԿՈՒԵՐՈՐԴ ԵՎ ՏԱՍՆՀԻՆԳԵՐՈՐԴ">
            <div className="border-2 border-[#E9D5FF] rounded-[32px] p-8 mb-10 bg-white overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  <TableRow
                    label="Տարեկան տոկոսադրույք"
                    values={["10.25%", "5.25%"]}
                    isBold={true}
                  />
                  <TableRow
                    label="Շրջանառության ժամկետ"
                    values={["36 ամիս", "36 ամիս"]}
                  />
                </tbody>
              </table>
              <p className="mt-8 text-center text-gray-500 text-sm italic">
                Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի
                03.07.2024թ-ի թիվ 1/254 Ա որոշմամբ:
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10">
              <DocumentIcon label="Ծրագրային ազդագիր" type="check" />
              <DocumentIcon label="Պայմաններ ՀՀ Դրամով" type="amd" />
              <DocumentIcon label="Պայմաններ ԱՄՆ Դոլարով" type="usd" />
            </div>
          </Accordion>

          <Accordion title="ՏԱՍՆԵՐՈՐԴ ԵՎ ՏԱՍՆՄԵԿԵՐՈՐԴ">
            <div className="border-2 border-[#E9D5FF] rounded-[32px] p-8 mb-10 bg-white overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  <TableRow
                    label="Տարեկան տոկոսադրույք"
                    values={["11%", "5%"]}
                    isBold={true}
                  />
                  <TableRow
                    label="Շրջանառության ժամկետ"
                    values={["30 ամիս", "30 ամիս"]}
                  />
                </tbody>
              </table>
              <p className="mt-8 text-center text-gray-500 text-sm italic">
                Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի
                07.03.2023թ-ի թիվ 1/87 Ա որոշմամբ:
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10">
              <DocumentIcon label="Ծրագրային ազդագիր" type="check" />
              <DocumentIcon label="Ազդագրի լրացում" type="plus" />
              <DocumentIcon label="Պայմաններ ՀՀ Դրամով" type="amd" />
              <DocumentIcon label="Պայմաններ ԱՄՆ Դոլարով" type="usd" />
            </div>
          </Accordion>

          <Accordion title="ՅՈԹԵՐՈՐԴ, ՈՒԹԵՐՈՐԴ ԵՎ ԻՆՆԵՐՈՐԴ">
            <div className="border-2 border-[#E9D5FF] rounded-[32px] p-8 mb-10 bg-white overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#F5F3FF]">
                    <th className="py-4 px-4 text-left border-b border-gray-200 font-bold italic">
                      Դաս
                    </th>
                    <th className="py-4 px-4 text-left border-b border-gray-200 font-bold">
                      AMD
                    </th>
                    <th className="py-4 px-4 text-left border-b border-gray-200 font-bold">
                      USD
                    </th>
                    <th className="py-4 px-4 text-left border-b border-gray-200 font-bold">
                      EUR
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <TableRow
                    label="Տոկոսադրույք"
                    values={["11%", "5.25%", "4%"]}
                    isBold={true}
                  />
                  <TableRow
                    label="Ժամկետ"
                    values={["30 ամիս", "39 ամիս", "39 ամիս"]}
                  />
                </tbody>
              </table>
              <p className="mt-8 text-center text-gray-500 text-sm italic">
                Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի
                07.03.2023թ-ի թիվ 1/87 Ա որոշմամբ:
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10">
              <DocumentIcon label="Ծրագրային ազդագիր" type="check" />
              <DocumentIcon label="AMD" type="amd" />
              <DocumentIcon label="USD" type="usd" />
              <DocumentIcon label="EUR" type="eur" />
            </div>
          </Accordion>

          <Accordion title="ՀԻՆԳԵՐՈՐԴ ԵՎ ՎԵՑԵՐՈՐԴ">
            <div className="border-2 border-[#E9D5FF] rounded-[32px] p-8 mb-10 bg-white overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  <TableRow
                    label="Տարեկան տոկոսադրույք"
                    values={["11%", "5%"]}
                    isBold={true}
                  />
                  <TableRow
                    label="Շրջանառության ժամկետ"
                    values={["30 ամիս", "30 ամիս"]}
                  />
                </tbody>
              </table>
              <p className="mt-8 text-center text-gray-500 text-sm italic">
                Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի
                11.03.2022թ-ի թիվ 1/106 Ա որոշմամբ:
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10">
              <DocumentIcon label="Ծրագրային ազդագիր" type="check" />
              <DocumentIcon label="AMD" type="amd" />
              <DocumentIcon label="USD" type="usd" />
            </div>
          </Accordion>

          <Accordion title="ԵՐՐՈՐԴ ԵՎ ՉՈՐՐՈՐԴ">
            <div className="border-2 border-[#E9D5FF] rounded-[32px] p-8 mb-10 bg-white overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  <TableRow
                    label="Տարեկան տոկոսադրույք"
                    values={["10%", "5.5%"]}
                    isBold={true}
                  />
                  <TableRow
                    label="Շրջանառության ժամկետ"
                    values={["30 ամիս", "30 ամիս"]}
                  />
                </tbody>
              </table>
              <p className="mt-8 text-center text-gray-500 text-sm italic">
                Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի
                07.10.2020թ-ի թիվ 1/562 Ա որոշմամբ:
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10">
              <DocumentIcon label="Ծրագրային ազդագիր" type="check" />
              <DocumentIcon label="Ազդագրի լրացում" type="plus" />
              <DocumentIcon label="AMD" type="amd" />
              <DocumentIcon label="USD" type="usd" />
            </div>
          </Accordion>

          <Accordion title="ԱՌԱՋԻՆ ԵՎ ԵՐԿՐՈՐԴ">
            <div className="border-2 border-[#E9D5FF] rounded-[32px] p-8 mb-10 bg-white overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  <TableRow
                    label="Տարեկան տոկոսադրույք"
                    values={["10%", "5.5%"]}
                    isBold={true}
                  />
                  <TableRow
                    label="Շրջանառության ժամկետ"
                    values={["24 ամիս", "24 ամիս"]}
                  />
                </tbody>
              </table>
              <p className="mt-8 text-center text-gray-500 text-sm italic">
                Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի
                07.10.2020թ-ի թիվ 1/562 Ա որոշմամբ:
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10">
              <DocumentIcon label="Ծրագրային ազդագիր" type="check" />
              <DocumentIcon label="Ազդագրի լրացում" type="plus" />
              <DocumentIcon label="AMD" type="amd" />
              <DocumentIcon label="USD" type="usd" />
            </div>
          </Accordion>

          <Accordion title="ՀԱՃԱԽ ՏՐՎՈՂ ՀԱՐՑԵՐ">
            <div className="space-y-10 py-6">
              <div>
                <h4 className="text-[#6C2BD9] font-bold text-xl mb-3">
                  Ի՞նչ է պարտատոմսը:
                </h4>
                <p className="text-gray-700 leading-relaxed text-lg italic">
                  Պարտատոմսը պարտքային արժեթուղթ է, որը հավաստում է դրա
                  տիրապետողի իրավունքը ստանալ անվանական արժեքը և սահմանված
                  տոկոսները:
                </p>
              </div>
              <div>
                <h4 className="text-[#6C2BD9] font-bold text-xl mb-3">
                  Ինչո՞ւ պետք է գնեմ պարտատոմս՝ ավանդ ներդնելու փոխարեն:
                </h4>
                <p className="text-gray-700 leading-relaxed text-lg italic">
                  Պարտատոմսերն ավելի շահավետ են և հարմար: Դրանցից ստացված
                  եկամուտները ազատված են հարկումից, իսկ վաճառելու դեպքում Դուք
                  պահպանում եք կուտակված տոկոսները:
                </p>
              </div>
            </div>
          </Accordion>
        </div>

        <div className="mt-24">
          <h3 className="text-2xl font-black mb-10 uppercase tracking-tighter">
            ՓԱՍՏԱԹՂԹԵՐ
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {[
              "Դոլարային պարտատոմսերի գները 30.09.2024-29.11.2024",
              "Դրամային պարտատոմսերի գները 30.09.2024-29.11.2024",
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-6 bg-[#F3F4F6] rounded-2xl hover:bg-[#E5E7EB] transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#6C2BD9] shadow-sm shrink-0">
                  <Download size={20} />
                </div>
                <span className="font-bold text-[#1A1A1A] group-hover:text-[#6C2BD9] flex-1 text-left ml-4 uppercase text-sm">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bonds;
