import React, { useState } from "react";
import { FaHome, FaUserGraduate, FaChartBar, FaCog } from "react-icons/fa";

export default function Sidebar({ onNavigate }) {
  const [open, setOpen] = useState(true);

  // ✅ Sidebar items with icons
  const menuItems = [
    { name: "Overview", icon: <FaHome /> },
    { name: "Students", icon: <FaUserGraduate /> },
    { name: "Reports", icon: <FaChartBar /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  return (
    <div
      className={`bg-gray-900 text-white h-screen transition-all duration-300 ${
        open ? "w-64" : "w-16"
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <h2 className={`font-bold text-lg ${!open && "hidden"}`}>Dashboard</h2>
        <button
          onClick={() => setOpen(!open)}
          className="bg-gray-700 p-2 rounded hover:bg-gray-600"
        >
          {open ? "⏪" : "⏩"}
        </button>
      </div>

      {/* Menu */}
      <ul className="mt-6 space-y-2">
        {menuItems.map((item) => (
          <li
            key={item.name}
            onClick={() => onNavigate(item.name.toLowerCase())}
            className="flex items-center gap-3 cursor-pointer hover:bg-gray-700 p-3 rounded mx-2 text-sm"
          >
            <span className="text-xl">{item.icon}</span>
            {open && <span>{item.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
