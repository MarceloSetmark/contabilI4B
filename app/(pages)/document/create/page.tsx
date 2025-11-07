"use client";

import { useEffect, useState } from "react";
import DocumentoSidebar from "../components/document-side/DocumentSideBar";
import DocumentoSelect from "../components/DocumentoSelect";
import DocumentoCard from "../components/DocumentoCard";
import { Item } from "@/types/Item";
import ItemsTable from "../components/ItemsTable";
import AddItemBar from "../components/AddItemBar";
import { ProductSidebar } from "../components/ProductSidebar";
import Observation from "../components/Observation";
import { CalendarClock, CalendarDays, CalendarRange, CheckCircle2, ListIcon, Plus, Save, Store, Tag, Truck, Wallet } from "lucide-react";
import SidebarItemEditor from "../components/SidebarItemEditor";
import ItemsSummary from "../components/ItemsSummary";
import ProductController from "@/services/productController";
import { toast } from "sonner";
import SidebarCard from "../components/document-side/SidebarCard";
import SecDocumento from "../components/document-side/sections/SecDocumento";
import SecDataEmissao from "../components/document-side/sections/SecDataEmissao";
import SecDataDisponibilizacao from "../components/document-side/sections/SecDataDisponibilizacao";
import SecVencimento from "../components/document-side/sections/SecVencimento";
import SecPagamentos from "../components/document-side/sections/SecPagamentos";
import SecDesconto from "../components/document-side/sections/SecDesconto";
import SecTransporte from "../components/document-side/sections/SecTransporte";
import SecMovimentarStock from "../components/document-side/sections/SecMovimentarStock";
import List from "@/app/components/ui/List";
import SearchableSelect from "@/app/components/ui/SelectSearch";
import DocumentController from "@/services/documentController";
import ClientController from "@/services/clientController";
import Input from "@/app/components/ui/Input";
import Select from "@/app/components/ui/Select";
import { Sidebar } from "@/app/components/ui/Sidebar";
import Button from "@/app/components/ui/Button";

