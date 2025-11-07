import { ArrowLeftCircle, X } from "lucide-react";
import { useEffect } from "react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  side?: "left" | "right"; // padrão: "right"
  width?: string; // ex: "50%", "70%", "100%"
  title?: string | React.ReactNode;
  children: React.ReactNode;
}

export function Sidebar({
  isOpen,
  onClose,
  side = "right",
  width = "50%",
  title,
  children,
}: SidebarProps) {
  // Bloquear scroll quando aberto
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Fundo escuro */}
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 z-40 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Painel lateral */}
      <div
        className={`
          fixed top-0 h-full bg-white shadow-xl z-50 overflow-y-auto
          transition-transform duration-500 ease-in-out
          ${side === "right" ? "right-0" : "left-0"}
          ${isOpen
            ? "translate-x-0"
            : side === "right"
            ? "translate-x-full"
            : "-translate-x-full"}
        `}
        style={{ width }}
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between p-4 border-b">
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <ArrowLeftCircle className="w-7 h-7" />
          </button>
          <h2 className="text-lg font-semibold">{title || "Menu"}</h2>
        </div>

        {/* Conteúdo */}
        <div className="p-4">{children}</div>
      </div>
    </>
  );
}

/* 💡 Exemplo de uso
import { useState } from "react";
import { Sidebar } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

export default function ExampleSidebarPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Abrir Sidebar</Button>

      <Sidebar
        isOpen={open}
        onClose={() => setOpen(false)}
        side="left"       // ou "right"
        width="70%"       // pode ser "50%", "100%", etc.
        title="Detalhes do Usuário"
      >
        <p className="mb-4">Aqui vai o conteúdo da sua sidebar.</p>
        <Button onClick={() => alert("Ação!")}>Fazer algo</Button>
      </Sidebar>
    </div>
  );
} */