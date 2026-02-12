import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../slices/productSlice";
import { addToCart } from "../slices/cartSlice";
import { Link } from "react-router-dom";

export default function MainSection() {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  const { cartIds } = useSelector((state) => state.cart);

  const len = 40;

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  function handleCart(id) {
    if (cartIds.includes(id)) {
      alert("Already Added");
      return;
    }
    dispatch(addToCart(id));
  }

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
  <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-12 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
      
      {products.map((data) => {
        const dataTitle =
          data.title.length > len
            ? data.title.slice(0, len) + "..."
            : data.title;

        const isAdded = cartIds.includes(data.id);

        return (
          <div
            key={data.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 transform hover:-translate-y-2 p-6 flex flex-col"
          >
            
            {/* Product Image */}
            <Link to={`/SingleProduct/${data.id}`}>
              <div className="h-52 flex items-center justify-center overflow-hidden">
                <img
                  src={data.image}
                  alt=""
                  className="h-full object-contain transition duration-500 hover:scale-110"
                />
              </div>
            </Link>

            {/* Price */}
            <p className="mt-4 text-lg font-bold text-emerald-600">
              ${data.price}
            </p>

            {/* Title */}
            <p className="text-gray-700 mt-2 flex-grow">
              {dataTitle}
            </p>

            {/* Button */}
            <button
              onClick={() => handleCart(data.id)}
              disabled={isAdded}
              className={`mt-4 py-2 rounded-xl font-semibold transition duration-300 
              ${
                isAdded
                  ? "bg-gray-400 cursor-not-allowed text-white"
                  : "bg-slate-900 hover:bg-slate-300 text-white"
              }`}
            >
              {isAdded ? "Added ✓" : "Add to Cart"}
            </button>
          </div>
        );
      })}
    </div>
  </div>
);
}