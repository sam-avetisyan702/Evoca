import React, { useState, useEffect } from "react";
import useGetDB from "../hooks/useGetDB";

interface Loan {
  id: number;
  title: string;
  description: string;
  image: string;
  category?: string;
  details: {
    amount: string;
    term: string;
    rate: string;
    label: string;
  };
}

const LoanList: React.FC<{ loans: Loan[] }> = ({ loans = [] }) => {
  const [filter, setFilter] = useState<string>("Բոլորը");
  const [filteredLoans, setFilteredLoans] = useState<Loan[]>(loans);

  const categories = [
    "Բոլորը",
    "Գրավով ապահովված սպառողական վարկեր",
    "Անգրավ սպառողական վարկեր",
    "Հիփոթեքային վարկեր",
    "Ավտովարկ",
    "Լիզինգ",
    "Օնլայն վարկեր",
  ];

  useEffect(() => {
    if (filter === "Բոլորը") {
      setFilteredLoans(loans);
    } else {
      setFilteredLoans(
        loans.filter((loan) => {
          const title = loan.title.toLowerCase();

          if (filter === "Գրավով ապահովված սպառողական վարկեր") {
            return title.includes("գրավով") || title.includes("ապահովված");
          }
          if (filter === "Անգրավ սպառողական վարկեր") {
            return title.includes("առանց գրավի") || title.includes("անգրավ");
          }
          if (filter === "Հիփոթեքային վարկեր") {
            return title.includes("հիփոթեքային") || title.includes("բնակարան");
          }
          if (filter === "Ավտովարկ") {
            return title.includes("ավտո") || title.includes("տրանսպորտ");
          }
          if (filter === "Օնլայն վարկեր") {
            return (
              title.includes("online") ||
              title.includes("արագ") ||
              title.includes("ապառիկ")
            );
          }
          if (filter === "Լիզինգ") {
            return title.includes("լիզինգ");
          }
          return loan.category === filter;
        }),
      );
    }
  }, [filter, loans]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-10">
      <h1 className="text-[40px] font-black mb-10">Վարկեր</h1>
      <div className="flex flex-wrap gap-3 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-[10px] rounded-full text-[14px] font-medium transition-all ${
              filter === cat
                ? "bg-[#6B21FF] text-white"
                : "bg-[#F2F2F2] text-[#666]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-24">
        {filteredLoans.map((loan) => (
          <div
            key={loan.id}
            className="flex flex-col lg:flex-row gap-12 items-start"
          >
            <div className="w-full lg:w-[415px] shrink-0">
              <img
                src={`/${loan.image}`}
                alt={loan.title}
                className="w-full h-[261px] object-cover rounded-[24px] max-[1024px]:w-[359px] h-[226px]"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-[34px] font-extrabold mb-5 leading-tight">
                {loan.title}
              </h2>
              <p className="text-[#666] text-[16px] mb-8 max-w-[800px]">
                {loan.description}
              </p>
              <div className="flex flex-wrap gap-x-12 gap-y-6 mb-10">
                <div className="flex flex-col">
                  <span className="text-[12px] text-[#999] uppercase font-bold mb-1">
                    Մինչև
                  </span>
                  <span className="text-[36px] font-black text-[#6B21FF]">
                    {loan.details?.amount}
                  </span>
                  <span className="text-[14px] mt-2 font-medium">Գումար</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] text-[#999] uppercase font-bold mb-1">
                    Մինչև
                  </span>
                  <span className="text-[36px] font-black text-[#6B21FF]">
                    {loan.details?.term}
                  </span>
                  <span className="text-[14px] mt-2 font-medium">Ժամկետ</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] text-[#999] uppercase font-bold mb-1">
                    {loan.details?.label}
                  </span>
                  <span className="text-[36px] font-black text-[#6B21FF]">
                    {loan.details?.rate}
                  </span>
                  <span className="text-[14px] mt-2 font-medium">
                    Տոկոսադրույք
                  </span>
                </div>
              </div>
              <button className="bg-[#F2EBFF] text-[#6B21FF] px-10 py-[14px] rounded-[18px] font-bold transition-all hover:bg-[#6B21FF] hover:text-white">
                Մանրամասն
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const IndividualsMain = () => {
  const { data: loansData } = useGetDB("loans");

  return (
    <div className="w-full min-h-screen bg-white">
      {loansData && <LoanList loans={loansData as Loan[]} />}
    </div>
  );
};

export default IndividualsMain;
