import type { AccentColor, Template } from "./types";

export const formatDate = (date?: Date | string | null) => {
  if (!date) return "";
  const parseAsUtc = (year: number, month: number, day = 1) =>
    new Date(Date.UTC(year, month, day));

  if (typeof date === "string") {
    const lower = date.toLowerCase();
    if (lower === "present") return "Present";

    const yyyyMm = /^(\d{4})-(\d{2})$/;
    const match = date.match(yyyyMm);
    if (match) {
      const [, y, m] = match;
      const parsed = parseAsUtc(Number(y), Number(m) - 1);
      return parsed.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        timeZone: "UTC",
      });
    }

    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime())
      ? date
      : parsed.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          timeZone: "UTC",
        });
  }

  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        timeZone: "UTC",
      });
};

export const templates: {
  name: string;
  value: Template;
  description: string;
}[] = [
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

export const accentColors: {
  name: string;
  value: AccentColor;
}[] = [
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
