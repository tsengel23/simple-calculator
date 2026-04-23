import Image from "next/image";
import { Calculator } from "./_components/Calculator";

export default function Home() {
  return (
    <div className="w-screen h-screen border border-red-500 flex justify-center items-center bg-gray-50 ">
      <Calculator />
    </div>
  );
}
