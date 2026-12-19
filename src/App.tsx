import { useState } from "react";
import ImageBackground from "./components/ImageBackground";
import EnvelopeView from "./components/EnvelopeView";
import LetterOpened from "./components/LetterOpened";

const ALL_IMAGES = [
  "/images/img1.png",
  "/images/img2.png",
  "/images/img3.png",
  "/images/img4.png",
  "/images/img5.png",
  "/images/img6.png",
  "/images/img7.png",
];

// Fisher-Yates shuffle on a copy (does not mutate the input)
const shuffle = <T,>(items: T[]): T[] => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

function App() {
  const [opened, setOpened] = useState(false);
  // Computed once on mount so the background doesn't reshuffle on re-renders
  const [images] = useState(() => shuffle(ALL_IMAGES).slice(0, 5));

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* Background always behind */}
      <div className="absolute inset-0 z-0">
        <ImageBackground images={images} />
      </div>

      {/* Envelope or letter centered above */}
      {opened ? (
        <LetterOpened />
      ) : (
        <EnvelopeView onOpen={() => setOpened(true)} />
      )}
    </div>
  );
}

export default App;
