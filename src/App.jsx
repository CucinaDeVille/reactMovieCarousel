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
    setInterval(() => {
      // null
    }, 1000);
  }, null);

  const prevMovie = () => {
    if (null) {
      // null
    } else {
      // null
    }
  };

  return (
    <div>
      <Button myText={"Nächster Film"} callBack={null} />
      <Button myText={"Vorheriger Film"} callBack={null} />
      <Display myVal={null} />
      <Display myVal={duration} />
    </div>
  );
};

export default App;
