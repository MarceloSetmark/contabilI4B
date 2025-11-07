import { useState } from "react";

/**
 * CardSelect Component
 * Props:
 * - label: string -> Label do campo
 * - options: Array<{ code: string, label: string }> -> Opções a serem exibidas
 * - value: string -> Valor selecionado
 * - onChange: function -> Função chamada quando o valor muda
 */
interface CardSelectProps{
    label: string;
    options: { code: string; label: string }[];
    value: string;
    onChange: (code: string) => void;
}

export default function CardSelect({ label, options, value, onChange } : CardSelectProps) {
  return (
    <div className="space-y-2">
      <label className="block font-medium text-gray-700">{label}</label>
      <div className="flex flex-wrap gap-3">
        {options.map((opt) => (
          <button
            key={opt.code}
            type="button"
            onClick={() => onChange(opt.code)}
            className={`flex items-center justify-center w-16 h-16 rounded-lg border transition
              ${value === opt.code
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-gray-100 text-gray-700 border-gray-300"
              }
              hover:bg-blue-400 hover:text-white`}
          >
            {opt.code}
          </button>
        ))}
      </div>
    </div>
  );
}
