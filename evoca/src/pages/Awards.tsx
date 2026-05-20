import React, { useState } from "react";

interface AwardItem {
  id: string;
  year: string;
  title: string;
  source: string;
  logo: string;
}

const Awards: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  const awardsData: AwardItem[] = [
    {
      id: "1",
      year: "2025 թ.",
      title: "Best AI-Powered Mobile App",
      source: "The Digital Banker",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "2",
      year: "2025 թ.",
      title: "Highest Cashless Achievement",
      source: "Visa International",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png",
    },
    {
      id: "3",
      year: "2025 թ.",
      title: "Լավագույն թվային բանկը Հայաստանում 2025",
      source: "Global Finance",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "4",
      year: "2025 թ.",
      title: "Ամենանորարար ՓՄՁ վարկավորման գործընկերը ՀՀ-ում",
      source: "International Finance Magazine",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "5",
      year: "2025 թ.",
      title: "Լավագույն Բանկը Հայաստանում 2025",
      source: "International Investor Magazine",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "6",
      year: "2025 թ.",
      title: "Award for the Development of International Banking Cooperation",
      source: "BACEE",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "7",
      year: "2025 թ.",
      title: "Լավագույն ՓՄՁ բանկը Հայաստանում",
      source: "The Digital Banker",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "8",
      year: "2025 թ.",
      title: "Best Mobile Banking in Armenia",
      source: "Global Business & Finance Magazine",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "9",
      year: "2025 թ.",
      title: "Most Innovative Digital Bank in Armenia",
      source: "Global Business & Finance Magazine",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "10",
      year: "2025 թ.",
      title: "Excellence in New Products Development",
      source: "Mastercard",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png",
    },
    {
      id: "11",
      year: "2024 թ.",
      title: "Highest Cashless Ratio Achievement",
      source: "Visa International",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png",
    },
    {
      id: "12",
      year: "2024 թ.",
      title: "Լավագույն բջջային նորարարական բանկային հավելված",
      source: "Armenia Digital Awards",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "13",
      year: "2024 թ.",
      title: "Լավագույն վեբ դիզայն՝ evoca.am",
      source: "Armenia Digital Awards",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "14",
      year: "2024 թ.",
      title: "Ամենաինովացիոն թվային բանկը Հայաստանում",
      source: "Global Business and Finance Magazine",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "15",
      year: "2024 թ.",
      title: "Լավագույն թվային բանկը Հայաստանում",
      source: "Global Banking & Finance Review",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "16",
      year: "2024 թ.",
      title: "Աջակցություն Project Management-ի զարգացմանը",
      source: "PMI Armenia",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "17",
      year: "2024 թ.",
      title: "Հայաստանում ամենաարագ զարգացող բանկը",
      source: "Global Business and Finance Magazine",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "13",
      year: "2023 թ.",
      title: "Լավագույն սպառողական թվային բանկը Հայաստանում",
      source: "Global Finance",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
    {
      id: "19",
      year: "2023 թ.",
      title: "Լավագույն սպառողական մոբայլ բանկային հավելվածը",
      source: "Global Finance",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Disney_Wordmark.svg/2560px-Disney_Wordmark.svg.png",
    },
  ];

  const totalPages = Math.ceil(awardsData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = awardsData.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#f8f9fb] px-4 md:px-10 lg:px-[100px] py-14 flex flex-col justify-between selection:bg-[#6400dc]/20">
      <div className="w-full">
        <h1 className="text-[28px] lg:text-[35px] font-black text-gray-800 mb-12 uppercase tracking-wide font-sans text-left">
          Մրցանակներ
        </h1>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-8">
          {currentItems.map((award) => (
            <div
              key={award.id}
              className="bg-white rounded-[15px] p-8 md:p-10 flex flex-col justify-between min-h-[220px] shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_35px_rgba(0,0,0,0.07)] transition-all duration-300 group cursor-pointer"
            >
              <div>
                <span className="text-[#6400dc] text-[20px] md:text-[22px] font-black font-sans block mb-3">
                  {award.year}
                </span>
                <h3 className="text-gray-800 text-[17px] md:text-[19px] font-bold font-sans leading-snug group-hover:text-[#6400dc] transition-colors duration-200">
                  {award.title}
                </h3>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
                <span className="text-gray-400 text-[13px] md:text-[14px] font-medium font-sans">
                  {award.source}
                </span>
                <div className="w-[80px] h-[35px] flex items-center justify-end">
                  <img
                    className="max-w-full max-h-full object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                    src={award.logo}
                    alt={award.source}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-start gap-3 mt-16 font-sans">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 ${
              currentPage === 1
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-600 hover:bg-gray-200/60"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-10 h-10 flex items-center justify-center rounded-full text-[15px] font-bold transition-all duration-200 ${
                currentPage === page
                  ? "bg-[#6400dc] text-white shadow-sm shadow-[#6400dc]/30"
                  : "text-gray-600 hover:bg-gray-200/60"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 ${
              currentPage === totalPages
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-600 hover:bg-gray-200/60"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Awards;
