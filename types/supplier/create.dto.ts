
export interface CreateSupplierDTO {
    code:string;
    reference:string;
    name:string;
    email:string;
    phone:string;
    address:string;
    city:string;
    code_postal:string;
    country:string;
    active?:boolean;
}
