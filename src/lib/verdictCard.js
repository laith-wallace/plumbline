// Draws a 1200x630 verdict card to a canvas and downloads it as a PNG.
import { TRIBES, SCORE_STATUS } from "../constants/data";
import { bricksFor, leanDeg, displayTotal, verdictWord, isLegacy } from "./wall";

const INK = "#14110c";
const PARCHMENT = "#efe6d0";
const MUTED = "#b3a688";
const DIM = "#857a62";
const BRASS = "#c9a84c";
const W = 1200;
const Hc = 630;

function wrap(ctx, text, maxWidth, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (ctx.measureText(`${last}…`).width > maxWidth && last.includes(" ")) {
      last = last.slice(0, last.lastIndexOf(" "));
    }
    kept[maxLines - 1] = `${last}…`;
    return kept;
  }
  return lines;
}

function drawLines(ctx, lines, x, y, lineHeight) {
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
  return y + lines.length * lineHeight;
}

function drawWall(ctx, node, x, ground, width, courseH, direction) {
  const hollow = isLegacy(node);
  ctx.save();
  const pivot = (direction * width) / 2;
  ctx.translate(x + pivot, ground);
  ctx.rotate((direction * leanDeg(node) * Math.PI) / 180);
  ctx.translate(-pivot, 0);
  for (const b of bricksFor(node, width, courseH)) {
    ctx.fillStyle = b.fill;
    ctx.strokeStyle = b.fill;
    ctx.lineWidth = 2;
    if (hollow) {
      ctx.globalAlpha = 0.22;
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.globalAlpha = 1;
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    } else {
      ctx.fillRect(b.x, b.y, b.w, b.h);
    }
  }
  ctx.restore();
}

function drawPlumbLine(ctx, x, bottom) {
  ctx.strokeStyle = BRASS;
  ctx.fillStyle = BRASS;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.lineTo(x, bottom - 40);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 13, bottom - 40);
  ctx.lineTo(x + 13, bottom - 40);
  ctx.lineTo(x + 9, bottom - 24);
  ctx.lineTo(x, bottom);
  ctx.lineTo(x - 9, bottom - 24);
  ctx.closePath();
  ctx.fill();
}

function frame(ctx, footerRight) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, Hc);
  ctx.strokeStyle = "rgba(201,168,76,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, W - 40, Hc - 40);
  ctx.font = '500 15px "IBM Plex Mono", monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = "left";
  ctx.fillText("THE PLUMB LINE OBSERVATORY  ·  AMOS 7:7-8", 48, Hc - 44);
  if (footerRight) {
    ctx.textAlign = "right";
    ctx.fillText(footerRight, W - 48, Hc - 44);
    ctx.textAlign = "left";
  }
}

function ground(ctx, x0, x1, y) {
  ctx.strokeStyle = MUTED;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x0, y);
  ctx.lineTo(x1, y);
  ctx.stroke();
}

function single(ctx, node) {
  const status = SCORE_STATUS[node.scoreStatus || "legacy"].label.toUpperCase();
  frame(ctx, `SCORE: ${status}`);
  const g = 520;
  ground(ctx, 48, 430, g);
  drawPlumbLine(ctx, 110, g - 8);
  drawWall(ctx, node, 215, g, 104, 62, 1);

  const x = 480;
  const maxW = W - x - 60;
  let y = 104;
  ctx.font = '500 17px "IBM Plex Mono", monospace';
  ctx.fillStyle = TRIBES[node.tribe].color;
  ctx.fillText(TRIBES[node.tribe].label.toUpperCase(), x, y);

  ctx.font = "600 48px Fraunces, Georgia, serif";
  ctx.fillStyle = PARCHMENT;
  y = drawLines(ctx, wrap(ctx, node.title, maxW, 3), x, y + 62, 56);

  ctx.font = "600 68px Fraunces, Georgia, serif";
  ctx.fillStyle = BRASS;
  const totalText = displayTotal(node);
  ctx.fillText(totalText, x, y + 52);
  const tw = ctx.measureText(totalText).width;
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillStyle = MUTED;
  ctx.fillText(verdictWord(node).toUpperCase(), x + tw + 20, y + 50);

  ctx.font = "italic 26px Newsreader, Georgia, serif";
  ctx.fillStyle = PARCHMENT;
  const room = Math.max(1, Math.floor((Hc - 80 - (y + 104)) / 34));
  drawLines(ctx, wrap(ctx, node.verdict, maxW, Math.min(5, room)), x, y + 104, 34);
}

function pair(ctx, a, b) {
  frame(ctx, "FACE-OFF");
  const g = 500;
  ground(ctx, 300, 900, g);
  drawPlumbLine(ctx, 600, g - 8);
  drawWall(ctx, a, 500, g, 92, 54, -1);
  drawWall(ctx, b, 700, g, 92, 54, 1);

  const block = (node, x, align) => {
    ctx.textAlign = align;
    let y = 110;
    ctx.font = '500 16px "IBM Plex Mono", monospace';
    ctx.fillStyle = TRIBES[node.tribe].color;
    ctx.fillText(TRIBES[node.tribe].label.toUpperCase(), x, y);
    ctx.font = "600 34px Fraunces, Georgia, serif";
    ctx.fillStyle = PARCHMENT;
    y = drawLines(ctx, wrap(ctx, node.title, 270, 3), x, y + 46, 40);
    ctx.font = "600 60px Fraunces, Georgia, serif";
    ctx.fillStyle = BRASS;
    ctx.fillText(displayTotal(node), x, y + 50);
    ctx.font = '500 17px "IBM Plex Mono", monospace';
    ctx.fillStyle = MUTED;
    ctx.fillText(verdictWord(node).toUpperCase(), x, y + 82);
    ctx.textAlign = "left";
  };
  block(a, 60, "left");
  block(b, W - 60, "right");

  if (a.source) {
    ctx.font = "italic 22px Newsreader, Georgia, serif";
    ctx.fillStyle = MUTED;
    ctx.textAlign = "center";
    ctx.fillText(a.source.replace(/^Debate:\s*/, ""), 600, g + 44);
    ctx.textAlign = "left";
  }
}

export async function renderVerdictCard(node, opponent) {
  if (document.fonts?.load) {
    await Promise.all([
      document.fonts.load("600 48px Fraunces"),
      document.fonts.load("italic 26px Newsreader"),
      document.fonts.load('500 17px "IBM Plex Mono"'),
    ]).catch(() => {});
  }
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = Hc;
  const ctx = canvas.getContext("2d");
  if (opponent) pair(ctx, node, opponent);
  else single(ctx, node);
  return canvas;
}

export async function downloadVerdictCard(node, opponent) {
  const canvas = await renderVerdictCard(node, opponent);
  const name = opponent ? `plumbline-${node.id}-vs-${opponent.id}.png` : `plumbline-${node.id}.png`;
  const link = document.createElement("a");
  link.download = name;
  link.href = canvas.toDataURL("image/png");
  link.click();
}


