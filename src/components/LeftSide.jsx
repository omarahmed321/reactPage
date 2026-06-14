import React from "react";
import TextInsidepurplediv from "./TextInsidepurplediv";

export default function LeftSide() {
  return (
    <div className=" w-68.5 h-full bg-[url('./assets/background.png')] bg-no-repeat pl-8 pt-10">
      <div className="allText flex flex-col gap-8">
        <TextInsidepurplediv />
        <TextInsidepurplediv />
        <TextInsidepurplediv />
        <TextInsidepurplediv />
      </div>
    </div>
  );
}
