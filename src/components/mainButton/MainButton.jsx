import React from "react";

export default function MainButton({ text }) {
  return (
    <button className="text-white bg-[#D9176C] border border-[#D9176C] py-3 px-4 rounded-lg w-full">
      {text}
    </button>
  );
}
