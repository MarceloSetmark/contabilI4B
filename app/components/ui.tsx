'use client';
import * as LucideIcons from "lucide-react";

const IconShow = (move:string) => {
    const Entrada = (LucideIcons as any)["ArrowUpCircle"];
    const Saida = (LucideIcons as any)["ArrowDownCircle"];
    const Plus = (LucideIcons as any)["CirclePlus"];
    if(move == "in") return <> <div className="flex items-center text-green-600 "> <Entrada className="w-6 m-1"/> <span>Entrada</span> </div> </>
    if(move == "out") return <> <div className="flex items-center text-red-600"><Saida className="w-6 m-1"/> <span>Saida</span></div> </> 
    if(move == "plus") return <> <div className="flex items-center text-blue-600"><Plus className="w-6 m-1"/> <span>Registra</span></div> </>  
}
export default IconShow;