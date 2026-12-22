
"use client";

import slide from "@/utils/slide";
import type { Swiper as SwiperType } from "swiper";

type ArrowProps = {
  sliderRef: React.RefObject<
    HTMLDivElement | SwiperType | null
  >;
  hideUntilHover?: boolean
};

function Arrow({
  sliderRef,
  direction,
  hideUntilHover = false
}: ArrowProps & {
  direction: "left" | "right";
}) {
  

  

  const isLeft = direction === "left";

  return (
    <button
      onClick={() => slide(sliderRef, isLeft ? -1 : 1)}
      className={`
        ${hideUntilHover ? `hidden group-hover/imgContainer:flex -translate-y-1/2` : `flex translate-y-1/2`}
        group transition-colors duration-200
        hover:bg-[#f1f1f1] bg-white
        absolute rounded-full top-1/2
        ${isLeft ? "left-1" : "right-1"}
        z-100 border border-custom-grey
        w-10 h-10 justify-center items-center
        shadow-2xl
        cursor-pointer
      `}
    >
      <svg
        className="transition-transform duration-200 group-hover:scale-105"
        width="24"
        height="24"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={
            isLeft
              ? "M7 3L4 6L7 9"
              : "M4.5 3L7.5 6L4.5 9"
          }
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="black"
        />
      </svg>
    </button>
  );
}

export function LeftArrow(props: ArrowProps) {
  return <Arrow {...props} direction="left" />;
}

export function RightArrow(props: ArrowProps) {
  return <Arrow {...props} direction="right" />;
}
