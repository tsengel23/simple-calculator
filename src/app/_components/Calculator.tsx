"use client";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Calculator = () => {
  const [display, setDisplay] = useState<string>("0");
  // const [memory, setMemory] = useState([]);
  const [stored, setStored] = useState<number | null>(null);
  const [op, setOp] = useState<"+" | "-" | "*" | "÷" | null>(null);
  const [isNewInput, setIsNewInput] = useState(false);
  // const maxDigit = 12;
  return (
    <main className="w-120 h-fil border rounded-2xl bg-white shadow p-6">
      <h1 className="text-purple-500 font-medium text-xl">
        mon_KALKULATOR v.01{" "}
      </h1>
      <div className="w-full h-30 border border-black shadow mt-7 rounded-lg text-right p-2 tabular-nums overflow-x-auto whitespace-nowrap no-scrollbar">
        <span className="text-6xl  ">{display}</span>

        <Separator className="mt-4" />
        <span className="text-sm">{display}</span>
      </div>
      <div className="mt-15 border h-100 rounded-xl border-black grid grid-cols-5 gap-3 p-5">
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "7";
              return prev === "0" ? "7" : prev + "7";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          7
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "8";
              return prev === "0" ? "8" : prev + "8";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          8
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "9";
              return prev === "0" ? "9" : prev + "9";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          9
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (prev === "0") {
                return prev;
              }
              if (prev[0] === "-") {
                return prev.slice(1);
              }
              return "-" + prev;
            });
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-400"
        >
          +/-
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (prev.length > 1) {
                return prev.slice(0, -1);
              }
              return "0";
            });
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-400"
        >
          →
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "4";
              return prev === "0" ? "4" : prev + "4";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100 "
        >
          4
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "5";
              return prev === "0" ? "5" : prev + "5";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          5
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "6";
              return prev === "0" ? "6" : prev + "6";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          6
        </button>
        <button
          onClick={() => {
            setStored(Number(display));
            setOp("*");
            setIsNewInput(true);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-400"
        >
          *
        </button>
        <button
          onClick={() => {
            setStored(Number(display));
            setOp("÷");
            setIsNewInput(true);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-400"
        >
          ÷
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "1";
              return prev === "0" ? "1" : prev + "1";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          1
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "2";
              return prev === "0" ? "2" : prev + "2";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          2
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "3";
              return prev === "0" ? "3" : prev + "3";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          3
        </button>
        <button
          onClick={() => {
            setStored(Number(display));
            setOp("-");
            setIsNewInput(true);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-400"
        >
          -
        </button>
        <button
          onClick={() => {
            if (stored === null || op === null) return;
            const current = Number(display);

            let result = 0;
            if (op === "+") result = stored + current;
            else if (op === "-") result = stored - current;
            else if (op === "*") result = stored * current;
            else if (op === "÷") {
              if (current === 0) {
                setDisplay("Err");
                setStored(null);
                setOp(null);
                setIsNewInput(true);
                return;
              }
              result = stored / current;
            }

            setDisplay(String(result));
            setStored(null);
            setOp(null);
            setIsNewInput(true);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium row-span-2 bg-blue-300"
        >
          =
        </button>
        <button
          onClick={() => {
            setDisplay("0");
            setStored(null);
            setOp(null);
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-red-200 "
        >
          C
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) return "0";
              return prev === "0" ? "0" : prev + "0";
            });
            setIsNewInput(false);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          0
        </button>
        <button
          onClick={() => {
            setDisplay((prev) => {
              if (isNewInput) {
                setIsNewInput(false);
                return "0.";
              }
              if (prev.includes(".")) return prev;
              return prev + ".";
            });
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-100"
        >
          .
        </button>
        <button
          onClick={() => {
            setStored(Number(display));
            setOp("+");
            setIsNewInput(true);
          }}
          type="button"
          className="border w-full h-full border-black rounded-sm flex justify-center items-center text-2xl font-medium bg-gray-400"
        >
          +
        </button>
      </div>
    </main>
  );
};
