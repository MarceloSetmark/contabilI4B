// app/components/ui/Input.tsx
import { cn } from "@/lib/utils";

/* Tipagem para InputField */
interface InputFieldProps {
  id: string;
  label: string;
  type?: "text" | "email" | "number" |"date";
  value: string;
  placeholder?: string;
  className?:string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Input({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  className,
}
  : InputFieldProps) {
  return (
    <div className="m-3">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-3 py-2 border  border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      />
    </div>
  );
}
