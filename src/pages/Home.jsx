import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { useLocation } from "react-router-dom";

import japanesemusic from "../assets/japanesemusic.mp3";
import islandScene from "../assets/3d/island.glb";
import { HomeInfo } from "../components";
import { soundoff, soundon } from "../assets/icons";
import NewIsland from "../models/NewIsland";

// Kept across visits to the Home page so the model is only downloaded once.
let cachedModelUrl = null;

// Downloads the model while reporting real byte progress (0-90%).
// The last 10% covers parsing the model and putting it on screen.
const useModelDownload = (src) => {
  const [url, setUrl] = useState(cachedModelUrl);
  const [progress, setProgress] = useState(cachedModelUrl ? 90 : 0);

  useEffect(() => {
    if (cachedModelUrl) return;
    let cancelled = false;

    const finish = (finalUrl) => {
      cachedModelUrl = finalUrl;
      if (!cancelled) {
        setProgress(90);
        setUrl(finalUrl);
      }
    };

    (async () => {
      try {
        const res = await fetch(src);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        // With compressed responses content-length is the compressed size,
        // so it can't be compared with the bytes we receive.
        const total = res.headers.get("content-encoding")
          ? 0
          : Number(res.headers.get("content-length")) || 0;

        if (!res.body || !total) {
          const blob = await res.blob();
          return finish(URL.createObjectURL(blob));
        }

        const reader = res.body.getReader();
        const chunks = [];
        let received = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          if (!cancelled) setProgress(Math.min(90, (received / total) * 90));
        }
        finish(URL.createObjectURL(new Blob(chunks, { type: "model/gltf-binary" })));
      } catch {
        // Fall back to letting the 3D loader fetch the file itself.
        finish(src);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [src]);

  return { url, progress };
};

const LoaderOverlay = ({ progress, preparing }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-blue-900/80 backdrop-blur-sm">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="#1a365d"
            strokeWidth="8"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="#60a5fa"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform={`rotate(-90 60 60)`}
            style={{ transition: "stroke-dashoffset 0.2s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white text-xl font-bold">{Math.round(progress)}%</span>
        </div>
      </div>
      <p className="text-white mt-4 font-medium">
        {preparing ? "Preparing island..." : "Loading island..."}
      </p>
    </div>
  );
};

const Home = () => {
  // Created on first play so the 3.8 MB music file doesn't compete with the model download.
  const audioRef = useRef(null);
  const location = useLocation();

  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [currentStage, setCurrentStage] = useState(1);
  const [visible, setVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const { url: modelUrl, progress } = useModelDownload(islandScene);

  useEffect(() => {
    if (isPlayingMusic) {
      if (!audioRef.current) {
        audioRef.current = new Audio(japanesemusic);
        audioRef.current.loop = true;
      }
      audioRef.current.play().catch(() => setIsPlayingMusic(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlayingMusic]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      setIsPlayingMusic(false);
    };
  }, [location]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentStage((prev) => (prev < 4 ? prev + 1 : 1));
        setVisible(true);
      }, 2000);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleLoaded = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <section className="w-full h-screen relative">
      {/* Canvas */}
      <Canvas className="w-full h-screen" style={{ backgroundColor: "darkblue" }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={1} />
          <hemisphereLight skyColor="#ffffff" groundColor="#000000" intensity={1} />
          <OrbitControls enableZoom enablePan enableRotate />
          {modelUrl && (
            <NewIsland url={modelUrl} onLoaded={handleLoaded} position={[0, 0, 0]} />
          )}
        </Suspense>
      </Canvas>

      {/* Loading Overlay - appears on top of the Canvas */}
      {isLoading && <LoaderOverlay progress={progress} preparing={!!modelUrl} />}

      {/* Sound Button */}
      <div className="absolute bottom-5 left-5 z-[100] p-2 bg-white/10 backdrop-blur-sm rounded-full">
        <img
          src={isPlayingMusic ? soundon : soundoff}
          alt="jukebox"
          onClick={() => setIsPlayingMusic(!isPlayingMusic)}
          className="w-8 h-8 cursor-pointer object-contain"
        />
      </div>

      {/* Info Overlay */}
      {visible && (
        <div className="absolute top-28 w-full flex justify-center items-center z-[100] transition-all duration-1000 ease-in-out">
          <HomeInfo currentStage={currentStage} />
        </div>
      )}
    </section>
  );
};

export default Home;