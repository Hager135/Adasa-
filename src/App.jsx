import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/Layout/Layout'
import Home from './component/Home/Home'
import Blog from './component/Blogs/Blog'
import NotFound from './component/ERROR/NotFound'
import BlogDetails from './component/BlogDetails/BlogDetails'


let spa = createBrowserRouter([
  {
    path: "/", 
    element: <Layout />, 
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:id", element: <BlogDetails /> },
      { path: "*", element: <NotFound /> }
    ]
  }
])

function App() {
  return (
    <RouterProvider router={spa} />
  )
}

export default App