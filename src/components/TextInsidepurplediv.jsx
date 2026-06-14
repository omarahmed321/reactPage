import React from "react";

export default function TextInsidepurplediv() {
  return (
    <div className="textInside flex gap-4">
      <p className="bg-[#BEE2FD] rounded-full  w-[33px] h-[33px] flex items-center justify-center ">
        1
      </p>
      <div className="rightSide">
        <p className="font-[400] text-[12px] leading-[120%] uppercase text-[#ABBCFF]">
          step 1
        </p>
        <p className=" font-bold text-[14px] text-white tracking-[1px]">
          Your info
        </p>
      </div>
    </div>
  );
}
