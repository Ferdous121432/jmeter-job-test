import React, { JSX } from "react";

const blurredShapes = [
  {
    top: "top-[-248px]",
    left: "left-[762px]",
    bg: "bg-[#b9d0ff]",
  },
  {
    top: "top-[108px]",
    left: "left-[-506px]",
    bg: "bg-[#b9d0ff]",
  },
  {
    top: "top-[368px]",
    left: "left-[155px]",
    bg: "bg-[#cae0ff]",
  },
  {
    top: "top-[506px]",
    left: "left-[1008px]",
    bg: "bg-[#aef3f9]",
  },
];

export const BgGradiant = (): JSX.Element => {
  return (
    <div className="fixed -z-30 h-screen w-screen overflow-hidden bg-[#e7f2f5]">
      {blurredShapes.map((shape, index) => (
        <div
          key={`blur-shape-${index}`}
          className={`${shape.top} ${shape.left} ${shape.bg} absolute h-[957px] w-[578px] rotate-[17.69deg] rounded-[288.97px/478.58px] blur-[257px]`}
        />
      ))}
    </div>
  );
};
