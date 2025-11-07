// app/components/ui/List.tsx
import { cn } from "@/lib/utils";

type ListProps = {
  items: string[];
  ordered?: boolean;
  className?: string;
};

export default function List({ items, ordered = false, className }: ListProps) {
  const ListTag = ordered ? "ol" : "ul";

  return (
    <ListTag
      className={cn(
        "pl-5 space-y-1 text-gray-700 list-disc marker:text-blue-500",
        ordered && "list-decimal",
        className
      )}
    >
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ListTag>
  );
}

/* 🧠 Exemplo de uso:

<List items={["Buy materials", "Check blueprints", "Visit construction site"]} /> */