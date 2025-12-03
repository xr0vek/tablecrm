export interface fetchError {
    message: string
}

export interface FetchContragents  {
    count: number,
    result: {
        id: number,
        name: string,
        external_id: string,
        phone: string,
        phone_code: string,
    }[]
}

export interface FetchWarehouses {
        count: number,
        result: {
            name: string,
            type: string,
            description: string,
            address: string,
            phone: string,
            parent: string,
            is_public: boolean,
            status: boolean,
            id : number,
            updated_at: number,
            created_at: number,
            longitude: string,
            latitude: string
        }[]
}

export interface FetchPboxes {
        count: number,
        result : {
            id: number,
            external_id: number,
            name: string,
            start_balance: number,
            balance: number,
            balance_date: number,
            created_at: number,
            update_start_balance: number,
            update_start_balance_date: number,
            organization_id: number,
            updated_at: number
        }[]
}

export interface fetchOrganozations {
    count: number,
    result: {
        type: string,
        short_name: string,
        full_name: string,
        work_name: string,
        prefix: string,
        inn: string,
        kpp: string,
        okved: string,
        okved2: string,
        okpo: string,
        ogrn: string,
        org_type: string,
        tax_type: string,
        tax_percent: string,
        registration_date: number,
        id: string,
        updated_at: string,
        created_at: string
    }[]
}

export interface FetchPriceTypes {
    conut: number,
    result: {
        name: string,
        tags: string[],
        id: number,
        updated_at: number,
        created_at: number
    }[]
}

export interface FetchNomenclature {
    conut: number,
    result: {
      name: string,
      type: string,
      description_short: string,
      description_long: string,
      code: string,
      unit: number,
      category: number,
      manufacturer: number,
      chatting_percent: number,
      cashback_type: string,
      cashback_value: number,
      external_id: string,
      tags: string[],
      seo_title: string,
      seo_description: string,
      seo_keywords: string[],
      id: number,
      unit_name: string,
      barcodes: string[],
      prices:{
          price: number,
          price_type: string
        }[]
      ,
      balances: {
          warehouse_name: string,
          current_amount: number
        }[],
      attributes: {
          id: number,
          attribute_id: number,
          name: string,
          alias: string,
          value: string
        }[],
      photos: {}[],
      group_id: number,
      group_name: string,
      is_main: boolean,
      updated_at: number,
      created_at: number
    }[]
    }

 export  interface Value {
    warehouse: number,
    nomenclature: string
    pboxes: number,
      priority: number,
      dated: number,
      operation :string,
      tax_included :boolean,
      tax_active: boolean,
      goods:{
            price:number,
            quantity:number,
            unit:number,
            discount:number,
            sum_discounted:number,
            nomenclature:number
         }[],
      settings:{
         repeatability_period:string,
         repeatability_value: string,
         repeatability_count:string,
         date_next_created:number
      },
      loyality_card_id:number,
      contragent:number,
      paybox:number,
      organization:number,
      status:boolean,
      paid_rubles:number,
      paid_lt:number
   }[]

export type MutateData = Array<{
            priority: number,
            dated: number,
            operation:string,
            tax_included:boolean,
            tax_active:boolean,
            goods:{
            price:number,
            quantity:number,
            unit:number,
            discount:number,
            sum_discounted:number,
            nomenclature:number
         }[],
            settings: {
            },
            loyality_card_id: number,
            warehouse: number,
            contragent: number,
            paybox: number,
            organization: number,
            status: boolean,
            paid_rubles: number,
            paid_lt: number,
}>

export type Nomenclature = Array<{
            price:number,
            quantity:number,
            unit:number,
            discount:number,
            sum_discounted:number,
            nomenclature:number
         }>


