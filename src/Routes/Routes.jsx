import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import AppDetails from "../Pages/AppDetails";
import PageLoader from "../Component/PageLoader";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: (
          <PageLoader>
            <Home />
          </PageLoader>
        ),
        loader: () => fetch("./appdata.json"),
      },
      {
        path: "/apps",
        element: (
          <PageLoader>
            <Apps />
          </PageLoader>
        ),
      },
      {
        path: "/installapps",
        element: (
          <PageLoader>
            <Installation />
          </PageLoader>
        ),
      },
      {
        path: "/product/:id",
        element: (
          <PageLoader>
            <AppDetails />
          </PageLoader>
        ),
      },
    ],
  },
   {
    path: "*",
    element: <ErrorPage />,
  },
]);

export default router;
