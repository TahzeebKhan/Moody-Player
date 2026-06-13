// MoodDetector.tsx

import * as faceapi from "face-api.js";

import axios from "axios";

import { useEffect, useRef, useState } from "react";

import type { EmotionType, SongType } from "../App";

type MoodDetectorProps = {
  currentEmotion: EmotionType;

  setCurrentEmotion: React.Dispatch<React.SetStateAction<EmotionType>>;

  setSongs: React.Dispatch<React.SetStateAction<SongType[]>>;
};

const MoodDetector = ({
  currentEmotion,
  setCurrentEmotion,
  setSongs,
}: MoodDetectorProps) => {
  // Refs
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const streamRef = useRef<MediaStream | null>(null);

  // States
  const [status, setStatus] = useState("Initializing AI...");

  const [error, setError] = useState("");

  const [isModelLoaded, setIsModelLoaded] = useState(false);

  const [isDetecting, setIsDetecting] = useState(false);

  // Emoji
  const getEmoji = () => {
    switch (currentEmotion) {
      case "happy":
        return "😊";

      case "sad":
        return "😔";

      case "angry":
        return "😡";

      case "surprised":
        return "😲";

      case "neutral":
        return "😐";

      case "fearful":
        return "😨";

      case "disgusted":
        return "🤢";

      default:
        return "🤖";
    }
  };

  // Load Models
  const loadModels = async (): Promise<void> => {
    try {
      setStatus("Loading AI Models...");

      const MODEL_URL = "/models";

      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),

        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);

      setIsModelLoaded(true);

      setStatus("AI Ready");
    } catch (error) {
      console.error(error);

      setError("Failed to load AI Models");
    }
  };

  // Webcam
  const startWebcam = async (): Promise<void> => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: 640,
          height: 480,
          facingMode: "user",
        },

        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;

        await videoRef.current.play();
      }

      setStatus("Webcam Active");
    } catch (error) {
      console.error(error);

      setError("Webcam Permission Denied");
    }
  };

  // Detect Emotion
  const detectEmotion = async (): Promise<void> => {
    try {
      if (!videoRef.current) return;

      setIsDetecting(true);

      setStatus("Detecting Mood...");

      const detection = await faceapi
        .detectSingleFace(
          videoRef.current,

          new faceapi.TinyFaceDetectorOptions({
            inputSize: 224,

            scoreThreshold: 0.5,
          }),
        )
        .withFaceExpressions();

      // No Face
      if (!detection) {
        setCurrentEmotion("Detecting...");

        setSongs([]);

        setStatus("No Face Detected");

        setIsDetecting(false);

        return;
      }

      // Emotion
      const expressions = detection.expressions;

      const dominantEmotion = Object.keys(expressions).reduce(
        (prev, current) =>
          expressions[current as keyof typeof expressions] >
          expressions[prev as keyof typeof expressions]
            ? current
            : prev,
      );

      const detectedEmotion = dominantEmotion as EmotionType;

      setCurrentEmotion(detectedEmotion);

      // API
      const response = await axios.get(
        `http://localhost:3000/songs?mood=${detectedEmotion}`,
      );

      const songsData = Array.isArray(response.data)
        ? response.data
        : response.data.songs || [];

      setSongs(songsData);

      setStatus("Mood Detected Successfully");

      setIsDetecting(false);
    } catch (error) {
      console.error(error);

      setStatus("Detection Failed");

      setSongs([]);

      setIsDetecting(false);
    }
  };

  // Init
  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      if (!isMounted) return;

      await loadModels();

      if (!isMounted) return;

      await startWebcam();
    };

    init();

    return () => {
      isMounted = false;

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="w-full xl:w-[38%]">
      <div
        className="
          rounded-[30px]
          border
          border-fuchsia-500/20
          bg-[#0f0618]/90
          p-4
          sm:p-5
          backdrop-blur-2xl
          shadow-[0_0_50px_rgba(192,38,211,0.15)]
        "
      >
        {/* Heading */}
        <div>
          <h1
            className="
              text-2xl
              sm:text-3xl
              font-bold
            "
          >
            AI Mood Detection
          </h1>

          <p
            className="
              text-gray-400
              mt-2
              text-sm
              leading-relaxed
            "
          >
            Look at the camera and let AI detect your mood
          </p>
        </div>

        {/* Camera */}
        <div
          className="
            relative
            mt-6
            rounded-[26px]
            p-[3px]
            bg-gradient-to-r
            from-fuchsia-500
            to-violet-600
            shadow-[0_0_30px_rgba(217,70,239,0.4)]
          "
        >
          <div className="rounded-[24px] overflow-hidden bg-black">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="
                w-full
                h-[260px]
                sm:h-[340px]
                lg:h-[360px]
                object-cover
              "
            />
          </div>

          {/* Live Dot */}
          <div
            className="
              absolute
              top-4
              left-4
              flex
              items-center
              gap-2
              bg-black/60
              px-3
              py-1
              rounded-full
              backdrop-blur-md
              text-xs
            "
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Live AI
          </div>
        </div>

        {/* Mood Card */}
        <div
          className="
            mt-5
            rounded-[24px]
            bg-[#13081f]
            border
            border-fuchsia-500/10
            p-5
          "
        >
          <p className="text-gray-400 text-sm">Mood Detected</p>

          <div className="flex items-center gap-3 mt-3">
            <div
              className="
                w-14
                h-14
                rounded-full
                bg-gradient-to-r
                from-fuchsia-500
                to-violet-600
                flex
                items-center
                justify-center
                text-2xl
                shadow-[0_0_20px_rgba(217,70,239,0.4)]
              "
            >
              {getEmoji()}
            </div>

            <h2
              className="
                text-3xl
                sm:text-4xl
                font-bold
                capitalize
              "
            >
              {currentEmotion}
            </h2>
          </div>

          {/* Tiny Wave */}
          
        </div>

        {/* Button */}
        <button
          onClick={detectEmotion}
          disabled={!isModelLoaded || isDetecting}
          className="
            w-full
            mt-6
            py-4
            rounded-2xl
            bg-gradient-to-r
            from-fuchsia-500
            to-violet-600
            font-semibold
            text-white
            transition-all
            duration-300
            hover:scale-[1.01]
            disabled:opacity-50
            shadow-[0_0_30px_rgba(217,70,239,0.4)]
          "
        >
          {isDetecting ? "Detecting..." : "Detect Mood"}
        </button>

        {/* Bottom Tags */}
        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-4
            gap-3
            mt-6
          "
        >
          {["Real-time AI", "Accurate", "Secure", "Fast"].map((item, index) => (
            <div
              key={index}
              className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  py-3
                  text-center
                  text-xs
                  text-gray-300
                "
            >
              {item}
            </div>
          ))}
        </div>

        {/* Status */}
        <p className="text-center text-gray-400 text-sm mt-5">{status}</p>

        {/* Error */}
        {error && (
          <div
            className="
              mt-4
              rounded-2xl
              bg-red-500/10
              border
              border-red-500/20
              text-red-300
              text-sm
              p-4
              text-center
            "
          >
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default MoodDetector;
