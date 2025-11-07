import { createSlice } from "@reduxjs/toolkit";
import type { counterIntialState } from "../interfaces/counterIntialState";
 

const initialState:counterIntialState={
        counter:0,
    }

const counterSlice=createSlice({
    name:"counter",
  initialState,
    reducers:{
        increament:(state,action)=>{
            state.counter  +=action.payload
        },
        decreament:(state,action)=>{
          state.counter-=action.payload
        }
    }
})


export default  counterSlice.reducer

export const {increament,decreament}=counterSlice.actions