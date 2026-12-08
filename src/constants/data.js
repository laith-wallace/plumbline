// The ten named patterns from the Plumb Line Framework (core: true),
// plus four supplementary patterns used in earlier analyses.
export const MANIPULATION_TYPES = {
  AFAFF: {
    label: "Accurate Facts, False Framework",
    description: "Verified data assembled into structural conclusions the data cannot carry",
    color: "#FF6B6B",
    short: "AFAFF",
    core: true,
  },
  SCALE: {
    label: "Scale Elision",
    description: "A real but small or local case presented as representative of the whole",
    color: "#8b5cf6",
    short: "Scale",
    core: true,
  },
  MOTIVE: {
    label: "Motive Substitution",
    description: "Assumed intent offered in place of evidence about what happened",
    color: "#ef4444",
    short: "Motive",
    core: true,
  },
  TRIBAL: {
    label: "Tribal Epistemology",
    description: "Claims judged by which side makes them rather than by the evidence",
    color: "#f59e0b",
    short: "Tribal",
    core: true,
  },
  BINARY: {
    label: "False Binary",
    description: "Two options presented as the only ones when others exist",
    color: "#14b8a6",
    short: "Binary",
    core: true,
  },
  AFFECTIVE: {
    label: "Affective Bypass",
    description: "Emotion, contempt or insult doing the work an argument should do",
    color: "#e879f9",
    short: "Affective",
    core: true,
  },
  PRECEDENT: {
    label: "Precedent Laundering",
    description: "A documented past event used to lend weight to an undocumented present claim",
    color: "#a3e635",
    short: "Precedent",
    core: true,
  },
  UNFALSIFIABLE: {
    label: "Unfalsifiable Win Condition",
    description: "A claim framed so that no evidence could ever count against it",
    color: "#38bdf8",
    short: "Unfalsifiable",
    core: true,
  },
  MONOCAUSAL: {
    label: "Monocausal Compression",
    description: "A complex outcome reduced to a single cause",
    color: "#fb923c",
    short: "Monocausal",
    core: true,
  },
  IDENTITY: {
    label: "Identity Flattening",
    description: "A whole group reduced to a single trait or treated as interchangeable",
    color: "#f43f5e",
    short: "Identity",
    core: true,
  },
  URGENCY: {
    label: "False Urgency",
    description: "Manufacturing crisis framing to bypass deliberation",
    color: "#f97316",
    short: "Urgency",
  },
  ASYM: {
    label: "Asymmetric Standards",
    description: "Different evidential standards for identical behaviour depending on the side",
    color: "#06b6d4",
    short: "Asym.",
  },
  CATEGORY: {
    label: "Category Collapse",
    description: "Conflating distinct categories to produce false equivalence or false contrast",
    color: "#10b981",
    short: "Cat. Collapse",
  },
  FLUENCY: {
    label: "Fluency Heuristic",
    description: "Confident delivery or familiar language substituting for substance",
    color: "#ec4899",
    short: "Fluency",
  },
};

export const BIBLICAL_PRINCIPLES = {
  IMAGO: { 
    label: "Imago Dei", 
    description: "Every human bears the image of God — dignity is non-negotiable",
    color: "#fbbf24" 
  },
  PROPHETIC: { 
    label: "Prophetic Witness", 
    description: "Scripture's mandate to speak truth to power and name injustice",
    color: "#a78bfa" 
  },
  STRUCTURAL: { 
    label: "Structural Justice", 
    description: "The recognition that sin operates at systemic, not only individual, levels",
    color: "#34d399" 
  },
  LIBERTY: { 
    label: "Liberty of Conscience", 
    description: "The right of every person to reach conclusions through their own reasoning",
    color: "#60a5fa" 
  },
  JUBILEE: { 
    label: "Jubilee Economics", 
    description: "Periodic reset of economic imbalances as a structural moral obligation",
    color: "#fb7185" 
  },
  GREAT: { 
    label: "Great Controversy", 
    description: "The cosmic conflict between Christ and Satan, read through church-state power and Revelation 13",
    color: "#f472b6" 
  },
  GER: { 
    label: "Care of the Stranger", 
    description: "The ger (sojourner) principle — special protection owed to the vulnerable outsider",
    color: "#4ade80" 
  },
};

export const TRIBES = {
  RIGHT: { label: "Right", color: "#e0664f" },
  LEFT: { label: "Left", color: "#6f9bdc" },
  RELIGION: { label: "Religion", color: "#e3c66b" },
  GEOPOLITICS: { label: "Geopolitics", color: "#b392d1" },
};

export const VIEW_MODES = {
  WALLS: "walls",
  SPHERE: "sphere",
  FORCE: "force",
  RADAR: "radar",
  TIMELINE: "timeline",
};

// How a node's PLUMB scores were produced.
export const SCORE_STATUS = {
  recorded: { label: "Recorded", description: "Dimension scores taken directly from the original analysis" },
  derived: { label: "Derived", description: "Scores assigned from the written verdict; the original analysis gave no numeric score per dimension" },
  legacy: { label: "Legacy", description: "Seed data from the first version; source details not yet verified" },
};
