"use client";

import { useRef, useState, type CSSProperties } from "react";
import s from "./Hero.module.css";

type Letter = { ch: string; style: CSSProperties };

function letters(word: string, offset: number): Letter[] {
  return word.split("").map((ch, i) => {
    const j = i + offset;
    return {
      ch,
      style: {
        "--d": `${i * 30}ms`,
        "--bp": `0 0, ${(j * 37) % 100}% ${(j * 23) % 100}%`,
      } as CSSProperties,
    };
  });
}

const FIRST = letters("SAYAM", 0);
const LAST = letters("DAMOR", 5);

export default function HeroName() {
  const [on, setOn] = useState(false);
  const pointer = useRef<string>("mouse");

  const render = (list: Letter[], cls: string) =>
    list.map((l, i) => (
      <span key={i} className={`${s.letter} ${cls}`} style={l.style}>
        <span className={s.ink}>{l.ch}</span>
        <span className={s.paper} aria-hidden="true">
          {l.ch}
        </span>
      </span>
    ));

  return (
    <h1
      className={`${s.name} ${on ? s.on : ""}`}
      aria-label="Sayam Damor"
      onPointerDown={(e) => (pointer.current = e.pointerType)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOn(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOn(false)}
      onClick={() => pointer.current !== "mouse" && setOn((v) => !v)}
    >
      <span aria-hidden="true" className={s.first}>
        {render(FIRST, s.firstLetter)}
      </span>
      <span aria-hidden="true" className={s.last}>
        {render(LAST, s.lastLetter)}
      </span>
    </h1>
  );
}
