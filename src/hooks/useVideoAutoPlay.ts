import { RefObject, useEffect } from "react";

export function useVideoAutoPlay(
  videoRef: RefObject<HTMLVideoElement | null>
){

  useEffect(()=>{
    
    const videoElement = videoRef.current;
    if(!videoElement) return;
    const observer = new IntersectionObserver(
      ([entry])=>{
        if(entry.isIntersecting){
          videoElement.play();
        }else{
          videoElement.pause();
        }
      },
      {
        threshold:0.7
      }
    );
    observer.observe(videoElement);
    return ()=>{
      observer.unobserve(videoElement);
    };

  },[videoRef]);


}