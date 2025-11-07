"use client";

import { useEffect, useState } from "react";
import * as LucideIcons from "lucide-react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { toast } from "sonner";

import DataTable from "@/app/components/ui/DataTable";
import Card from "@/app/components/ui/Card";
import Button from "@/app/components/ui/Button";
import { Sidebar } from "@/app/components/ui/Sidebar";
import SearchableSelect from "@/app/components/ui/SelectSearch";
import { ButtonDropdown } from "@/app/components/ui/ButtonDropdown";

import StockController from "@/services/stockController";
import ProductController from "@/services/productController";
import IconShow from "@/app/components/ui";
import Input from "@/app/components/ui/Input";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Option {
  label: string;
  value: string | number;
}

export default function StockModule() {
  const columns = [
    { header: "Produto", accessor: "productName" },
    { header: "Tipo", accessor: "type" },
    { header: "Quantidade", accessor: "qty" },
    { header: "Descrição", accessor: "description" },
    { header: "Data", accessor: "created_at" },
  ];

  const [data, setData] = useState<any[]>([]);
  const [products, setProducts] = useState<Option[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string | number>("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [createIn, setCreateIn] = useState(false);
  const [createOut, setCreateOut] = useState(false);
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState<number>(0);

  const [form, setForm] = useState({
    product_id: "",
    qty: "",
    description: "",
    file_path: "",
  });

  const formatDate = (date: Date) => date.toISOString().slice(0, 10);

  useEffect(() => {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    setStart(formatDate(firstDay));
    setEnd(formatDate(lastDay));
    fetchProducts();
    filter();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await ProductController.getAll();
      const options = res.map((p: any) => ({ label: p.title, value: p.id }));
      setProducts(options);
    } catch (error) {
      toast.error("Erro ao carregar produtos");
    }
  };

  const filter = async () => {
    try {
      const query = `product_id=${selectedProduct}&start=${start}&end=${end}`;
      const result = await StockController.getAll(query);
      setData(result.movements || []);
      setBalance(result.balance || 0);
    } catch (error) {
      toast.error("Erro ao carregar movimentações");
    }
  };

  const onSubmit = async (type: "in" | "out") => {
    if (!form.product_id || !form.qty) {
      toast.warning("Preencha todos os campos obrigatórios!");
      return;
    }
    try {
      setLoading(true);
      await StockController.create({ ...form, type });
      toast.success(
        type === "in" ? "Entrada registrada!" : "Saída registrada!"
      );
      filter();
      reset();
    } catch (error: any) {
      toast.error(error?.message || "Erro no servidor!");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm({
      product_id: "",
      qty: "",
      description: "",
      file_path: "",
    });
    setCreateIn(false);
    setCreateOut(false);
  };

  const randomColor = () => {
    const r = Math.floor(Math.random() * 200);
    const g = Math.floor(Math.random() * 200);
    const b = Math.floor(Math.random() * 200);
    return `rgb(${r},${g},${b})`;
  };

  const labels = ["Entradas", "Saídas"];
  const values = [
    data.filter((d) => d.type === "in").length,
    data.filter((d) => d.type === "out").length,
  ];
  const backColor = labels.map(() => randomColor());
  const dataChart = {
    labels,
    datasets: [
      {
        label: "Movimentações",
        data: values,
        backgroundColor: backColor,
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
        labels: { color: "#333", font: { size: 12 } },
      },
    },
  };

  return (
    <div className="w-full mx-auto space-y-6 py-6">
      {/* Cabeçalho */}
      <Card className="p-6 shadow-sm border rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-semibold">Gestão de Estoque</h1>
          <ButtonDropdown
            label="Ações"
            items={[
              { label: IconShow("in"), onClick: () => setCreateIn(true) },
              { label: IconShow("out"), onClick: () => setCreateOut(true) },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <SearchableSelect
            label="Produto"
            options={products as any}
            value={selectedProduct as any}
            onChange={(value) => setSelectedProduct(value)}
            placeholder="Selecione um produto"
          />
          <Input
            label="Início"
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
          <Input
            label="Fim"
            type="date"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
          <div className="mt-6">
            <Button onClick={filter} className="w-full sm:w-auto">
              <LucideIcons.Search className="w-5" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Gráfico + Balanço */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">Balanço Atual</h2>
          <p className="text-gray-700 text-2xl font-medium">
            {balance.toLocaleString("pt-AO")} unidades
          </p>
        </Card>

        <Card className="p-4 flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold mb-2">Movimentações</h2>
          <div className="w-56 h-56">
            <Pie data={dataChart} options={options} />
          </div>
        </Card>
      </div>

      {/* Tabela */}
      <Card className="p-4">
        <h2 className="text-lg font-semibold mb-4">Registros de Estoque</h2>
        <DataTable columns={columns} data={data} pageSize={10} />
      </Card>

      {/* Sidebar Entrada */}
      <Sidebar
        isOpen={createIn}
        onClose={reset}
        side="right"
        width="100%"
        title="Registrar Entrada"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit("in");
          }}
          className="space-y-4"
        >
          <SearchableSelect
            label="Produto"
            options={products as any}
            value={form.product_id}
            onChange={(value) => setForm({ ...form, product_id: value })}
          />
          <Input
            label="Quantidade"
            type="number"
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: e.target.value })}
          />
          <Input
            label="Descrição"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Input
            label="Documento (opcional)"
            type="text"
            value={form.file_path}
            onChange={(e) => setForm({ ...form, file_path: e.target.value })}
          />
          <Button loading={loading} type="submit">
            <LucideIcons.Save className="w-5 h-5 mr-2" /> Salvar
          </Button>
        </form>
      </Sidebar>

      {/* Sidebar Saída */}
      <Sidebar
        isOpen={createOut}
        onClose={reset}
        side="right"
        width="100%"
        title="Registrar Saída"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit("out");
          }}
          className="space-y-4"
        >
          <SearchableSelect
            label="Produto"
            options={products as any}
            value={form.product_id}
            onChange={(value) => setForm({ ...form, product_id: value })}
          />
          <Input
            label="Quantidade"
            type="number"
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: e.target.value })}
          />
          <Input
            label="Descrição"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Input
            label="Documento (opcional)"
            type="text"
            value={form.file_path}
            onChange={(e) => setForm({ ...form, file_path: e.target.value })}
          />
          <Button loading={loading} type="submit">
            <LucideIcons.Save className="w-5 h-5 mr-2" /> Salvar
          </Button>
        </form>
      </Sidebar>
    </div>
  );
}