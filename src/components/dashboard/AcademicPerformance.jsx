"use client";
import { useSearchParams } from "next/navigation";
import { studentDetails } from "@/utils/helper";
import StudentProfileCard from "../common/StudentProfileCard";


const PerformancePage = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  // ✅ get correct student
  const student =
    studentDetails.find((item) => item.id === Number(id)) ||
    studentDetails[0]; 

  return <StudentProfileCard data={student} />;
};

export default PerformancePage;
