import React, { useEffect, useState } from "react";

export default function SecDesconto({onChange}: {onChange?: (data: any) => void}) {
  const [data, setData] = useState<any>({
    discount_amt: "",
    discount_per: "",
  });
  // Função que atualiza o estado e avisa o pai
  const handleChange = () => {
    if (onChange) {
      onChange(data);
    }
  };

  useEffect(() => {
    handleChange();
  }, [data]);

  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">Aplica desconto por montante ou percentagem</div>

      <input
        type="number"
        min="0"
        value={data.discount_amt}
        onChange={(e) => setData({ ...data, discount_amt: e.target.value})}
        placeholder="Desconto (Montante)"
        className="w-full border rounded px-3 py-2"
      />

      <input
        type="number"
        min="0"
        max="100"
        value={data.discount_per}
        onChange={(e) => setData({ ...data, discount_per: e.target.value })}
        placeholder="Desconto (%)"
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}
