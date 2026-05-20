import Home from './pages/Home.jsx'
import { BrowserRouter } from 'react-router-dom'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
const router = createBrowserRouter([
  {
    path:"/" , 
    element:<Home />
  },
  {
    path:"/home",
    element:<Home />
  }
])
function App(){
  return(
    <>
    <RouterProvider router={router} />
    </>
  )
}
export default App