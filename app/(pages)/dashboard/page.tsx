'use client';

import Card from "@/app/components/ui/Card";

export default function dashboard() {
 return (
   <div>
    <Card className="mb-4 h-32 flex flex-col justify-center items-start">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="text-gray-600">Bem-vindo ao painel de controle!</p>
    </Card>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Vendas" description="Resumo do mês">
          <p className="text-2xl font-bold text-blue-600">R$ 12.450</p>
        </Card>

        <Card title="Usuários" description="Novos cadastrados">
          <p className="text-2xl font-bold text-green-600">+320</p>
        </Card>

        <Card title="Suporte" description="Tickets em aberto">
          <p className="text-2xl font-bold text-red-600">15</p>
        </Card>
      </div>
      
   </div>
 );
}