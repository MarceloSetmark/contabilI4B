import { useState } from "react";
import * as LucideIcons from "lucide-react";

export default function IconSelector({ value, onChange }: { value?: string; onChange: (v: string) => void }) {
  const financeIcons = [
    "ArrowUpCircle",
    "ArrowDownCircle",
    "TrendingUp",
    "TrendingDown",
    "Wallet",
    "CreditCard",
    "Banknote",
    "DollarSign",
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {financeIcons.map((iconName) => {
        const Icon = (LucideIcons as any)[iconName]; // pega o componente dinamicamente
        const isSelected = value === iconName;

        return (
          <label
            key={iconName}
            className={`flex flex-col items-center justify-center border rounded-xl p-3 cursor-pointer transition 
              ${isSelected ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:bg-gray-50"}`}
          >
            <input
              type="radio"
              name="icon"
              value={iconName}
              checked={isSelected}
              onChange={() => onChange(iconName)}
              className="hidden"
            />
            <Icon className={`w-6 h-6 ${isSelected ? "text-blue-500" : "text-gray-600"}`} />
            <span className="text-xs mt-1">{iconName}</span>
          </label>
        );
      })}
    </div>
  );
}



/* 📊 4. Uso no formulário
function TransactionForm() {
  const [selectedIcon, setSelectedIcon] = useState("ArrowUpCircle");

  const handleSubmit = () => {
    // envia para API
    fetch("/api/transactions", {
      method: "POST",
      body: JSON.stringify({ icon: selectedIcon }),
    });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Escolha um ícone</h2>
      <IconSelector value={selectedIcon} onChange={setSelectedIcon} />

      <button
        onClick={handleSubmit}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Salvar
      </button>
    </div>
  );
} */