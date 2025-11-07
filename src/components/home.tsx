import { useSelector,useDispatch } from "react-redux"
import type { RootStore } from "../store/store"
import { increament,decreament } from "../store/counterSlice"
export default function Home(){

    const {counter}=useSelector((store:RootStore)=>store.counter)
    const dispatch=useDispatch()
    return (
        <>
        <div className="bg-red-900 min-h-screen font-bold text-2xl">
            <div className="container mx-auto flex justify-center items-center min-h-screen  flex-col gap-5">
                <h1 className="uppercase ">Home</h1>
        <h2>{counter}</h2>
        <div className="flex gap-5">
            <button onClick={()=>dispatch(increament(1000))} type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">+</button>
            <button onClick={()=>dispatch(decreament(1000))} type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">-</button>
        </div>
            </div>
        </div>
        
        </>
    )
}