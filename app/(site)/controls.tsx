"use client";
import { Moon, Sun } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function Theme() {
  const interactive = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const [dark, setDark] = useState(true);
  return (
    <button
      type="button"
      disabled={!interactive}
      aria-label="Dark mode"
      aria-pressed={dark}
      onClick={() => {
        document.documentElement.dataset.theme = dark ? "light" : "dark";
        setDark(!dark);
      }}
    >
      {dark ? <Sun aria-hidden size={20} /> : <Moon aria-hidden size={20} />}
    </button>
  );
}
