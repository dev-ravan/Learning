import HomePage from "./pages/HomePage";
import ProductsDetailPage from "./pages/ProductDetailPage";
import ProductsPage from "./pages/ProductsPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/products",
    element: <ProductsPage />,
    children: [
      {
        path: ":id",
        element: <ProductsDetailPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
