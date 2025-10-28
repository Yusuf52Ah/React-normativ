import React, { useRef } from "react";

function App() {
  const videoRef = useRef(null);

  const play = () => {
    videoRef.current.play();
  };

  const pause = () => {
    videoRef.current.pause();
  };

  const restart = () => {
    videoRef.current.currentTime = 0;
    videoRef.current.play();
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <video
        ref={videoRef}
        width="480"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        controls={false}
      />

      <div className="flex gap-4">
        <button onClick={play} className="bg-green-500 text-white px-4 py-2 rounded">
          Play
        </button>
        <button onClick={pause} className="bg-yellow-500 text-white px-4 py-2 rounded">
          Pause
        </button>
        <button onClick={restart} className="bg-blue-500 text-white px-4 py-2 rounded">
          Restart
        </button>
      </div>
    </div>
  );
}

export default App;
