import React from 'react';
import { createBrowserRouter, } from 'react-router';
import MainLayout from '../Layouts/MainLayout';
import ErrorPage from '../Pages/ErrorPage';
import Home from '../Pages/Home';
import Apps from '../Pages/Apps';
import Installation from '../Pages/Installation';


     const router = createBrowserRouter([
  
            
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
        {
    index: true,
    element: <Home />,
  },

   {
    path: "/apps",
    element: <Apps />,
  },

  {
    path: "/installapps",
    element: <Installation />,
  },
    ]
  },
  
 
]); 
       

export default router;