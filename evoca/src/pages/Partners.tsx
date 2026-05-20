import React, { useState } from "react";
import useGetDB from "../hooks/useGetDB";

interface Partner {
  id: string;
  img: string;
}

const Partners: React.FC = () => {
  const { data, loading } = useGetDB<Partner>("sponsers");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 9;

  if (loading) {
    return (
      <div className="w-full min-h-[500px] flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-[#6400dc] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const allPartners = data || [];
  const totalPages = Math.ceil(allPartners.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = allPartners.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-white px-4 md:px-10 lg:px-[100px] py-10 text-left min-h-[600px] flex flex-col justify-between selection:bg-[#6400dc]/20">
      <div>
        <h1 className="text-[28px] lg:text-[35px] font-black text-gray-800 mb-10 uppercase tracking-wide font-sans">
          Գործընկերներ
        </h1>

        {allPartners.length === 0 ? (
          <div className="text-gray-400 font-sans text-[16px]">
            Գործընկերներ չեն գտնվել:
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-gray-100 rounded-sm overflow-hidden">
            {currentItems.map((partner) => (
              <div
                key={partner.id}
                className="aspect-[4/3] flex items-center justify-center p-8 bg-white border border-gray-100 hover:shadow-xl hover:relative hover:z-10 transition-all duration-300 cursor-pointer group"
              >
                {partner.img ? (
                  <img
                    className="max-w-[70%] max-h-[60%] object-contain grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-105"
                    src={`/${partner.img}`}
                    alt={`Partner ${partner.id}`}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-200 text-sm">
                    No image
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-start gap-3 mt-12 mb-6 font-sans">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 ${
              currentPage === 1
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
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
                  ? "bg-[#6400dc] text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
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
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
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

export default Partners;
