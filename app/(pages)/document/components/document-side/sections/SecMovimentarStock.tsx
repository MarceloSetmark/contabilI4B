import Switch from "@/app/components/ui/Switch";
import React from "react";

export default function SecMovimentarStock({onChange}: {onChange?: (data: any) => void}) {
  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">Definições de stock</div>
      <Switch
        onChange={(value) => {
          if (onChange) {
            onChange(value);
          }
        }}
        checked={true}
        label="Movimentar stock automaticamente"
      />
    </div>
  );
}
