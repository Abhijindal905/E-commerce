import { useNavigate } from "react-router-dom";
import axiosInstance from "../Helpers/axiosInstance";
import { useEffect, useRef, useState } from "react";

function Header({ cart = [] }) {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "User";
  const userInitial = username[0]?.toUpperCase() || "U";
  const isLoggedIn = !!localStorage.getItem("access");

  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your account?")) return;
    try {
      await axiosInstance.delete("delete_account/");
      localStorage.clear();
      navigate("/login");
    } catch (err) {
      console.error("Error deleting account:", err.response?.data || err.message);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold text-blue-600 tracking-wide cursor-pointer"
        >
          👟 ShoeStore
        </div>

        <div className="flex items-center space-x-6">
          {/* Cart */}
          <div
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer hover:scale-110 transition-transform"
          >
            <span className="text-3xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </div>

          {/* User dropdown */}
          {isLoggedIn && (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="w-10 h-10 rounded-full bg-blue-600 text-white font-semibold flex items-center justify-center hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                {userInitial}
              </button>

              {/* Dropdown menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden animate-fadeIn">
                  <div className="px-4 py-2 text-gray-700 font-semibold border-b">
                    {username}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    🔓 Logout
                  </button>
                  <button
                    onClick={handleDelete}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-100"
                  >
                    ❌ Delete Account
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
