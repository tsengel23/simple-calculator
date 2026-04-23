import Image from "next/image";
import { Calculator } from "./_components/Calculator";

export default function Home() {
  return (
    <div className="w-screen h-screen border flex justify-center items-center bg-gray-50 ">
      <Calculator />
    </div>
  );
}
