import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import About from "../pages/About";
import Graphics from "../pages/Graphics"
import References from "../pages/References";
import Account from "../pages/Analystic";
import Template from "../Template";
import { elements } from "chart.js";
import Anime from "../pages/anime";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/graphics",
        element: <Graphics />,
      },
      {
        path: "/references",
        element: <References />,
      },
      {
        path: "/account",
        element: <Account />,
      },
      {
        path: "/anime",
        element: <Anime />
      },
    ],
  },
]);
