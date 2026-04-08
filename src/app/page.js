"use client"
import Link from "next/link";

export default function Home() {
  return (
         <>
         <Link href={"/dashboard/dashboard"}>
        <button >Go To Dashboard</button>
        </Link>
         </>
  );
}
