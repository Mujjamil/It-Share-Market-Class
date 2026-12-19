import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  Play,
  Pause,
  VolumeX,
  Users,
} from "lucide-react";

export function Teaching({ batchLimit }) {
  return (
    <figure className="art">
      <img
        src="/academy-classroom.jpg"
        width="1402"
        height="1122"
        fetchPriority="high"
        alt="AI-generated classroom scene of Lalit Thakur teaching ten students to read a NIFTY 50 chart"
      />
      <figcaption className="signature">
        <Users aria-hidden="true" size={20} />
        Small batches of up to {batchLimit} students
      </figcaption>
    </figure>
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
  return (
    <section id="academy-videos" aria-labelledby="academy-title">
      <h2 id="academy-title">Academy videos</h2>
      <video
        aria-label="Academy video"
        controls
        playsInline
        preload="none"
        width="478"
        height="850"
        poster="/academy/session-1.jpg"
        src="/academy/session-1.mp4"
      />
    </section>
  );
}
