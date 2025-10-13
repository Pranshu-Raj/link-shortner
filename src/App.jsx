import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import LandingPage from "./pages/LandingPage";
import Auth from "./pages/Auth";
import RedirectLink from "./pages/RedirectLink";
import AppLayout from "./layouts/app-layout";
import LinkDetails from "./pages/LinkDetails";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/link/:id",
        element: <LinkDetails />,
      },
      {
        path: "/auth",
        element: <Auth />,
      },
      {
        path: "/:id",
        element: <RedirectLink />,
      }
    ],
  },
])

function App() {
  return <RouterProvider router={router} />;
}

export default App;