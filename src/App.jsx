import { useEffect, useState } from "react";
import Display from "./Display.jsx";
import Button from "./Button.jsx";

const MOVIES = [
  "Der Pate",
  "Fight Club",
  "Inception",
  "Das Schweigen der Lämmer",
  "Zurück in die Zukunft",
];

const App = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [duration, setDuration] = useState(0);

  const nextMovie = () => {
    setCurrentIndex((i) => (i + 1) % 5);
  };

  useEffect(() => {
    let variable = setInterval(() => {
      nextMovie();
    }, 1000);
    return () => (clearInterval(variable));
  }, []);

  const prevMovie = () => {
    if (currentIndex === 0) {
      setCurrentIndex(MOVIES.length-1);
    } else {
      setCurrentIndex(i => i - 1);
    }
  };

  return (
    <div>
      <Button myText={"Nächster Film"} callBack={nextMovie} />
      <Button myText={"Vorheriger Film"} callBack={prevMovie} />
      <Display myVal={MOVIES[currentIndex]} />
      <Display myVal={duration} />
    </div>
  );
};

export default App;
