"use client";

import { videos } from "../data/videos";
import VideoCard from "./VideoCard";

export default function VideoFeed() {
  return (
    <main className="h-dvh w-full snap-y snap-mandatory overflow-y-auto scroll-smooth bg-black md:pl-[220px]">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </main>
  );
}
