import React, { useState } from "react";

export default function SecVencimento({onChange}: {onChange?: (data: any) => void}) {
  const [venc, setVenc] = useState<string>(() =>
    new Date().toISOString().slice(0, 10)
  );
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setVenc(newDate);

    if (onChange) {
      onChange(newDate);
    }
  };
    
  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">Prazo / Data de vencimento</div>
      <input
        type="date"
        value={venc}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}
