import React from "react";
import { CheckCircle } from "lucide-react";

interface SuccessMessageProps {
  message: string;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({ message }) => {
  return (
    <div className="flex items-center justify-center p-4 bg-green-50 border border-green-200 rounded-lg">
      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
      <span className="text-green-800 font-medium">{message}</span>
    </div>
  );
};
