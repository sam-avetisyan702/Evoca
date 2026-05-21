import { useState } from "react";
import useGetDB from "../hooks/useGetDB";

const BusinessMain = () => {
  const { data: rawData, loading } = useGetDB("businesloans");
  const [selectedLoan, setSelectedLoan] = useState<any | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-purple-700 font-bold">
        Բեռնվում է...
      </div>
    );
  }

  if (!rawData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 font-bold">
        Տվյալներ չեն գտնվել:
      </div>
    );
  }

  const loans = Array.isArray(rawData) ? rawData : Object.values(rawData);

  if (selectedLoan) {
    const detailsList = selectedLoan.details
      ? [
          { label: "Մինչև", val: selectedLoan.details.duration, sub: "Ժամկետ" },
          {
            label: "Մինչև",
            val: selectedLoan.details.limit,
            sub: "Սահմանաչափ",
          },
          {
            label: "",
            val: selectedLoan.details.rate,
            sub: "Տարեկան տոկոսադրույք",
          },
        ].filter((item) => item.val)
      : [];

    return (
      <div className="max-w-[1000px] mx-auto px-4 md:px-10 py-14 font-sans text-black bg-white min-h-screen">
        <button
          onClick={() => setSelectedLoan(null)}
          className="flex items-center gap-2 text-purple-700 font-bold mb-8 group"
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
            src={selectedLoan.image}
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-purple-50/30 border border-purple-700/10 rounded-[28px] p-8 md:p-10 shadow-sm">
          {detailsList.map((detail: any, idx: number) => (
            <div
              key={idx}
              className={`flex flex-col ${
                idx !== detailsList.length - 1
                  ? "border-b md:border-b-0 md:border-r border-gray-200/60 pb-6 md:pb-0 md:pr-4"
                  : "md:pl-4"
              }`}
            >
              <span className="text-[13px] text-gray-400 uppercase font-extrabold tracking-wider mb-2 block">
                {detail.label || "\u00A0"}
              </span>
              <span className="text-[32px] md:text-[38px] font-black text-purple-700 leading-none block">
                {detail.val}
              </span>
              <span className="text-[15px] mt-3 font-semibold text-gray-700 block">
                {detail.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen p-4 md:p-10 font-sans text-black">
      <div className="max-w-6xl mx-auto space-y-12">
        <h1 className="text-4xl font-bold text-gray-900 leading-tight">
          Բիզնես վարկեր
        </h1>
        {loans.map((loan: any, index: number) => {
          const detailsList = loan.details
            ? [
                { label: "Մինչև", val: loan.details.duration, sub: "Ժամկետ" },
                { label: "Մինչև", val: loan.details.limit, sub: "Սահմանաչափ" },
                {
                  label: "",
                  val: loan.details.rate,
                  sub: "Տարեկան տոկոսադրույք",
                },
              ].filter((item) => item.val)
            : [];

          return (
            <div
              key={loan.id || index}
              className="flex flex-col md:flex-row items-center gap-8 border-b border-gray-100 pb-12 last:border-0"
            >
              <div className="w-full md:w-1/3">
                <img
                  src={loan.image}
                  alt={loan.title}
                  className="w-full h-auto rounded-xl shadow-sm object-cover"
                />
              </div>
              <div className="w-full md:w-2/3 space-y-4 text-left">
                <h2 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight">
                  {loan.title}
                </h2>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-2xl">
                  {loan.description}
                </p>
                <div className="grid grid-cols-3 gap-4 py-4">
                  {detailsList.map((detail: any, idx: number) => (
                    <div key={idx} className="space-y-1">
                      <span className="text-[10px] md:text-xs text-gray-400 uppercase font-bold tracking-wider block">
                        {detail.label}
                      </span>
                      <span className="text-lg md:text-2xl font-black text-purple-700 block">
                        {detail.val}
                      </span>
                      <span className="text-[10px] md:text-[11px] text-gray-500 leading-tight block">
                        {detail.sub}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setSelectedLoan(loan);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex items-center gap-2 bg-purple-50 text-purple-700 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-purple-100 transition-colors group"
                >
                  Մանրամասն
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BusinessMain;
