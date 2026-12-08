// Shared wall geometry and scoring helpers.
// A wall has five courses of brick, one per PLUMB measure, Process at the base.

export const COURSES = [
  { key: "process", letter: "P", label: "Process" },
  { key: "locus", letter: "L", label: "Locus of Benefit" },
  { key: "uplift", letter: "U", label: "Uplift of the Affected" },
  { key: "means", letter: "M", label: "Means vs Mission" },
  { key: "blueprint", letter: "B", label: "Blueprint" },
];

export const MAX_LEAN = 22; // degrees, for a wall scoring 5/25

export const BRICK = {
  sound: "#d3c7a6",
  weathered: "#c9973f",
  failing: "#b5533a",
};

export const total = (node) => COURSES.reduce((sum, c) => sum + node.plumb[c.key], 0);

// 25/25 stands true. 5/25 leans the full MAX_LEAN.
export const leanDeg = (node) => ((25 - total(node)) / 20) * MAX_LEAN;

export const courseColor = (score) =>
  score >= 4 ? BRICK.sound : score === 3 ? BRICK.weathered : BRICK.failing;

export const verdictWord = (node) => {
  const t = total(node);
  if (t >= 20) return "Plumb";
  if (t >= 11) return "Leaning";
  return "False wall";
};

// Shows the original scale when the analysis scored out of 10.
export const displayTotal = (node) => {
  const raw = node.plumbRaw;
  if (raw) {
    const sum = COURSES.reduce((s, c) => s + raw[c.key], 0);
    return `${sum}/${raw.scale * 5}`;
  }
  return `${total(node)}/25`;
};

export const displayCourse = (node, key) => {
  const raw = node.plumbRaw;
  return raw ? `${raw[key]}/${raw.scale}` : `${node.plumb[key]}/5`;
};

export const isLegacy = (node) => (node.scoreStatus || "legacy") === "legacy";

// Brick rectangles in running bond. Origin is the centre of the wall's base,
// y runs upward as negative values.
export function bricksFor(node, width, courseH) {
  const mortar = Math.max(1, width * 0.04);
  const out = [];
  COURSES.forEach((course, i) => {
    const y = -(i + 1) * courseH;
    const fill = courseColor(node.plumb[course.key]);
    const cuts = i % 2 === 0 ? [0, 0.5, 1] : [0, 0.25, 0.75, 1];
    for (let j = 0; j < cuts.length - 1; j++) {
      const x0 = -width / 2 + cuts[j] * width;
      const x1 = -width / 2 + cuts[j + 1] * width;
      out.push({
        x: x0 + mortar / 2,
        y: y + mortar / 2,
        w: x1 - x0 - mortar,
        h: courseH - mortar,
        fill,
        course: course.key,
      });
    }
  });
  return out;
}
