// ProductsPage.tsx
import { Outlet } from "react-router-dom";

function ProductsDetailPage() {
  return (
    <div>
      <h1>Product Detail</h1>
      <Outlet /> {/* ProductDetail renders here when path matches /products/:id */}
    </div>
  );
}

export default ProductsDetailPage;