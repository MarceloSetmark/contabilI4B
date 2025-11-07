import Button from "@/app/components/ui/Button";
import { Sidebar } from "@/app/components/ui/Sidebar";
import { FolderOpen, PlusCircle, Search } from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  title: string;
  gross_price: number;
  category_id: number;
  category: string;
  tax_id:number;
  tax_exemption:number;
  
}

interface Category {
  id: number;
  name: string;
}

export function ProductSidebar({
  open,
  onClose,
  products,
  categories,
  onSelectProduct
}: {
  open: boolean;
  onClose: () => void;
  products: Product[];
  categories: Category[];
  onSelectProduct: (product: Product) => void; // 👈 Nova prop
}) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<number | null>(null);

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (!categoryFilter || p.category_id === categoryFilter)
  );

  return (
    <Sidebar isOpen={open} onClose={onClose} width="50%" title="Produtos">
      <div className="flex gap-2 mb-3">
        <div className="flex items-center border rounded-md px-2 w-full">
          <Search className="w-4 h-4 text-gray-400 mr-1" />
          <input
            type="text"
            placeholder="Pesquisar"
            className="w-full py-2 text-sm outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Button onClick={() => setCategoryFilter(null)}>
          <FolderOpen className="w-4 h-4" />
        </Button>

        <Button>
          <PlusCircle className="w-4 h-4" />
        </Button>
      </div>

      <div className="divide-y border rounded-md">
        {filtered.map((p) => (
          <div
            key={p.id}
            onClick={() => onSelectProduct(p)} // 👈 Aqui adiciona o item
            className="p-3 cursor-pointer hover:bg-gray-50"
          >
            <p className="text-sm font-medium">{p.title}</p>
            <p className="text-xs text-gray-500">{p.category}</p>
            <p className="text-sm font-semibold mt-1">
              {p.gross_price.toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </Sidebar>
  );
}

