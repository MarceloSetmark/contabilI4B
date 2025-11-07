"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, X } from "lucide-react";
import Image from "next/image"; // ✅ import Next.js Image

interface Notification {
  id: number;
  title: string;
  description: string;
  image: string;
}

const allNotifications: Notification[] = [ { id: 1, title: "Nova Mensagem", description: "Você recebeu uma nova mensagem do João sobre o projeto...", image: "/avatar1.png", }, { id: 2, title: "Atualização", description: "A versão 2.0 do aplicativo já está disponível para download...", image: "/avatar2.png", }, { id: 3, title: "Alerta de Segurança", description: "Detectamos uma tentativa de login suspeita na sua conta...", image: "/avatar3.png", }, { id: 4, title: "Promoção Especial", description: "Você ganhou 20% de desconto no seu próximo pedido!", image: "/avatar1.png", }, { id: 5, title: "Reunião Agendada", description: "Sua reunião com a equipe foi marcada para amanhã às 14h.", image: "/avatar2.png", }, { id: 6, title: "Tarefa Concluída", description: "A tarefa 'Configurar servidor' foi concluída com sucesso.", image: "/avatar3.png", }, { id: 7, title: "Novo Comentário", description: "Ana comentou no seu post: 'Ficou incrível!'", image: "/avatar1.png", }, { id: 8, title: "Alerta de Sistema", description: "Seu plano está prestes a expirar, renove agora para evitar interrupções.", image: "/avatar2.png", }, { id: 9, title: "Feedback", description: "Recebemos seu feedback, obrigado por contribuir!", image: "/avatar3.png", }, { id: 9, title: "Feedback", description: "Recebemos seu feedback, obrigado por contribuir!", image: "/avatar3.png", }, { id: 9, title: "Feedback", description: "Recebemos seu feedback, obrigado por contribuir!", image: "/avatar3.png", }, ];

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const visibleNotifications = allNotifications.slice(0, visibleCount);
  const hasMore = visibleCount < allNotifications.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, allNotifications.length));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Botão */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-full hover:bg-slate-800/90"
      >
        <Bell className="w-6 h-6 text-white" />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute right-0 mt-2 w-80 bg-slate-900/90 text-white rounded-lg shadow-lg z-50
            sm:w-80 sm:rounded-lg
            max-sm:fixed max-sm:top-0 max-sm:left-0 max-sm:right-0 max-sm:bottom-0 max-sm:w-full max-sm:h-full max-sm:rounded-none
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700 font-semibold">
            <span>Notificações</span>
            <button
              onClick={() => setOpen(false)}
              className="sm:hidden p-1 rounded-full hover:bg-slate-800/90"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lista */}
          <ul className="max-h-[70vh] overflow-y-auto">
            {visibleNotifications.map((item) => (
              <li
                key={item.id}
                className="flex items-start p-3 hover:bg-slate-800/90 cursor-pointer gap-3"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-gray-300 text-sm line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Botão "Ver mais" */}
          {hasMore && (
            <div
              onClick={handleLoadMore}
              className="p-3 text-center border-t border-gray-700 text-sm hover:bg-slate-800/90 cursor-pointer"
            >
              Ver mais
            </div>
          )}
        </div>
      )}
    </div>
  );
}
