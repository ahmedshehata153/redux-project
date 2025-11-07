import type { Rootproducts } from "./products"

export interface ProductIntialState {
     products:null | Rootproducts,
        error:string,
        isLoading:boolean,
        isError:boolean
}