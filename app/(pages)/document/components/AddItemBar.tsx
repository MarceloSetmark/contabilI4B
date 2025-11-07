interface Props {
  onAdd: () => void;
}

export default function AddItemBar({ onAdd }: Props) {
  return (
    <div className="border-t border-gray-100 bg-gray-50 flex justify-center items-center px-6 py-3 rounded-b-2xl hover:text-gray-700" onClick={onAdd}>

      <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors" onClick={onAdd}>
        + Criar Novo Item
      </button>
    </div>
  );
}
