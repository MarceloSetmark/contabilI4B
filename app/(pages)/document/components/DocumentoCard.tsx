// DocumentoCard.jsx
import React from "react";
interface DocumentoCardProps {
    code: string;
    title: string;
    onEdit: () => void;
}
export default function DocumentoCard({ code, title, onEdit }: DocumentoCardProps) {
  const colors = {
    FT: "bg-blue-500",
    FG: "bg-green-500",
    FR: "bg-purple-500",
    NC: "bg-orange-500",
    PP: "bg-pink-500",
    OR: "bg-teal-500",
    EC: "bg-yellow-500",
    GT: "bg-indigo-500",
    GR: "bg-gray-500",
  };

  return (
    <div className="flex items-center justify-between bg-white shadow rounded p-4">
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 rounded-full text-white flex items-center justify-center font-bold ${colors[code]}`}>
          {code}
        </div>
        <span className="font-semibold text-gray-700">{title}</span>
      </div>
      <button
        onClick={onEdit}
        className="text-blue-500 hover:underline font-medium"
      >
        Alterar
      </button>
    </div>
  );
}
