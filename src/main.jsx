import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import Shop from './Pages/HomeTemp/shop.jsx'
import './index.css'

// Example NotFound page
const NotFound = () => <h1>Page Not Found</h1>

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
  },
  {
    path: '/shop',
    element: <Shop />,
  },
])

// Rendering to DOM
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)