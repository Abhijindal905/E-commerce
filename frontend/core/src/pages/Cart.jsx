import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../Helpers/axiosInstance";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  const fetchCartItems = async () => {
    try {
      const res = await axiosInstance.get("/cart_products/");
      setCart(res.data.details);
    } catch (error) {
      console.error("Error fetching cart:", error);
      if (error.response?.status === 401) navigate("/login");
    }
  };

  const updateQuantity = async (cartItemId, newQty) => {
    try {
      await axiosInstance.post("/update_quantity/", {
        cart_item_id: cartItemId,
        quantity: newQty,
      });
      fetchCartItems(); // refresh cart
    } catch (error) {
      console.error("Update error:", error.response?.data || error.message);
    }
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.quantity * item.product.price,
    0
  );

  const handleCheckout = () => {
    navigate("/checkout", { state: { cart, totalPrice } });
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 px-4 py-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-green-800">
        🛒 Your Cart
      </h2>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No products added yet.</p>
      ) : (
        <div className="space-y-6 max-w-3xl mx-auto">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between bg-white shadow rounded-lg p-4 gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={`http://127.0.0.1:8000${item.product.image}`}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <h3 className="text-lg font-semibold">{item.product.name}</h3>
                  <p className="text-gray-600 text-sm">₹ {item.product.price}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 justify-between sm:justify-end">
                <div className="flex items-center border rounded overflow-hidden">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-1 text-xl bg-gray-200 hover:bg-gray-300"
                  >
                    −
                  </button>
                  <span className="w-10 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-1 text-xl bg-gray-200 hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
                <p className="text-lg font-bold text-green-700 whitespace-nowrap">
                  ₹ {item.quantity * item.product.price}
                </p>
              </div>
            </div>
          ))}

          <div className="text-right mt-6">
            <h4 className="text-2xl font-bold text-green-800">
              Total: ₹ {totalPrice}
            </h4>
            <button
              onClick={handleCheckout}
              className="mt-4 w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
