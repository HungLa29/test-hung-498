"use client";

import { Heart, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";

interface Props {
  likes: number;
}

const actionButtonClass =
  "flex h-[65px] w-[55px] cursor-pointer flex-col items-center justify-center gap-1.5 border-none bg-transparent text-white transition duration-200 hover:scale-110";

export default function VideoActions({ likes }: Props) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
    setIsLiked((prev) => !prev);
  };

  return (
    <div className="flex flex-col items-center gap-4.5">
      <button
        type="button"
        className={`${actionButtonClass} ${isLiked ? "text-[#ff3040] scale-105" : "text-white"}`}
        onClick={handleLike}
        aria-pressed={isLiked}
        aria-label={isLiked ? "Bỏ thích video" : "Thích video"}
      >
        <Heart
          size={32}
          fill={isLiked ? "#ff3040" : "none"}
          color={isLiked ? "#ff3040" : "currentColor"}
          className={isLiked ? "drop-shadow-none" : ""}
        />
        <span className={`text-xs font-semibold ${isLiked ? "text-[#ff3040]" : "text-white"}`}>
          {likeCount}
        </span>
      </button>

      <button className={actionButtonClass}>
        <MessageCircle size={32} />
        <span className="text-xs font-semibold">24</span>
      </button>

      <button className={actionButtonClass}>
        <Share2 size={32} />
        <span className="text-xs font-semibold">Share</span>
      </button>
    </div>
  );
}
