"use client";
import React, { useEffect, useState } from "react";
import SidebarCard from "./SidebarCard";
import SecDocumento from "./sections/SecDocumento";
import SecDataEmissao from "./sections/SecDataEmissao";
import SecDataDisponibilizacao from "./sections/SecDataDisponibilizacao";
import SecVencimento from "./sections/SecVencimento";
import SecPagamentos from "./sections/SecPagamentos";
import SecDesconto from "./sections/SecDesconto";
import SecTransporte from "./sections/SecTransporte";
import SecRetencaoIpu from "./sections/SecRetencaoIpu";
import SecModoFormacao from "./sections/SecModoFormacao";
import SecMovimentarStock from "./sections/SecMovimentarStock";

import {
  Store,
  CalendarDays,
  CalendarRange,
  CalendarClock,
  Wallet,
  Tag,
  Truck,
  FileWarning,
  GraduationCap,
  List,
  CheckCircle2,
  Save,
  Trash2,
} from "lucide-react";
import { Item } from "@/types/Item";

export default function DocumentoSidebar({
  onChange,
  value,
}: {
  onChange?: (data: any) => void;
  value?: any;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({
    documento: true,
    emissao: false,
    dispon: false,
    vencimento: false,
    pagamentos: false,
    desconto: false,
    transporte: false,
    retencao: false,
    modoFormacao: false,
    movimentarStock: false,
  });

  const date = new Date().toISOString().slice(0, 10);
  const [formData, setFormData] = useState({
    store: "main",
    date: date,
    date_due: date,
    date_release: date,
    discount_amt: "",
    discount_per: "",
    transport_start:"",
    transport_end:"",
    stock: false,
    payment: null,
    amount_net: null,
    amount_gross: null,
    impost: null,
    status: false,
    pay: true,
    observations: "",
    external_reference: "",
    items: [] as Item[]
  });

  const toggle = (key: string) =>
    setOpen((s) => ({ ...s, [key]: !s[key] }));

  const handleSectionChange = (section: string, data: any) => {
    const updated = { ...formData, [section]: data };
    setFormData(updated);
    onChange?.(updated);
  };

  const update = ()=>{
    if (value) {
      setFormData((prev) => ({
        ...prev,
        ...value, // sincroniza todos os campos
        items: value.items || prev.items, // garante que items venham do pai
      }));
    }
    if (onChange) onChange(formData);
  }
  // ✅ Notifica o pai sempre que o formData mudar
  useEffect(() => {
    update()
  }, []);
  
  return (
    <aside className="w-full space-y-3 px-2 md:max-w-sm lg:max-w-md xl:max-w-lg">
      <div className="text-sm text-gray-500 px-2">
        Definições do Documento
      </div>

      <SidebarCard
        title="Caixa principal (Loja principal)"
        isOpen={open.documento}
        onToggle={() => toggle("documento")}
        icon={<Store size={20} className="text-gray-500" />}
      >
        <SecDocumento
          value={formData.store}
          onChange={(data) => handleSectionChange("store", data)}
        />
      </SidebarCard>

      <SidebarCard
        title="Data de Emissão"
        isOpen={open.emissao}
        onToggle={() => toggle("emissao")}
        icon={<CalendarDays size={20} className="text-gray-500" />}
      >
        <SecDataEmissao
          onChange={(data) => handleSectionChange("date", data)}
        />
      </SidebarCard>

      <SidebarCard
        title="Data de Disponibilização"
        isOpen={open.dispon}
        onToggle={() => toggle("dispon")}
        icon={<CalendarRange size={20} className="text-gray-500" />}
      >
        <SecDataDisponibilizacao
          onChange={(data) =>
            handleSectionChange("date_release", data)
          }
        />
      </SidebarCard>

      <SidebarCard
        title="Vencimento"
        isOpen={open.vencimento}
        onToggle={() => toggle("vencimento")}
        icon={<CalendarClock size={20} className="text-gray-500" />}
      >
        <SecVencimento
          onChange={(data) => handleSectionChange("date_due", data)}
        />
      </SidebarCard>

      <SidebarCard
        title="Pagamentos"
        isOpen={open.pagamentos}
        onToggle={() => toggle("pagamentos")}
        icon={<Wallet size={20} className="text-gray-500" />}
      >
        <SecPagamentos
          onChange={(data) => handleSectionChange("payment", data)}
        />
      </SidebarCard>

      <SidebarCard
        title="Desconto"
        isOpen={open.desconto}
        onToggle={() => toggle("desconto")}
        icon={<Tag size={20} className="text-gray-500" />}>
        <SecDesconto
          onChange={(data) => {
            const updated = {
              ...formData,
              discount_amt: data.discount_amt,
              discount_per: data.discount_per,
            };
            setFormData(updated);
            onChange?.(updated); // 🔥 envia para o pai
          }}
        />
      </SidebarCard>


      <SidebarCard
        title="Transporte"
        isOpen={open.transporte}
        onToggle={() => toggle("transporte")}
        icon={<Truck size={20} className="text-gray-500" />}
      >
        <SecTransporte
          onChange={(data) => setFormData((prev) => ({
            ...prev,
            transport_start: data.transport_start,
            transport_end: data.transport_end,
          }))}
        />
      </SidebarCard>

      <SidebarCard
        title="Movimentar Stock"
        isOpen={open.movimentarStock}
        onToggle={() => toggle("movimentarStock")}
        icon={<List size={20} className="text-gray-500" />}
      >
        <SecMovimentarStock
          onChange={(data) =>
            handleSectionChange("stock", data)
          }
        />
      </SidebarCard>

      <div className="space-y-3 pt-4 border-t">
        <button
          onClick={ async () => {
            await setFormData({...formData,status:true})
            console.log("🧾 Dados do documento:", formData)
          }}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-md font-medium flex items-center justify-center gap-2 transition"
        >
          <CheckCircle2 size={20} />
          Criar Documento
        </button>
        {/* BOTÃO GUARDAR RASCUNHO */}
        <button onClick={ async () => {
            await setFormData({...formData,status:false})
            console.log("🧾 Guardar Rascunho:", formData)
          }} className="w-full bg-white border hover:bg-gray-50 text-gray-700 py-2 rounded-md font-medium flex items-center justify-center gap-2 transition" >
          <Save size={18} />
          Guardar Rascunho
        </button>
      </div>
    </aside>
  );
}

{/* <SidebarCard
  title="Retenção IPU"
  isOpen={open.retencao}
  onToggle={() => toggle("retencao")}
  icon={<FileWarning size={20} className="text-gray-500" />}
>
  <SecRetencaoIpu
    onChange={(data) => handleSectionChange("retencao", data)}
  />
</SidebarCard>

<SidebarCard
  title="Modo Formação"
  isOpen={open.modoFormacao}
  onToggle={() => toggle("modoFormacao")}
  icon={<GraduationCap size={20} className="text-yellow-500" />}
>
  <SecModoFormacao
    onChange={(data) => handleSectionChange("modoFormacao", data)}
  />
</SidebarCard> */}
