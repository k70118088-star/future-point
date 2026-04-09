"use client";
import { students } from "@/utils/helper";
import Image from "next/image";
import Icons from "./Icons";
import { useRouter } from "next/navigation";


const Cards = () => {
  const router = useRouter();
  return (
    <div className="flex gap-6 flex-wrap justify-center sm:justify-start">
      {students.map((student) => (
        <div
          key={student.id}
          onClick={() => router.push(`/dashboard/performance?id=${student.id}`)}
          className="flex flex-col sm:flex-row group transition-all duration-300 ease-in items-center sm:items-start gap-5 sm:gap-7.5 p-5 rounded-2xl hover:shadow-[0px_0px_30.4px_0px_#034D9024] border border-[#02066F33] shadow-sm max-w-123 w-full bg-[#FCFCFC]"
        >
          <Image
            src={student.image}
            alt={student.name}
            width={226}
            height={218}
            className="rounded-lg group-hover:scale-105 group-hover:transition-all group-hover:duration-700 group-hover:ease-in-out min-w-56.5 h-54.5 object-cover"
          />

          {/* Content */}
          <div className="flex flex-col gap-5 w-full">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center bg-[#7D80E01A] w-12 h-12 rounded-full">
                <Icons icon={"student"} />
              </div>
              <p className="flex flex-col text-[#050505]/70 font-normal text-sm leading-[160%]">
                Student Name:
                <span className="text-[#050505] font-medium pt-0.75 text-base leading-[160%]">
                  {student.name}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center bg-[#7D80E01A] w-12 h-12 rounded-full">
                <Icons icon={"class"} />
              </div>
              <p className="flex flex-col text-[#050505]/70 font-normal text-sm leading-[160%]">
                Class:
                <span className="text-[#050505] font-medium pt-0.75 text-base leading-[160%]">
                  {student.class}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center bg-[#7D80E01A] w-12 h-12 rounded-full">
                <Icons icon={"phone"} />
              </div>
              <p className="flex flex-col text-[#050505]/70 font-normal text-sm leading-[160%]">
                Phone No:
                <span className="text-[#050505] font-medium pt-0.75 text-base leading-[160%]">
                  {student.phone}
                </span>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;