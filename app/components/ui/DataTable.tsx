"use client";
import { useState, useMemo, Fragment } from "react";
import { AlertTriangle, ArrowLeftCircle, ArrowRightCircle, Box, ChevronDown, ChevronUp, OctagonAlert } from "lucide-react";

interface Column<T> {
  header: string;
  accessor: keyof T;
  optionalOnMobile?: boolean; // coluna opcional em mobile
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  pageSize?: number;
}

export default function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  pageSize = 5,
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [expandedRows, setExpandedRows] = useState<number[]>([]);
  const [showOptional] = useState(false);

  const toggleRow = (rowId: number) => {
    setExpandedRows((prev) =>
      prev.includes(rowId) ? prev.filter((i) => i !== rowId) : [...prev, rowId]
    );
  };

  // Filtra os dados
  const filteredData = useMemo(() => {
    if (!search) return data;
    return data.filter((row) =>
      columns.some((col) =>
        String(row[col.accessor]).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [data, search, columns]);

  // Paginação
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const currentData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  return (
    <div className="w-full h-screen">
      {/* Tabela */}
      {currentData.length !== 0 && (
        <>
          <div className="flex justify-start mb-2">
            {/* Filtro */}
            <input
              type="text"
              placeholder="Buscar..."
              value={search}
              onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
              }}
              className="px-3 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 sm:hidden"></th> {/* coluna do botão expandir só mobile */}
                  {columns.map((col) => {
                    const isOptionalMobile = col.optionalOnMobile;
                    return (
                      <th
                        key={col.header}
                        className={`px-4 py-2 text-left text-sm font-medium text-gray-700
                          ${isOptionalMobile ? (showOptional ? "table-cell" : "hidden") : ""}
                          ${!isOptionalMobile ? "" : "sm:table-cell"}
                        `}
                      >
                        {col.header}
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {currentData.map((row, idx) => {
                  const rowId = (currentPage - 1) * pageSize + idx; // ID global
                  const isExpanded = expandedRows.includes(rowId);

                  return (
                    <Fragment key={rowId}>
                      <tr className="hover:bg-gray-50">
                        {/* Botão expandir apenas mobile */}
                        <td className="px-2 py-2 sm:hidden">
                          <button
                            onClick={() => toggleRow(rowId)}
                            className="p-1 rounded hover:bg-gray-100"
                          >
                            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </button>
                        </td>

                        {/* Colunas normais */}
                        {columns.map((col) => {
                          const isOptionalMobile = col.optionalOnMobile;
                          return (
                            <td
                              key={col.header}
                              className={`px-4 py-2 text-sm text-gray-800
                                ${isOptionalMobile ? (showOptional ? "table-cell" : "hidden") : ""}
                                ${!isOptionalMobile ? "" : "sm:table-cell"}
                              `}
                            >
                              {row[col.accessor] as React.ReactNode}
                            </td>
                          );
                        })}
                      </tr>

                      {/* Linha expandida apenas mobile */}
                      {isExpanded && (
                        <tr className="bg-gray-50 sm:hidden">
                          <td colSpan={columns.length + 1} className="px-4 py-2 text-sm text-gray-700">
                            <div className="grid grid-cols-1 gap-2">
                              {columns.map((col) => (
                                <div key={col.header}>
                                  <span className="font-semibold">{col.header}: </span>
                                  <span> {row[col.accessor] as React.ReactNode}</span>
                                </div>
                              ))}
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}

                
              </tbody>
            </table>
          </div>
        </>
      )}
      {/* Nenhum registro encontrado */}
      {currentData.length === 0 && (
        <div className="px-4 py-4 w-full flex justify-center text-gray-500">
          <div className="flex flex-col items-center p-2">
            <p className="mb-4" >Nenhum registro encontrado.</p>
            <AlertTriangle className="w-18 h-18 " />
          </div>
        </div>
      )}
      {/* Paginação */}
      {currentData.length !== 0 && (
        <>
          <div className="flex justify-between items-center mt-2 text-sm text-gray-700">
            <span>
              Página {currentPage} de {totalPages}
            </span>
            <div className="space-x-1">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-2 py-1 rounded border bg-white hover:bg-gray-100 disabled:opacity-50"
              >
                <ArrowLeftCircle/>
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages || totalPages === 0}
                className="px-2 py-1 rounded border bg-white hover:bg-gray-100 disabled:opacity-50"
              >
                <ArrowRightCircle/>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}




/* 
✅ Uso do DataTable
"use client";
import DataTable from "./components/ui/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
  status: string;
}

export default function UsersPage() {
  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Nome", accessor: "name" },
    { header: "Email", accessor: "email", optionalOnMobile: true },
    { header: "Status", accessor: "status", optionalOnMobile: true },
  ];

  const data: User[] = [
    { id: 1, name: "Alice", email: "alice@mail.com", status: "Ativo" },
    { id: 2, name: "Bob", email: "bob@mail.com", status: "Inativo" },
    { id: 3, name: "Carol", email: "carol@mail.com", status: "Ativo" },
    { id: 4, name: "David", email: "david@mail.com", status: "Ativo" },
    { id: 5, name: "Eve", email: "eve@mail.com", status: "Inativo" },
    { id: 6, name: "Frank", email: "frank@mail.com", status: "Ativo" },
  ];

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Usuários</h1>
      <DataTable columns={columns} data={data} pageSize={3} />
    </div>
  );
}

*/

/* 🧠 Exemplo de uso:

<ButtonDropdown
  label="Actions"
  options={[
    { label: "Edit", onClick: () => alert("Edit clicked") },
    { label: "Delete", onClick: () => alert("Delete clicked") },
    { label: "View Details", onClick: () => alert("View clicked") },
  ]}
/>


import { useEffect, useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { DropdownButton } from "@/components/ui/dropdown-button";

interface User {
  id: number;
  name: string;
  email: string;
  status: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Nome", accessor: "name" },
    { header: "Email", accessor: "email", optionalOnMobile: true },
    { header: "Status", accessor: "status", optionalOnMobile: true },
    { header: "Ações", accessor: "actions" },
  ];

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();

        const mapped: User[] = data.slice(0, 6).map((u: any) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          status: u.id % 2 === 0 ? "Ativo" : "Inativo",
        }));

        setUsers(mapped);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const renderData = users.map((user) => ({
    ...user,
    actions: (
      <DropdownButton
        label="Ações"
        items={[
          { label: "Ver detalhes", onClick: () => alert(`Detalhes de ${user.name}`) },
          { label: "Editar", onClick: () => alert(`Editar ${user.name}`) },
          { label: "Excluir", onClick: () => alert(`Excluir ${user.name}`) },
        ]}
      />
    ),
  }));

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Usuários</h1>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <DataTable columns={columns} data={renderData} pageSize={4} />
      )}
    </div>
  );
} */