import React, { useState } from "react";

export default function SecDataEmissao({
  onChange,
}: {
  onChange?: (data: any) => void;
}) {
  const [date, setDate] = useState<string>(() =>
    new Date().toISOString().slice(0, 10)
  );

  // Função que atualiza o estado e avisa o pai
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setDate(newDate);

    if (onChange) {
      onChange(newDate);
    }
  };

  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">
        Defina a data de emissão do documento
      </div>
      <input
        type="date"
        value={date}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}
