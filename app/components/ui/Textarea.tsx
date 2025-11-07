// app/components/ui/Textarea.tsx
import { cn } from "@/lib/utils";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

export default function Textarea({ className, label, id, ...props }: TextareaProps) {
  return (
    <div className="w-full flex flex-col gap-1 m-3">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={cn(
          "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500",
          className
        )}
        {...props}
      />
    </div>
  );
}

/* 🧠 Exemplo de uso:

<Textarea
  id="message"
  label="Message"
  placeholder="Write your message..."
  rows={4}
/> */