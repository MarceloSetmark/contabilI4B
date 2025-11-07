import { useState } from "react";
import { Item } from "@/types/Item";
import { ArrowLeftCircle, ArrowRightCircle, Plus } from "lucide-react";

interface Props {
  items: Item[];
  onRemove: (index: number) => void;
  onUpdate: (index: number) => void;
  onOpenSidebar: () => void;
}

export default function ItemsTable({ items, onRemove, onUpdate, onOpenSidebar }: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const paginatedItems = items.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  return (
    <div className="relative ">
      <div className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center px-5 py-3 border-b border-gray-100">
          <span className="text-sm text-gray-500">Produtos e Serviços</span>
          <button
            onClick={onOpenSidebar}
            className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4" />
            Items
          </button>
        </div>

        {items.length > 0 ? (
          <>
            <table className="w-full text-sm ">
              <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="w-10"></th>
                  <th className="text-left px-4 py-2 font-medium">Produto</th>
                  <th className="text-center px-2 font-medium">Desconto</th>
                  <th className="text-center px-2 font-medium">IVA/C</th>
                  <th className="text-center px-2 font-medium">P.Unit.</th>
                  <th className="text-right px-4 font-medium">Total</th>
                </tr>
              </thead>

              <tbody>
                {paginatedItems.map((item, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="text-center cursor-pointer">
                      <button
                        onClick={() => onRemove(i + (currentPage - 1) * itemsPerPage)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        ✕
                      </button>
                    </td>

                    <td className="px-4 py-3 cursor-pointer" onClick={() => onUpdate(i + (currentPage - 1) * itemsPerPage)}>
                      <div className="flex justify-between">
                        {item.title}
                      </div>
                      <div className="text-xs text-gray-400">{item.qty} {item.unit}</div>
                    </td>

                    <td className="text-center">{item.discount_for_itens}</td>
                    <td className="text-center">{item.tax_id}</td>
                    <td className="text-center">{item.net_total.toFixed(2)}</td>
                    <td className="text-right pr-4 font-semibold">
                      {item.gross_total.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Paginação */}
            <div className="flex justify-between items-center mt-2 text-sm text-gray-700 p-3">
              <span>
                Página {currentPage} de {totalPages}
              </span>
              <div className="space-x-1">
                <button
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className="px-2 py-1 rounded border bg-white hover:bg-gray-100 disabled:opacity-50"
                >
                  <ArrowLeftCircle/>
                </button>
                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className="px-2 py-1 rounded border bg-white hover:bg-gray-100 disabled:opacity-50"
                >
                  <ArrowRightCircle/>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="p-10 text-center text-gray-500">
            <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors" onClick={onOpenSidebar}>
              + Adiciona um Item ao documento
            </button>
          </div>
        )}
      </div>

      <button
        onClick={onOpenSidebar}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700"
      >
        <Plus className="w-7 h-7" />
      </button>
    </div>
  );
}
