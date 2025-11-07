"use client";
import React, { useState, useEffect } from "react";

interface Option {
  id: string;
  label: string;
  description?: string;
}

interface Props {
  options?: Option[];
  onChange?: (selectedId: string) => void;
  value?: string;
}

export default function SecDocumento({
  options = [
    {
      id: "main",
      label: "Caixa principal",
      description: "Loja principal (Conta: 001-000)",
    },
    {
      id: "secondary",
      label: "Caixa secundária",
      description: "Loja secundária (Conta: 002-000)",
    },
  ],
  onChange,
  value,
}: Props) {
  const [selected, setSelected] = useState<string>(value || options[0].id);

  useEffect(() => {
    if (onChange) onChange(selected);
  }, [selected]);

  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">Selecionar caixa</div>

      {options.map((opt) => (
        <label
          key={opt.id}
          className={`flex items-center justify-between bg-gray-50 border rounded p-3 cursor-pointer transition ${
            selected === opt.id
              ? "border-blue-400 shadow-sm bg-blue-50"
              : "border-gray-100"
          }`}
        >
          <div>
            <div className="font-medium text-gray-800">{opt.label}</div>
            {opt.description && (
              <div className="text-xs text-gray-400">{opt.description}</div>
            )}
          </div>

          <input
            type="radio"
            name="caixa"
            value={opt.id}
            checked={selected === opt.id}
            onChange={() => setSelected(opt.id)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
        </label>
      ))}
    </div>
  );
}
