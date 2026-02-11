import React from "react";
import { Menu } from "lucide-react";
import { User } from "../assets";

const NavBar = ({ isSidebarOpen, toggleSidebar }) => {
  return (
    <div className="bg-white shadow-sm border-b border-gray-200 transition-all duration-300 ease-in-out">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          {!isSidebarOpen && (
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu size={20} className="text-gray-600" />
            </button>
          )}
          <h1 className="text-lg font-semibold text-gray-800">Welcome Back!</h1>
        </div>

        <div className="flex items-center p-3">
          <div>
            <img
              src={User}
              alt=""
              className="rounded-full w-11 h-11"
            />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-800">John Doe</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
