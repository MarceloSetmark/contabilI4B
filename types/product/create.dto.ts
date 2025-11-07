
export interface CreateProductDTO {
    title:string;
    description:string;
    reference:string;
    barcode:string;
    provider_price:number;
    gross_price:number;
    stock_control:boolean;
    stock:boolean;
    info:any;
    stock_type:string;
    type:string;
    tax:string;
    tax_exemption:string;
    pic_path?:File;
    category?:string;
    brand?:string; 
    unit?:string;
}
