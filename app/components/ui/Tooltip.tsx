// app/components/ui/Tooltip.tsx
import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

type TooltipProps = {
  children: ReactNode;
  text: string;
  className?: string;
};

export default function Tooltip({ children, text, className }: TooltipProps) {
  const [show, setShow] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <div
          className={cn(
            "absolute bottom-full mb-2 px-2 py-1 text-xs bg-black text-white rounded shadow-lg whitespace-nowrap",
            className
          )}
        >
          {text}
        </div>
      )}
    </div>
  );
}