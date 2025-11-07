"use client";

import IconShow from "@/app/components/ui";
import Button from "@/app/components/ui/Button";
import { ButtonDropdown } from "@/app/components/ui/ButtonDropdown";
import Card from "@/app/components/ui/Card";
import DataTable from "@/app/components/ui/DataTable";
import IconSelector from "@/app/components/ui/IconSelector";
import Input from "@/app/components/ui/Input";
import Select from "@/app/components/ui/Select";
import { Sidebar } from "@/app/components/ui/Sidebar";
import ActionController from "@/services/actionController";
import { CreateActionDTO } from "@/types/action/create.dto";
import { ArrowDownCircle, ArrowUpCircle, PlusCircle, Save, Settings } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";



export default function action() {
  const columns = [
    { header: "#", accessor: "id" },
    { header: "Nome", accessor: "title" },
    { header: "Movimento", accessor: "move" },
    { header: "Acões", accessor: "option" }
    
  ];

  
  const [data, setData] = useState<any>([]);
  const [create, setCreate] = useState(false);
  const [edit, setEdit] = useState(false);
  const [id, setID] = useState(0);
  const [loading,setLoading] = useState(false); 
  const [form, setForm] = useState({
    title:"",
    icon:"ArrowUpCircle",
    move:"in"
  })

  const reset = ()=>{
    setForm({
      title:"",
      icon:"ArrowUpCircle",
      move:"in"
    })
  }
  const option = [
    {
      label:"Entrada",
      value:"in"
    },
    {
      label:"Saída",
      value:"out"
    }
  ];
  
  const onSubmit = async (e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const res = await ActionController.create(form as CreateActionDTO);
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
      const res = await ActionController.update(id,form)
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
      const res = await ActionController.delete(ID)
      fetchData();
    } catch (error) {
      console.log("erro",error);
    }
  }

  const showUpdate = async (ID:number) => {
    const action = await ActionController.getOne(ID);
    setID(ID);
    setForm({...form,title:action.title });
    setEdit(true);

  }
  const moveIcon = (move:string) => {
    if(move == "in") return <> <div className="flex items-center text-green-600 "><ArrowUpCircle className="w-6 m-1"/> <span>Entrada</span> </div> </>
    else return <> <div className="flex items-center text-red-600"><ArrowDownCircle className="w-6 m-1"/> <span>Saida</span></div> </> 
  }
  const fetchData = async () => {
    try {
      const action = await ActionController.getAll();
      console.log("action",action);
      const renderData = action.map((data) => ({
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
        move:moveIcon(data.move)
      }));
      setData(renderData);
      
    } catch (error) {
      console.error("Erro ao buscar perfil:", error);
    } 
  };
  useEffect(() => {
    fetchData();
  }, []);
 return (
   <>
    <Card className="mb-4 h-32 flex items-center justify-between p-4">
      <h1 className="text-3xl font-bold mb-4">Movimento</h1>
      <ButtonDropdown
        label="Recurso"
        items={[
          { label: IconShow("plus"), onClick: () =>setCreate(true)}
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
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="mb-3">
          <Input 
            id="title"
            label="Nome"
            type="text"
            value={form.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,title:e.target.value})}
            placeholder="HP,Nike,..." 
          />
          <IconSelector value={form.icon} onChange={(value)=>setForm({...form,icon:value})}/>
          <Select
            options={option}
            label="Movimento"
            value={form.move}
            onChange={(value)=>setForm({...form,move:value})}
            id="move"
            placeholder="Movimento"
          />
        </div>
        <Button loading={loading} className="flex justify-end">
          <Save className="w-5 h-5"/> 
        </Button>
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
      title={`Editar - ${form.title}`}
    >
      <form onSubmit={onUpdate} className="space-y-4">
        <div className="mb-3">
          <Input 
            id="title"
            label="Nome"
            type="text"
            value={form.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,title:e.target.value})}
            placeholder="HP,Nike,..." 
          />
          <IconSelector value={form.icon} onChange={(value)=>setForm({...form,icon:value})}/>
          <Button loading={loading} className="flex justify-end">
            <Save className="w-5 h-5"/> 
          </Button>
        </div>
      </form>
    </Sidebar>

   </>
 );
}