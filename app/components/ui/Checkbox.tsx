// app/components/ui/Checkbox.tsx
import { cn } from "@/lib/utils";

type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Checkbox({ className, label, id, ...props }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer">
      <input
        id={id}
        type="checkbox"
        className={cn(
          "w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500",
          className
        )}
        {...props}
      />
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  );
}


/* 🧠 Exemplo de uso:

<Checkbox id="remember" label="Remember me" defaultChecked /> */