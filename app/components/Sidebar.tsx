'use client';

import React, { useState } from 'react';
import { Home, Package, Gamepad, Bell, Download, BookOpen, ChevronDown, SendToBack, SquareDashedMousePointer, Settings, Crown, UserCircle, House, Users, Box, FileText, Truck, ShoppingCart, Banknote, BarChart3, Layout, User } from 'lucide-react';
import Link from 'next/link';

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}
export default function Sidebar({
  open = true,
  onClose = () => {}
}: SidebarProps) {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState('downloads');
  const topLinks = [
  {
    icon: <House className="w-6 h-6" />,
    href:"/dashboard",
    label: "Home",
    id: "home"
  },
  {
    icon: <Users className="w-6 h-6" />,
    label: "Cliente",
    href:"/client",
    id: "client"
  },
  {
    icon: <Box className="w-6 h-6" />,
    label: "Produto",
    id: "product",
    submenu: [
      { href: "/product", label: "Produto" },
      { href: "/unit", label: "Unidade" },
      { href: "/category", label: "Categoria" },
      { href: "/variant", label: "Variante" },
      { href: "/brand", label: "Marca" },
      { href: "/stock", label: "Estoque" }
    ]
  },
  {
    icon: <FileText className="w-6 h-6" />,
    label: "Documento",
    id: "document",
    submenu: [
      { href: "/document/create", label: "Emissão" },
      { href: "/document", label: "Documentos" }
    ]
  },
  {
    icon: <Truck className="w-6 h-6" />,
    label: "Fornecedor",
    href: "/supplier",
    id: "supplier"
  },
  {
    icon: <ShoppingCart className="w-6 h-6" />,
    label: "Compras",
    id: "purchases",
    submenu: [
      { href: "/order/create", label: "Factura" },
      { href: "/order", label: "Recibo Compra" }
    ]
  },
  {
    icon: <Banknote className="w-6 h-6" />,
    label: "Finanças",
    id: "finance",
    submenu: [
      { href: "/action", label: "Movimento" },
      { href: "/bank", label: "Banco" },
      { href: "/cash", label: "Caixa" }
    ]
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    label: "Relatório",
    id: "reports",
    submenu: [
      { href: "/report/sales", label: "Vendas" },
      { href: "/report/purchases", label: "Compras" },
      { href: "/report/finance", label: "Financeiro" },
      { href: "/report/stock", label: "Estoque" }
    ]
  },
  {
    icon: <Layout className="w-6 h-6" />,
    label: "Espaço",
    id: "space",
    submenu: [
      { href: "/house", label: "Mesa" }
    ]
  },
  {
    icon: <User className="w-6 h-6" />,
    label: "Usuário",
    id: "user",
    submenu: [
      { href: "/user", label: "Usuário" },
      { href: "/payment", label: "Tempo de Trabalho" }
    ]
  }
];
  
  const bottomLinks = [{
    icon: <Settings className="w-6 h-6" />,
    label: 'Configurações',
    id: 'settings',
    submenu: [{
      href: '/settings/general',
      label: 'Geral'
    }, {
      href: '/settings/privacy',
      label: 'Privacidade'
    }, {
      href: '/settings/notifications',
      label: 'Notificações'
    }]
  }, {
    href: '/upgrade',
    icon: <Crown className="w-6 h-6" />,
    label: 'Upgrade',
    id: 'upgrade'
  }, {
    icon: <UserCircle className="w-6 h-6" />,
    label: 'Perfil',
    id: 'profile',
    submenu: [{
      href: '/profile/edit',
      label: 'Editar Perfil'
    }, {
      href: '/profile/security',
      label: 'Segurança'
    }, {
      href: '/profile/logout',
      label: 'Sair'
    }]
  }];
  function toggleSubmenu(label: string) {
    setOpenSubmenu(openSubmenu === label ? null : label);
  }
  const renderLink = (link: any, isBottom = false) => {
    if (!link.submenu) {
      return <Link href={link.href} className={`flex flex-col items-center p-2 hover:bg-slate-100 rounded w-full text-center ${activeItem === link.id ? 'text-blue-600' : ''}`} onClick={() => setActiveItem(link.id || '')}>
          <div className="relative">
            {link.icon}
            {activeItem === link.id && !isBottom && <span className="absolute right-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-blue-600 rounded-full"></span>}
          </div>
          <span className="mt-1 text-xs truncate w-full">{link.label}</span>
        </Link>;
    } else {
      return <div className="w-full">
          <button onClick={() => toggleSubmenu(link.label)} className={`flex flex-col items-center p-2 hover:bg-slate-100 rounded w-full ${openSubmenu === link.label ? 'text-blue-600' : ''}`}>
            <div className="relative">
              {link.icon}
              {activeItem === link.id && !isBottom && <span className="absolute right-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-blue-600 rounded-full"></span>}
            </div>
            <span className="mt-1 flex items-center gap-1 text-xs truncate max-w-full">
              {link.label}
              <ChevronDown className={`w-3 h-3 transition-transform ${openSubmenu === link.label ? 'rotate-180' : ''}`} />
            </span>
          </button>
          {openSubmenu === link.label && <div className="flex flex-col items-center space-y-1 mt-2 w-full bg-slate-50 rounded-md py-1">
              {link.submenu.map((sublink: any) => <Link key={sublink.href} href={sublink.href} className="text-xs px-2 py-1 hover:bg-slate-100 rounded w-full text-center truncate" onClick={() => {
            setActiveItem(link.id || '');
            onClose();
          }}>
                  {sublink.label}
                </Link>)}
            </div>}
        </div>;
    }
  };
  const renderMobileLink = (link: any) => {
    if (!link.submenu) {
      return <Link href={link.href} className={`flex items-center space-x-3 p-2 hover:bg-slate-100 rounded ${activeItem === link.id ? 'text-blue-600' : ''}`} onClick={() => {
        setActiveItem(link.id || '');
        onClose();
      }}>
          {link.icon}
          <span className="truncate">{link.label}</span>
        </Link>;
    } else {
      return <div>
          <button onClick={() => toggleSubmenu(link.label)} className={`flex items-center justify-between w-full p-2 hover:bg-slate-100 rounded ${openSubmenu === link.label ? 'text-blue-600 bg-slate-50' : ''}`}>
            <div className="flex items-center space-x-3 min-w-0">
              {link.icon}
              <span className="truncate">{link.label}</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform flex-shrink-0 ${openSubmenu === link.label ? 'rotate-180' : ''}`} />
          </button>
          {openSubmenu === link.label && <div className="ml-8 mt-1 flex flex-col space-y-1 bg-slate-50 rounded-md py-1 px-1">
              {link.submenu.map((sublink: any) => <Link key={sublink.href} href={sublink.href} className="block p-2 text-sm hover:bg-slate-100 rounded truncate" onClick={() => {
            setActiveItem(link.id || '');
            onClose();
          }}>
                  {sublink.label}
                </Link>)}
            </div>}
        </div>;
    }
  };
  return <>
      {/* Sidebar desktop */}
      <aside className="hidden md:flex w-30 bg-white shadow-md text-slate-700 flex-col h-screen items-center py-4 overflow-x-hidden">
        {/* Scrollable area for top and middle sections */}
        <div className="flex-1 w-full overflow-y-auto overflow-x-hidden flex flex-col">
          <nav className="flex flex-col items-center space-y-4 text-xs w-full mb-6">
            {topLinks.map(link => <div key={link.label} className="w-full relative">
                {renderLink(link)}
              </div>)}
          </nav>
        </div>
        {/* Bottom section - fixed */}
        <div className="w-full mb-12 pt-4 border-t border-slate-200">
          <nav className="flex flex-col items-center space-y-4 text-xs w-full">
            {bottomLinks.map(link => (
              <div key={link.label} className="w-full relative">
                {renderLink(link, true)}
              </div>
            ))}
          </nav>
        </div>
      </aside>
      {/* Sidebar mobile */}
      {open && <aside className="absolute top-0 left-0 w-64 h-screen bg-white text-slate-700 flex flex-col p-4 z-50 shadow-lg md:hidden overflow-x-hidden">
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <nav className="flex flex-col space-y-2 text-sm">
              <div className="pb-4 mb-4">
                {topLinks.map(link => <div key={link.label} className="w-full">
                    {renderMobileLink(link)}
                  </div>)}
              </div>
            </nav>
          </div>
          <div className="pt-4 mt-auto border-t border-slate-200">
            <nav className="flex flex-col space-y-2 text-sm">
              {bottomLinks.map(link => <div key={link.label} className="w-full">
                  {renderMobileLink(link)}
                </div>)}
            </nav>
          </div>
        </aside>}
    </>;
}
