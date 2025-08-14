"use client";

import { useEffect, useRef } from "react";
import videojs from "video.js";
import type Player from "video.js/dist/types/player";
import type VideoJsPlayerOptions from "video.js/dist/types/player";
import "video.js/dist/video-js.css";

interface VideoPlayerProps {
  options: VideoJsPlayerOptions & {
    sources?: { src: string; type: string }[];
  };
}

export default function VideoPlayer({ options }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<Player | null>(null);

  useEffect(() => {
    if (!playerRef.current && videoRef.current) {
      // Initialize Video.js player
      playerRef.current = videojs(videoRef.current, options, () => {
        console.log("Video.js player is ready!");
      });
    } else if (playerRef.current && options.sources) {
      // Update video source dynamically
      playerRef.current.src(options.sources);
    }

    return () => {
      // Dispose player on unmount
      playerRef.current?.dispose();
      playerRef.current = null;
    };
  }, [options]);

  return (
    <div>
      <video
        ref={videoRef}
        className="video-js vjs-big-play-centered"
        playsInline
      />
    </div>
  );
}
