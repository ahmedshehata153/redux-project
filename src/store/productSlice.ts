import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { AxiosError } from "axios";
import type { ProductIntialState } from "../interfaces/productIntialState";
import type { Rootproducts } from "../interfaces/products";
export const fetchProducts=createAsyncThunk<Rootproducts,void,{ rejectValue: string }>("getProducts/products",async(_, { rejectWithValue })=>{
    try{
        const {data}=await axios.get<Rootproducts>("https://ecommerce.routemisr.com/api/v1/products")
        return data
    } catch(error){
        const err = error as AxiosError;
    return rejectWithValue(err.message); 
    }
})
const initialState:ProductIntialState={
        products:null,
        error:"",
        isLoading:false,
        isError:false
    }

const productsSlice =createSlice({
    name:"Products",
    initialState,
    reducers:{},
    extraReducers:(builder)=> {
        builder.addCase(fetchProducts.pending,(state)=>{
            state.error="";
            state.products=null;
            state.isError=false;
            state.isLoading=true

        })
        builder.addCase(fetchProducts.rejected,(state,action)=>{
            state.error=action.payload as string
            state.products=null
            state.isError=true
            state.isLoading=false
        })
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.error=""
            state.isError=false
            state.isLoading=false
            state.products=action.payload
        })
    },
})

export default productsSlice.reducer