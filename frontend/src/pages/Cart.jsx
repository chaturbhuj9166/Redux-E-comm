import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCartProducts,
  quantityAdd,
  quantityLess,
  removeFromCart,
} from "../slices/cartSlice";
import { MdDelete } from "react-icons/md";

function Cart() {
  const dispatch = useDispatch();
  const { cartIds, cartProducts, loading } = useSelector(
    (state) => state.cart
  );

  useEffect(() => {
    dispatch(fetchCartProducts(cartIds));
  }, [dispatch, cartIds]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
  <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-10">
    <div className="max-w-6xl mx-auto">

      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
        🛒 Your Cart
      </h2>

      {cartProducts.length > 0 ? (
        <>
          <div className="space-y-6">
            {cartProducts.map((data) => (
              <div
                key={data.id}
                className="flex flex-col md:flex-row justify-between items-center bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition duration-300"
              >
                {/* Product Info */}
                <div className="flex items-center gap-6 w-full md:w-1/2">
                  <div className="w-28 h-28 bg-gray-50 rounded-xl flex items-center justify-center p-4">
                    <img
                      src={data.image}
                      alt={data.title}
                      className="h-full object-contain"
                    />
                  </div>

                  <div>
                    <p className="font-semibold text-lg text-gray-800">
                      {data.title}
                    </p>
                    <p className="text-emerald-600 font-medium mt-1">
                      ${data.price}
                    </p>
                  </div>
                </div>

                {/* Quantity Section */}
                <div className="flex items-center gap-4 mt-6 md:mt-0">
                  <div className="flex items-center border rounded-xl overflow-hidden shadow-sm">
                    <button
                      onClick={() => dispatch(quantityLess(data.id))}
                      className="px-4 py-2 text-lg font-bold text-emerald-600 hover:bg-emerald-100 transition"
                    >
                      −
                    </button>

                    <span className="px-6 font-semibold text-gray-700">
                      {data.qty}
                    </span>

                    <button
                      onClick={() => dispatch(quantityAdd(data.id))}
                      className="px-4 py-2 text-lg font-bold text-emerald-600 hover:bg-emerald-100 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total Price */}
                <p className="text-xl font-bold text-gray-800 mt-6 md:mt-0">
                  ${(data.price * data.qty).toFixed(2)}
                </p>

                {/* Delete */}
                <button
                  onClick={() => dispatch(removeFromCart(data.id))}
                  className="text-red-500 hover:text-red-700 text-2xl mt-6 md:mt-0 transition"
                >
                  <MdDelete />
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl flex justify-between items-center">
            <h3 className="text-2xl font-bold text-gray-800">
              Total:
            </h3>

            <h3 className="text-3xl font-extrabold text-emerald-600">
              $
              {cartProducts
                .reduce(
                  (total, item) => total + item.price * item.qty,
                  0
                )
                .toFixed(2)}
            </h3>
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500 text-xl mt-20">
          No products in cart.
        </p>
      )}
    </div>
  </div>
);
}

export default Cart;













