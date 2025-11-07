
import './App.css'
import Products from './components/products'
import Home from './components/home'
import Layout from './components/layout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { store } from './store/store'
import { Provider } from 'react-redux'



function App() {
const router=createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },{
        path:"/products",
        element:<Products/>
      }
    ]
  }
])
  return (
    <>
<Provider store={store}><RouterProvider router={router}/></Provider>
    

    </>
  )
}


export default App
