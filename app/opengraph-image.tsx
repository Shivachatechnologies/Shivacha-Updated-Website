import { ImageResponse } from "next/og";
import { BRAND_BLUE, MARK_PATH, MARK_VIEWBOX } from "@/lib/brand/mark";
import { WORDMARK_PATH, WORDMARK_TAGLINE_PATH, WORDMARK_TAGLINE_Y, WORDMARK_VIEWBOX } from "@/lib/brand/wordmark";

const svg = (viewBox: string, fill: string, d: string) =>
  `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><path fill="${fill}" fill-rule="evenodd" d="${d}"/></svg>`).toString("base64")}`;

const wordmarkSvg = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK_VIEWBOX}"><path fill="#ffffff" d="${WORDMARK_PATH}"/><g transform="translate(0 ${WORDMARK_TAGLINE_Y})"><path fill="${BRAND_BLUE}" d="${WORDMARK_TAGLINE_PATH}"/></g></svg>`,
).toString("base64")}`;

export const alt = "Shivacha Technologies — Technology for companies building what comes next.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const colors = ["#005fa8", "#0195ff", "#0195ff", "#33aaff", "#66bfff"];
  const labels = ["AI", "Digital", "FinTech", "Web3", "Cloud"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#03070f", padding: 72, color: "#e9edf5", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <img src={svg(MARK_VIEWBOX, BRAND_BLUE, MARK_PATH)} width={84} height={84} alt="" />
          <img src={wordmarkSvg} width={403} height={84} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>Technology for companies building what comes next.</div>
          <div style={{ display: "flex", gap: 14 }}>
            {labels.map((l, i) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 10, border: "1px solid rgba(255,255,255,.14)", borderRadius: 999, padding: "10px 20px", fontSize: 24 }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, background: colors[i] }} />
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
