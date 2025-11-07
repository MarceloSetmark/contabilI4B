// app/components/ui/DataTable.tsx
interface Column<T> {
  header: string;
  accessor: keyof T;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
}

export default function Table<T>({ columns, data }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto border rounded-lg border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.header}
                className="px-4 py-2 text-left text-sm font-medium text-gray-700"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              {columns.map((col) => (
                <td key={col.header} className="px-4 py-2 text-sm text-gray-800">
                  {row[col.accessor] as React.ReactNode}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
/* 
✅ Uso do DataTable
import DataTable from "@/components/ui/DataTable";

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
    { header: "Email", accessor: "email" },
    { header: "Status", accessor: "status" },
  ];

  const data: User[] = [
    { id: 1, name: "Alice", email: "alice@mail.com", status: "Ativo" },
    { id: 2, name: "Bob", email: "bob@mail.com", status: "Inativo" },
    { id: 3, name: "Carol", email: "carol@mail.com", status: "Ativo" },
  ];

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Usuários</h1>
      <DataTable columns={columns} data={data} />
    </div>
  );
}

*/