import { Item } from "@/types/Item";

export function calculateTaxSummary(items: Item[]) {
  const taxGroups: Record<number, { base: number; total: number }> = {};
  let totalDiscount = 0;
  let totalGross = 0;

  items.forEach((item) => {
    const taxId = item.tax_id;

    // Somar descontos e totais
    totalDiscount += item.discount_for_itens;
    totalGross += item.gross_total;

    // Agrupar por tax_id
    if (!taxGroups[taxId]) {
      taxGroups[taxId] = { base: 0, total: 0 };
    }

    taxGroups[taxId].base += item.net_total;
    taxGroups[taxId].total += item.gross_total;
  });

  return {
    taxGroups: Object.entries(taxGroups).map(([tax_id, values]) => ({
      tax_id: parseFloat(tax_id),
      base: values.base,
      total: values.total,
    })),
    totalDiscount,
    totalGross,
  };
}
