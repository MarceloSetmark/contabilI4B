// app/components/ui/Button.tsx
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  loading?:boolean;
}

export default function ButtonLink({ 
  children, 
  className, 
  variant = "primary",
  loading=false, 
  ...props 
}: ButtonProps) {
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-900",
    danger: "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button
      className={cn(
        "px-4 py-2 rounded-lg font-medium transition-all duration-200",
        variants[variant],
        className
      )}
      {...props}
      disabled={loading}
      type="button"
    >
    {loading ? "Aguarde…" : children}
    </button>
  );
}
