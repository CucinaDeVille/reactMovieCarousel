import { useEffect, useState } from "react";
import Display from "./Display.jsx";
import Button from "./Button.jsx";
import Switch from "./Switch.jsx";

const MOVIES = [
  "Der Pate",
  "Fight Club",
  "Inception",
  "Das Schweigen der Lämmer",
  "Zurück in die Zukunft",
];

export default function App () {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [duration, setDuration] = useState(0);
  const [count, setCount] = useState(false);

  const nextMovie = () => {
    setCurrentIndex((i) => (i + 1) % 5);
  };

  useEffect(() => {
    let variable = setInterval(() => {
      nextMovie();
    }, 1000);
    return () => (clearInterval(variable));
  }, []);

  useEffect(function () {
    if (!count) return;

    let variable = setInterval(
        function () {
          setDuration(i => i+1);
        }, 100);
    return () => clearInterval(variable);
  }, [count]);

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
      <Switch count={count} callBack={setCount}/>
      <Display myVal={MOVIES[currentIndex]} />
      <Display myVal={duration} />
    </div>
  );
};