import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Details() {
  const { state: product } = useLocation();
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-700 px-4">
        <h2 className="text-2xl font-bold">No Product Selected</h2>
        <button
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-all"
          onClick={() => navigate("/")}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 hover:text-blue-800 font-medium text-sm sm:text-base flex items-center transition"
      >
        ← Back to Products
      </button>

      <div className="flex flex-col lg:flex-row items-center gap-8 bg-white p-5 sm:p-8 rounded-2xl shadow-xl border border-gray-100">
        {/* 🖼️ Product Image */}
        <div className="w-full lg:w-1/2">
          <img
            src={`http://127.0.0.1:8000${product.image}`}
            alt={product.name}
            className="w-full h-[300px] sm:h-[400px] md:h-[450px] object-contain rounded-xl shadow-md"
          />
        </div>

        {/* 📋 Product Info */}
        <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            {product.name}
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-green-600">
            ₹ {product.price}
          </p>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            {product.description || "No description available for this sneaker. Check back later!"}
          </p>

          {/* 🛒 Call-to-Action */}
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-4 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg text-base sm:text-lg font-semibold shadow transition-all"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Details;
