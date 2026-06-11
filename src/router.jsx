import { createBrowserRouter } from "react-router";
import Mainlayout from "./mainlayout/Mainlayout";
import Error from "./pages/Error/Error";
import Home from "./pages/home/Home";
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/Login";
import Shop from "./pages/shop/Shop";
import About from "./pages/about/About";
import BookDetails from "./pages/shop/BookDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/shop",
        element: <Shop />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/book-details/:id",
        element: <BookDetails />,
      },
    ],
  },
]);

export default router;
