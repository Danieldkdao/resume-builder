export const formatDate = (date?: Date | string | null) => {
  if (!date) return "";
  if (typeof date === "string") {
    if (date.toLowerCase() === "present") return "Present";
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime())
      ? date
      : parsed.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  }
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
};

export const templates = [
  {
    name: "Classic",
    value: "classic",
    description:
      "A clean, traditional resume format with clear sections and professional typography",
  },
  {
    name: "Modern",
    value: "modern",
    description:
      "Sleek design with strategic use of color and modern font choices",
  },
  {
    name: "Minimal Image",
    value: "minimal-image",
    description: "Minimal design with a single image and clean typography",
  },
  {
    name: "Minimal",
    value: "minimal",
    description: "Ultra-clean design that puts your content front and center",
  },
];

export const accentColors = [
  { name: "Blue", value: "#3B82F6" },
  { name: "Indigo", value: "#6366F1" },
  { name: "Purple", value: "#8B5CF6" },
  { name: "Green", value: "#10B981" },
  { name: "Red", value: "#EF4444" },
  { name: "Orange", value: "#F97316" },
  { name: "Teal", value: "#14B8A6" },
  { name: "Pink", value: "#EC4899" },
  { name: "Gray", value: "#6B7280" },
  { name: "Black", value: "#1F2937" },
];