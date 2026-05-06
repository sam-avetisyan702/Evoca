import useGetDB from "../hooks/useGetDB";

const BusinessMain = () => {
  const { data: rawData, loading } = useGetDB("businesloans");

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

  return (
    <div className="bg-white min-h-screen p-4 md:p-10 font-sans text-black">
      <div className="max-w-6xl mx-auto space-y-12">
        <h1 className="text-4xl font-bold text-gray-900 leading-tight">Բիզնես վարկեր</h1>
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

                <button className="flex items-center gap-2 bg-purple-50 text-purple-700 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-purple-100 transition-colors group">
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
