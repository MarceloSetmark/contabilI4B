"use client";

import IconShow from "@/app/components/ui";
import Button from "@/app/components/ui/Button";
import { ButtonDropdown } from "@/app/components/ui/ButtonDropdown";
import Card from "@/app/components/ui/Card";
import DataTable from "@/app/components/ui/DataTable";
import Input from "@/app/components/ui/Input";
import { Sidebar } from "@/app/components/ui/Sidebar";
import CategoryController from "@/services/categoryController";
import { Save } from "lucide-react";
import { useEffect, useState } from "react";



export default function category() {
  const columns = [
    { header: "#", accessor: "id" },
    { header: "Nome", accessor: "title" },
    { header: "Acões", accessor: "option" }
    
  ];

  
  const [data, setData] = useState<any>([]);
  const [create, setCreate] = useState(false);
  const [edit, setEdit] = useState(false);
  const [id, setID] = useState(0);
  const [form, setForm] = useState({
    title:"",
    active:true
  })

  const reset = ()=>{
    setForm({
      title:"",
      active:true
    })
  }
  const [loading,setLoading] = useState(false); 
  const onSubmit = async (e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const res = await CategoryController.create(form);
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
      const res = await CategoryController.update(id,form)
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
      const res = await CategoryController.delete(ID)
      fetchData();
    } catch (error) {
      console.log("erro",error);
    }
  }

  const showUpdate = async (ID:number) => {
    const category = await CategoryController.getOne(ID);
    setID(ID);
    setForm({...form,title:category.title });
    setEdit(true);

  }
  const fetchData = async () => {
    try {
      const category = await CategoryController.getAll();
      console.log("category",category);
      const renderData = category.map((data) => ({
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
 return (
   <>
    <Card className="mb-4 h-32 flex items-center justify-between p-4">
      <h1 className="text-3xl font-bold mb-4">Categoria</h1>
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
            placeholder="Sapato,Bebida,..." 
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
            placeholder="Sapato,Bebida,..." 
          />
        </div>
        <Button loading={loading} className="flex justify-end">
          <Save className="w-5 h-5"/> 
        </Button>
      </form>
    </Sidebar>

    {/* Registrar */}
    <Sidebar
      isOpen={create}
      onClose={() => setCreate(false)}
      side="right"       // ou "right"
      width="100%"       // pode ser "50%", "100%", etc.
      title="Formulário"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="mb-3">
          <Input 
            id="title"
            label="Nome"
            type="text"
            value={form.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,title:e.target.value})}
            placeholder="Sapato,Bebida..." 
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