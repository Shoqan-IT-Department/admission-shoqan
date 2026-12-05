"use client";

import { useState } from "react";

const VIDEO_SRC = "/uploads/shoqan.mp4";
const VIDEO_POSTER = "/uploads/shoqan-poster.jpg";

export default function VideoComponent() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative w-full overflow-hidden aspect-video">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
        </div>
      )}
      <video
        src={VIDEO_SRC}
        poster={VIDEO_POSTER}
        autoPlay
        controls
        muted
        loop
        playsInline
        style={{
          width: "100%",
          opacity: loading ? 0 : 1,
          transition: "opacity 0.3s",
        }}
        onCanPlay={() => setLoading(false)}
      />
    </div>
  );
}
