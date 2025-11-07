// app/components/ui/Radio.tsx
import { cn } from "@/lib/utils";

type RadioProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Radio({ className, label, id, ...props }: RadioProps) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer">
      <input
        id={id}
        type="radio"
        className={cn(
          "w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500",
          className
        )}
        {...props}
      />
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  );
}


/* 🧠 Exemplo de uso:

<div className="flex gap-4">
  <Radio id="male" name="gender" value="male" label="Male" />
  <Radio id="female" name="gender" value="female" label="Female" />
</div> */