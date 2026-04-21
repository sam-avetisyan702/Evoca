import React from "react";
import useGetDB from "../hooks/useGetDB";
import { Link } from "react-router-dom";

const GlobalHeader: React.FC = () => {
  const { data: topnav } = useGetDB("topnav");
  return (
    <>
      <div className="global-top-header">
        <div className="part1 m-[10px]">
          {topnav &&
            Object.values(topnav).map((item: any, index: number) => (
              <Link key={index} to={item.link} className="m-[5px] text-[13px] font-bold ">
                {item.title}
              </Link>
            ))}
        </div>
      </div>
    </>
  );
};

export default GlobalHeader;
