import React from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { User } from "../assets";
import { sidebarItems } from "../utils";

const SideBar = ({
  isSidebarOpen,
  toggleSidebar,
  selectedSection,
  setSelectedSection,
}) => {
  return (
    <motion.div
      animate={{ width: isSidebarOpen ? 300 : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-white overflow-hidden shadow-lg h-full"
    >
      {/* Flex container for full height with spacing between nav and profile */}
      <div className="h-full flex flex-col justify-between mx-2 my-2 px-5 py-5 rounded-2xl bg-white">
        {/* Top Section */}
        <div>
          {/* Sidebar Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-800">Dashboard</h2>
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X size={20} className="text-gray-600" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="space-y-2">
            {sidebarItems.map((item, index) => {
              const IconComponent = item.icon;
              const isActive = selectedSection === item.id;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedSection(item.id)}
                  className={`w-full text-left flex items-center px-4 py-3 rounded-lg transition-colors ${isActive
                      ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                    }`}
                >
                  <IconComponent size={20} className="mr-3" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Section - User Profile */}
        {isSidebarOpen && (
          <div className="mt-6">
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
        )}
      </div>
    </motion.div>
  );
};

export default SideBar;
