"use client";
import React, { useState } from "react";
import { Trash2, ChevronDown } from "lucide-react";

const Notifications = () => {
  const [data, setData] = useState([
    { id: 1, title: "Today is School Holiday", sub: "15th August Celebration" },
    { id: 2, title: "Today is School Holiday", sub: "15th August Celebration" },
    { id: 3, title: "Today is School Holiday", sub: "15th August Celebration" },
    { id: 4, title: "Today is School Holiday", sub: "15th August Celebration" },
    { id: 5, title: "Today is School Holiday", sub: "15th August Celebration" },
    { id: 6, title: "Today is School Holiday", sub: "15th August Celebration" },
  ]);

  const clearAll = () => setData([]);
  const clearOne = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <div className="w-full max-w-[1535px] mx-auto p-4">
      
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-4">
        
        {/* Clear All */}
        <button
          onClick={clearAll}
          className="flex cursor-pointer items-center gap-2 px-6.75 leading-[160%] py-3.5 border border-[#0000F5] text-[#0000F5] rounded-full hover:bg-blue-50 transition"
        >
          <Trash2 size={17} />
          Clear All
        </button>

        {/* Today Dropdown */}
        <button className="flex cursor-pointer items-center gap-2 px-[24.5px] leading-[160%] py-3.5 border border-[#0000F5] text-[#0000F5] font-medium rounded-full">
          Today
          <ChevronDown size={16} />
        </button>
      </div>

      {/* List */}
      <div className="border border-[#02066F1A] rounded-xl overflow-hidden">
        {data.map((item, index) => (
          <div
            key={item.id}
            className={`flex justify-between items-center px-6 py-4 border border-[#02066F1A] last:border-none hover:bg-gray-100 transition`}
          >
            
            {/* Left Content */}
            <div>
              <h3 className="font-semibold text-lg leading-[160%] text-[#050505]">
                {item.title}
              </h3>
              <p className="text-sm text-[#050505]/70 leading-[160%] mt-1">
                {item.sub}
              </p>
            </div>

            {/* Right Clear */}
            <button
              onClick={() => clearOne(item.id)}
              className="flex cursor-pointer items-center gap-2 text-gray-500 hover:text-black"
            >
              <Trash2 size={16} />
              <span className="text-sm">Clear</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
