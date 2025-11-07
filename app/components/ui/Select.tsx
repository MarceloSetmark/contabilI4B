"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

interface SelectProps {
  id?:string;
  label?:string;
  options: Option[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function Select({ options, placeholder = "Select...", value, onChange, label, id }: SelectProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (val: string) => {
    onChange?.(val);
    setOpen(false);
  };

  const selectedLabel = options.find((opt) => opt.value === value)?.label || placeholder;

  return (
    <div className="relative w-full m-3">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
        flex 
        w-full 
        items-center 
        justify-between 
        px-3 py-2 border  border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 "
      >
        <span id={id}>{selectedLabel}</span>
        <ChevronDown size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul className="absolute z-10 mt-1 w-full rounded-lg border-gray-300 bg-white shadow-md">
            <li
              key={""}
              onClick={() => handleSelect("")}
              className={`cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 ${
                "" === value ? "bg-gray-50 font-semibold" : ""
              }`}
            >
              Seleciona um(a) {label}
            </li>
          {options.map((opt) => (
            <li
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={`cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 ${
                opt.value === value ? "bg-gray-50 font-semibold" : ""
              }`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* "use client";
import { useState } from "react";
import Select from "@/components/ui/Select";

export default function HomePage() {
  const [category, setCategory] = useState("");

  const categories = [
    { label: "Technology", value: "tech" },
    { label: "Fashion", value: "fashion" },
    { label: "Real Estate", value: "real_estate" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Select Example</h1>

      <div className="w-64">
        <Select
          options={categories}
          value={category}
          onChange={setCategory}
          placeholder="Choose a category"
        />
      </div>

      {category && (
        <p className="mt-4 text-gray-600">
          Selected: <strong>{category}</strong>
        </p>
      )}
    </main>
  );
} */