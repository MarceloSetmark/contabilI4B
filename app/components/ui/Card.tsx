// app/components/ui/Card.tsx
import { cn } from "@/lib/utils";

interface CardProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export default function Card({ title, description, children, className }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl shadow-md border border-gray-200 p-4 transition hover:shadow-lg",
        className
      )}
    >
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
      )}
      {description && (
        <p className="text-sm text-gray-500 mb-3">{description}</p>
      )}
      {children}
    </div>
  );
}

/* 
✅ Uso do Card
import Card from "@/components/ui/Card";

export default function DashboardPage() {
  return (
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
  );
}

*/