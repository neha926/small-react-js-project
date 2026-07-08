import React, { useState } from "react";

export const BackgroundChanger = () => {
  const [color, setcolor] = useState("black");
  const getColor = () => {
    const letters = "0123456789ABCDEF";
    let newcolor = "#";
    for (let i = 0; i < 6; i++) {
      newcolor += letters[Math.floor(Math.random() * 16)];
    }
    setcolor(newcolor)
    
  };
  return (
    <div
      className="flex items-center h-screen w-full justify-center"
      style={{ background: color }}
    >
      <button
        className="p-4 rounded-3xl outline-none border-none shadow-inner text-2xl text-center font-bold shadow-black inset-3 duration-100 cursor-pointer text-shadow-cyan-50 bg-green-300 active:border-blue-300"
        onClick={getColor}
      >
        Change
      </button>
    </div>
  );
};
