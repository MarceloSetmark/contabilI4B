"use client";

import IconShow from "@/app/components/ui";
import Button from "@/app/components/ui/Button";
import { ButtonDropdown } from "@/app/components/ui/ButtonDropdown";
import Card from "@/app/components/ui/Card";
import DataTable from "@/app/components/ui/DataTable";
import Input from "@/app/components/ui/Input";
import Select from "@/app/components/ui/Select";
import { Sidebar } from "@/app/components/ui/Sidebar";
import ClientController from "@/services/clientController";
import { Save } from "lucide-react";
import { useEffect, useState } from "react";



export default function client() {
  const columns = [
    { header: "#", accessor: "code" },
    { header: "Nome", accessor: "name" },
    { header: "Telefone", accessor: "phone" , optionalOnMobile: true},
    { header: "Email", accessor: "email" , optionalOnMobile: true },
    { header: "Endereço", accessor: "address" , optionalOnMobile: true},
    { header: "Acões", accessor: "option" , optionalOnMobile: true}
    
  ];

  
  const [data, setData] = useState<any>([]);
  const [create, setCreate] = useState(false);
  const [edit, setEdit] = useState(false);
  const [payment, setPayment] = useState(false);
  const [id, setID] = useState(0);
  const [form, setForm] = useState({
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
    setForm({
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
  const [loading,setLoading] = useState(false); 
  const onSubmit = async (e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const res = await ClientController.create(form);
      fetchData();
      reset();
    } catch (error) {
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }
  const onUpdate = async ( e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const res = await ClientController.update(id,form)
      fetchData();
      setEdit(false);
      reset();
    } catch (error) {
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }
  
  const onDelete = async (ID:number) => {
    try {
      const res = await ClientController.delete(ID)
      fetchData();
    } catch (error) {
      console.log("erro",error);
    }
  }

  const showUpdate = async (ID:number) => {
    const client = await ClientController.getOne(ID);
    setID(ID);
    setForm({...form,
      code:client.code,
      reference:client.reference,
      name:client.name,
      email:client.email,
      phone:client.phone,
      address:client.address,
      city:client.city,
      code_postal:client.code_postal,
    });
    setEdit(true);

  }
  const fetchData = async () => {
    try {
      const client = await ClientController.getAll();
      console.log("client",client);
      const renderData = client.map((data) => ({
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
      
    } catch (error) {
      console.error("Erro ao buscar perfil:", error);
    } 
  };
  useEffect(() => {
    fetchData();
  }, []);

  const categories = [
    { label: "Angola", value: "AO" },
    { label: "Brazil", value: "BR" },
    { label: "Brazil", value: "PT" },
    { label: "KONGO", value: "RDC" },
    { label: "Africa do Sul", value: "AS" }
  ];
 return (
   <>
    <Card
     className="mb-4 h-32 flex items-center justify-between p-4">
      <h1 className="text-3xl font-bold mb-4">Cliente</h1>
      <ButtonDropdown
        label="Recurso"
        items={[
          { label: IconShow("plus"), onClick: () =>setCreate(true)},
          { label: "Pagamento", onClick: () =>setPayment(true)}
        ]}
      />
    </Card>
    
    <Card className="p-4">
    <h6 className="text-2xl font-bold mb-4">Dados</h6>
      <DataTable columns={columns} data={data} pageSize={10} />
    </Card>
    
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
      <form onSubmit={onSubmit} className="space-y-4 gap-4">
        <div className="mb-3 p-6 w-full">
            <Input 
                id="code"
                label="NIF"
                type="text"
                value={form.code}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,code:e.target.value})}
                placeholder="" 
            />
            <div className="grid grid-cols-2 gap-4">
              <Input 
                id="name"
                label="Nome"
                type="text"
                value={form.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,name:e.target.value})}
                placeholder=""
                className="w-[100%]" 
              />
              <Input 
                id="phone"
                label="Telefone"
                type="text"
                value={form.phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,phone:e.target.value})}
                placeholder="" 
                className="w-[100%]"
              />
            </div>
            <Input 
                id="address"
                label="Endereço"
                type="text"
                value={form.address}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,address:e.target.value})}
                placeholder="" 
            />
            <Input 
              id="email"
              label="Email"
              type="email"
              value={form.email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,email:e.target.value})}
              placeholder=""
              className="w-[100%]" 
            />
            <Input 
              id="city"
              label="Cidade"
              type="text"
              value={form.city}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,city:e.target.value})}
              placeholder="" 
              className="w-[100%]"
            />
            <Input 
                id="reference"
                label="Referencia"
                type="text"
                value={form.reference}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,reference:e.target.value})}
                placeholder="" 
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                id="country"
                label="País"
                options={categories}
                value={form.country}
                onChange={(value)=>setForm({...form,country:value})}
                placeholder="Choose a category"
              />
              <Input 
                id="code_postal"
                label="Codigo postal"
                type="text"
                value={form.code_postal}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,code_postal:e.target.value})}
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
    {/* Edita */}
    <Sidebar
      isOpen={edit}
      onClose={() => {
        setEdit(false)
        reset();
      }}
      side="right"       // ou "right"
      width="100%"       // pode ser "50%", "100%", etc.
      title={`Editar - ${form.name}`}
    >
      <form onSubmit={onUpdate} className="space-y-4">
        <div className="mb-3 p-6 w-full">
            <Input 
                id="code"
                label="NIF"
                type="text"
                value={form.code}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,code:e.target.value})}
                placeholder="" 
            />
            <div className="grid grid-cols-2 gap-4">
              <Input 
                id="name"
                label="Nome"
                type="text"
                value={form.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,name:e.target.value})}
                placeholder=""
                className="w-[100%]" 
              />
              <Input 
                id="phone"
                label="Telefone"
                type="text"
                value={form.phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,phone:e.target.value})}
                placeholder="" 
                className="w-[100%]"
              />
            </div>
            <Input 
                id="address"
                label="Endereço"
                type="text"
                value={form.address}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,address:e.target.value})}
                placeholder="" 
            />
            <Input 
              id="email"
              label="Email"
              type="email"
              value={form.email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,email:e.target.value})}
              placeholder=""
              className="w-[100%]" 
            />
            <Input 
              id="city"
              label="Cidade"
              type="text"
              value={form.city}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,city:e.target.value})}
              placeholder="" 
              className="w-[100%]"
            />
            <Input 
                id="reference"
                label="Referencia"
                type="text"
                value={form.reference}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,reference:e.target.value})}
                placeholder="" 
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                id="country"
                label="País"
                options={categories}
                value={form.country}
                onChange={(value)=>setForm({...form,country:value})}
                placeholder="Choose a category"
              />
              <Input 
                id="code_postal"
                label="Codigo postal"
                type="text"
                value={form.code_postal}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,code_postal:e.target.value})}
                placeholder="" 
                className="w-[100%]"
              />
            </div>
            <Button loading={loading} className="flex justify-end">
              <Save className="w-5 h-5"/> 
            </Button>
        </div>
        <Button loading={loading} className="flex justify-end">
          <Save className="w-5 h-5"/> 
        </Button>
      </form>
    </Sidebar>
    
    {/* Pagamento */}
    <Sidebar
      isOpen={payment}
      onClose={() => {
        setPayment(false)
      }}
      side="left"       // ou "right"
      width="100%"       // pode ser "50%", "100%", etc.
      title={`Fluxo de Pagamento`}
    >
      <h1>Contas</h1>
    </Sidebar>
   </>
 );
}