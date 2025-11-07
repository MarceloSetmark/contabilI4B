import React, { useEffect, useState } from "react";

export default function SecTransporte({ onChange }: { onChange?: (data: any) => void }) {
  const [data, setData] = useState({
    transport_start: "",
    transport_end: "",
  });

  useEffect(() => {
    if (onChange) onChange(data);
  }, [data]);

  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">Opções de transporte</div>

      <input
        type="text"
        value={data.transport_start}
        onChange={(e) => setData({ ...data, transport_start: e.target.value })}
        placeholder="Endereço de Saída"
        className="w-full border rounded px-3 py-2"
      />

      <input
        type="text"
        value={data.transport_end}
        onChange={(e) => setData({ ...data, transport_end: e.target.value })}
        placeholder="Endereço de Chegada"
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}
