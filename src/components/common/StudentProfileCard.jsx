"use client";
import React from "react";
import Icons from "./Icons";
import Image from "next/image";

const StudentProfileCard = ({ data }) => {
  return (
    <div className="w-full">

      {/* Stats */}
      <div className="w-full pb-7.5 grid grid-cols-1 md:grid-cols-2 min-[1750px]:grid-cols-3 min-[1900px]:grid-cols-4 gap-4 sm:gap-6 lg:gap-7.5">
        {data.stats.map((item, i) => (
          <div
            key={i}
            className="flex bg-[#FCFCFC] border border-[#CCDBE9] rounded-xl items-center min-w-full sm:min-w-[48%] lg:min-w-90.25 w-full justify-between p-4.5 hover:shadow-[0px_4px_0px_0px_#004B8F]"
          >
            <div>
              <h3 className="text-[#02066F] font-semibold text-[24px] sm:text-[28px] lg:text-[32px] leading-[160%]">
                {item.value}
              </h3>
              <p className="pt-0.75 opacity-70 text-[#050505] text-sm sm:text-base leading-[160%]">
                {item.title}
              </p>
            </div>
            <div className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] lg:w-[75.16px] lg:h-[75.16px] rounded-full flex items-center justify-center bg-[#7D80E01A]">
              <Icons icon={item.icon} />
            </div>
          </div>
        ))}
      </div>

      {/* Profile */}
      <div className="w-full bg-[#FCFCFC] border border-[#02066F33] rounded-2xl p-4 sm:p-6 lg:p-7.5 flex flex-col min-[1600px]:flex-row gap-6 lg:gap-9">
        
        <img
          src={data.profile.image}
          alt="student"
          className="w-full md:w-[350px] lg:w-[483px] h-auto lg:h-[498px] rounded-xl object-cover"
        />

        <div className="flex pt-6 lg:pt-[47px] flex-col w-full">
          
          {/* Name */}
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-lg sm:text-xl font-semibold text-[#050505]">
              {data.profile.name}
            </h2>
            <span className="text-xs px-3 py-1 border border-blue-500 text-blue-500 rounded-full">
              {data.profile.class}
            </span>
          </div>

          {/* Details */}
          <div className="pt-6 lg:pt-7.5 grid grid-cols-1 sm:grid-cols-2 min-[1900px]:grid-cols-3 mt-4 lg:mt-6">
            {data.profile.details.map((item, i) => (
              <div key={i} className="flex min-w-0 mb-8 sm:mb-10 lg:mb-12 items-center gap-3 sm:gap-4.5">
                <div className="bg-[#7D80E01A] w-16 h-16 sm:w-18 sm:h-18 lg:w-21.5 lg:h-21.5 rounded-full flex items-center justify-center">
                  <Icons icon={item.icon} className={"w-10 h-10 lg:w-13.75 lg:h-13.75"} />
                </div>
                <div>
                  <p className="text-sm text-[#050505]/70">{item.label}</p>
                  <p className="text-sm sm:text-base font-medium text-[#050505]">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Subjects */}
          <p className="mt-6 lg:mt-10 font-medium text-lg sm:text-xl text-[#050505]">
            Subjects:
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-3 mt-3.5">
            {data.profile.subjects.map((sub, i) => (
              <span
                key={i}
                className="px-4 sm:px-5.25 py-1.5 border border-[#02066F] bg-[#02066F1A] text-[#02066F] opacity-70 rounded-full text-sm sm:text-base"
              >
                {sub}
              </span>
            ))}

            <button className="px-4 py-1 border border-blue-500 text-blue-500 rounded-full text-sm">
              See Daily Schedule
            </button>
          </div>
        </div>
      </div>

      {/* Table + Chart */}
      <div className="w-full flex flex-col xl:flex-row gap-6 lg:gap-7.5">
        
        {/* Table */}
        <div className="bg-[#FCFCFC] w-full mt-7.5 rounded-xl border border-[#CCDBE9] overflow-x-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-5 px-4 sm:px-6">
            <h2 className="font-semibold text-[#050505] text-lg sm:text-2xl">
              {data.exam.title}
            </h2>

            <button className="border border-[#0000F5] text-[#0000F5] text-sm sm:text-base font-medium px-4 sm:w-60.25 h-11 sm:h-13.5 rounded-full flex items-center justify-center gap-2">
              {data.exam.buttonText}
              <span className="rotate-180">^</span>
            </button>
          </div>

          <table className="w-full border-collapse text-xs sm:text-sm min-w-[600px]">
            <thead className="bg-[#0a0f6d] text-white text-xs sm:text-base font-semibold">
              <tr>
                <th className="text-left pl-4 sm:pl-6 py-3 sm:py-5.25">EXAM</th>
                <th className="text-left pl-4 sm:pl-6 py-3 sm:py-5.25">TOTAL MARKS</th>
                <th className="text-left pl-4 sm:pl-6 py-3 sm:py-5.25">MARKS</th>
                <th className="text-left pl-4 sm:pl-6 py-3 sm:py-5.25">STATUS</th>
                <th className="text-left pl-4 sm:pl-6 py-3 sm:py-5.25">GRADE</th>
              </tr>
            </thead>

            <tbody className="bg-white">
              {data.exam.results.map((item, i) => (
                <tr key={i} className="border-b border-[#0000001A]">
                  <td className="pl-4 sm:pl-6 py-3 sm:py-5.75">{item.subject}</td>
                  <td className="pl-4 sm:pl-6 py-3 sm:py-5.75 opacity-70">{item.total}</td>
                  <td className="pl-4 sm:pl-6 py-3 sm:py-5.75 opacity-70">{item.marks}</td>
                  <td className="pl-4 sm:pl-6 py-3 sm:py-5.75 text-[#148E00] opacity-70">{item.status}</td>
                  <td className="pl-4 sm:pl-6 py-3 sm:py-5.75 text-[#02066F]">{item.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Chart */}
        <div className="w-full mt-7.5">
          <h4 className="font-semibold text-lg sm:text-2xl text-[#050505] mb-5 sm:mb-7.5">
            Attendance Data
          </h4>
          <Image
            src={"/assets/images/pie.png"}
            width={752}
            height={516}
            alt="pie"
            className="w-full max-w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Feedback */}
      <div className="mt-7.5 p-4 max-w-296.5 w-full sm:p-6 bg-[#7D80E01A] border border-[#02066F33] rounded-2xl">
        <div className="flex flex-col gap-4">
          <h6 className="font-semibold text-lg sm:text-2xl text-[#050505]">
            Teacher Feedback:
          </h6>
          <p className="text-sm sm:text-base text-[#050505]/70">
            Teachers have consistently praised your child for their exceptional effort and active participation in class...
          </p>

          <ul className="list-disc pl-5 space-y-3">
            <li className="font-semibold text-base sm:text-[18px] text-[#02066F]">
              Engaged Learning:
              <span className="font-normal text-sm sm:text-base text-[#313131]">
                Your child actively engages with the material...
              </span>
            </li>

            <li className="font-semibold text-base sm:text-[18px] text-[#02066F]">
              Collaborative Spirit:
              <span className="font-normal text-sm sm:text-base text-[#313131]">
                They work effectively with peers...
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StudentProfileCard;
