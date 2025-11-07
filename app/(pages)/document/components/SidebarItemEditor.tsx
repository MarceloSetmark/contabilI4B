import Button from "@/app/components/ui/Button";
import Input from "@/app/components/ui/Input";
import Select from "@/app/components/ui/Select";
import { Sidebar } from "@/app/components/ui/Sidebar";
import UnitController from "@/services/unitController";
import { Item } from "@/types/Item";
import { Save } from "lucide-react";
import { useEffect, useState } from "react";

interface SidebarProps {
  item: Item | null;
  onClose: () => void;
  onSave: (updatedItem: Item) => void; // 🆕 adicionamos isso
  Open: boolean;
}


export default function SidebarItemEditor({ item, onClose, onSave, Open }: SidebarProps) {
  if (!item) return null;
  const [formData, setFormData] = useState<Item>(item);

  useEffect(() => {
    if (item) setFormData(item);
  }, [item]);

  const [unit, setUnit] = useState<{ label: string; value: string }[]>([]);
  const [tax, setTax] = useState<{ label: string; value: string }[]>([
    { label: "IVA 23%", value: "23" },
    { label: "IVA 14%", value: "14" },
    { label: "IVA 6%", value: "6" },
    { label: "ISENTO", value: "0" },
  ]);
  const [tax_exemption, setTaxExemption] = useState<{ label: string; value: string }[]>([]);
  const fetchData = async () =>{
    const unitData = await UnitController.getAll();
    const unitOption = await unitData.map((data)=>({
      label:data.title,
      value:data.code
    }))
    setUnit(unitOption)
  }
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Sidebar isOpen={Open} onClose={onClose} width="60%" title="Editar Item">
       <div className="p-4">
        <Input
          id="reference"
          label="Referência"
          value={formData.reference ?? ""}
          onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
        />

        <Input
          id="title"
          label="Título"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <div className="flex gap-4 mb-4">
          <Select
            label="Unidade"
            options={unit}
            value={formData.unit}
            onChange={(value) => setFormData({ ...formData, unit: value })}
            id="unit"
            placeholder="Selecione"
          />
        </div>

        <div className="flex gap-2 w-full">
          <div className="mb-4 flex-grow">
            <Input
              id="discount_for_itens"
              label="Desconto (%)"
              type="number"
              value={formData.discount_for_itens.toString()}
              onChange={(e) =>
                setFormData({ ...formData, discount_for_itens: Number(e.target.value) })
              }
            />
          </div>
          <div className="mb-4 flex-grow">
            <Input
              id="qty"
              label="Quantidade"
              type="number"
              value={formData.qty.toString()}
              onChange={(e) =>
                setFormData({ ...formData, qty: Number(e.target.value) })
              }
            />
          </div>
        </div>

        <div className="flex gap-4 mb-4">
          <Select
            label="IVA"
            options={tax}
            value={formData.tax_id.toString()}
            onChange={(value) =>
              setFormData({ ...formData, tax_id: Number(value) })
            }
            id="tax_id"
            placeholder="Selecione"
          />

          {formData.tax_id == 0 && (
            <Select
              label="Lei de Isenção"
              options={tax_exemption}
              value={formData.tax_exemption ?? ""}
              onChange={(value) =>
                setFormData({ ...formData, tax_exemption: value })
              }
              id="tax_exemption"
              placeholder="Selecione"
            />
          )}
        </div>

        <div className="mb-4">
          <Input
            id="net_total"
            label="Preço Unit."
            type="number"
            value={formData.net_total.toString()}
            onChange={(e) =>
              setFormData({ ...formData, net_total: Number(e.target.value) })
            }
          />
        </div>

        <Button
          onClick={() => {
            onSave(formData); // 🔹 salva o item atualizado
            onClose(); // 🔹 fecha o sidebar
          }}
        >
          <Save className="w-5 h-5 mr-2" />
        </Button>
      </div>
      </Sidebar>
    </>
  );
}
