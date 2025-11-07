"use client";

import { useEffect, useState } from "react";
import * as LucideIcons from "lucide-react";
import DataTable from "@/app/components/ui/DataTable";
import { ButtonDropdown } from "@/app/components/ui/ButtonDropdown";
import BankController from "@/services/bankController";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import Card from "@/app/components/ui/Card";
import Select from "@/app/components/ui/Select";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";
import ActionController from "@/services/actionController";
import SearchableSelect from "@/app/components/ui/SelectSearch";
import { Sidebar } from "@/app/components/ui/Sidebar";
import { CreateBankDTO } from "@/types/bank/create.dto";
import IconSelector from "@/app/components/ui/IconSelector";
import { CreateActionDTO } from "@/types/action/create.dto";
import { toast } from "sonner";
import IconShow from "@/app/components/ui";

ChartJS.register(ArcElement, Tooltip, Legend);
interface Option {
  label: string;
  value: string;
}
export default function BankFlow() {
  const columns = [
    { header: "Ícone", accessor: "icon" },
    { header: "Data", accessor: "date" , optionalOnMobile: true},
    { header: "Descrição", accessor: "description" , optionalOnMobile: true},
    { header: "Nome", accessor: "actionTitle" },
    { header: "Valor", accessor: "amount" },
  ];

  const [data, setData] = useState<any>([]);
  const [count, setCount] = useState({
    saldoAnterior: 0,
    saldoAtual: 0,
    saldoFinal: 0,
    entrada: 0,
    saida: 0,
  });
  const hoje = new Date();
  const firstDay = new Date(hoje.getFullYear(), hoje.getMonth(),1)
  const lastDay = new Date(hoje.getFullYear(), hoje.getMonth()+1,0)
  const formatarData = (data:Date) =>{
    const ano = data.getFullYear();
    const mes = String(data.getMonth()+1).padStart(2,"0");
    const dia = String(data.getDate()).padStart(2,"0");
    return `${ano}-${mes}-${dia}`
  }
  const [move, setMove] = useState("");
  const [start, setStart] = useState(formatarData(firstDay));
  const [end, setEnd] = useState(formatarData(lastDay));
  const [createIn, setCreateIn] = useState(false);
  const [create, setCreate] = useState(false);
  const [createOut, setCreateOut] = useState(false);
  const [option,setOption] = useState<Option[]>([]);
  const [action,setAction] = useState<any[]>([]);
  const [group,setGroup] = useState<any[]>([]);
  const [loading,setLoading] = useState(false); 
  
  const [form, setForm] = useState({
    action:"",
    date:formatarData(firstDay),
    description:"",
    amount:""
  });
  const [formAction, setFormAction] = useState({
    title:"",
    icon:"ArrowUpCircle",
    move:"in"
  })
  
  const reset = ()=>{
    setForm({
      action:"",
      date:formatarData(firstDay),
      description:"",
      amount:""
    })
    setFormAction({
      title:"",
      icon:"ArrowUpCircle",
      move:"in"
    })
  }
  
  const optionMove = [
    {
      label:"Entrada",
      value:"in"
    },
    {
      label:"Saída",
      value:"out"
    }
  ];

  const optionMoveFilter = [
    { label: "Todos", value: "" },
    { label: "Entrada", value: "in" },
    { label: "Saída", value: "out" },
  ];

  const fetchData = async (query?: string) => {
    try {
      const bank: any = await BankController.getAll(query);
      const renderData = bank.dados.map((data: any) => ({
        ...data,
        icon: Icone(data.action.icon, data.action.title),
        actionTitle: data.action.title,
        amount:data.amount.toLocaleString("pt-AO")
      }));

      setCount(bank.contador);
      setGroup(bank.grafico.agrupamentoPorAcao)
      setData(renderData);
    } catch (error) {
      toast.error("Erro no Servidor !")
      console.error("Erro ao buscar perfil:", error);
    }
  };

  const filter = () => {
    const query = `move=${move}&start=${start}&end=${end}`;
    fetchData(query);
  };

  const Icone = (value: string, text: string) => {
    if (value) {
      const Icone = (LucideIcons as any)[value];
      return (
        <div className="flex items-center text-blue-600">
          <Icone className="w-5 h-5 mr-1" /> <span>{text}</span>
        </div>
      );
    }
  };

  const onSubmit = async (e: React.FormEvent) =>{
    e.preventDefault();
    if(form.amount=="" || form.description=="" || form.date=="" || form.action==""){
      toast.warning("Por favor termina de preencher todos os campos !")
      return;
    } 
    setLoading(true)
    try {
      const actionData = await action.find(data => data.id === form.action);
      console.log("actionData",actionData);
      console.log("formData",{...form as CreateBankDTO | any,action:actionData});
      
      const res = await BankController.create({...form as CreateBankDTO | any,action:actionData});
      filter();
      reset();
      toast.success("Registo Feito !")
    } catch (error) {
      toast.error("Erro no Servidor !")
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }
  const onSubmitAction = async (e: React.FormEvent) =>{
    e.preventDefault();
    setLoading(true)
    try {
      const res = await ActionController.create(formAction as CreateActionDTO);
      reset();
      console.log("move",res);
      
      if(res.move =="in") openCreateIn();
      if(res.move =="out") openCreateOut();
      setForm({
        action:res.id,
        date:formatarData(firstDay),
        description:"",
        amount:""
      })
      toast.success("Registo Feito !")
      setCreate(false)

    } catch (error) {
      toast.error("Erro no Servidor !")
      console.log("erro",error);
    }
    finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    filter();
  }, []);

  const randomColor = () =>{
    const r = Math.floor(Math.random() * 200)
    const g = Math.floor(Math.random() * 200)
    const b = Math.floor(Math.random() * 200)
    return `rgb(${r},${g},${b})`;
  }
  // Configuração do gráfico
  const labels = Object.keys(group)
  const values = Object.values(group)
  const backColor = labels.map(()=>randomColor());
  const dataChart = {
    labels: labels,
    datasets: [
      {
        label: "Fluxo de caixa",
        data: values,
        backgroundColor:backColor,
        borderColor: ["#ffffff"],
        borderWidth: 2,
      },
    ],
  };

  const options: ChartOptions<"pie"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#333",
          font: { size: 12 },
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw as number;
            return ` ${context.label}: ${value.toLocaleString("pt-AO")} AOA`;
          },
        },
      },
    },
  };

  const openCreateIn = async () =>{
    const actionOption = await ActionController.getAll('move=in');
    setAction(actionOption);
    let opt:any=[];
    
    opt = await actionOption.map((data) => (
      {
        label:data.title,
        value:data.id
      }
    ));
    
    setOption(opt);
    setCreateIn(true)
  }
  const openCreateOut = async () =>{
    const actionOption = await ActionController.getAll('move=out');
    setAction(actionOption);
    let opt:any=[];
    
    opt = await actionOption.map((data) => (
      {
        label:data.title,
        value:data.id
      }
    ));
    
    setOption(opt);
    setCreateOut(true)
  }

  return (
    <div className="w-full mx-auto space-y-6 py-6">
      
      {/* Cabeçalho */}
      <Card className="p-6 shadow-sm border rounded-xl">
        <div className="mb-4 h-32 flex items-center justify-between p-4">
          <h1 className="text-3xl font-semibold mb-6">Banco</h1>
          <ButtonDropdown
            label="Recurso"
            items={[
              { label: IconShow("plus"), onClick: () =>setCreate(true)},
              { label: IconShow("in"), onClick: () =>openCreateIn()},
              { label: IconShow("out"), onClick: () =>openCreateOut()},
            ]}
          />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
          <div>
            <Select
              label="Tipo"
              options={optionMoveFilter}
              value={move}
              onChange={(value) => setMove(value)}
              id="move"
              placeholder="Selecione"
            />
          </div>
          <div>
            <Input
              label="Início"
              id="data_start"
              type="date"
              value={start}
              onChange={(e: any) => setStart(e.target.value)}
            />
          </div>
          <div>
            <Input
              label="Fim"
              id="data_end"
              type="date"
              value={end}
              onChange={(e: any) => setEnd(e.target.value)}
            />
          </div>
          <div className="items-center mt-5 text-center">
            <Button onClick={filter} className="w-full sm:w-auto">
              <LucideIcons.Search className="w-5"/>
            </Button>
          </div>
        </div>
      </Card>

      {/* Contador + Gráfico */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">Contador</h2>
          <div className="space-y-2 text-gray-700">
            <p>Saldo anterior: {count.saldoAnterior.toLocaleString("pt-AO")} AOA</p>
            <p>Saldo atual: {count.saldoAtual.toLocaleString("pt-AO")} AOA</p>
            <p>Saldo final: {count.saldoFinal.toLocaleString("pt-AO")} AOA</p>
            <p className="text-green-600 font-medium">
              Entrada: {count.entrada.toLocaleString("pt-AO")} AOA
            </p>
            <p className="text-red-600 font-medium">
              Saída: {count.saida.toLocaleString("pt-AO")} AOA
            </p>
          </div>
        </Card>

        <Card className="p-4 flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold mb-2">Gráfico de Fluxo</h2>
          <div className="w-56 h-56">
            <Pie data={dataChart} options={options} />
          </div>
        </Card>
      </div>

      {/* Tabela de dados */}
      <Card className="p-4">
        <h2 className="text-lg font-semibold mb-4">Lista de Movimentos</h2>
        <DataTable columns={columns} data={data} pageSize={10} />
      </Card>

    {/* CreateIn */}
    <Sidebar
      isOpen={createIn}
      onClose={() => {
        setCreateIn(false);
        reset(); 
      }}
      side="right"       // ou "right"
      width="100%"       // pode ser "50%", "100%", etc.
      title={IconShow("in")}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="mb-3">
          <div className="grid grid-cols-2 gap-4">
            <Input 
              id="date"
              label="Data"
              type="date"
              value={form.date}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,date:e.target.value})}
            />
            <Input 
              id="description"
              label="Descrição"
              type="text"
              value={form.description}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,description:e.target.value})}
            />
          </div>
          <div className="flex items-center">
            <SearchableSelect
              options={option}
              value={form.action}
              onChange={(value)=>setForm({...form,action:value})}
              placeholder="Seleciona um Actividade"
            />
           {/*  <a href="#" className="">
              <Button
                className="ml-2"
              > 
                <LucideIcons.Plus/> 
              </Button>
            </a> */}
          </div>
          <Input 
            id="amount"
            label="Montante"
            type="number"
            value={form.amount}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,amount:e.target.value})}
          />
          <Button loading={loading} className="flex justify-end">
            <LucideIcons.Save className="w-5 h-5"/> 
          </Button>
        </div>
      </form>
    </Sidebar>
    {/* CreateOut */}
    <Sidebar
      isOpen={createOut}
      onClose={() => {
        setCreateOut(false);
        reset(); 
      }}
      side="right"       // ou "right"
      width="100%"       // pode ser "50%", "100%", etc.
      title={IconShow("out")}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="mb-3">
          <div className="grid grid-cols-2 gap-4">
            <Input 
              id="date"
              label="Data"
              type="date"
              value={form.date}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,date:e.target.value})}
            />
            <Input 
              id="description"
              label="Descrição"
              type="text"
              value={form.description}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,description:e.target.value})}
            />
          </div>
          <div className="flex items-center">
            <SearchableSelect
              options={option}
              value={form.action}
              onChange={(value)=>setForm({...form,action:value})}
              placeholder="Seleciona um Actividade"
            />
           {/*  <a href="#" className="">
              <Button
                className="ml-2"
              > 
                <LucideIcons.Plus/> 
              </Button>
            </a> */}
          </div>
          <Input 
            id="amount"
            label="Montante"
            type="number"
            value={form.amount}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,amount:e.target.value})}
          />
          <Button loading={loading} className="flex justify-end">
            <LucideIcons.Save className="w-5 h-5"/> 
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
      title={IconShow("plus")}
    >
      <form onSubmit={onSubmitAction} className="space-y-4">
        <div className="mb-3">
          <Input 
            id="title"
            label="Nome"
            type="text"
            value={formAction.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormAction({...formAction,title:e.target.value})}
            placeholder="HP,Nike,..." 
          />
          <IconSelector value={formAction.icon} onChange={(value)=>setFormAction({...formAction,icon:value})}/>
          <Select
            options={optionMove}
            label="Movimento"
            value={formAction.move}
            onChange={(value)=>setFormAction({...formAction,move:value})}
            id="move"
            placeholder="Movimento"
          />
        </div>
        <Button loading={loading} className="flex justify-end">
          <LucideIcons.Save className="w-5 h-5"/> 
        </Button>
      </form>
    </Sidebar>
    </div>
  );
}
