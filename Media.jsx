import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  Play,
  Pause,
  VolumeX,
  GraduationCap,
} from "lucide-react";

// Static illustration from the supplied design, not a live market feed.
const candles = [
  [313, 284],
  [290, 263],
  [262, 281],
  [281, 245],
  [252, 230],
  [235, 254],
  [245, 268],
  [273, 226],
  [233, 197],
  [198, 221],
  [217, 180],
  [184, 204],
  [203, 181],
  [185, 156],
  [146, 179],
  [180, 143],
  [147, 122],
];
function NiftyCard() {
  return (
    <div
      className="chart"
      role="img"
      aria-label="Illustrative NIFTY 50 chart showing 24,812.60, up 1.24 percent. Sample data."
    >
      <svg viewBox="0 0 616 360" aria-hidden="true">
        <defs>
          <linearGradient id="priceShade" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#21c663" stopOpacity=".18" />
            <stop offset="1" stopColor="#21c663" stopOpacity=".03" />
          </linearGradient>
        </defs>
        <rect
          x="35"
          y="23"
          width="52"
          height="52"
          rx="12"
          stroke="#069644"
          strokeWidth="3"
          fill="none"
        />
        <path d="M46 65V51h8v14zm11 0V41h8v24zm11 0V32h8v33z" fill="#08a34b" />
        <g fill="#101723" fontWeight="540">
          <text x="104" y="62" fontSize="36">
            NIFTY 50
          </text>
          <text x="33" y="133" fontSize="52" letterSpacing="-1">
            24,812.60
          </text>
        </g>
        <rect x="388" y="23" width="196" height="50" rx="25" fill="#d4f6e0" />
        <path d="M415 59l15-24 15 24Z" fill="#008a3f" />
        <text x="455" y="59" fontSize="32" fontWeight="550" fill="#00803d">
          +1.24%
        </text>
        <path
          d="M24 322 C100 294 124 332 234 280 S366 260 430 225 S526 209 594 170 V342 H24Z"
          fill="url(#priceShade)"
        />
        <path
          d="M24 322 C100 294 124 332 234 280 S366 260 430 225 S526 209 594 170"
          stroke="#0eaf4b"
          strokeWidth="2.8"
          fill="none"
        />
        {candles.map(([open, close], i) => {
          const y = Math.min(open, close),
            height = Math.abs(close - open);
          return (
            <g
              key={i}
              transform={`translate(${36 + i * 34} ${y})`}
              fill={open > close ? "#0bb54b" : "#f45f45"}
            >
              <rect x="-1.7" y="-12" width="3.4" height={height + 24} />
              <rect x="-10.5" width="21" height={height} rx="1.6" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
export function Teaching() {
  return (
    <div className="art">
      <NiftyCard />
      <img
        src="/lalit-teaching-navy.png"
        fetchPriority="high"
        alt="Lalit Thakur pointing to a candlestick chart"
      />
      <div className="signature">
        <GraduationCap />
        <div>
          Lalit Thakur<small>Stock Market Mentor</small>
        </div>
      </div>
    </div>
  );
}
const clips = [
  ["DfWKs-qTJyz", "Sensex chart walkthrough", "sensex"],
  ["DfkZ47zRGS0", "Bitcoin price action", "bitcoin"],
  ["DfpJdzpRLdF", "Reading support levels in gold", "gold"],
];
function Reel({ id, title, cover, profile }) {
  const ref = useRef();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  function play() {
    const video = ref.current;
    video.muted = true;
    video.play().catch((e) => {
      if (e.name !== "AbortError") setFailed(true);
    });
  }
  function stop() {
    ref.current.pause();
  }
  return (
    <div className="reel">
      <button
        className="preview"
        aria-label={(playing ? "Pause " : "Play ") + title}
        aria-pressed={playing}
        onPointerEnter={(e) => {
          if (
            e.pointerType === "mouse" &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            play();
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") stop();
        }}
        onBlur={stop}
        onClick={() => (playing ? stop() : play())}
      >
        <video
          ref={ref}
          muted
          playsInline
          loop
          preload="none"
          src={"/reels/" + id + ".mp4"}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <img
          className="reel-cover"
          src={"/covers/" + cover + ".jpg"}
          alt=""
          loading="lazy"
          width="1080"
          height="1920"
        />
        <span className="sound">
          <VolumeX size={18} /> 0:10
        </span>
        <span className="play">
          {playing ? <Pause /> : <Play fill="currentColor" />}
        </span>
      </button>
      <a href={profile + "reel/" + id + "/"} target="_blank" rel="noreferrer">
        {failed ? "Watch on Instagram" : title} <ArrowUpRight />
      </a>
    </div>
  );
}
export function Reels({ profile }) {
  return (
    <section className="wrap block-section reels" id="reels">
      <div className="eyebrow">Instagram Reels</div>
      <h2>Inside the classroom</h2>
      <p>Preview a chart lesson or open the full Reel on Instagram.</p>
      <div className="clips">
        {clips.map(([id, title, cover]) => (
          <Reel
            cover={cover}
            key={id}
            id={id}
            title={title}
            profile={profile}
          />
        ))}
      </div>
    </section>
  );
}

export function AcademyVideos() {
  const current = useRef(null);
  function pauseOther(event) {
    const video = event.currentTarget;
    if (current.current !== video) current.current?.pause();
    current.current = video;
  }
  return (
    <section id="academy-videos" aria-labelledby="academy-title">
      <h2 id="academy-title">Academy videos</h2>
      <div className="academy-players">
        {["session-1", "session-2"].map((id, index) => (
          <video
            key={id}
            aria-label={`Academy video ${index + 1}`}
            controls
            playsInline
            preload="none"
            width="478"
            height="850"
            poster={`/academy/${id}.jpg`}
            src={`/academy/${id}.mp4`}
            onPlay={pauseOther}
          />
        ))}
      </div>
    </section>
  );
}
