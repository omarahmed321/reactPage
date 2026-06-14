import React from "react";
import backgroundPhoto from "./assets/background.png";
import TextInsidepurplediv from "./components/TextInsidepurplediv";
import LeftSide from "./components/LeftSide";
import RightSide from "./components/RightSide";
export default function App() {
  return (
    <div className="bg-[#EFF5FF] w-full h-dvh flex justify-center items-center">
      <main className="bg-[#FFFFFF] w-[940px] h-[600px] shadow-[0_25px_40px_-20px_rgba(0,0,0,0.09)] p-4 flex">
        <LeftSide />
        <RightSide />
      </main>
    </div>
  );
}
