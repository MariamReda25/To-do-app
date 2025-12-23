import { useEffect, useState } from "react";
import sprit from "../assests/sprit.svg";
export function Theme() {
  const [mode, setMode] = useState("dark");

  function handleMode() {
    if (mode !== "light") setMode("light");
    else setMode("dark");
  }
  useEffect(
    function () {
      document.body.classList.add(mode);

      return function () {
        document.body.classList.remove(mode);
      };
    },
    [mode]
  );
  return (
    <svg className="theme__icon" onClick={handleMode}>
      <use href={`${sprit}#icon-${mode === "light" ? "moon" : "sun"}`}></use>
    </svg>
  );
}
