import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Link-preview card for every page on both hosts (X falls back to og:image when there is
// no twitter:image). Brand-only on purpose: the hero photo is a labelled sample, so it
// stays out of a card that people read as "this is what Preppa serves".
export const alt = "Preppa: know who made dinner.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const icon = await readFile(path.join(process.cwd(), "src/app/icon.png"));
  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#FFF6F0", color: "#1E1208" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 800 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iconSrc} width={72} height={72} alt="" style={{ borderRadius: 16 }} />
          preppa
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 132, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
            Know who&nbsp;<span style={{ color: "#FF5A24" }}>made dinner.</span>
          </div>
          <div style={{ fontSize: 34, color: "#6E5847" }}>Home-cooked meals from cooks in your neighborhood.</div>
        </div>
        <div style={{ fontSize: 28, color: "#6E5847" }}>preppa.live</div>
      </div>
    ),
    size,
  );
}
