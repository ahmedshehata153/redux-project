import { fetchProducts } from "../store/productSlice"
import type { AppDispatch,RootStore } from "../store/store"
import { useEffect } from "react"
import { useDispatch,useSelector } from "react-redux"
import type { RootData } from "../interfaces/products"

export default function Products(){
    const dispatch=useDispatch<AppDispatch>()
    const {isError,isLoading,products,error}=useSelector((store:RootStore)=>store.products)
    console.log(products)
useEffect(()=>{
dispatch(fetchProducts())
},[])

    return (
        <>
        {isError&&<h2>{error}</h2>}
        {isLoading&& <div className="min-h-screen bg-red-900 flex justify-center items-center"><h2 className="text-2xl">loading....</h2></div>}
        <div className="py-5">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                          {products&&products?.data.map((product:RootData)=>{
            return <div className="row-span-1 ">
                <img alt={product.title} src={product.images[0]} className="w-full"/>
                <div className="flex flex-col gap-5 text-center py-4  ">
                    <h2 className="text-2xl">{`${product.title.split("").slice(0,15).join("")}....`}</h2>
                    <h2 className="text-xl">{`${product.price} $`}</h2>
                    <p>{product.description}</p>
                </div>



            </div>
        })}
                    </div>
                </div>
            </div>
      
        </>
    )
}