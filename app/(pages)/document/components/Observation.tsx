"use client";
import { HelpCircle } from "lucide-react";
import React, { useEffect, useState } from "react";

interface ObservationData {
  observations: string;
  external_reference: string;
}

export default function Observation({
  onChange,
  value,
}: {
  onChange?: (data: ObservationData) => void;
  value?: ObservationData;
}) {
  const [data, setData] = useState<ObservationData>(
    value || { observations: "", external_reference: "" }
  );

  // Envia os dados sempre que o estado muda
  useEffect(() => {
    if (onChange) onChange(data);
  }, [data]);

  return (
    <div className="rounded border bg-white p-6 shadow-sm w-full">
      <h2 className="text-xl font-semibold text-gray-800">Observações</h2>
      <p className="text-sm text-gray-500 mb-6">Referência Externa</p>

      {/* Campo Observações */}
      <div className="mb-5">
        <label className="flex items-center gap-1 font-medium text-gray-700 mb-1">
          Observações
          <HelpCircle size={16} className="text-orange-500" />
        </label>
        <textarea
          value={data.observations}
          onChange={(e) =>
            setData({ ...data, observations: e.target.value })
          }
          placeholder="Observações, notas ou comentários a adicionar ao documento"
          className="w-full h-24 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* Campo Referência Externa */}
      <div>
        <label className="flex items-center gap-1 font-medium text-gray-700 mb-1">
          Referência Externa
          <HelpCircle size={16} className="text-orange-500" />
        </label>
        <input
          type="text"
          value={data.external_reference}
          onChange={(e) =>
            setData({ ...data, external_reference: e.target.value })
          }
          placeholder="Referência Externa"
          className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>
    </div>
  );
}