export default function Emission() {
  interface Option {
    label: string;
    value: string;
  }
  const [clients, setClients] = useState<Option[]>([
    { value: "1", label: "Cliente A" },
    { value: "2", label: "Cliente B" }
  ]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  const documentTypes = [
    { code: "FT", label: "Factura" },
    { code: "FG", label: "Factura Global" },
    { code: "FR", label: "Factura/Recibo" },
    { code: "NC", label: "Nota de Crédito" },
    { code: "PP", label: "Pró-Forma" },
    { code: "OR", label: "Orçamentos" },
    { code: "EC", label: "Encomenda" },
    { code: "GT", label: "Guia de Transporte" },
    { code: "GR", label: "Guia de Remessa" },
  ];
  const [showClientModal, setShowClientModal] = useState(false);
  const [doc, setDoc] = useState({ code: "FT", title: "Factura" });
  const [showSelect, setShowSelect] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  const [items, setItems] = useState<Item[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const date = new Date().toISOString().slice(0, 10);
  const [formData, setFormData] = useState({
    client_id:"0",
    store: "main",
    type:"FT",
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
  const [formClient, setFormClient] = useState({
    code:"",
    reference:"",
    name:"",
    email:"",
    phone:"",
    address:"",
    city:"",
    code_postal:"",
    country:"AO",
    active:true
  })

  const reset = ()=>{
    setFormClient({
        code:"",
        reference:"",
        name:"",
        email:"",
        phone:"",
        address:"",
        city:"",
        code_postal:"",
        country:"AO",
        active:true
    })
  }
  const [create, setCreate] = useState(false);
  const [loading,setLoading] = useState(false);
  const onSubmit = async (e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const res = await ClientController.create(formClient);
      setFormData({...formData,client_id:res.id})
      setShowClientModal(false)
      reset();
    } catch (error) {
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  } 

  const categories: any[] = [
    { id: 1, name: "Produto" },
    { id: 2, name: "Serviço" }
  ];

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

  const countries = [
    { label: "Angola", value: "AO" },
    { label: "Brazil", value: "BR" },
    { label: "Brazil", value: "PT" },
    { label: "KONGO", value: "RDC" },
    { label: "Africa do Sul", value: "AS" }
  ];

  const toggle = (key: string) =>
      setOpen((s) => ({ ...s, [key]: !s[key] }));
  
    const handleSectionChange = (section: string, data: any) => {
      const updated = { ...formData, [section]: data };
      setFormData(updated);
    };
  

  const handleUpdate = (index: number) => {
    setSelectedItemIndex(index);
    handleOpenSidebar();
  };

  const handleOpenSidebar = () => setIsSidebarOpen(true);
  const handleCloseSidebar = () => setIsSidebarOpen(false);

  function getTaxRate(tax_id: number) {
    return TAX_RATES[tax_id] ?? 0;
  }

  const TAX_RATES: Record<number, number> = {
    0: 0,   // isento
    14: 14, // 14%
    10: 10,
    5: 5,
  };

  /**
   * Calcula net_total (já aplicando desconto) e gross_total (com imposto)
   * @param unitPrice preço unitário do produto
   * @param qty quantidade
   * @param discountAmount montante do desconto 
   * @param tax_id id do imposto (usa getTaxRate)
   */
  function calcTotals(unitPrice: number, qty: number, discountAmount: number, tax_id: number) {
    const unit = Number(unitPrice) || 0;
    const q = Number(qty) || 0;
    const discount = Number(discountAmount) || 0;

    const subtotal = unit * q; // preco * qty
    const net_total = subtotal; // subtotal líquido (após desconto)

    const taxRate = getTaxRate(tax_id); // ex: 14 -> 14%
    const tax_amount = net_total * (taxRate / 100);
    const gross_total = (net_total + tax_amount) - discount;

    // arredonda para 2 casas
    return {
      net_total: Number(unitPrice.toFixed(2)),
      tax_amount: Number(tax_amount.toFixed(2)),
      gross_total: Number(gross_total.toFixed(2)),
    };
  }
  /**
   * Calcula o resumo global da fatura
   * @param items lista de items
   * @param discount_amt desconto fixo em valor
   * @param discount_per desconto percentual
   */
  function calcDocumentTotals(items: Item[], discount_amt: number, discount_per: number) {
    let totalNet = 0;
    let totalTax = 0;
    let totalGross = 0;

    // Soma todos os itens
    for (const item of items) {
      const taxRate = getTaxRate(item.tax_id);
      const base = Number(item.net_total) * Number(item.qty);
      const taxValue = base * (taxRate / 100);

      totalNet += base;
      totalTax += taxValue;
    }

    totalGross = totalNet + totalTax;

    // aplica desconto percentual
    if (discount_per > 0) {
      const discountValue = (discount_per / 100) * totalGross;
      totalGross -= discountValue;
      totalNet -= (discount_per / 100) * totalNet;
    }

    // aplica desconto fixo (valor)
    if (discount_amt > 0) {
      totalGross -= discount_amt;
      totalNet -= discount_amt;
    }

    // garante que não vá para negativo
    totalNet = Math.max(totalNet, 0);
    totalGross = Math.max(totalGross, 0);

    return {
      amount_net: Number(totalNet.toFixed(2)),
      amount_gross: Number(totalGross.toFixed(2)),
    };
  }

  // handleAddItem com cálculo de imposto e desconto
  const handleAddItem = (product: any) => {
    console.log("items incio",product);
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.product_id === product.id);

      if (idx !== -1) {
        // existe -> incrementa qty e recalcula totais
        const updated = [...prev];
        const existing = updated[idx];

        const newQty = existing.qty + 1;
        // usa desconto do item existente (assumimos percentagem)
        const { net_total, gross_total } = calcTotals(
          product.gross_price, // unit price
          newQty,
          existing.discount_for_itens,
          existing.tax_id
        );

        updated[idx] = {
          ...existing,
          qty: newQty,
          net_total,
          gross_total,
        };
        handleFormDataChange(updated);
        return updated;
      }

      // não existe -> cria novo item
      const discount = 0; // podes mudar para product.default_discount ou algo assim
      
      const tax_id = product.tax_id ?? 14; // usa tax_id do produto se existir ou fallback
      const tax_exemption = product.tax_exemption ?? ""; // usa tax_id do produto se existir ou fallback
      console.log("tax_id",product.tax_id);
      
      const { net_total, gross_total } = calcTotals(
        product.gross_price,
        1, // qty inicial
        discount,
        tax_id
      );

      const newItem: Item = {
        product_id: product.id,
        reference: `ref-${product.id}`,
        title: product.title,
        category: product.category,
        discount_for_itens: discount,
        unit: product.unit || "Un",
        tax_id,
        tax_exemption,
        net_total,
        qty: 1,
        gross_total,
      };
      console.log("items fim",newItem);
      /* actualizar formData */
      const updated = [...prev, newItem];
      handleFormDataChange(updated); // ✅ passa lista atualizada
      return updated;
    });
  };

  const handleCreateDocument = async () =>{
    const form = {...formData,status:true}
    const data = await DocumentController.create(form as any);
    console.log("🧾 Dados do documento:", data);
    setFormData({
      client_id:"0",
      store: "main",
      type:"FT",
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
  }

  const handleSaveDocument = async () =>{
    const form = {...formData,status:false}
    const data = await DocumentController.create(form as any);
    console.log("🧾 Guardar Rascunho:", data)
  }

  const handleSaveItem = (updatedItem: Item) => {
    if (selectedItemIndex !== null) {
      // Vamos assumir que o preço unitário é `updatedItem.unit_price` (cria este campo se ainda não existir)
      const unitPrice = Number(updatedItem.net_total) || 0;
  
      // Recalcula os totais com base em preço unitário, quantidade, desconto e imposto
      const { net_total, gross_total } = calcTotals(
        unitPrice,
        updatedItem.qty,
        updatedItem.discount_for_itens,
        updatedItem.tax_id
      );
  
      // Atualiza o item com os novos totais
      const updatedItems = [...items];
      updatedItems[selectedItemIndex] = {
        ...updatedItem,
        net_total,
        gross_total,
      };
  
      // Atualiza o estado e o formData
      setItems(updatedItems);
      handleFormDataChange(updatedItems);
    }
  };
  


  const removeItem = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
    handleFormDataChange(updated); // ✅ atualiza totais
  };

  const addItem = () => setOpenSidebar(true);

  const fetchData = async () => {
    try {
      const productData = await ProductController.getAll();
      const clientData = await ClientController.getAll();

      // Garante que o retorno seja um array
      if (!Array.isArray(productData)) {
        console.error("O retorno de getAll não é um array:", productData);
        return;
      }
      const clientOption = clientData.map((data)=>({
        label:data.name,
        value:data.id,
      }))
      setClients(clientOption);
      // Mapeia os dados no formato que você quer
      const productOption = productData.map((data) => ({
        id: data.id,
        title: data.title,
        gross_price: data.gross_price,
        tax_id: data.tax_id,
        tax_exemption: data.tax_exemption,
        category_id: data.category?.id ?? null, // usa optional chaining
        category: data.category?.title ?? "Sem categoria",
        unit: data.unit?.code ?? "Un",
      }));

      setProducts(productOption);
    } catch (error) {
      toast.error("Erro do Servidor")
      console.error("Erro ao buscar produtos:", error);
    }
  }
  /* função para actualizar formData com items */
const handleFormDataChange = (updatedItems: Item[]) => {
  const discountAmt = Number(formData.discount_amt) || 0;
  const discountPer = Number(formData.discount_per) || 0;
  const { amount_net, amount_gross } = calcDocumentTotals(updatedItems, discountAmt, discountPer);

  setFormData((prev) => ({
      ...prev,
      items: updatedItems,
      amount_net,
      amount_gross,
    }));
  };


  useEffect(() => {
    fetchData();
    console.log("pai Documente",formData);
    
  }, [formData]);

  // sempre recalcula totais quando items, discount_amt ou discount_per mudam
  useEffect(() => {
    const discountAmt = Number(formData.discount_amt) || 0;
    const discountPer = Number(formData.discount_per) || 0;

    const { amount_net, amount_gross } = calcDocumentTotals(items, discountAmt, discountPer);

    // 👇 faltava isto
    setFormData((prev) => ({
      ...prev,
      amount_net,
      amount_gross,
    }));
  }, [items, formData.discount_amt, formData.discount_per]);


  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Formulario principal */}
        <div className="md:col-span-2 space-y-6">
          {/* Card Factura */}
          <div className="bg-white shadow-md rounded-lg p-6 space-y-5 border border-gray-100">
            <h4 className="text-blue-600 font-bold text-xl">Factura</h4>

            {/* Tipo de Documento */}
            <div className="space-y-4">
              <DocumentoCard
                code={doc.code}
                title={doc.title}
                onEdit={() => setShowSelect(true)}
              />

              {showSelect && (
                <DocumentoSelect
                  onSelect={(item) => {
                    setDoc(item);
                    setFormData({...formData,type:item.code})
                    setShowSelect(false);
                  }}
                />
              )}
            </div>

            {/* Cliente */}
            <div className="flex flex-col space-x-2">
              <SearchableSelect
              options={clients}
              label="Seleciona um Cliente"
              id="client"
              value={formData.client_id}
              onChange={(value)=>setFormData({...formData,client_id:value})}
              />
              
              <button 
                onClick={() => setShowClientModal(true)}
                className="text-sm border-gray-400 p-3 rounded-lg border hover:bg-gray-400 text-gray-500 hover:text-gray-700 transition-colors">
                + Adiciona um novo Cliente
              </button>
            </div>
          </div>
          <div className="max-w-4xl mx-auto mt-10 bg-white shadow rounded-md">
            <ItemsTable
              items={items}
              onRemove={(i) => removeItem(i)}
              onOpenSidebar={() => setOpenSidebar(true)}
              onUpdate={handleUpdate}
            />
            <SidebarItemEditor
              item={selectedItemIndex !== null ? items[selectedItemIndex] : null}
              onClose={handleCloseSidebar}
              onSave={handleSaveItem}
              Open={isSidebarOpen}
            />

            <ItemsSummary
              items={formData.items}
              discount_amt={Number(formData.discount_amt) || 0}
              discount_per={Number(formData.discount_per) || 0}
            />
            <AddItemBar onAdd={addItem} />
          </div>

          <Observation
            value={formData}
            onChange={(data) => setFormData((prev) => ({ ...prev, ...data }))}
          />
        </div>


        {/* Sidebar */}
        {/* <DocumentoSidebar
          value={formData}
          onChange={(data) =>
            setFormData((prev) => ({
              ...prev,
              ...data, // pega tudo que veio do filho
              items, // sobrescreve com os items do pai se quiser
            }))
          }
        /> */}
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
            icon={<ListIcon size={20} className="text-gray-500" />}
          >
            <SecMovimentarStock
              onChange={(data) =>
                handleSectionChange("stock", data)
              }
            />
          </SidebarCard>
    
          <div className="space-y-3 pt-4 border-t">
            <button
              onClick={handleCreateDocument}
              className="w-full bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-md font-medium flex items-center justify-center gap-2 transition"
            >
              <CheckCircle2 size={20} />
              Criar Documento
            </button>
            {/* BOTÃO GUARDAR RASCUNHO */}
            <button onClick={ handleSaveDocument } className="w-full bg-white border hover:bg-gray-50 text-gray-700 py-2 rounded-md font-medium flex items-center justify-center gap-2 transition" >
              <Save size={18} />
              Guardar Rascunho
            </button>
          </div>
        </aside>

      </div>

      {/* SideBar */}
      <ProductSidebar
        open={openSidebar}
        onClose={() => setOpenSidebar(false)}
        products={products}
        categories={categories}
        onSelectProduct={handleAddItem} // 👈 Passando função
      />
    {/* Registrar */}
    <Sidebar
      isOpen={showClientModal}
      onClose={() => {
        setShowClientModal(false);
        fetchData();
        reset(); 
      }}
      side="right"       // ou "right"
      width="100%"       // pode ser "50%", "100%", etc.
      title="Registra"
    >
      <form onSubmit={onSubmit} className="space-y-4 gap-4">
        <div className="mb-3 p-6 w-full">
            <Input 
                id="code"
                label="NIF"
                type="text"
                value={formClient.code}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormClient({...formClient,code:e.target.value})}
                placeholder="" 
            />
            <div className="grid grid-cols-2 gap-4">
              <Input 
                id="name"
                label="Nome"
                type="text"
                value={formClient.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormClient({...formClient,name:e.target.value})}
                placeholder=""
                className="w-[100%]" 
              />
              <Input 
                id="phone"
                label="Telefone"
                type="text"
                value={formClient.phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormClient({...formClient,phone:e.target.value})}
                placeholder="" 
                className="w-[100%]"
              />
            </div>
            <Input 
                id="address"
                label="Endereço"
                type="text"
                value={formClient.address}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormClient({...formClient,address:e.target.value})}
                placeholder="" 
            />
            <Input 
              id="email"
              label="Email"
              type="email"
              value={formClient.email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormClient({...formClient,email:e.target.value})}
              placeholder=""
              className="w-[100%]" 
            />
            <Input 
              id="city"
              label="Cidade"
              type="text"
              value={formClient.city}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormClient({...formClient,city:e.target.value})}
              placeholder="" 
              className="w-[100%]"
            />
            <Input 
                id="reference"
                label="Referencia"
                type="text"
                value={formClient.reference}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormClient({...formClient,reference:e.target.value})}
                placeholder="" 
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                id="country"
                label="País"
                options={countries}
                value={formClient.country}
                onChange={(value)=>setFormClient({...formClient,country:value})}
                placeholder="Choose a category"
              />
              <Input 
                id="code_postal"
                label="Codigo postal"
                type="text"
                value={formClient.code_postal}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormClient({...formClient,code_postal:e.target.value})}
                placeholder="" 
                className="w-[100%]"
              />
            </div>
            <Button loading={loading} className="flex justify-end">
              <Save className="w-5 h-5"/> 
            </Button>
        </div>
      </form>
    </Sidebar>
    </div>
  );
}
