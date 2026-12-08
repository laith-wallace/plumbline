import React from "react";
import { COURSES, bricksFor, leanDeg, isLegacy } from "../lib/wall";

// One case drawn as a wall. Place it inside an <svg> with a translate to the
// centre of its base. direction: 1 leans right, -1 leans left.
export function Wall({
  node,
  width = 36,
  courseH = 30,
  direction = 1,
  risen = true,
  leaning = true,
  delay = 0,
  showLetters = false,
  highlight = false,
  string = false,
}) {
  const H = courseH * COURSES.length;
  const lean = leanDeg(node);
  const angle = leaning ? direction * lean : 0;
  const hollow = isLegacy(node);
  const bricks = bricksFor(node, width, courseH);
  // The wall tips on its toe, so no corner sinks below the ground.
  const pivot = (direction * width) / 2;
  const rad = (angle * Math.PI) / 180;
  const topX = pivot - pivot * Math.cos(rad) + H * Math.sin(rad);
  const topY = -pivot * Math.sin(rad) - H * Math.cos(rad);

  return (
    <g>
      <g
        style={{
          transform: `rotate(${angle}deg) scaleY(${risen ? 1 : 0})`,
          transformOrigin: `${pivot}px 0px`,
          transition: `transform 1.1s cubic-bezier(0.3, 1.3, 0.5, 1) ${delay}s`,
        }}
      >
        {bricks.map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={1}
            fill={b.fill}
            fillOpacity={hollow ? 0.22 : 1}
            stroke={b.fill}
            strokeWidth={hollow ? 1 : 0}
          />
        ))}
        {highlight && (
          <rect
            x={-width / 2 - 3}
            y={-H - 3}
            width={width + 6}
            height={H + 3}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={1.5}
          />
        )}
        {showLetters &&
          COURSES.map((c, i) => (
            <text
              key={c.key}
              x={direction * (width / 2 + 14)}
              y={-(i + 0.5) * courseH + 4}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize={11}
              fill="var(--text-tertiary)"
            >
              {c.letter}
            </text>
          ))}
      </g>
      {string && risen && leaning && (
        <g>
          <line x1={topX} y1={topY} x2={topX} y2={-7} stroke="var(--accent)" strokeWidth={1} />
          <path d={`M ${topX - 3.5} -9 L ${topX + 3.5} -9 L ${topX} -1 Z`} fill="var(--accent)" />
        </g>
      )}
    </g>
  );
}
