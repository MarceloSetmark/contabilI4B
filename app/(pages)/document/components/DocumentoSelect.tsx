// DocumentoSelect.jsx
import React, { useState } from "react";

interface DocumentoSelectProps {
  onSelect: (selection: { code: string; title: string }) => void;
}

export default function DocumentoSelect({ onSelect }: DocumentoSelectProps) {
  const [selected, setSelected] = useState("");

  const categories = [
    {
      name: "Facturação",
      items: [
        { code: "FT", title: "Factura" },
        { code: "FG", title: "Factura Global" },
        { code: "FR", title: "Factura Recibo" },
      ],
    },
    {
      name: "Retificação",
      items: [{ code: "NC", title: "Nota de Crédito" }],
    },
    {
      name: "Informativo",
      items: [
        { code: "PP", title: "Pró-Forma" },
        { code: "OR", title: "Orçamentos" },
        { code: "EC", title: "Encomenda" },
      ],
    },
    {
      name: "Transporte",
      items: [
        { code: "GT", title: "Guia de Transporte" },
        { code: "GR", title: "Guia de Remessa" },
      ],
    },
  ];

  const handleSelect = (code:string, title:string) => {
    setSelected(code);
    onSelect({ code, title });
  };

  return (
    <div className="max-h-96 overflow-y-auto bg-white shadow rounded p-4 space-y-4">
      {categories.map((cat) => (
        <div key={cat.name}>
          <h5 className="font-semibold mb-2">{cat.name}</h5>
          <div className="space-y-1">
            {cat.items.map((item) => (
              <label
                key={item.code}
                className={`flex items-center justify-between border rounded p-2 cursor-pointer hover:bg-gray-50 ${
                  selected === item.code ? "border-blue-500 bg-blue-50" : ""
                }`}
              >
                <span>{item.title}</span>
                <input
                  type="radio"
                  name="documentType"
                  value={item.code}
                  checked={selected === item.code}
                  onChange={() => handleSelect(item.code, item.title)}
                  className="accent-blue-500"
                />
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
