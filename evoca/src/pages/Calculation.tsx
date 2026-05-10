import React from "react";
import { Outlet } from "react-router-dom";
const Calculation: React.FC = () => {
  return (
    <>
      <Outlet />
    </>
  );
};

export default Calculation;
