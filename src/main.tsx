import { StrictMode, type JSX } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
// import App from './App.tsx'
import HomeViews from './layouts/home/index.tsx'
import { productLoader } from './helpers/hooks/useLoadEmployee.ts'

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeViews />,
    loader: productLoader
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

