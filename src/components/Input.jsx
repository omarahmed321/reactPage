import React from "react";

export default function Input() {
  return (
    <label className=" text-[14px] ">
      Name
      <input
        type="text"
        placeholder="e.g. Stephen King"
        className="w-full placeholder-[#9699AA] text-[16px] font-medium p-3 rounded-[8px] border border-[#D6D9E6] mt-2 focus:outline-none focus:border-gray-700 transition"
      />
    </label>
  );
}
