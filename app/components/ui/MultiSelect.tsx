"use client";
import { useState, useMemo } from "react";
import { ChevronDown, X, Search } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

interface SearchableMultiSelectProps {
  options: Option[];
  placeholder?: string;
  value?: string[];
  onChange?: (values: string[]) => void;
}

export default function SearchableMultiSelect({
  options,
  placeholder = "Select options...",
  value = [],
  onChange,
}: SearchableMultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const toggleValue = (val: string) => {
    const newValues = value.includes(val)
      ? value.filter((v) => v !== val)
      : [...value, val];
    onChange?.(newValues);
  };

  const removeValue = (val: string) => {
    onChange?.(value.filter((v) => v !== val));
  };

  const filteredOptions = useMemo(() => {
    return options.filter((opt) =>
      opt.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [options, search]);

  const selectedOptions = options.filter((opt) => value.includes(opt.value));

  return (
    <div className="relative w-full max-w-xs">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-sm text-gray-700 shadow-sm hover:border-gray-400 focus:outline-none"
      >
        <div className="flex flex-wrap gap-1">
          {selectedOptions.length > 0 ? (
            selectedOptions.map((opt) => (
              <span
                key={opt.value}
                className="flex items-center gap-1 rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700"
              >
                {opt.label}
                <X
                  size={14}
                  className="cursor-pointer text-gray-500 hover:text-red-500"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeValue(opt.value);
                  }}
                />
              </span>
            ))
          ) : (
            <span className="text-gray-400">{placeholder}</span>
          )}
        </div>
        <ChevronDown size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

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
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const selected = value.includes(opt.value);
                return (
                  <li
                    key={opt.value}
                    onClick={() => toggleValue(opt.value)}
                    className={`cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 ${
                      selected ? "bg-gray-50 font-semibold" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      readOnly
                      className="mr-2 accent-blue-500"
                    />
                    {opt.label}
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-2 text-sm text-gray-400">No results found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}


/* "use client";
import { useState } from "react";
import SearchableMultiSelect from "@/components/ui/SearchableMultiSelect";

export default function HomePage() {
  const [selected, setSelected] = useState<string[]>([]);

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
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Searchable Multi Select</h1>

      <div className="w-72">
        <SearchableMultiSelect
          options={options}
          value={selected}
          onChange={setSelected}
          placeholder="Choose categories"
        />
      </div>

      {selected.length > 0 && (
        <div className="mt-4 text-gray-600">
          Selected: <strong>{selected.join(", ")}</strong>
        </div>
      )}
    </main>
  );
} */