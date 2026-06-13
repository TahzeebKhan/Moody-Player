// MoodSongs.tsx

import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  EmotionType,
  SongType,
} from "../App";

type MoodSongsProps = {
  currentEmotion: EmotionType;
  songs: SongType[];
};

const MoodSongs = ({
  currentEmotion,
  songs,
}: MoodSongsProps) => {
  // =========================
  // STATES
  // =========================
  const [
    playingSongIndex,
    setPlayingSongIndex,
  ] = useState<number | null>(
    null
  );

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [currentTime, setCurrentTime] =
    useState(0);

  const [duration, setDuration] =
    useState(0);

  const [volume, setVolume] =
    useState(1);

  const [isRepeat, setIsRepeat] =
    useState(false);

  // =========================
  // AUDIO REF
  // =========================
  const audioRef =
    useRef<HTMLAudioElement | null>(
      null
    );

  // =========================
  // PLAY SONG
  // =========================
  const playSong = (
    songAudio: string,
    index: number
  ) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(
      songAudio
    );

    audio.volume = volume;

    audio.loop = isRepeat;

    audioRef.current = audio;

    audio.play();

    setPlayingSongIndex(index);

    setIsPlaying(true);

    audio.onloadedmetadata = () => {
      setDuration(audio.duration);
    };

    audio.ontimeupdate = () => {
      setCurrentTime(
        audio.currentTime
      );
    };

    audio.onended = () => {
      if (!isRepeat) {
        handleNextSong();
      }
    };
  };

  // =========================
  // PLAY PAUSE
  // =========================
  const handlePlayPause = (
    songAudio: string,
    index: number
  ) => {
    if (
      playingSongIndex === index &&
      audioRef.current
    ) {
      if (audioRef.current.paused) {
        audioRef.current.play();

        setIsPlaying(true);
      } else {
        audioRef.current.pause();

        setIsPlaying(false);
      }

      return;
    }

    playSong(songAudio, index);
  };

  // =========================
  // NEXT SONG
  // =========================
  const handleNextSong = () => {
    if (songs.length === 0) return;

    const nextIndex =
      playingSongIndex === null
        ? 0
        : (playingSongIndex + 1) %
          songs.length;

    playSong(
      songs[nextIndex].audio,
      nextIndex
    );
  };

  // =========================
  // PREV SONG
  // =========================
  const handlePrevSong = () => {
    if (songs.length === 0) return;

    const prevIndex =
      playingSongIndex === null
        ? 0
        : playingSongIndex === 0
        ? songs.length - 1
        : playingSongIndex - 1;

    playSong(
      songs[prevIndex].audio,
      prevIndex
    );
  };

  // =========================
  // SEEK
  // =========================
  const handleSeek = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const time = Number(
      e.target.value
    );

    if (audioRef.current) {
      audioRef.current.currentTime =
        time;

      setCurrentTime(time);
    }
  };

  // =========================
  // VOLUME
  // =========================
  const handleVolume = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = Number(
      e.target.value
    );

    setVolume(value);

    if (audioRef.current) {
      audioRef.current.volume =
        value;
    }
  };

  // =========================
  // REPEAT
  // =========================
  const handleRepeat = () => {
    const repeatState = !isRepeat;

    setIsRepeat(repeatState);

    if (audioRef.current) {
      audioRef.current.loop =
        repeatState;
    }
  };

  // =========================
  // RESET ON SONG CHANGE
  // =========================
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();

      audioRef.current = null;
    }

    const timer = setTimeout(
      () => {
        setPlayingSongIndex(null);

        setIsPlaying(false);

        setCurrentTime(0);

        setDuration(0);
      },
      0
    );

    return () =>
      clearTimeout(timer);
  }, [songs]);

  // =========================
  // FORMAT TIME
  // =========================
  const formatTime = (
    time: number
  ) => {
    if (!time) return "0:00";

    const minutes = Math.floor(
      time / 60
    );

    const seconds = Math.floor(
      time % 60
    );

    return `${minutes}:${
      seconds < 10
        ? `0${seconds}`
        : seconds
    }`;
  };

  return (
    <div className="w-full xl:w-[62%] relative">

      {/* MAIN BOX */}
      <div
        className="
          rounded-[30px]
          border
          border-fuchsia-500/20
          bg-[#0d0614]/95
          p-4
          sm:p-5
          lg:p-6
          backdrop-blur-2xl
          shadow-[0_0_60px_rgba(192,38,211,0.12)]
          min-h-[650px]
          pb-[130px]
          sm:pb-[140px]
        "
      >

        {/* HEADER */}
        <div
          className="
            flex
            flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-4
            mb-6
          "
        >
          <div>
            <h2
              className="
                text-2xl
                sm:text-3xl
                font-bold
              "
            >
              Recommended Songs
            </h2>

            <p className="text-gray-400 mt-2 text-sm">
              Based on your current
              mood
            </p>
          </div>

          {/* MOOD BADGE */}
          <div
            className="
              px-5
              py-2.5
              rounded-full
              bg-gradient-to-r
              from-fuchsia-500/20
              to-violet-500/20
              border
              border-fuchsia-500/20
              text-sm
              font-medium
              capitalize
              w-fit
            "
          >
            Mood: {currentEmotion}
          </div>
        </div>

        {/* EMPTY */}
        {songs.length === 0 && (
          <div
            className="
              h-[400px]
              flex
              items-center
              justify-center
              text-gray-500
              text-center
            "
          >
            Detect mood to get songs
          </div>
        )}

        {/* SONG LIST */}
        <div className="space-y-4">
          {songs.map(
            (song, index) => {
              const activeSong =
                playingSongIndex ===
                index;

              return (
                <div
                  key={song._id}
                  className={`
                    rounded-[24px]
                    border
                    p-4
                    transition-all
                    duration-300

                    ${
                      activeSong
                        ? "border-fuchsia-500/40 bg-fuchsia-500/10 shadow-[0_0_25px_rgba(217,70,239,0.12)]"
                        : "border-white/10 bg-white/[0.03]"
                    }
                  `}
                >
                  <div className="flex items-center justify-between gap-4">

                    {/* SONG INFO */}
                    <div className="flex-1 min-w-0">

                      <h3
                        className="
                          text-base
                          sm:text-lg
                          lg:text-xl
                          font-semibold
                          truncate
                        "
                      >
                        {song.title}
                      </h3>

                      <p
                        className="
                          text-gray-400
                          text-xs
                          sm:text-sm
                          mt-1
                          truncate
                        "
                      >
                        {song.artist}
                      </p>
                    </div>

                    {/* PLAY BUTTON */}
                    <button
                      onClick={() =>
                        handlePlayPause(
                          song.audio,
                          index
                        )
                      }
                      className="
                        min-w-[50px]
                        h-[50px]
                        sm:min-w-[56px]
                        sm:h-[56px]
                        rounded-full
                        bg-gradient-to-r
                        from-fuchsia-500
                        to-violet-600
                        flex
                        items-center
                        justify-center
                        text-white
                        text-xl
                        sm:text-2xl
                        transition-all
                        duration-300
                        shadow-[0_0_20px_rgba(217,70,239,0.35)]
                        flex-shrink-0
                      "
                    >
                      {activeSong &&
                      isPlaying ? (
                        <i className="ri-pause-fill"></i>
                      ) : (
                        <i className="ri-play-fill ml-1"></i>
                      )}
                    </button>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* FIXED PLAYER */}
      {playingSongIndex !==
        null && (
        <div
          className="
            fixed
            bottom-0
            left-0
            right-0
            z-50
            px-2
            sm:px-4
            pb-2
            sm:pb-3
          "
        >
          <div
            className="
              max-w-7xl
              mx-auto
              rounded-[22px]
              border
              border-fuchsia-500/20
              bg-[#12081d]/95
              backdrop-blur-2xl
              shadow-[0_0_40px_rgba(217,70,239,0.15)]
              px-3
              py-3
              sm:px-5
              sm:py-4
            "
          >

            {/* PROGRESS */}
            <div className="flex items-center gap-2 sm:gap-3">

              <span
                className="
                  text-[10px]
                  sm:text-xs
                  text-gray-400
                  w-[34px]
                  sm:w-[40px]
                  text-center
                  flex-shrink-0
                "
              >
                {formatTime(
                  currentTime
                )}
              </span>

              <input
                type="range"
                min={0}
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="
                  flex-1
                  accent-fuchsia-500
                  cursor-pointer
                  min-w-0
                "
              />

              <span
                className="
                  text-[10px]
                  sm:text-xs
                  text-gray-400
                  w-[34px]
                  sm:w-[40px]
                  text-center
                  flex-shrink-0
                "
              >
                {formatTime(duration)}
              </span>
            </div>

            {/* CONTROLS */}
            <div
              className="
                mt-3
                flex
                flex-col
                gap-3
                lg:flex-row
                lg:items-center
                lg:justify-between
              "
            >

              {/* SONG INFO */}
              <div
                className="
                  min-w-0
                  text-center
                  lg:text-left
                "
              >
                <h3
                  className="
                    text-sm
                    sm:text-base
                    lg:text-lg
                    font-semibold
                    truncate
                  "
                >
                  {
                    songs[
                      playingSongIndex
                    ]?.title
                  }
                </h3>

                <p
                  className="
                    text-gray-400
                    text-xs
                    sm:text-sm
                    truncate
                  "
                >
                  {
                    songs[
                      playingSongIndex
                    ]?.artist
                  }
                </p>
              </div>

              {/* PLAYER CONTROLS */}
              <div
                className="
                  flex
                  items-center
                  justify-center
                  gap-3
                  sm:gap-5
                  flex-wrap
                "
              >

                {/* REPEAT */}
                <button
                  onClick={handleRepeat}
                  className={`
                    text-lg
                    sm:text-xl
                    transition-all

                    ${
                      isRepeat
                        ? "text-fuchsia-400"
                        : "text-white"
                    }
                  `}
                >
                  <i className="ri-repeat-line"></i>
                </button>

                {/* PREV */}
                <button
                  onClick={
                    handlePrevSong
                  }
                  className="
                    text-2xl
                    sm:text-3xl
                  "
                >
                  <i className="ri-skip-back-fill"></i>
                </button>

                {/* PLAY */}
                <button
                  onClick={() => {
                    if (
                      audioRef.current
                    ) {
                      if (
                        audioRef
                          .current
                          .paused
                      ) {
                        audioRef.current.play();

                        setIsPlaying(
                          true
                        );
                      } else {
                        audioRef.current.pause();

                        setIsPlaying(
                          false
                        );
                      }
                    }
                  }}
                  className="
                    w-12
                    h-12
                    sm:w-14
                    sm:h-14
                    rounded-full
                    bg-gradient-to-r
                    from-fuchsia-500
                    to-violet-600
                    flex
                    items-center
                    justify-center
                    text-xl
                    sm:text-2xl
                    shadow-[0_0_25px_rgba(217,70,239,0.35)]
                    flex-shrink-0
                  "
                >
                  {isPlaying ? (
                    <i className="ri-pause-fill"></i>
                  ) : (
                    <i className="ri-play-fill ml-1"></i>
                  )}
                </button>

                {/* NEXT */}
                <button
                  onClick={
                    handleNextSong
                  }
                  className="
                    text-2xl
                    sm:text-3xl
                  "
                >
                  <i className="ri-skip-forward-fill"></i>
                </button>
              </div>

              {/* VOLUME */}
              <div
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  sm:gap-3
                "
              >
                <i className="ri-volume-up-line text-lg sm:text-xl"></i>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={volume}
                  onChange={
                    handleVolume
                  }
                  className="
                    w-[80px]
                    sm:w-[110px]
                    accent-fuchsia-500
                    cursor-pointer
                  "
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodSongs;