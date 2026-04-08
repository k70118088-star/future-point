import Navbar from '@/components/common/Navbar'
import Dashboard from '@/components/dashboard/Dashboard'
import Sidebar from '@/components/Sidebar'
import React from 'react'

const page = () => {
  return (
    <div className="w-full flex h-screen">
      <div className="w-[22.5%] z-10 max-w-81.25 max-md:fixed h-screen bg-[#FCFCFC] shadow-[8px_0px_19.1px_0px_#004B8F0D] rounded-r-2xl">
        <Sidebar />
      </div>
      <div className="w-[77.5%] w-full h-fit">
        <Navbar />
        <div className="p-7.5 h-[88.27vh] overflow-y-auto">
            <Dashboard />
        </div>
      </div>
    </div>
  )
}

export default page