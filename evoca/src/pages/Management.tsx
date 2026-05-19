import React, { useState } from "react";
import useGetDB from "../hooks/useGetDB";

interface Member {
  name: string;
  position: string;
  subPosition?: string;
  image: string;
  type: "board" | "exec" | "audit";
}

const MemberDetail: React.FC<{ member: Member; onBack: () => void }> = ({
  member,
  onBack,
}) => {
  return (
    <div className="w-full min-h-screen bg-white px-4 md:px-10 lg:px-[100px] py-10 font-sans">
      <button
        onClick={onBack}
        className="mb-10 flex items-center gap-2 text-[#6400dc] font-black uppercase text-[13px] tracking-wider hover:opacity-70 transition-opacity"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
        Վերադառնալ
      </button>

      <div className="flex flex-col md:flex-row gap-10 items-start">
        <div className="w-[280px] h-[320px] md:w-[320px] md:h-[380px] flex-shrink-0 bg-[#f8f9fa] rounded-tl-[60px] rounded-br-[60px] rounded-tr-[18px] rounded-bl-[18px] overflow-hidden shadow-md">
          <img
            className="w-full h-full object-cover"
            src={member.image}
            alt={member.name}
          />
        </div>

        <div className="flex flex-col justify-center pt-4">
          <h1 className="text-[26px] lg:text-[34px] font-black text-gray-800 uppercase leading-tight tracking-wide mb-4">
            {member.name}
          </h1>
          <p className="text-[15px] lg:text-[17px] text-[#6400dc] font-bold uppercase tracking-wider mb-2">
            {member.position}
          </p>
          {member.subPosition && (
            <p className="text-[14px] lg:text-[15px] text-gray-500 tracking-wide">
              {member.subPosition}
            </p>
          )}
          <div className="mt-6 w-16 h-1 bg-[#6400dc] rounded-full" />
        </div>
      </div>
    </div>
  );
};

const Management: React.FC = () => {
  const { data, loading, error } = useGetDB<Member[]>("leadership");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  if (loading) {
    return (
      <div className="w-full min-h-[500px] flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-[#6400dc] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="w-full min-h-[500px] flex items-center justify-center bg-white text-red-500 font-sans">
        Տվյալները չհաջողվեց բեռնել:
      </div>
    );
  }

  if (selectedMember) {
    return (
      <MemberDetail
        member={selectedMember}
        onBack={() => setSelectedMember(null)}
      />
    );
  }

  const membersList: Member[] = Array.isArray(data)
    ? (data as unknown as Member[])
    : (Object.values(data) as unknown as Member[]);

  const boardMembers = membersList.filter(
    (m): m is Member => !!m && m.type === "board",
  );
  const executiveMembers = membersList.filter(
    (m): m is Member => !!m && m.type === "exec",
  );
  const auditMembers = membersList.filter(
    (m): m is Member => !!m && m.type === "audit",
  );

  const renderMemberCard = (member: Member, index: number) => (
    <div
      key={index}
      onClick={() => setSelectedMember(member)}
      className="flex flex-col items-center text-center group cursor-pointer"
    >
      <div className="relative w-[200px] h-[200px] lg:w-[230px] lg:h-[230px] mb-5 bg-[#f8f9fa] rounded-tl-[45px] rounded-br-[45px] rounded-tr-[14px] rounded-bl-[14px] overflow-hidden shadow-sm flex items-center justify-center">
        <img
          className="relative z-10 w-full h-full object-cover transition-all duration-300"
          src={member.image}
          alt={member.name}
        />
      </div>
      <h3 className="text-[14px] lg:text-[15px] font-black text-gray-800 group-hover:text-[#6400dc] mb-2 max-w-[210px] uppercase leading-tight tracking-wide transition-colors duration-300 font-sans">
        {member.name}
      </h3>
      <p className="text-[12px] lg:text-[13px] text-gray-500 max-w-[210px] leading-relaxed font-sans">
        {member.position}
        {member.subPosition && (
          <>
            <br />
            {member.subPosition}
          </>
        )}
      </p>
    </div>
  );

  const Section = ({
    title,
    members,
  }: {
    title: string;
    members: Member[];
  }) => {
    if (members.length === 0) return null;
    return (
      <section className="mb-16">
        <h2 className="text-[20px] lg:text-[24px] font-black text-gray-800 mb-8 uppercase tracking-wider font-sans">
          {title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {members.map((member, index) => renderMemberCard(member, index))}
        </div>
      </section>
    );
  };

  return (
    <div className="w-full bg-white px-4 md:px-10 lg:px-[100px] py-10 text-left selection:bg-[#6400dc]/20">
      <h1 className="text-[28px] lg:text-[35px] font-black text-gray-800 mb-10 uppercase tracking-wide font-sans">
        Ղեկավարություն
      </h1>
      <Section title="Բանկի խորհուրդ" members={boardMembers} />
      <Section title="Բանկի վարչություն" members={executiveMembers} />
      <Section title="Բանկի ներքին աուդիտ" members={auditMembers} />
    </div>
  );
};

export default Management;
