// app/components/ui/Badge.tsx
import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  color?: "blue" | "green" | "red" | "gray";
  className?: string;
};

export default function Badge({
  children,
  color = "blue",
  className,
}: BadgeProps) {
  const colors = {
    blue: "bg-blue-100 text-blue-800",
    green: "bg-green-100 text-green-800",
    red: "bg-red-100 text-red-800",
    gray: "bg-gray-100 text-gray-800",
  };

  return (
    <span
      className={cn(
        "px-2 py-1 text-xs font-medium rounded-full",
        colors[color],
        className
      )}
    >
      {children}
    </span>
  );
}