import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../Helpers/axiosInstance";
import Loader from "../components/Loader";

function Billing() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("email");

  const cart = state?.cart || [];
  const totalPrice = state?.totalPrice || 0;

  const [paymentMethod, setPaymentMethod] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  useEffect(() => {
    if (!state) {
      navigate("/cart");
    }
  }, [state, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosInstance.post("send-order-email/", {
        email: userEmail,
        cart,
        totalPrice,
        paymentMethod,
        address,
      });

      // After success, show thank you screen
      setPaymentDone(true);
    } catch (err) {
      console.error("Error sending email:", err);
      alert("Order placed, but failed to send email.");
      navigate("/dashboard", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center">
        <Loader />
        <p className="text-gray-600 mt-4 text-lg">Processing your payment...</p>
      </div>
    );
  }

  if (paymentDone) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          🎉 Thank You for Your Purchase!
        </h2>
        <p className="text-gray-700 mb-6">
          Your order has been placed successfully. A confirmation email has been sent.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
        🧾 Billing & Payment
      </h2>

      <div className="mb-5">
        <button
          onClick={() => navigate("/cart")}
          className="text-blue-500 hover:underline font-medium"
        >
          ← Go Back to Cart
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 space-y-6"
      >
        {/* Payment Method */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Payment Method
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Select --</option>
            <option value="credit">Credit Card</option>
            <option value="debit">Debit Card</option>
            <option value="upi">UPI</option>
            <option value="Cash">Cash on Delivery</option>
          </select>
        </div>

        {/* Address */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Delivery Address
          </label>
          <textarea
            required
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter full delivery address"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {paymentMethod === "Cash" && (
            <p className="text-sm text-gray-500 mt-1">
              You will pay in cash when the product is delivered.
            </p>
          )}
        </div>

        {/* Card Payment */}
        {(paymentMethod === "credit" || paymentMethod === "debit") && (
          <>
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Cardholder Name
              </label>
              <input
                required
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Card Number
              </label>
              <input
                required
                maxLength={16}
                pattern="\d{16}"
                inputMode="numeric"
                placeholder="1234 5678 9012 3456"
                onInput={(e) =>
                  (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[48%]">
                <label className="block mb-2 font-semibold text-gray-700">
                  Expiry (MM/YY)
                </label>
                <input
                  required
                  maxLength={5}
                  placeholder="MM/YY"
                  pattern="^(0[1-9]|1[0-2])\/\d{2}$"
                  onInput={(e) => {
                    e.target.value = e.target.value
                      .replace(/[^0-9/]/g, "")
                      .slice(0, 5);
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex-1 min-w-[48%]">
                <label className="block mb-2 font-semibold text-gray-700">
                  CVV
                </label>
                <input
                  required
                  type="password"
                  maxLength={3}
                  pattern="\d{3}"
                  inputMode="numeric"
                  placeholder="123"
                  onInput={(e) =>
                    (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </>
        )}

        {/* UPI */}
        {paymentMethod === "upi" && (
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              UPI ID
            </label>
            <input
              required
              type="text"
              placeholder="example@upi"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        {/* Total + Pay Now */}
        <div className="pt-6 border-t">
          <div className="flex items-center justify-between text-lg font-semibold text-gray-700 mb-4">
            <span>Total Amount:</span>
            <span>₹{totalPrice}</span>
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded transition duration-200"
          >
            Pay & Place Order
          </button>
        </div>
      </form>
    </div>
  );
}

export default Billing;
