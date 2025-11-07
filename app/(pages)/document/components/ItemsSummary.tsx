import { Item } from "@/types/Item";
import TaxSummary from "./TaxSummary";
import { calculateTaxSummary } from "./utils/calculateTaxSummary";

interface Props {
  items: Item[];
  discount_amt?: number;
  discount_per?: number;
}

export default function ItemsSummary({ items, discount_amt = 0, discount_per = 0 }: Props) {
  const { taxGroups, totalDiscount, totalGross } = calculateTaxSummary(items);

  // Soma o desconto total dos itens com o desconto global
  const totalDiscountFinal = totalDiscount + discount_amt + (totalGross * (discount_per / 100));

  return (
    <TaxSummary
      taxGroups={taxGroups}
      totalDiscount={totalDiscountFinal}
      totalGross={totalGross}
      discount_amt={discount_amt}
      discount_per={discount_per}
    />
  );
}
