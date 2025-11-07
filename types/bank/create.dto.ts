
export interface CreateBankDTO {
    action?:{
        title:string;
        icon?:string;
        move:"in" | "out"|null;
    };
    date:string;
    description:string;
    amount:number;
}
