import React, { useEffect, useMemo, useRef, useState } from "react";
import { TRIBES } from "../../constants/data";
import { COURSES, BRICK, MAX_LEAN, total, displayTotal, verdictWord, leanDeg } from "../../lib/wall";
import { Wall } from "../Wall";

const ORDER = ["LEFT", "RIGHT", "RELIGION", "GEOPOLITICS"];
const LINE_X = 296;
const LEFT_PAD = 350;

// The opening sequence plays once per visit, not on every view switch.
let introPlayed = false;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SkylineView({ nodes, allNodes, selectedNode, hoveredId, onNodeClick, onNodeHover }) {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 1280, h: 800 });
  // 0 nothing, 1 line drops, 2 walls rise, 3 walls lean
  const [phase, setPhase] = useState(introPlayed || reducedMotion() ? 3 : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (phase === 3) {
      introPlayed = true;
      return;
    }
    const waits = [80, 1300, 1500];
    const t = setTimeout(() => setPhase((p) => p + 1), waits[phase]);
    return () => clearTimeout(t);
  }, [phase]);

  const replay = () => {
    if (!reducedMotion()) setPhase(0);
  };

  const layout = useMemo(() => {
    const groups = ORDER.map((tribe) => ({
      tribe,
      items: nodes.filter((n) => n.tribe === tribe).sort((a, b) => total(b) - total(a)),
    })).filter((g) => g.items.length > 0);

    const n = nodes.length || 1;
    const ground = size.h - 190;
    const courseH = Math.max(16, Math.min(44, (ground - 300) / COURSES.length));
    const H = courseH * COURSES.length;
    const overhang = H * Math.sin((MAX_LEAN * Math.PI) / 180);
    const gap = Math.max(40, overhang * 0.7);
    const rightPad = (selectedNode ? 370 : 60) + overhang;
    const avail = size.w - LEFT_PAD - rightPad - gap * Math.max(0, groups.length - 1);
    const slot = Math.max(24, Math.min(62, avail / n));
    const wallW = Math.min(40, slot * 0.64);

    let x = LEFT_PAD + slot / 2;
    const placed = [];
    const brackets = [];
    groups.forEach((g, gi) => {
      const start = x - slot / 2;
      g.items.forEach((node) => {
        placed.push({ node, x });
        x += slot;
      });
      brackets.push({ tribe: g.tribe, count: g.items.length, x0: start, x1: x - slot / 2 });
      if (gi < groups.length - 1) x += gap;
    });
    const width = Math.max(size.w, x + rightPad);
    return { placed, brackets, ground, courseH, H, slot, wallW, width };
  }, [nodes, size, selectedNode]);

  const { placed, brackets, ground, courseH, H, slot, wallW, width } = layout;
  const hovered = placed.find((p) => p.node.id === hoveredId);
  const counts = ORDER.map((t) => ({ t, n: (allNodes || nodes).filter((x) => x.tribe === t).length }));
  const lineLen = ground - 16;

  return (
    <div ref={ref} style={{ width: "100%", height: "100%", overflowX: "auto", overflowY: "hidden", position: "relative" }}>
      {/* Headline and balance count */}
      <div style={{ position: "absolute", left: LEFT_PAD, top: 104, zIndex: 2, pointerEvents: "none", maxWidth: 560 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 34, lineHeight: 1.1, color: "var(--text-primary)" }}>
          {(allNodes || nodes).length} walls. One line.
        </h2>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 10, display: "flex", gap: 16, flexWrap: "wrap" }}>
          {counts.map((c) => (
            <span key={c.t} style={{ color: TRIBES[c.t].color }}>
              {TRIBES[c.t].label} {c.n}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 12, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-secondary)", flexWrap: "wrap" }}>
          {[
            ["Sound, 4 to 5", BRICK.sound, 1],
            ["Weathered, 3", BRICK.weathered, 1],
            ["Failing, 1 to 2", BRICK.failing, 1],
            ["Hollow: sources unverified", BRICK.sound, 0.22],
          ].map(([label, color, op]) => (
            <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 14, height: 8, background: op === 1 ? color : `${color}38`, border: `1px solid ${color}` }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <svg width={width} height={size.h} style={{ display: "block" }}>
        {/* Ground */}
        <line x1={LINE_X - 30} y1={ground} x2={width - 30} y2={ground} stroke="var(--text-secondary)" strokeWidth={1} />

        {/* The master plumb line */}
        <g
          style={{
            transform: `translateY(${phase >= 1 ? 0 : -(lineLen + 60)}px)`,
            transition: "transform 1.2s cubic-bezier(0.25, 0.9, 0.3, 1)",
          }}
        >
          <g className={phase >= 2 ? "plumb-settle" : ""} style={{ transformOrigin: `${LINE_X}px 0px` }}>
            <line x1={LINE_X} y1={0} x2={LINE_X} y2={lineLen - 26} stroke="var(--accent)" strokeWidth={1.25} />
            <path
              d={`M ${LINE_X - 9} ${lineLen - 26} L ${LINE_X + 9} ${lineLen - 26} L ${LINE_X + 6} ${lineLen - 16} L ${LINE_X} ${lineLen} L ${LINE_X - 6} ${lineLen - 16} Z`}
              fill="var(--accent)"
            />
          </g>
        </g>

        {/* Group brackets */}
        {brackets.map((b) => (
          <g key={b.tribe} opacity={phase >= 2 ? 1 : 0} style={{ transition: "opacity 0.8s ease" }}>
            <line x1={b.x0 + 4} y1={ground + 118} x2={b.x1 - 4} y2={ground + 118} stroke={TRIBES[b.tribe].color} strokeWidth={2} />
            <text x={b.x0 + 4} y={ground + 136} fontFamily="var(--font-mono)" fontSize={11} letterSpacing="0.1em" fill={TRIBES[b.tribe].color}>
              {TRIBES[b.tribe].label.toUpperCase()} · {b.count}
            </text>
          </g>
        ))}

        {/* Walls */}
        {placed.map(({ node, x }, i) => {
          const isSel = selectedNode?.id === node.id;
          const isHov = hoveredId === node.id;
          const dim = selectedNode && !isSel && !isHov;
          const label = node.title.length > 24 ? `${node.title.slice(0, 23)}…` : node.title;
          return (
            <g
              key={node.id}
              transform={`translate(${x}, ${ground})`}
              opacity={dim ? 0.4 : 1}
              style={{ cursor: "pointer", transition: "opacity 0.3s ease" }}
              onClick={() => onNodeClick(node)}
              onMouseEnter={() => onNodeHover(node.id)}
              onMouseLeave={() => onNodeHover(null)}
            >
              {/* Wide hit area so thin walls are easy to pick */}
              <rect x={-slot / 2} y={-H - 10} width={slot + H * 0.3} height={H + 10} fill="transparent" />
              <Wall
                node={node}
                width={wallW}
                courseH={courseH}
                risen={phase >= 2}
                leaning={phase >= 3}
                delay={phase === 3 && introPlayed ? 0 : i * 0.035}
                highlight={isSel}
                string={isSel || isHov}
              />
              {slot >= 28 && (
                <text
                  transform="translate(-4, 14) rotate(40)"
                  fontFamily="var(--font-mono)"
                  fontSize={9.5}
                  fill={isSel || isHov ? "var(--text-primary)" : "var(--text-secondary)"}
                  opacity={phase >= 2 ? 1 : 0}
                  style={{ transition: "opacity 0.8s ease" }}
                >
                  {label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Hover card */}
      {hovered && (
        <div
          style={{
            position: "absolute",
            left: Math.min(hovered.x + H * Math.sin((leanDeg(hovered.node) * Math.PI) / 180) + 18, width - 280),
            top: Math.max(ground - H - 76, 90),
            width: 250,
            background: "var(--bg-elevated)",
            border: "1px solid var(--border-hover)",
            borderRadius: 6,
            padding: "10px 12px",
            pointerEvents: "none",
            zIndex: 5,
          }}
        >
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: TRIBES[hovered.node.tribe].color }}>
            {TRIBES[hovered.node.tribe].label}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, color: "var(--text-primary)", margin: "2px 0 4px" }}>
            {hovered.node.title}
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent)" }}>
            {displayTotal(hovered.node)} · {verdictWord(hovered.node)}
          </div>
        </div>
      )}

      <button
        onClick={replay}
        style={{
          position: "absolute", left: LEFT_PAD, top: 72, zIndex: 3,
          background: "none", border: "none", padding: 0, cursor: "pointer",
          fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.12em",
          textTransform: "uppercase", color: "var(--text-tertiary)",
        }}
      >
        ↻ Replay opening
      </button>
    </div>
  );
}
