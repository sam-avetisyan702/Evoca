import React from "react";
import { MobileBankingSection } from "../components/HomeMain";
import useGetDB from "../hooks/useGetDB";

const McService: React.FC = () => {
  const { data: documents } = useGetDB<any>("mcpdf");

  return (
    <div className="flex flex-col min-h-screen bg-white pb-10">
      <div className="bg-white p-6 md:p-10 font-sans">
        <div className="max-w-7xl mx-auto space-y-4">
          {Array.isArray(documents) &&
            documents.map((doc: any, index: number) => (
              <a
                key={index}
                href="#"
                className="flex items-center gap-4 bg-[#f8f9fb] p-5 rounded-2xl border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center shadow-inner group-hover:border-purple-100">
                  <img src="/file-installer.png" alt="installer-icon-png" />
                </div>
                <span className="text-[15px] font-medium text-[#1a1a1a] leading-snug group-hover:text-[#6b21ff]">
                  {doc?.title}
                </span>
              </a>
            ))}
        </div>
      </div>
      <div className="mt-auto">
        <MobileBankingSection />
      </div>
    </div>
  );
};

export default McService;
