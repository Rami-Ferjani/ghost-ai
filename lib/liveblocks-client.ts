import { Liveblocks } from "@liveblocks/node";

// Singleton Liveblocks server client (Node.js)
const liveblocksClient = new Liveblocks({
  secret: process.env.LIVEBLOCKS_SECRET_KEY!,
});

export { liveblocksClient };

// Color palette from the canvas design (context/ui-context.md)
const CURSOR_COLORS: string[] = [
  "#10233D", // Blue
  "#2E1938", // Purple
  "#3A1C2D", // Dark magenta
  "#1A3A4A", // Teal
  "#2E3E4A", // Slate blue
  "#3E2E4E", // Violet
  "#1E2E3E", // Steel blue
  "#2E4E3E", // Mint
];

// Deterministic color generation: hash user ID to pick a consistent color
export function generateCursorColor(userId: string): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = ((hash << 5) - hash) + userId.charCodeAt(i);
    hash = hash & hash; // Convert to 32-bit integer
  }
  return CURSOR_COLORS[Math.abs(hash) % CURSOR_COLORS.length];
}
