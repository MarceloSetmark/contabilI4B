// app/components/ui/Loader.tsx
export default function Loader() {
  return (
    <div className="flex justify-center items-center h-full">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent border-solid rounded-full animate-spin"></div>
    </div>
  );
}
/* 
✅ Uso do Loader
import Loader from "@/components/ui/Loader";

export default function ExamplePage() {
  const loading = true;

  return (
    <div className="p-4">
      {loading ? <Loader /> : <p>Conteúdo carregado!</p>}
    </div>
  );
}

*/