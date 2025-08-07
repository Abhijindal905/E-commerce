import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cart = state?.cart || [];
  const totalPrice = state?.totalPrice || 0;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 text-gray-600 px-4">
        <h2 className="text-2xl font-bold mb-4">🛒 No items to checkout</h2>
        <button
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded"
          onClick={() => navigate("/")}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-8 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-3xl font-bold mb-6 text-center text-green-800">
          🧾 Checkout Summary
        </h2>

        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row justify-between border-b pb-3"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.product.name}
                </h3>
                <p className="text-sm text-gray-600">
                  Quantity: {item.quantity} × ₹{item.product.price}
                </p>
              </div>
              <div className="text-right text-lg font-bold text-green-700 mt-2 sm:mt-0">
                ₹ {item.quantity * item.product.price}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-right">
          <h3 className="text-2xl font-bold text-green-900">Total: ₹ {totalPrice}</h3>
          <button
            className="mt-6 w-full sm:w-auto px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition duration-300"
            onClick={() => navigate("/billing", { state: { cart, totalPrice } })}
          >
            ✅ Confirm & Pay
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
