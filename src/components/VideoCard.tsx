"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { Video } from "../types/video";
import { useVideoAutoPlay } from "../hooks/useVideoAutoPlay";
import VideoActions from "./VideoActions";

interface Props {
  video: Video;
}

export default function VideoCard({ video }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useVideoAutoPlay(videoRef);

  const handleVideoClick = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  return (
    <section className="relative flex h-dvh snap-start items-center justify-center bg-black">
      <div className="relative h-dvh w-full overflow-hidden bg-black md:aspect-9/16 md:h-[min(100dvh,calc((100vw-220px)*16/9))] md:w-auto">
        <video
          className="h-full w-full object-cover"
          ref={videoRef}
          src={video.videoUrl}
          loop
          muted
          playsInline
          onClick={handleVideoClick}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        <div className="absolute bottom-24 flex w-full items-end justify-between px-5 text-white md:bottom-10">
          <div className="max-w-65 pr-4">
            <h3 className="mb-2.5 font-semibold">{video.authorName}</h3>
            <p className="text-sm leading-5">{video.description}</p>
          </div>

          <VideoActions likes={video.likesCount} />
        </div>

        {!isPlaying && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10 transition duration-200">
            <div className="rounded-full border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md md:p-5">
              <Play className="h-8 w-8 fill-current text-white md:h-10 md:w-10" />
            </div>
          </div>
        )}

        {isPlaying && (
          <div className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/15 bg-black/35 p-2 shadow-lg backdrop-blur-md md:right-6 md:top-6">
            <Pause className="h-4 w-4 text-white md:h-5 md:w-5" />
          </div>
        )}
      </div>
    </section>
  );
}
