import React, { useState } from "react";

export default function SecDataDisponibilizacao({onChange}: {onChange?: (data: any) => void}) {
  const [date, setDate] = useState<string>(() =>
    new Date().toISOString().slice(0, 10));
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newDate = e.target.value;
      setDate(newDate);
  
      if (onChange) {
        onChange(newDate);
      }
    };
  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">Data de disponibilização (opcional)</div>
      <input
        type="date"
        value={date}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}
