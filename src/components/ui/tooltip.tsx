// src/components/ui/tooltip.tsx
import React from "react";

interface TooltipProviderProps {
  children: React.ReactNode;
}

export const TooltipProvider: React.FC<TooltipProviderProps> = ({ children }) => {
  return <>{children}</>; // Just renders children
};

export default TooltipProvider;
