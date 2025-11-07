import Switch from "@/app/components/ui/Switch";
import React, { useEffect, useState } from "react";

interface Pagamento {
  method: string;
  amount: number | "";
}

export default function SecPagamentos({ onChange }: { onChange?: (data: any) => void }) {
  const [paid, setPaid] = useState<boolean>(true);
  const [multiple, setMultiple] = useState<boolean>(false);
  const [payments, setPayments] = useState<Pagamento[]>([
    { method: "NU", amount: "" },
  ]);

  // 🧠 Sempre que mudar o estado, avisa o pai
  useEffect(() => {
    if (onChange) {
      onChange({
        pay: paid,
        multiple,
        payments,
      });
    }
  }, [paid, multiple, payments]);

  // 🧩 Regras automáticas quando for pago
  useEffect(() => {
    if (paid) {
      // Quando pago, desativa múltiplo e deixa só uma linha
      setMultiple(false);
      setPayments([{ method: "NU", amount: "" }]);
    }
  }, [paid]);

  // Atualiza uma linha específica
  const handlePaymentChange = (index: number, key: keyof Pagamento, value: any) => {
    const updated = [...payments];
    updated[index][key] = value;
    setPayments(updated);
  };

  // Adiciona novo método de pagamento
  const addPayment = () => {
    setPayments([...payments, { method: "NU", amount: "" }]);
  };

  // Remove método (mantém pelo menos 1 linha)
  const removePayment = (index: number) => {
    if (payments.length > 1) {
      setPayments(payments.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="space-y-4">
      {/* Switches principais */}
      <div className="flex items-center justify-between">
        <Switch checked={paid} onChange={setPaid} label="Pago" />
        <Switch
          checked={multiple}
          onChange={setMultiple}
          label="Múltiplos Pagamentos"
          disabled={paid} // 🔒 bloqueia múltiplo quando pago
        />
      </div>

      {/* Lista de pagamentos */}
      {payments.map((p, i) => (
        <div key={i} className="flex gap-2 items-center">
          {/* Método de pagamento */}
          <select
            value={p.method}
            onChange={(e) => handlePaymentChange(i, "method", e.target.value)}
            className="flex-1 border rounded px-3 py-2"
          >
            <option value="NU">CASH (Dinheiro)</option>
            <option value="CC">Cartão de Crédito</option>
            <option value="CD">Cartão de Débito</option>
            <option value="MB">Referência Bancária</option>
            <option value="TB">Transferência Bancária</option>
          </select>

          {/* Montante — só aparece se NÃO estiver pago */}
          {!paid && (
            <input
              type="number"
              min="0"
              value={p.amount}
              onChange={(e) =>
                handlePaymentChange(i, "amount", e.target.value === "" ? "" : Number(e.target.value))
              }
              placeholder="Montante"
              className="w-40 border rounded px-3 py-2"
            />
          )}

          {/* Botão de remover — só aparece se múltiplo e tiver mais de 1 linha */}
          {multiple && payments.length > 1 && !paid && (
            <button
              type="button"
              onClick={() => removePayment(i)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Remover
            </button>
          )}
        </div>
      ))}

      {/* Botão de adicionar novo pagamento — só aparece se múltiplo e não estiver pago */}
      {multiple && !paid && (
        <button
          type="button"
          onClick={addPayment}
          className="w-full border border-dashed border-gray-400 rounded py-2 text-gray-600 hover:bg-gray-100"
        >
          + Adicionar pagamento
        </button>
      )}
    </div>
  );
}
