import React from 'react';
import { createBrowserRouter, } from 'react-router';
import MainLayout from '../Layouts/MainLayout';
import ErrorPage from '../Pages/ErrorPage';
import Home from '../Pages/Home';
import Apps from '../Pages/Apps';
import Installation from '../Pages/Installation';
import AppDetails from '../Pages/AppDetails';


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
    loader : () => fetch('./appdata.json')

    
  },

   {
    path: "/apps",
    element: <Apps />,
  },

  {
    path: "/installapps",
    element: <Installation />,
  },
  {
    path: '/product/:id',
    element: <AppDetails />
  }
    ]
  },
  
 
]); 
       

export default router;