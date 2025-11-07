
export interface CreateDocumentDTO {
    store:string;
    client_id: number;
    user_id: number;
    type: string;
    number: string;

    date: Date;
    date_due?: Date;
    date_release?: Date;

    transport_start?:string;
    transport_end?:string;

    amount_net: number;
    amount_gross: number;
    impost?: number;

    discount_amt?: number;
    discount_per?: number;

    status?: boolean;
    pay?: boolean;
    
    observations?: string;
    external_reference?: string;
    items: any[];
}
