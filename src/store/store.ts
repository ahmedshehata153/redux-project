import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./counterSlice"
import ProductSlice from "./productSlice"


export const store=configureStore({
    reducer:{
counter:counterSlice,
products:ProductSlice

    }
})

export type RootStore= ReturnType <typeof store.getState>
export type AppDispatch = typeof store.dispatch;