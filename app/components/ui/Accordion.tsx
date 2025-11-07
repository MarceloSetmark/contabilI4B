// app/components/ui/Accordion.tsx
"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

type AccordionItem = {
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
};

export default function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={cn("space-y-2", className)}>
      {items.map((item, i) => (
        <div
          key={i}
          className="border rounded-lg overflow-hidden bg-white shadow-sm"
        >
          <button
            onClick={() => toggle(i)}
            className="w-full text-left px-4 py-2 font-semibold bg-gray-100 hover:bg-gray-200 flex justify-between items-center"
          >
            {item.title}
            <span>{openIndex === i ? "−" : "+"}</span>
          </button>
          {openIndex === i && (
            <div className="px-4 py-2 text-gray-700 border-t bg-gray-50">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}


/* 🧠 Exemplo de uso:

<Accordion
  items={[
    { title: "What is your refund policy?", content: "You can request a refund within 30 days." },
    { title: "Do you offer support?", content: "Yes, we offer 24/7 support for all users." },
  ]}
/> */