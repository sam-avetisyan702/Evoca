import React from "react";

interface DepositCardProps {
  image: string;
  title: string;
  description: string;
  minAmount: string;
  duration: string;
  rate: string;
  refill?: string;
  bgColor?: string;
}

const DepositCard: React.FC<DepositCardProps> = ({
  image,
  title,
  description,
  minAmount,
  duration,
  rate,
  refill,
  bgColor = "bg-purple-100",
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-8 py-12 border-b border-gray-100 last:border-none">
      <div
        className={`w-full md:w-[400px] h-[250px] rounded-2xl overflow-hidden shrink-0 flex items-center justify-center ${bgColor}`}
      >
        <img src={image} alt={title} className="w-full h-full object-cover max-[1024px]" />
      </div>

      <div className="flex flex-col justify-center flex-1">
        <h2 className="text-[28px] md:text-[32px] font-black text-black mb-4">
          {title}
        </h2>
        <p className="text-gray-600 text-[15px] leading-relaxed mb-8 max-w-[800px]">
          {description}
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div>
            <p className="text-gray-400 text-[12px] mb-1">Սկսած</p>
            <p className="text-[#6b21ff] text-[24px] font-bold">
              {minAmount} ֏
            </p>
            <p className="text-gray-400 text-[12px] mt-1">Գումար</p>
          </div>
          <div>
            <p className="text-gray-400 text-[12px] mb-1">Մինչև</p>
            <p className="text-[#6b21ff] text-[24px] font-bold">{duration}</p>
            <p className="text-gray-400 text-[12px] mt-1">Ժամկետ</p>
          </div>
          <div>
            <p className="text-gray-400 text-[12px] mb-1">Մինչև</p>
            <p className="text-[#6b21ff] text-[24px] font-bold">{rate}% ֏</p>
            <p className="text-gray-400 text-[12px] mt-1">Տոկոսադրույք</p>
          </div>
          {refill && (
            <div>
              <p className="text-gray-400 text-[12px] mb-1">Սկսած</p>
              <p className="text-[#6b21ff] text-[24px] font-bold">{refill} ֏</p>
              <p className="text-gray-400 text-[12px] mt-1">
                Համալրման հնարավորություն
              </p>
            </div>
          )}
        </div>

        <button className="flex items-center justify-between w-full max-w-[180px] bg-[#efebf9] text-[#6b21ff] px-6 py-3 rounded-full font-bold hover:bg-[#e5def7] transition-colors group">
          Մանրամասն
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

const DepositsMain: React.FC = () => {
  const deposits = [
    {
      title: "Դասական ավանդ",
      image: "415x261 (38).jpg",
      description:
        "Ձեր անհոգ ապագայի համար առաջարկում ենք ավելացնել Ձեր խնայողությունները՝ ներդնելով Դասական ավանդ՝ կայուն և բարձր եկամտաբերությամբ:",
      minAmount: "100,000",
      duration: "31-1,825 օր",
      rate: "10.5",
      refill: "100,000",
      bgColor: "bg-[#b388ff]",
    },
    {
      title: "Մանկական ավանդ",
      image: "415x261 (39).jpg",
      description:
        "Ձեր երեխայի անհոգ ապագայի համար առաջարկում ենք ներդնել «Մանկական» ավանդ: «Մանկական» ժամկետային ավանդն ընդունում ենք ֆիզիկական անձանցից՝ երեխաների անունով ներդնելու պայմանով:",
      minAmount: "100,000",
      duration: "18 լրանալը",
      rate: "9.5",
      refill: "40,000",
      bgColor: "bg-[#ffd600]",
    },
    {
      title: "Ավանդ Evoca Online",
      image: "415x261 (40).jpg",
      description:
        "Ցանկանու՞մ եք ներդնել ավանդ բարձր տոկոսադրույքով, բայց չունե՞ք ժամանակ: Ձևակերպե՛ք EvocaONLINE ավանդ՝ առանց բանկ այցելելու: Իսկ մենք բոլոր փաստաթղթերը կուղարկենք Ձեր էլ. հասցեին:",
      minAmount: "100,000",
      duration: "31-1,825 օր",
      rate: "10.75",
      bgColor: "bg-[#6200ea]",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-[30px] pt-10 pb-20">
        <h1 className="text-[32px] md:text-[40px] font-black text-black mb-12">
          Ավանդներ
        </h1>

        <div className="flex flex-col">
          {deposits.map((item, index) => (
            <DepositCard key={index} {...item} />
          ))}
        </div>

        <div className="mt-20 flex justify-end">
          <p className="text-gray-400 text-[13px]">
            Թարմացվել է՝ 14/10/2025 12:15
          </p>
        </div>
      </div>
    </div>
  );
};

export default DepositsMain;
