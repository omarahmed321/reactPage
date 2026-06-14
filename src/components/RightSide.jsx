import React from "react";
import Input from "./Input";

export default function RightSide() {
  return (
    <div className=" mt-[31px] h-[553px] w-[450px] ml-25 ">
      <h1 className=" text-[#022959] text-[32px] font-bold m-0">
        Personal info
      </h1>
      <p className=" text-[#9699AA] text-[16px]">
        Please provide your name, email address, and phone number.
      </p>
      <div className="inputs mt-10 flex flex-col gap-6">
        <Input />
        <Input />
        <Input />
      </div>
      <button className="mt-20 w-[123px] h-12 bg-[#022959] rounded-[8px] text-white font-[500] text-[16px] ml-auto block">
        Next Step
      </button>
    </div>
  );
}
