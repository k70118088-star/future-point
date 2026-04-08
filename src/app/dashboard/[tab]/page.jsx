"use client";
import Navbar from '@/components/common/Navbar'
import Dashboard from '@/components/dashboard/Dashboard'
import Notifications from '@/components/dashboard/Notifications'
import Sidebar from '@/components/Sidebar'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

const page = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full flex h-screen overflow-hidden">
      
      {/* Sidebar */}
      <div
        className={`w-[22.5%] max-w-81.25 h-screen bg-[#FCFCFC] shadow-[8px_0px_19.1px_0px_#004B8F0D] rounded-r-2xl
        max-xl:fixed max-xl:top-0 max-xl:left-0 max-xl:z-50 max-xl:w-[360px]
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "max-xl:-translate-x-full"}
        `}
      >
        <Sidebar />
      </div>

      {/* Overlay (only below xl) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 xl:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="w-[77.5%] w-full h-fit max-xl:w-full">
        
        {/* Navbar */}
        <div className="flex items-center">
          {/* Menu Button (only below xl) */}
          <button
            className="xl:hidden p-3"
            onClick={() => setOpen(true)}
          >
            ☰
          </button>

          <Navbar />
        </div>

        {/* Content */}
        <div className="p-7.5 h-[88.27vh] overflow-y-auto">
          {pathname === "/dashboard/dashboard" ? (
            <Dashboard />
          ) : pathname === "/dashboard/notification" ? (
            <Notifications />
          ) : (
            'something went wrong'
          )}
        </div>
      </div>
    </div>
  )
}

export default page;
