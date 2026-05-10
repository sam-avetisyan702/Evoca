import React from "react";
import useGetDB from "../hooks/useGetDB";

interface SystemItem {
  id: string;
  title: string;
  image: string;
  description: string;
}

const Systems: React.FC = () => {
  // Ուղղում 1: Generic-ի մեջ գրում ենք SystemItem, ոչ թե SystemItem[], 
  // որովհետև հուքն ինքը արդեն [] է ավելացնում data-ի տիպին:
  const { data: systems, loading } = useGetDB<SystemItem>("systems");

  if (loading || !systems) return null;

  // Ուղղում 2: Object.values-ի կարիք չկա, systems-ն արդեն պատրաստի զանգված է:
  return (
    <div className="max-w-[1200px] mx-auto py-12 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {systems.map((system) => (
          <div
            key={system.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer"
          >
            <div className="h-[160px] flex items-center justify-center p-8 bg-gray-50 group-hover:bg-white transition-colors">
              <img
                src={system.image}
                alt={system.title}
                className="max-h-full max-w-full object-contain transition-all duration-300"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                {system.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed h-[60px] overflow-hidden">
                {system.description}
              </p>
              <div className="mt-6 flex items-center text-[#6b21ff] font-semibold text-sm group-hover:translate-x-2 transition-transform">
                Իմանալ ավելին
                <span className="ml-2">→</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Systems;