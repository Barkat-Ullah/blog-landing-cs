import React, { ReactNode } from "react";

interface NMContainerProps {
  children: ReactNode;
  className?: string;
}

const BNContainer = ({ children, className = "" }: NMContainerProps) => {
  return (
    <div className={`container mx-auto px-4 sm:px-6 lg:px-8${className}`}>
      {children}
    </div>
  );
};

export default BNContainer;
