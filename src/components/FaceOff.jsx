import React from "react";
import { TRIBES } from "../constants/data";
import { COURSES, displayTotal, displayCourse, verdictWord, courseColor } from "../lib/wall";
import { downloadVerdictCard } from "../lib/verdictCard";
import { Wall } from "./Wall";

const mono = { fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em" };

function Side({ node, align }) {
  return (
    <div style={{ flex: 1, textAlign: align, minWidth: 0 }}>
      <div style={{ ...mono, fontSize: 10, color: TRIBES[node.tribe].color }}>{TRIBES[node.tribe].label}</div>
      <h3 style={{ fontSize: 22, lineHeight: 1.2, color: "var(--text-primary)", margin: "4px 0 8px" }}>{node.title}</h3>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 600, color: "var(--accent)", lineHeight: 1 }}>{displayTotal(node)}</div>
      <div style={{ ...mono, fontSize: 11, color: "var(--text-secondary)", marginTop: 6 }}>{verdictWord(node)}</div>
    </div>
  );
}

// Two sides of one debate, standing either side of the line.
export function FaceOff({ a, b, onClose }) {
  // Keep the left-leaning source on the left when there is one.
  const [left, right] = b.tribe === "LEFT" && a.tribe !== "LEFT" ? [b, a] : [a, b];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 2000, background: "rgba(10,8,5,0.82)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(920px, 100%)", maxHeight: "94vh", overflowY: "auto",
          background: "var(--bg-surface)", border: "1px solid var(--border-hover)",
          borderRadius: 10, padding: "28px 32px", position: "relative",
        }}
      >
        <button onClick={onClose} aria-label="Close" style={{ position: "absolute", top: 14, right: 16, background: "none", border: "none", color: "var(--text-secondary)", fontSize: 18, cursor: "pointer" }}>✕</button>
        <div style={{ ...mono, fontSize: 10, color: "var(--accent)", marginBottom: 16 }}>Face-off · one line, two walls</div>

        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <Side node={left} align="left" />
          <svg width={360} height={250} viewBox="0 0 360 250" style={{ flexShrink: 0 }}>
            <line x1={10} y1={232} x2={350} y2={232} stroke="var(--text-secondary)" />
            <line x1={180} y1={0} x2={180} y2={204} stroke="var(--accent)" strokeWidth={1.25} />
            <path d="M 171 204 L 189 204 L 186 214 L 180 230 L 174 214 Z" fill="var(--accent)" />
            <g transform="translate(120, 232)"><Wall node={left} width={62} courseH={38} direction={-1} showLetters /></g>
            <g transform="translate(240, 232)"><Wall node={right} width={62} courseH={38} direction={1} showLetters /></g>
          </svg>
          <Side node={right} align="right" />
        </div>

        <div style={{ borderTop: "1px solid var(--border)", marginTop: 18, paddingTop: 14 }}>
          {[...COURSES].reverse().map((c) => (
            <div key={c.key} style={{ display: "flex", alignItems: "center", padding: "6px 0", fontSize: 13 }}>
              <span style={{ flex: 1, fontFamily: "var(--font-mono)", fontWeight: 600, color: courseColor(left.plumb[c.key]) }}>{displayCourse(left, c.key)}</span>
              <span style={{ ...mono, fontSize: 10, color: "var(--text-secondary)", width: 260, textAlign: "center" }}>
                <span style={{ color: "var(--accent)" }}>{c.letter}</span> · {c.label}
              </span>
              <span style={{ flex: 1, textAlign: "right", fontFamily: "var(--font-mono)", fontWeight: 600, color: courseColor(right.plumb[c.key]) }}>{displayCourse(right, c.key)}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 24, borderTop: "1px solid var(--border)", marginTop: 10, paddingTop: 16 }}>
          <p style={{ flex: 1, margin: 0, fontSize: 14, lineHeight: 1.55, fontStyle: "italic", color: "var(--text-primary)" }}>{left.verdict}</p>
          <p style={{ flex: 1, margin: 0, fontSize: 14, lineHeight: 1.55, fontStyle: "italic", color: "var(--text-primary)", textAlign: "right" }}>{right.verdict}</p>
        </div>

        <div style={{ marginTop: 20, textAlign: "center" }}>
          <button className="pl-button" onClick={() => downloadVerdictCard(left, right)}>Download face-off card</button>
        </div>
      </div>
    </div>
  );
}
