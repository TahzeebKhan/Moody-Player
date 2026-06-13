// App.tsx

import { useState } from "react";

import MoodDetector from "./components/MoodDetector";
import MoodSongs from "./components/MoodSongs";

export type EmotionType =
  | "happy"
  | "sad"
  | "angry"
  | "surprised"
  | "neutral"
  | "fearful"
  | "disgusted"
  | "Detecting...";

export type SongType = {
  _id: string;
  title: string;
  artist: string;
  audio: string;
  mood: string;
};

const App = () => {
  const [songs, setSongs] = useState<
    SongType[]
  >([]);

  const [currentEmotion, setCurrentEmotion] =
    useState<EmotionType>(
      "Detecting..."
    );

  return (
    <div
      className="
        min-h-screen
        bg-[#07010f]
        text-white
        overflow-hidden
        relative
      "
    >
      {/* Background Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-fuchsia-600/30 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-violet-600/30 blur-[140px] rounded-full"></div>

      {/* Main Layout */}
      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          py-6
        "
      >
        <div
          className="
            flex
            flex-col
            xl:flex-row
            gap-6
          "
        >
          {/* LEFT */}
          <MoodDetector
            currentEmotion={
              currentEmotion
            }
            setCurrentEmotion={
              setCurrentEmotion
            }
            setSongs={setSongs}
          />

          {/* RIGHT */}
          <MoodSongs
            currentEmotion={
              currentEmotion
            }
            songs={songs}
          />
        </div>
      </div>
    </div>
  );
};

export default App;