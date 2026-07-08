import React, { useState } from "react";

export const SimpleCount = () => {
  const [count, setCount] = useState(0)
  const addValue = () => {
    if (count <= 20) {
      setCount(prevcount=>prevcount + 1);
      setCount(prevcount=>prevcount + 1);
      setCount(prevcount=>prevcount + 1);
      
      
    }
  };
  const removeValue = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div>
      <div className="flex justify-center align-sub gap-2 m-8">
        <button
          className="p-4 bg-amber-500 rounded-2xl cursor-pointer"
          onClick={addValue}
        >
          AddCount {count}
        </button>
        <button
          className="p-4 bg-amber-500 rounded-2xl cursor-pointer"
          onClick={removeValue}
        >
          RemoveCount {count}
        </button>
      </div>
    </div>
  );
};

