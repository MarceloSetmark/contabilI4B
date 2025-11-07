interface TaxGroup {
  tax_id: number;
  base: number;
  total: number;
}

interface Props {
  taxGroups: TaxGroup[];
  totalDiscount: number;
  totalGross: number;
  discount_amt?: number;
  discount_per?: number;
}

export default function TaxSummary({
  taxGroups,
  totalDiscount,
  totalGross,
  discount_amt = 0,
  discount_per = 0,
}: Props) {
  return (
    <div className="flex justify-end px-6 py-5 bg-white border-t border-gray-100 rounded-b-2xl">
      <div className="text-right space-y-3">
        <div className="text-xl font-semibold text-gray-900">
          Total <span className="ml-2">{(totalGross-totalDiscount ).toFixed(2)}</span>
        </div>

        <table className="text-sm text-gray-600 w-full min-w-[250px]">
          <thead className="text-gray-400 border-b border-gray-100">
            <tr>
              <th className="text-left py-1">Taxa</th>
              <th className="text-right py-1">Base</th>
              <th className="text-right py-1">Total</th>
            </tr>
          </thead>
          <tbody>
            {taxGroups.map((tax) => (
              <tr key={tax.tax_id} className="border-b border-gray-100">
                <td className="py-1">{tax.tax_id}</td>
                <td className="text-right">{tax.base.toFixed(2)}</td>
                <td className="text-right">{tax.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pt-2 border-t border-gray-100 text-gray-700 text-sm space-y-1">
          <div>Desconto Global (valor): {discount_amt.toFixed(2)}</div>
          {discount_per > 0 && <div>Desconto Global (%): {discount_per.toFixed(2)}%</div>}
          <div>Total de Descontos (Itens + Global): {totalDiscount.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
