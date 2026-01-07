
import { useState, useRef, useEffect } from "react";
import "./Sliderall.css";

import { IoPlayOutline } from "react-icons/io5";
import { HiOutlineArrowSmallRight } from "react-icons/hi2";
import { HiOutlineArrowSmallLeft } from "react-icons/hi2";

import video1 from "../assets/videos/video1.mp4";
import video2 from "../assets/videos/video2.mp4";
import video3 from "../assets/videos/video3.mp4";
import video4 from "../assets/videos/video4.mp4";
import video5 from "../assets/videos/video5.mp4";
import video6 from "../assets/videos/video6.mp4";
import video7 from "../assets/videos/video7.mp4";

const AllVideos = [
  { id: 1, src: video1, title: "Heros", category: "event" },
  { id: 2, src: video2, title: "Luxury Decor", category: "decor" },
  { id: 3, src: video3, title: "Stage Setup", category: "stage" },
  { id: 4, src: video4, title: "Wedding Decor", category: "wedding" },
  { id: 5, src: video5, title: "Event Moments", category: "event" },
  { id: 6, src: video6, title: "Celebrity Videos", category: "celebrity" },
  { id: 7, src: video7, title: "Grand Wedding", category: "wedding" }
];

const VideoSlider = ({ category = "all" }) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const startX = useRef(0);

  /* RESPONSIVE LOGIC */
  useEffect(() => {
    const resize = () => {
      setVisible(window.innerWidth <= 768 ? 1 : 3);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const videos =
    category === "all"
      ? AllVideos
      : AllVideos.filter(v => v.category === category);

  const maxIndex = Math.max(videos.length - visible, 0);

  useEffect(() => setIndex(0), [category, visible]);

  const prev = () => index > 0 && setIndex(index - 1);
  const next = () => index < maxIndex && setIndex(index + 1);

  /* SWIPE */
  const touchStart = e => (startX.current = e.touches[0].clientX);
  const touchEnd = e => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  return (
    <div className="carousel-container">
      <button className="arrow left" onClick={prev} disabled={index === 0}><HiOutlineArrowSmallLeft/></button>

      <div
        className="carousel-window"
        onTouchStart={touchStart}
        onTouchEnd={touchEnd}
      >
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
        >
          {videos.map(video => (
            <VideoCard key={video.id} video={video} visible={visible} />
          ))}
        </div>
      </div>

      <button className="arrow right" onClick={next} disabled={index === maxIndex}><HiOutlineArrowSmallRight /></button>
       <div className="dots">
       {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
             onClick={() => setIndex(i)}
         />
        ))}
       </div>
    </div>
  );
};

export default VideoSlider;

/* VIDEO CARD */

const VideoCard = ({ video, visible}) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    videoRef.current.play();
    setPlaying(true);
  };

  const pause = () => {
    videoRef.current.pause();
    setPlaying(false);
  };

  return (
    <div className="card" onMouseEnter={play} onMouseLeave={pause} style={{ flex: `0 0 ${100 / visible}%` }}>
      <div className="video-box">
        <video ref={videoRef} src={video.src} muted playsInline />

        {!playing && <div className="play-btn"><IoPlayOutline /></div>}
        {playing && <div className="title">{video.title}</div>}
      </div>
    </div>
  );
};
