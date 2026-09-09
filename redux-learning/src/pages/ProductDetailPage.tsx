import {  useParams } from "react-router-dom";
import {
  clearSelectedProduct,
  fetchProductById,
} from "../features/product/productsSlice";
import { useEffect } from "react";
import { useAppDispatch } from "../app/hooks";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

function ProductsDetailPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const product = useSelector(
    (state: RootState) => state.products.selectedProduct,
  );
  const loading = useSelector(
    (state: RootState) => state.products.detailLoading,
  );
  const error = useSelector((state: RootState) => state.products.error);

  useEffect(() => {
    if (id) dispatch(fetchProductById(id));
    return () => {
      clearSelectedProduct();
    };
  }, [dispatch, id]);
  if (loading)
    return (
      <p className="h-screen flex justify-center items-center">Loading...</p>
    );
  if (error)
    return (
      <p className="h-screen flex justify-center items-center text-lg text-red-500">
        {error}
      </p>
    );
  return (
    <div>
      <h1 className="flex font-bold text-2xl justify-center bg-teal-300 p-3 sticky top-0">
        {product?.title}
      </h1>
      <p>{product?.description}</p>
      <p>{product?.category}</p>
      <p>{product?.price}</p>
    </div>
  );
}

export default ProductsDetailPage;
