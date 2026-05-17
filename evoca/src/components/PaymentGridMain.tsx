import { Link } from "react-router-dom";
import useGetDB from "../hooks/useGetDB";

const PaymentGridMain = () => {
  const { data: rawData, loading } = useGetDB("payment");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f7fd]">
        <div className="text-[#5d22d5] font-black text-xl uppercase">
          Բեռնվում է...
        </div>
      </div>
    );
  }

  if (!rawData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f7fd]">
        <div className="text-gray-400">Տվյալներ չկան</div>
      </div>
    );
  }

  const services = Array.isArray(rawData) ? rawData : Object.values(rawData);

  return (
    <div className="bg-[#f8f7fd] min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-black text-center text-[#1a1a1a] mb-12 uppercase">
          Գլխավոր
        </h1>

        <div className="flex flex-wrap justify-center gap-6">
          {services.map((service: any, index: number) => (
            <Link
              to={service.link || "#"}
              key={service.id || index}
              className="bg-white rounded-[40px] p-10 flex flex-col items-center justify-center 
                         shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] 
                         transition-all duration-300 cursor-pointer 
                         w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]
                         min-h-[300px] border-2 border-transparent
                         hover:bg-[#e9e2f9] hover:border-[#5d22d5]"
            >
              <div className="w-32 h-32 mb-8 flex items-center justify-center">
                <img
                  src={`/${service.image}`}
                  alt={service.title}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://via.placeholder.com/150";
                  }}
                />
              </div>
              <p className="text-[#5d22d5] font-black text-center text-lg leading-tight px-2 uppercase">
                {service.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentGridMain;
