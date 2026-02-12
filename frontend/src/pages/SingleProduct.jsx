import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleProduct } from "../slices/productSlice";
import { addToCart } from "../slices/cartSlice";

export default function SingleProduct() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { singleProduct, loading } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchSingleProduct(id));
  }, [dispatch, id]);

  if (loading || !singleProduct)
    return <p className="text-center mt-10">Loading...</p>;

  return (
  <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-8">
    <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2 gap-10 p-10">

      {/* Image Section */}
      <div className="flex items-center justify-center bg-gray-50 rounded-2xl p-8">
        <img
          src={singleProduct.image}
          alt={singleProduct.title}
          className="h-80 object-contain transition duration-500 hover:scale-110"
        />
      </div>

      {/* Details Section */}
      <div className="flex flex-col justify-center">
        
        <h2 className="text-3xl font-bold text-gray-800 mb-6 leading-snug">
          {singleProduct.title}
        </h2>

        <p className="text-gray-600 leading-relaxed mb-8">
          {singleProduct.description}
        </p>

        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-extrabold text-slate-600">
            ${singleProduct.price}
          </h1>

          <button
            onClick={() => dispatch(addToCart(singleProduct.id))}
            className="px-8 py-3 bg-slate-600 text-white font-semibold rounded-2xl shadow-lg hover:bg-emerald-700 hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  </div>
);
}



