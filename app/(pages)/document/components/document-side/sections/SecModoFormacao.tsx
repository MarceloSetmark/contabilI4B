import React from "react";

export default function SecModoFormacao({onChange}: {onChange?: (data: any) => void}) {
  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">Modo Formação</div>

      <div className="bg-yellow-50 border border-yellow-100 rounded p-3 text-sm">
        <div className="font-medium text-yellow-700">Modo Formação ativo</div>
        <div className="text-xs text-yellow-600">Testes e formação — não afeta contabilidade real</div>
      </div>

      <div className="flex gap-2">
        <button className="px-3 py-2 rounded bg-yellow-100 text-yellow-800 text-sm">Ativar</button>
        <button className="px-3 py-2 rounded border text-sm">Configurar</button>
      </div>
    </div>
  );
}
