import React, { useCallback, useEffect, useRef, useState } from "react";

export const PasswordGenerator = () => {
  const [lengthTracker, setLengthTracker] = useState(8);
  const [numberChecker, setNumberChecker] = useState(false);
  const [charChecker, setCharChecker] = useState(false);
  const [passwordValue, setPasswordValue] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  const referenceObject = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberChecker) str += "0123456789";
    if (charChecker) str += "!@#$%^&*";

    for (let i = 0; i < lengthTracker; i++) {
      const charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPasswordValue(pass);
  }, [lengthTracker, numberChecker, charChecker]);

  const copyPasswordClipBoard = useCallback(() => {
    const textToCopy = referenceObject.current?.value || passwordValue;

    if (!textToCopy) return;

    referenceObject.current?.focus();
    referenceObject.current?.select();

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopyMessage("Copied");
      setTimeout(() => setCopyMessage(""), 1500);
    });
  }, [passwordValue]);

  // passwordGenerator()  can't call like this once we use hook
  useEffect(()=>{
    passwordGenerator()
  },[lengthTracker, numberChecker, charChecker, passwordGenerator])

  return (
    <div className="flex items-center justify-center flex-coliumn">
      <div className="w-150 h-40 mt-3">
        <div className=" bg-gray-300 p-4 gap-3 rounded-3xl shadow-inner flex justify-evenly items-center flex-wrap">
          <h1 className="text-center text-3xl font-bold mb-2">
            Password Generator
          </h1>
          <input
            type="text"
            placeholder="Password"
            value={passwordValue}
            className="bg-white h-12 w-100 p-2 rounded-xl text-red-500 text-2xl outline-none border-none"
            readOnly
            ref={referenceObject}
          />
          <button
            onClick={copyPasswordClipBoard}
            className="pl-5 pr-5 pt-2 pb-2 bg-green-300 text-black text-2xl font-bold rounded-xl cursor-pointer"
          >
            Copy
          </button>
          {copyMessage && <p className="text-green-700 font-semibold">{copyMessage}</p>}
          <input
            type="range"
            min={0}
            max={50}
            value={lengthTracker}
            onChange={(event) => setLengthTracker(event.target.value)}
          />
          <label>Length : {lengthTracker}</label>
          <input
            type="checkbox"
            defaultChecked={numberChecker}
            onChange={() => setNumberChecker((prev) => !prev)}
          />
          Number
          <input
            type="checkbox"
            defaultChecked={charChecker}
            onChange={() => setCharChecker((prev) => !prev)}
          />
          Character
          <button className="p-4 text-2xl">Generate</button>
        </div>
      </div>
    </div>
  );
};
