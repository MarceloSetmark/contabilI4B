// app/components/ui/Switch.tsx
"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

type SwitchProps = {
  checked?: boolean;
  onChange?: (value: boolean) => void;
  label?: string;
  className?: string;
  disabled?:boolean;
};

export default function Switch({
  checked = false,
  onChange,
  label,
  className,
  disabled
}: SwitchProps) {
  const [isOn, setIsOn] = useState(checked);

  const toggle = () => {
    const newState = !isOn;
    setIsOn(newState);
    onChange?.(newState);
  };

  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <button
        onClick={toggle}
        disabled={disabled}
        type="button"
        className={cn(
          "w-10 h-5 flex items-center rounded-full p-1 transition-colors duration-200",
          isOn ? "bg-blue-600" : "bg-gray-300",
          className
        )}
      >
        <span
          className={cn(
            "bg-white w-4 h-4 rounded-full shadow transform transition-transform duration-200",
            isOn ? "translate-x-5" : "translate-x-0"
          )}
        />
      </button>
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  );
}


/* 🧠 Exemplo de uso:

<Switch
  checked={true}
  label="Enable notifications"
  onChange={(val) => console.log("Switch:", val)}
/> */