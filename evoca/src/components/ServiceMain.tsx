import React from "react";
import useGetDB from "../hooks/useGetDB";
import { MobileBankingSection } from "./HomeMain";

const ServiceMain: React.FC = () => {
  const { data: pdffiles, loading } = useGetDB("pdffiles");

  if (loading) {
    return <div className="p-10 text-center">Բեռնվում է...</div>;
  }

  return (
    <>
      <div className="service-main w-full max-w-[1200px] mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          {pdffiles &&
            Object.values(pdffiles).map((file: any, index: number) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex-shrink-0">
                    <img
                      src={`/${file.img}`}
                      alt="pdf icon"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[14px] md:text-[15px] font-medium text-[#1a1a1a] group-hover:text-[#6b21ff] transition-colors leading-snug">
                    {file.text}
                  </span>
                </div>

                <div className="text-gray-400 group-hover:text-[#6b21ff] transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            ))}
        </div>
      </div>
      <MobileBankingSection />
    </>
  );
};

export default ServiceMain;
