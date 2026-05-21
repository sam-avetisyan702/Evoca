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
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);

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
          if (filter === "Գրավով ապահովված սպառողական վարկեր")
            return title.includes("գրավով") || title.includes("ապահովված");
          if (filter === "Անգրավ սպառողական վարկեր")
            return title.includes("առանց գրավի") || title.includes("անգրավ");
          if (filter === "Հիփոթեքային վարկեր")
            return title.includes("հիփոթեքային") || title.includes("բնակարան");
          if (filter === "Ավտովարկ")
            return title.includes("ավտո") || title.includes("տրանսպորտ");
          if (filter === "Օնլայն վարկեր")
            return (
              title.includes("online") ||
              title.includes("արագ") ||
              title.includes("ապառիկ")
            );
          if (filter === "Լիզինգ") return title.includes("լիզինգ");
          return loan.category === filter;
        }),
      );
    }
  }, [filter, loans]);

  if (selectedLoan) {
    return (
      <div className="max-w-[1000px] mx-auto px-4 md:px-10 py-14 font-sans">
        <button
          onClick={() => setSelectedLoan(null)}
          className="flex items-center gap-2 text-[#6B21FF] font-bold mb-8 group"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
          Հետ վերադառնալ
        </button>

        <div className="w-full h-[400px] rounded-[32px] overflow-hidden mb-10 shadow-sm">
          <img
            src={`/${selectedLoan.image}`}
            alt={selectedLoan.title}
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="text-[36px] md:text-[44px] font-black text-gray-900 mb-6 leading-tight">
          {selectedLoan.title}
        </h1>

        <p className="text-gray-600 text-[17px] md:text-[19px] leading-relaxed mb-12 border-b border-gray-100 pb-10">
          {selectedLoan.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-[#FDFBFF] border border-[#6B21FF]/10 rounded-[28px] p-8 md:p-10 shadow-sm">
          <div className="flex flex-col border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:pr-4">
            <span className="text-[13px] text-gray-400 uppercase font-extrabold tracking-wider mb-2">
              Մինչև
            </span>
            <span className="text-[32px] md:text-[38px] font-black text-[#6B21FF] leading-none">
              {selectedLoan.details?.amount}
            </span>
            <span className="text-[15px] mt-3 font-semibold text-gray-700">
              Գումար
            </span>
          </div>

          <div className="flex flex-col border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:px-4">
            <span className="text-[13px] text-gray-400 uppercase font-extrabold tracking-wider mb-2">
              Մինչև
            </span>
            <span className="text-[32px] md:text-[38px] font-black text-[#6B21FF] leading-none">
              {selectedLoan.details?.term}
            </span>
            <span className="text-[15px] mt-3 font-semibold text-gray-700">
              Ժամկետ
            </span>
          </div>

          <div className="flex flex-col md:pl-4">
            <span className="text-[13px] text-gray-400 uppercase font-extrabold tracking-wider mb-2">
              {selectedLoan.details?.label}
            </span>
            <span className="text-[32px] md:text-[38px] font-black text-[#6B21FF] leading-none">
              {selectedLoan.details?.rate}
            </span>
            <span className="text-[15px] mt-3 font-semibold text-gray-700">
              Տոկոսադրույք
            </span>
          </div>
        </div>
      </div>
    );
  }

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
                className="w-full h-[261px] object-cover rounded-[24px]"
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
              <button
                onClick={() => {
                  setSelectedLoan(loan);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-[#F2EBFF] text-[#6B21FF] px-10 py-[14px] rounded-[18px] font-bold transition-all hover:bg-[#6B21FF] hover:text-white"
              >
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
