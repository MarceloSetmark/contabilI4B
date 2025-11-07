import React from "react";

export default function SecRetencaoIpu({onChange}: {onChange?: (data: any) => void}) {
  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">Retenção de impostos (IPU)</div>
      <label className="flex items-center gap-2">
        <input type="checkbox" />
        <span className="text-sm text-gray-700">Aplicar retenção IPU</span>
      </label>

      <input type="number" placeholder="Percentagem IPU" className="w-full border rounded px-3 py-2" />
    </div>
  );
}
