import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts } from "../features/product/productsSlice";
import { Link } from "react-router-dom";

const ProductsPage = () => {
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector(
    (state) => state.products,
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <p className="h-screen flex justify-center items-center">Loading...</p>
    );
  }

  if (error) {
    return (
      <p className="h-screen flex justify-center items-center text-lg text-red-500">
        {error}
      </p>
    );
  }

  return (
    <>
      <h1 className="flex font-bold text-2xl justify-center bg-teal-300 p-3 sticky top-0">
        Products Page
      </h1>
      <div className=" grid grid-cols-1 gap-3 p-3 m-auto justify-center items-center mt-3 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Link key={product.id} to={`/products/${product.id}`}>
            <div className="bg-white shadow-lg rounded-2xl p-6 border border-transparent cursor-pointer hover:border-teal-500">
              <h2 className="font-bold text-lg">{product.title}</h2>
              <p>₹{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default ProductsPage;
