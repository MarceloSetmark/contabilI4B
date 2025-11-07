export interface Item {
  product_id?: number;
  reference?: string;
  title: string;
  category: string;
  discount_for_itens: number;
  unit: string;
  tax_id: number;
  tax_exemption?: string;
  net_total: number;
  qty: number;
  gross_total: number;
}
