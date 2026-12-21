"use client";

import { useEffect, useRef, useState } from "react";

const codeLines = [
  'import { useState, useEffect } from "react";',
  "",
  "interface Developer {",
  "  name: string;",
  "  role: string;",
  "  interests: string[];",
  "}",
  "",
  "const developer: Developer = {",
  '  name: "Sanjaya Dewinda",',
  '  role: "Full-Stack Developer",',
  "  interests: [",
  '    "Web Development",',
  '    "UI/UX Design",',
  '    "Creative Technology",',
  "  ],",
  "};",
  "",
  "function buildExperience() {",
  "  const [ideas, setIdeas] = useState([]);",
  "",
  "  useEffect(() => {",
  "    const create = async () => {",
  "      await developIdeas();",
  "      await refineDesign();",
  "      await buildSolutions();",
  "    };",
  "",
  "    create();",
  "  }, []);",
  "",
  "  return (",
  "    <DigitalExperience",
  "      design={true}",
  "      performance={true}",
  "      creativity={true}",
  "    />",
  "  );",
  "}",
  "",
  "export default buildExperience;",
];

interface CodeLine {
  number: number;
  content: string;
}

const MAX_VISIBLE_LINES = 14;
const TYPING_SPEED = 35;

export default function CodeBackdrop() {
  const [lines, setLines] = useState<CodeLine[]>([]);
  const [currentLine, setCurrentLine] = useState("");
  const [lineNumber, setLineNumber] = useState(1);

  const lineIndex = useRef(0);
  const characterIndex = useRef(0);
  const currentText = useRef("");
  const pauseTicks = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Pause briefly after completing each line
      if (pauseTicks.current > 0) {
        pauseTicks.current -= 1;
        return;
      }

      const targetLine = codeLines[lineIndex.current];

      // Type the next character
      if (characterIndex.current < targetLine.length) {
        currentText.current += targetLine[characterIndex.current];

        characterIndex.current += 1;

        setCurrentLine(currentText.current);
        return;
      }

      // Finish the current line
      setLines((previousLines) =>
        [
          ...previousLines,
          {
            number: lineNumber,
            content: targetLine,
          },
        ].slice(-MAX_VISIBLE_LINES),
      );

      // Prepare the next line
      currentText.current = "";
      characterIndex.current = 0;

      setCurrentLine("");
      setLineNumber((previous) => previous + 1);

      lineIndex.current = (lineIndex.current + 1) % codeLines.length;

      // Brief pause before typing the next line
      pauseTicks.current = 8;
    }, TYPING_SPEED);

    return () => clearInterval(interval);
  }, [lineNumber]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      {/* Code window */}
      <div className="border-border/50 bg-surface-card/50 relative w-[110%] max-w-[560px] overflow-hidden rounded-xl border p-4 opacity-70 shadow-2xl backdrop-blur-[2px] sm:p-6">
        {/* Editor header */}
        <div className="border-border/50 mb-5 flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          </div>

          <span className="text-muted font-mono text-[10px] tracking-wider">developer.tsx</span>

          <span className="text-accent font-mono text-[9px] tracking-wider">LIVE</span>
        </div>

        {/* Continuous code stream */}
        <div className="h-[340px] overflow-hidden font-mono text-[10px] leading-6 sm:h-[400px] sm:text-xs">
          {lines.map((line) => (
            <div key={line.number} className="flex min-w-0 gap-4 whitespace-pre">
              <span className="text-muted/50 w-5 shrink-0 text-right select-none">
                {line.number}
              </span>

              <span className="text-foreground/75">{line.content || "\u00A0"}</span>
            </div>
          ))}

          {/* Currently typing line */}
          <div className="flex min-w-0 gap-4 whitespace-pre">
            <span className="text-accent/70 w-5 shrink-0 text-right select-none">{lineNumber}</span>

            <span className="text-accent/90">
              {currentLine}
              <span className="bg-accent ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] animate-pulse" />
            </span>
          </div>
        </div>

        {/* Editor footer */}
        <div className="border-border/40 mt-4 flex items-center justify-between border-t pt-3">
          <span className="text-muted/70 font-mono text-[9px]">TypeScript · UTF-8</span>

          <span className="text-accent/70 font-mono text-[9px]">BUILDING...</span>
        </div>
      </div>
    </div>
  );
}
