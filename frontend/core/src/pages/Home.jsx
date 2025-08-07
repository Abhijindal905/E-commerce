import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../Helpers/axiosInstance";

function Home({ cart, setCart }) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/products/");
      setProducts(res.data?.details || []);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  const fetchCartItems = async () => {
    try {
      const res = await axiosInstance.get("cart_products/");
      setCart(res.data.details || []);
    } catch (error) {
      console.log("Error fetching cart items:", error);
      if (error.response?.status === 401) navigate("/login");
    }
  };

  const addToCart = async (product) => {
    try {
      await axiosInstance.post("add_to_cart/", {
        product_id: product.id,
        quantity: 1,
      });
      fetchCartItems();
    } catch (error) {
      console.log("Failed to add to cart:", error.response?.data || error.message);
      if (error.response?.status === 401) navigate("/login");
    }
  };

  const isInCart = (productId) => {
    if (!Array.isArray(cart)) return false;
    return cart.some(
      (item) => item.product === productId || item.product?.id === productId
    );
  };

  useEffect(() => {
    fetchProducts();
    fetchCartItems();
  }, []);

  return (
    <>

      {/* 🛍️ Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Our Latest Sneakers</h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Trendy, stylish and comfortable shoes for every step
          </p>
        </div>

        {products.length === 0 ? (
          <p className="text-center text-gray-500">No products found</p>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 border border-gray-200 flex flex-col"
              >
                <div
                  className="h-60 overflow-hidden rounded-t-xl cursor-pointer"
                  onClick={() => navigate('/details', { state: product })}
                >
                  <img
                    src={`http://127.0.0.1:8000${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex flex-col flex-grow justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-800">{product.name}</h3>
                    <p className="text-gray-700 text-base sm:text-lg">₹ {product.price}</p>
                  </div>
                  <div className="mt-4 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => navigate("/details", { state: product })}
                      className="w-full sm:w-auto px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
                    >
                      View Details
                    </button>
                    {isInCart(product.id) ? (
                      <button
                        className="w-full sm:w-auto px-4 py-2 bg-green-500 text-white rounded cursor-default"
                        disabled
                      >
                        ✅ Added
                      </button>
                    ) : (
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full sm:w-auto px-4 py-2 bg-red-500 text-white rounded hover:bg-red-400 transition"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;
