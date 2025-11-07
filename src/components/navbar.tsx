
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import type { RootStore } from "../store/store"

export default function Navbar(){
const {counter}=useSelector((store:RootStore)=>store.counter)

return (
    

<>
<nav className="bg-black text-red-800 flex justify-between px-10 py-5 font-bold text-[14px] sm:text-xl">
  <h2>{`counter => ${counter}`}</h2>
  <ul className="flex gap-4">
    <li>
      <Link to="/">Home</Link>
      
    </li>
    <li>
      <Link to="/products">products</Link>
    </li>
  </ul>
</nav>


</>

)

}