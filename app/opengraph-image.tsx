import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
export const size = { width: 1200, height: 630 };
export default async function OG() {
  const data = await readFile(
    process.cwd() +
      "/node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff",
  );
  return new ImageResponse(
    <div
      style={{
        background: "#203f32",
        color: "#faf7ef",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingLeft: 90,
        width: "100%",
        height: "100%",
        fontSize: 165,
      }}
    >
      Efemena Johnson
      <div style={{ fontSize: 56 }}>Accounting, Analytics &amp; Advocacy</div>
    </div>,
    { ...size, fonts: [{ name: "Instrument", data }] },
  );
}
