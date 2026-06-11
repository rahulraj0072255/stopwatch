import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const [time, setTime] = useState(0); 
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 10); 
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const formatTime = () => {
    const minutes = Math.floor((time / 60000) % 60);
    const seconds = Math.floor((time / 1000) % 60);
    const centiseconds = Math.floor((time / 10) % 100);

    const pad = (num) => String(num).padStart(2, "0");

    return `${pad(minutes)}:${pad(seconds)}:${pad(centiseconds)}`;
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gray-100 font-sans select-none">
      
      {/* Visual Component Frame mimicking your picture upload */}
      <div className="flex flex-col items-center justify-center border-[4px] border-black rounded-[45px] p-12 bg-white min-w-[460px]">
        
        {/* Stopwatch Display Panel */}
        <h1 className="text-7xl font-bold text-gray-700 tracking-wide mb-8 tabular-nums">
          {formatTime()}
        </h1>

        {/* Dynamic Controls Grid */}
        <div className="flex gap-4 w-full justify-between">
          <button
            onClick={() => setIsRunning(true)}
            className="flex-1 bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold text-2xl py-3 px-6 rounded-2xl active:scale-95 transition-all"
          >
            Start
          </button>
          
          <button
            onClick={() => setIsRunning(false)}
            className="flex-1 bg-[#ef4444] hover:bg-[#dc2626] text-white font-bold text-2xl py-3 px-6 rounded-2xl active:scale-95 transition-all"
          >
            Stop
          </button>
          
          <button
            onClick={() => {
              setIsRunning(false);
              setTime(0);
            }}
            className="flex-1 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold text-2xl py-3 px-6 rounded-2xl active:scale-95 transition-all"
          >
            Reset
          </button>
        </div>

      </div>
    </div>
  );
}