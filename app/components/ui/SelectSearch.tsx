//components/ui/SearchableSelect.tsx

"use client";
import { useState, useMemo } from "react";
import { ChevronDown, Search } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

interface SearchableSelectProps {
  id?:string;
  label?:string;
  options: Option[];
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

export default function SearchableSelect({
  options,
  value,
  placeholder = "Select option...",
  label,
  id,
  onChange,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const selectedOption = options.find((opt) => opt.value === value);
  const filteredOptions = useMemo(
    () => options.filter((opt) => opt.label.toLowerCase().includes(search.toLowerCase())),
    [options, search]
  );

  const handleSelect = (val: string) => {
    onChange?.(val);
    setOpen(false);
    setSearch("");
  };

  return (
    <div className="relative w-full m-3">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {/* Botão principal */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-sm text-gray-700 shadow-sm hover:border-gray-400 focus:outline-none"
      >
        <span id={id}>{selectedOption ? selectedOption.label : <span className="text-gray-400">{placeholder}</span>}</span>
        <ChevronDown size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 z-10 mt-1 rounded-lg border bg-white shadow-md">
          {/* Campo de busca */}
          <div className="flex items-center gap-2 border-b px-3 py-2">
            <Search size={16} className="text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full text-sm outline-none"
            />
          </div>

          {/* Lista de opções */}
          <ul className="max-h-48 overflow-y-auto">
            <li
              key={""}
              onClick={() => handleSelect("")}
              className={`cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 ${
                "" === value ? "bg-gray-50 font-semibold" : ""
              }`}
            >
              Seleciona um(a) {label}
            </li>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <li
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  className={`cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 ${
                    opt.value === value ? "bg-gray-50 font-semibold" : ""
                  }`}
                >
                  {opt.label}
                </li>
              ))
            ) : (
              <li className="px-3 py-2 text-sm text-gray-400">No results found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ⚙️ 2. Aplicar o componente no Next.js

📄 app/page.tsx

"use client";
import { useState } from "react";
import SearchableSelect from "@/components/ui/SearchableSelect";

export default function HomePage() {
  const [selected, setSelected] = useState("");

  const options = [
    { label: "Technology", value: "tech" },
    { label: "Fashion", value: "fashion" },
    { label: "Real Estate", value: "real_estate" },
    { label: "Education", value: "education" },
    { label: "Health", value: "health" },
    { label: "Sports", value: "sports" },
    { label: "Travel", value: "travel" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Searchable Select</h1>

      <div className="w-72">
        <SearchableSelect
          options={options}
          value={selected}
          onChange={setSelected}
          placeholder="Choose a category"
        />
      </div>

      {selected && (
        <p className="mt-4 text-gray-600">
          Selected: <strong>{selected}</strong>
        </p>
      )}
    </main>
  );
} */