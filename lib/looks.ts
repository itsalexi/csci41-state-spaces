export type Look = { color: string; text: string };

const looks: Look[] = [
  { color: "#FF6B3D", text: "#111114" },
  { color: "#2F62FF", text: "#FFFFFF" },
  { color: "#FFB31A", text: "#111114" },
  { color: "#DB2443", text: "#FFFFFF" },
  { color: "#12A66A", text: "#08110D" },
  { color: "#23306B", text: "#FFFFFF" },
  { color: "#7A4BEA", text: "#FFFFFF" },
  { color: "#2BA8E0", text: "#08131A" },
];

export function getLook(venueId: number) {
  return looks[(venueId - 1) % looks.length];
}
