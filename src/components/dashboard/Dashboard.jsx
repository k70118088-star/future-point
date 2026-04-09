import React from "react";
import Cards from "../common/Cards";

const Dashboard = () => {
  return (
    <div>
      <div className="shadow-[8px_8px_48px_8px_#00000014] rounded-2xl object-cover w-full bg-center bg-no-repeat h-69.25" style={{ backgroundImage: `url('/assets/bg-img.png')` }}>
      <div className='flex justify-between items-center'>
          <div className=' xl:py-0 py-10 pl-0 xl:pl-13.75 flex items-center w-full justify-center xl:items-start flex-col'>
            <span className='font-normal sm:pt-0 pt-2 text-xl leading-[100%] tracking-[0%] text-[#FFFFFFCC]'>September 6,  2023</span>
            <h1 className='sm:px-0 px-5 pt-3 sm:pt-1.5 pb-3 sm:pb-2 text-center sm:text-left font-semibold text-2xl sm:text-3xl md:text-[40px] leading-[130%] tracking-[0%] text-[#FCFCFC]'>Welcome, Rajpal Singh!</h1>
            <p className='font-normal text-base sm:max-w-full max-w-60 text-center sm:text-left leading-[160%] tracking-[0%] text-[#FFFFFFCC]'>Always stay updated in your Parent portal.</p>
          </div>
          <img src="/assets/images/img.png" alt="image" className="hidden min-[1385px]:block" />
        </div>
         </div>
      <div>
        <h2 className="my-7.5 text-[#050505] font-semibold text-[38px] leading-[130%]">My Students</h2>
        <div >
           <Cards />
        </div>
      </div>
   
    </div>
  );
};

export default Dashboard;
