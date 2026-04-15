import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Cards from './pages/Cards'
import Home from './pages/Home'
import Upload from './pages/Upload'
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>
  },{
    path:"/cards",
    element:<Cards/>
  },{
    path:"/upload/:plant",
    element:<Upload/>
  }
])

const App = () => {
  return <RouterProvider router={router}/>
}

export default App