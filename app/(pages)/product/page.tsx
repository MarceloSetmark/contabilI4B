"use client";

import IconShow from "@/app/components/ui";
import Button from "@/app/components/ui/Button";
import { ButtonDropdown } from "@/app/components/ui/ButtonDropdown";
import Card from "@/app/components/ui/Card";
import DataTable from "@/app/components/ui/DataTable";
import Input from "@/app/components/ui/Input";
import Select from "@/app/components/ui/Select";
import { Sidebar } from "@/app/components/ui/Sidebar";
import CategoryController from "@/services/categoryController";
import { PlusCircle, Save, Search } from "lucide-react";
import { useEffect, useState } from "react";
import ProductController from "../../../services/productController";
import BrandController from "@/services/brandController";
import Textarea from "@/app/components/ui/Textarea";
import Switch from "@/app/components/ui/Switch";
import ButtonLink from "@/app/components/ui/ButtonLink";
import UnitController from "@/services/unitController";
import { toast } from "sonner";



export default function ProductPage() {
  const columns = [
    { header: "#", accessor: "reference" , optionalOnMobile: true},
    { header: "Nome", accessor: "title" },
    { header: "Preço do fornecedor", accessor: "provider_price" , optionalOnMobile: true},
    { header: "Preço do produto", accessor: "gross_price" },
    { header: "Acões", accessor: "option" , optionalOnMobile: true}
    
  ];

  
  const [data, setData] = useState<any>([]);
  const [create, setCreate] = useState(false);
  const [createBrand, setCreateBrand] = useState(false);
  const [createCategory, setCreateCategory] = useState(false);
  const [createUnit, setCreateUnit] = useState(false);
  const [edit, setEdit] = useState(false);
  const [id, setID] = useState(0);
  const [form, setForm] = useState({
    title:"",
    description:"",
    reference:"",
    barcode:"",
    provider_price:"",
    gross_price:"",
    stock_control:false,
    stock:false,
    stocks:{},
    stock_type:"L",
    type:"P",
    tax_id:"0",
    tax_exemption:"MD00",
    category_id:"",
    brand_id:"",
    unit_id:"",
  })
  const [formBrand, setFormBrand] = useState({
    title:"",
    active:true
  })
  
  const [formCategory, setFormCategory] = useState({
    title:"",
    active:true
  })
  
  const [formUnit, setFormUnit] = useState({
    title:"",
    code:"",
    active:true
  })
  
  const [formStock, setFormStock] = useState({
    qty: "",
    description: "Stock Inicial",
  })
  
  const [categoryFliter, setCategoryFliter] = useState("");
  const [brandFliter, setBrandFliter] = useState("");
  const [unitFliter, setUnitFliter] = useState("");

  const [category, setCategory] = useState<any[]>([]);
  const [brand, setBrand] = useState<any[]>([]);
  const [unit, setUnit] = useState<any[]>([]);

  const reset = ()=>{
    setForm({
      title:"",
      description:"",
      reference:"",
      barcode:"",
      provider_price:"",
      gross_price:"",
      stock_control:false,
      stock:false,
      stocks:{},
      stock_type:"L",
      type:"P",
      tax_id:"0",
      tax_exemption:"MD00",
      category_id:"",
      brand_id:"",
      unit_id:"",
    })
    setFormCategory({
      title:"",
      active:true
    })
    setFormBrand({
      title:"",
      active:true
    })

    setFormUnit({
      title:"",
      code:"",
      active:true
    })
  }
  const [loading,setLoading] = useState(false); 
  const onSubmit = async (e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const formData = {...form,stocks:formStock};
      const data = await ProductController.create(formData as any);
      console.log("product",data);
      
      fetchData();
      console.log("data",form);
      
      reset();
      toast.success("Registro Feito !");
    } catch (error) {
      toast.error("Erro do Servidor !")
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }
  const onSubmitCategory = async (e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const res = await CategoryController.create(formCategory);
      fetchData();
      reset();
      setForm({...form,category_id:res.id})
      setCreateCategory(false)
      toast.success("Registro Feito !");
    } catch (error) {
      toast.error("Erro do Servidor !")
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }
  const onSubmitBrand = async (e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const res = await BrandController.create(formBrand);
      fetchData();
      reset();
      setForm({...form,brand_id:res.id})
      setCreateBrand(false)
      toast.success("Registro Feito !");
    } catch (error) {
      toast.error("Erro do Servidor !")
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }
  const onSubmitUnit = async (e: React.FormEvent) =>{
    e.preventDefault();
    if(form.title=="" || form.gross_price ==""){
      toast.warning("Preencha todos os campos obrigatório !")
      return;
    }
    setLoading(true)
    try {
      const res = await UnitController.create(formUnit);
      fetchData();
      reset();
      setForm({...form,unit_id:res.id})
      setCreateUnit(false)
      toast.success("Registro Feito !");
    } catch (error) {
      toast.error("Erro do Servidor !")
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }
  const onUpdate = async ( e: React.FormEvent) =>{
    e.preventDefault();
    if(form.title=="" || form.gross_price ==""){
      toast.warning("Preencha todos os campos obrigatório !")
      return;
    }
    setLoading(true)
    let categories = null
    let brands = null
    let units = null
    if(form.category_id=="") categories = null;
    if(form.brand_id=="") brands = null;
    if(form.unit_id=="") units = null;
    try {
      const res = await ProductController.update(id,{
        ...form as any,
        category_id:categories,
        brand_id:brands,
        unit_id:units,
        stocks:formStock
      })
      fetchData();
      toast.success("Actualização Feita !")
      console.log("edita",form);
      
      setEdit(false);
      reset();
    } catch (error) {
      toast.error("Erro do Servidor !")
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }
  
  const onDelete = async (ID:number) => {
    try {
      const res = await ProductController.delete(ID)
      fetchData();
      toast.success("Delete Feito !");
    } catch (error) {
      toast.error("Erro do Servidor !")
      console.log("erro",error);
    }
  }

  const showUpdate = async (ID:number) => {
    const product = await ProductController.getOne(ID);
    setID(ID);
    setForm({...form,
      title:product.title,
      description:product.description,
      reference:product.reference,
      barcode:product.barcode,
      provider_price:product.provider_price,
      gross_price:product.gross_price,
      stock_control:product.stock_control,
      stock:product.stock,
      stock_type:product.stock_type,
      type:product.type,
      tax_id:product.tax,
      tax_exemption:product.tax_exemption,
      category_id:product.category?.id,
      brand_id:product.brand_id?.id,
      unit_id:product.unit?.id,
    });
    setEdit(true);

  }
  const fetchData = async (query?: string) => {
    try {
      const product = await ProductController.getAll(query);
      console.log("product",product);
      const renderData = product.map((data) => ({
        ...data,
        option: (
          <ButtonDropdown
            label="Ações"
            items={[
              { label: "Editar", onClick: () => showUpdate(data.id)},
              { label: "Excluir", onClick: () => onDelete(data.id) },
            ]}
          />
        ),
      }));

      setData(renderData);

      const categoryData = await CategoryController.getAll();
      const categoryOption = await categoryData.map((data)=>({
        label:data.title,
        value:data.id
      }))
      setCategory(categoryOption)

      const brandData = await BrandController.getAll();
      const brandOption = await brandData.map((data)=>({
        label:data.title,
        value:data.id
      }))
      setBrand(brandOption)
      
      const unitData = await UnitController.getAll();
      const unitOption = await unitData.map((data)=>({
        label:data.title,
        value:data.id
      }))
      setUnit(unitOption)
      
    } catch (error) {
      console.error("Erro ao buscar perfil:", error);
    } 
  };

  const Filter = () => {
    const query = `category=${categoryFliter}&brand=${brandFliter}&unit=${unitFliter}`;
    fetchData(query);
  };
  useEffect(() => {
    fetchData();
  }, []);
 return (
   <>
      <Card className="p-6 shadow-sm border rounded-xl mb-2">
        <div className="mb-4 h-32 flex items-center justify-between p-4">
          <h1 className="text-3xl font-semibold mb-6">Produto</h1>
          <ButtonDropdown
            label="Recurso"
            items={[
              { label: IconShow("plus"), onClick: () =>setCreate(true)}
            ]}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
          <Select
            label="Categoria"
            options={category}
            value={categoryFliter}
            onChange={(value) => setCategoryFliter(value)}
            id="category"
            placeholder="Selecione"
          />
          <Select
            label="Marca"
            options={brand}
            value={brandFliter}
            onChange={(value) => setBrandFliter(value)}
            id="category"
            placeholder="Selecione"
          />
          <Select
            label="Unidade"
            options={unit}
            value={unitFliter}
            onChange={(value) => setUnitFliter(value)}
            id="category"
            placeholder="Selecione"
          />
          <div className="items-center mt-5 text-center">
            <Button onClick={Filter} className="w-full sm:w-auto">
              <Search className="w-5"/>
            </Button>
          </div>
        </div>
      </Card>
    
      <Card className="p-4">
        <h6 className="text-2xl font-bold mb-4">Dados</h6>
        <DataTable columns={columns} data={data} pageSize={10} />
      </Card>
    {/* Edita */}
    <Sidebar
      isOpen={edit}
      onClose={() => {
        setEdit(false)
        reset();
      }}
      side="right"       // ou "right"
      width="100%"       // pode ser "50%", "100%", etc.
      title={`Editar - ${form.title}`}
    >
      <form onSubmit={onUpdate} className="space-y-4">
      <div className="mb-3">
        <div className="grid grid-cols-2 gap-4">
          <Input 
            id="reference"
            label="Referencia"
            type="text"
            value={form.reference}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,reference:e.target.value})}
          />
          <Input 
            id="barcode"
            label="Codigo de Barra"
            type="text"
            value={form.barcode}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,barcode:e.target.value})}
          />
        </div>
        <Input 
          id="title"
          label="Nome"
          type="text"
          value={form.title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,title:e.target.value})}
        />
        <div className="grid grid-cols-2 gap-4">
          <Input 
            id="provider_price"
            label="Preço do fornecedor"
            type="number"
            value={form.provider_price}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,provider_price:e.target.value})}
          />
          <Input 
            id="gross_price"
            label="Preço do produto"
            type="number"
            value={form.gross_price}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,gross_price:e.target.value})}
          />
        </div>
        <Select
          label="Tipo de Produto"
          options={[
            { label:"Fisico", value:"P"},
            { label:"Digital", value:"D"},
            { label:"Serviço", value:"S"}
          ]}
          value={form.type}
          onChange={(value) => setForm({...form,type:value})}
          id="type"
          placeholder="Seleciona um(a) Tipo de Produto"
          />
        <div className="m-3 ">
          <Switch
            label="Alerta de Estoque"
            onChange={(value)=>setForm({...form,stock:value})}
          />
        </div>
        <div className={!form.stock ? "hidden" :""}>
          <Select
            label="Tipo de Estoque"
            options={[
              { label:"Estoque Fisico", value:"S"},
              { label:"Sem Estoque Fisico", value:"A"},
              { label:"Levantamento", value:"L"},
            ]}
            value={form.brand_id}
            onChange={(value) => setForm({...form,brand_id:value})}
            id="category"
            placeholder="Seleciona um(a) Tipo de Estoque"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex justify-between items-center">
            <Select
              label="Categoria"
              options={category}
              value={form.category_id}
              onChange={(value) => setForm({...form,category_id:value})}
              id="category"
              placeholder="Seleciona um(a) Categoria"
            />
            <ButtonLink
              onClick={() => setCreateCategory(true)}            
              className="p-15 rounded-lg font-medium transition-all duration-200  mt-4"
            >
              <PlusCircle className="w-5"/>
            </ButtonLink>
          </div>
          <div className="flex justify-between items-center">
            <Select
              label="Marca"
              options={brand}
              value={form.brand_id}
              onChange={(value) => setForm({...form,brand_id:value})}
              id="category"
              placeholder="Seleciona um(a) Marca"
            />
            <ButtonLink
              onClick={() => setCreateBrand(true)}
              className="p-15 rounded-lg font-medium transition-all duration-200  mt-4"
            >
              <PlusCircle className="w-5"/>
            </ButtonLink>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <Select
            label="Unidade"
            options={unit}
            value={form.unit_id}
            onChange={(value) => setForm({...form,unit_id:value})}
            id="unit"
            placeholder="Seleciona um(a) Unidade"
          />
          <ButtonLink
            onClick={() => setCreateUnit(true)}
            className="p-15 rounded-lg font-medium transition-all duration-200  mt-4"
          >
            <PlusCircle className="w-5"/>
          </ButtonLink>
        </div>
        <Select
            label="Regime do Iva"
            options={[
              { label:"ISENTO (0%)", value:"0"},
              { label:"Normal (14%)", value:"L"},
              { label:"--- (5%)", value:"5"},
              { label:"--- (7%)", value:"7"}
            ]}
            value={form.tax_id}
            onChange={(value) => setForm({...form,tax_id:value})}
            id="category"
            placeholder="Seleciona um(a) Regime do Iva"
          />
        <div className={form.tax_id == "0" ? "" :"hidden"}>
          <Select
            label="Lei de Insenção"
            options={[
              { label:"Não sujeito ao Iva", value:"MD00"},
              { label:"Não sujeito ao Iva", value:"MD01"},
              { label:"Não sujeito ao Iva", value:"MD02"},
              { label:"Não sujeito ao Iva", value:"MD03"}
            ]}
            value={form.tax_exemption}
            onChange={(value) => setForm({...form,tax_exemption:value})}
            id="category"
            placeholder="Seleciona um(a) Lei de Insenção"
          />
        </div>
        
        <Textarea
          id="description"
          label="Descrição"
          value={form.description}
          onChange={(value)=>setForm({...form,description:value.target.value})}
        />
        <Button loading={loading} className="flex justify-end">
          <Save className="w-5 h-5"/> 
        </Button>
      </div>
      </form>
    </Sidebar>

    {/* Registrar */}
    <Sidebar
      isOpen={create}
      onClose={() => {
        setCreate(false);
        reset(); 
      }}
      side="right"       // ou "right"
      width="100%"       // pode ser "50%", "100%", etc.
      title="Registra"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="mb-3">
          <div className="grid grid-cols-2 gap-4">
            <Input 
              id="reference"
              label="Referencia"
              type="text"
              value={form.reference}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,reference:e.target.value})}
            />
            <Input 
              id="barcode"
              label="Codigo de Barra"
              type="text"
              value={form.barcode}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,barcode:e.target.value})}
            />
          </div>
          <Input 
            id="title"
            label="Nome"
            type="text"
            value={form.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,title:e.target.value})}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input 
              id="provider_price"
              label="Preço do fornecedor"
              type="number"
              value={form.provider_price}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,provider_price:e.target.value})}
            />
            <Input 
              id="gross_price"
              label="Preço do produto"
              type="number"
              value={form.gross_price}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,gross_price:e.target.value})}
            />
          </div>
          <Select
            label="Tipo de Produto"
            options={[
              { label:"Fisico", value:"P"},
              { label:"Digital", value:"D"},
              { label:"Serviço", value:"S"}
            ]}
            value={form.type}
            onChange={(value) => setForm({...form,type:value})}
            id="type"
            placeholder="Seleciona um(a) Tipo de Produto"
            />
          <div className="m-3 ">
            <Switch
              label="Estoque"
              onChange={(value)=>setForm({...form,stock:value})}
            />
          </div>
          <div className={!form.stock ? "hidden" :""}>
            <Select
              label="Tipo de Estoque"
              options={[
                { label:"Estoque Fisico", value:"S"},
                { label:"Sem Estoque Fisico", value:"A"},
                { label:"Levantamento", value:"L"},
              ]}
              value={form.brand_id}
              onChange={(value) => setForm({...form,brand_id:value})}
              id="stock"
              placeholder="Seleciona um(a) Tipo de Estoque"
            />
            <Input
              id="qty"
              label="Quantidade"
              type="number"
              value={formStock.qty}
              onChange={(e) => setFormStock({ ...formStock,qty:e.target.value })}
            />
            
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex justify-between items-center">
              <Select
                label="Categoria"
                options={category}
                value={form.category_id}
                onChange={(value) => setForm({...form,category_id:value})}
                id="category"
                placeholder="Seleciona um(a) Categoria"
              />
              <ButtonLink
                onClick={() => setCreateCategory(true)}            
                className="p-15 rounded-lg font-medium transition-all duration-200  mt-4"
              >
                <PlusCircle className="w-5"/>
              </ButtonLink>
            </div>
            <div className="flex justify-between items-center">
              <Select
                label="Marca"
                options={brand}
                value={form.brand_id}
                onChange={(value) => setForm({...form,brand_id:value})}
                id="category"
                placeholder="Seleciona um(a) Marca"
              />
              <ButtonLink
                onClick={() => setCreateBrand(true)}
                className="p-15 rounded-lg font-medium transition-all duration-200  mt-4"
              >
                <PlusCircle className="w-5"/>
              </ButtonLink>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <Select
              label="Unidade"
              options={unit}
              value={form.unit_id}
              onChange={(value) => setForm({...form,unit_id:value})}
              id="unit"
              placeholder="Seleciona um(a) Unidade"
            />
            <ButtonLink
              onClick={() => setCreateUnit(true)}
              className="p-15 rounded-lg font-medium transition-all duration-200  mt-4"
            >
              <PlusCircle className="w-5"/>
            </ButtonLink>
          </div>
          <Select
              label="Regime do Iva"
              options={[
                { label:"ISENTO (0%)", value:"0"},
                { label:"Normal (14%)", value:"L"},
                { label:"--- (5%)", value:"5"},
                { label:"--- (7%)", value:"7"}
              ]}
              value={form.tax_id}
              onChange={(value) => setForm({...form,tax_id:value})}
              id="category"
              placeholder="Seleciona um(a) Regime do Iva"
            />
          <div className={form.tax_id == "0" ? "" :"hidden"}>
            <Select
              label="Lei de Insenção"
              options={[
                { label:"Não sujeito ao Iva", value:"MD00"},
                { label:"Não sujeito ao Iva", value:"MD01"},
                { label:"Não sujeito ao Iva", value:"MD02"},
                { label:"Não sujeito ao Iva", value:"MD03"}
              ]}
              value={form.tax_exemption}
              onChange={(value) => setForm({...form,tax_exemption:value})}
              id="category"
              placeholder="Seleciona um(a) Lei de Insenção"
            />
          </div>
          
          <Textarea
            id="description"
            label="Descrição"
            value={form.description}
            onChange={(value)=>setForm({...form,description:value.target.value})}
          />
          <Button loading={loading} className="flex justify-end">
            <Save className="w-5 h-5"/> 
          </Button>
        </div>
      </form>
    </Sidebar>
    {/* Category */}
    <Sidebar
      isOpen={createCategory}
      onClose={() => setCreateCategory(false)}
      side="right"       // ou "right"
      width="50%"       // pode ser "50%", "100%", etc.
      title="Categoria"
    >
      <form onSubmit={onSubmitCategory} className="space-y-4">
        <div className="mb-3">
          <Input 
            id="title"
            label="Nome"
            type="text"
            value={formCategory.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormCategory({...formCategory,title:e.target.value})}
            placeholder="HP,Nike,..." 
          />
        </div>
        <Button loading={loading} className="flex justify-end">
          <Save className="w-5 h-5"/> 
        </Button>
      </form>
    </Sidebar>
    {/* Brand */}
    <Sidebar
      isOpen={createBrand}
      onClose={() => setCreateBrand(false)}
      side="right"       // ou "right"
      width="50%"       // pode ser "50%", "100%", etc.
      title="Marca"
    >
      <form onSubmit={onSubmitBrand} className="space-y-4">
        <div className="mb-3">
          <Input 
            id="title"
            label="Nome"
            type="text"
            value={formBrand.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormBrand({...formBrand,title:e.target.value})}
            placeholder="HP,Nike,..." 
          />
        </div>
        <Button loading={loading} className="flex justify-end">
          <Save className="w-5 h-5"/> 
        </Button>
      </form>
    </Sidebar>
    {/* Registrar */}
    <Sidebar
      isOpen={createUnit}
      onClose={() => {
        setCreateUnit(false);
        reset(); 
      }}
      side="right"       // ou "right"
      width="50%"       // pode ser "50%", "100%", etc.
      title="Registra"
    >
      <form onSubmit={onSubmitUnit} className="space-y-4">
        <div className="mb-3">
          <Input 
            id="title"
            label="Nome"
            type="text"
            value={formUnit.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormUnit({...formUnit,title:e.target.value})}
            placeholder="Sapato,Bebida..." 
          />
          <Input 
            id="code"
            label="Unidade"
            type="text"
            value={formUnit.code}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormUnit({...formUnit,code:e.target.value})}
            placeholder="Un,m..." 
          />
        </div>
        <Button loading={loading} className="flex justify-end">
          <Save className="w-5 h-5"/> 
        </Button>
      </form>
    </Sidebar>
   </>
 );
}