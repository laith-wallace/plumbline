import React from "react";
import { MANIPULATION_TYPES, BIBLICAL_PRINCIPLES, TRIBES, SCORE_STATUS } from "../constants/data";
import { NODES } from "../constants/nodes";
import { displayTotal, verdictWord } from "../lib/wall";
import { downloadVerdictCard } from "../lib/verdictCard";

function PlumbBar({ label, value, raw, rawScale, max = 5 }) {
  const pct = (value / max) * 100;
  const color = value <= 2 ? "var(--danger)" : value === 3 ? "var(--warning)" : "var(--success)";
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
        <span style={{ fontSize: 11, color: "var(--text-secondary)", textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>{label}</span>
        <span style={{ fontSize: 11, color, fontWeight: 700 }}>{raw != null ? `${raw}/${rawScale}` : `${value}/5`}</span>
      </div>
      <div style={{ height: 3, background: "var(--bg-elevated)", borderRadius: 2 }}>
        <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 2, transition: "width 0.5s ease" }} />
      </div>
    </div>
  );
}

const STATUS_COLOR = { recorded: "var(--success)", derived: "var(--warning)", legacy: "var(--text-tertiary)" };

export function NodeDetailPanel({ node, onClose, onFaceOff }) {
  if (!node) return null;
  const tribe = TRIBES[node.tribe];
  const status = node.scoreStatus || "legacy";
  const raw = node.plumbRaw;
  const paired = node.pairedWith ? NODES.find((n) => n.id === node.pairedWith) : null;
  const bar = (key, label) => (
    <PlumbBar label={label} value={node.plumb[key]} raw={raw?.[key]} rawScale={raw?.scale} />
  );
  
  return (
    <div style={{
      position: "fixed", right: 24, top: "50%", transform: "translateY(-50%)",
      width: 320, background: "rgba(28,24,18,0.97)", border: "1px solid var(--border)",
      borderRadius: 16, padding: "28px 24px", backdropFilter: "blur(20px)",
      boxShadow: "0 32px 64px rgba(0,0,0,0.6)",
      zIndex: 100,
      animation: "slideInRight 0.3s ease-out",
      maxHeight: "90vh",
      overflowY: "auto"
    }}>
      <button onClick={onClose} style={{
        position: "absolute", top: 16, right: 16, background: "none", border: "none",
        color: "var(--text-secondary)", cursor: "pointer", fontSize: 18,
      }}>✕</button>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: tribe.color }} />
        <span style={{ fontSize: 10, color: tribe.color, textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }}>{tribe.label}</span>
      </div>

      <h2 style={{ fontSize: 20, color: "var(--text-primary)", marginBottom: 12, lineHeight: 1.3 }}>
        {node.title}
      </h2>

      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 600, color: "var(--accent)", lineHeight: 1 }}>{displayTotal(node)}</span>
        <span style={{ fontSize: 11, color: "var(--text-secondary)", textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}>{verdictWord(node)}</span>
      </div>

      <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 20 }}>{node.description}</p>

      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 10, color: "var(--warning)", textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }}>Structural Plumb Score</div>
          <span title={SCORE_STATUS[status].description} style={{
            fontSize: 9, padding: "2px 6px", borderRadius: 4, textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.08em",
            color: STATUS_COLOR[status], border: `1px solid ${STATUS_COLOR[status]}`,
          }}>{SCORE_STATUS[status].label}</span>
        </div>
        {bar("process", "Process")}
        {bar("locus", "Locus")}
        {bar("uplift", "Uplift")}
        {bar("means", "Means")}
        {bar("blueprint", "Blueprint")}
        {status === "derived" && (
          <p style={{ fontSize: 10, color: "var(--text-tertiary)", lineHeight: 1.5, margin: "4px 0 0" }}>
            {SCORE_STATUS.derived.description}.
          </p>
        )}
      </div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 10, color: "var(--warning)", textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", marginBottom: 8 }}>Manipulation Patterns</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {node.manipulation.map((m) => (
            <span key={m} title={MANIPULATION_TYPES[m].label} style={{
              fontSize: 10, padding: "3px 8px", borderRadius: 4,
              background: `${MANIPULATION_TYPES[m].color}18`,
              border: `1px solid ${MANIPULATION_TYPES[m].color}40`,
              color: MANIPULATION_TYPES[m].color,
            }}>{MANIPULATION_TYPES[m].short}</span>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 10, color: "var(--accent)", textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", marginBottom: 8 }}>Biblical Principles</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {node.biblical.map((p) => (
            <span key={p} style={{
              fontSize: 10, padding: "3px 8px", borderRadius: 4,
              background: `${BIBLICAL_PRINCIPLES[p].color}18`,
              border: `1px solid ${BIBLICAL_PRINCIPLES[p].color}40`,
              color: BIBLICAL_PRINCIPLES[p].color,
            }}>{BIBLICAL_PRINCIPLES[p].label}</span>
          ))}
        </div>
      </div>

      <div style={{ background: "rgba(201, 168, 76, 0.07)", border: "1px solid var(--border-hover)", borderRadius: 8, padding: "10px 12px" }}>
        <div style={{ fontSize: 10, color: "var(--accent)", textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.1em", marginBottom: 4 }}>Verdict</div>
        <p style={{ fontSize: 12, color: "var(--text-primary)", lineHeight: 1.6, margin: 0, fontStyle: "italic" }}>{node.verdict}</p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
        <button className="pl-button" onClick={() => downloadVerdictCard(node)}>Download verdict card</button>
        {paired && onFaceOff && (
          <button className="pl-button" onClick={() => onFaceOff(node, paired)}>Face-off</button>
        )}
      </div>

      {(paired || node.source || node.sourceChat) && (
        <div style={{ marginTop: 14, fontSize: 11, color: "var(--text-tertiary)", lineHeight: 1.6 }}>
          {paired && <div>Opposing side: <span style={{ color: TRIBES[paired.tribe].color }}>{paired.title}</span></div>}
          {node.source && <div>Source: {node.source}</div>}
          {node.date && <div>{node.dateBasis === "analysed" ? "Analysed" : "Dated"}: {node.date}</div>}
        </div>
      )}
    </div>
  );
}
