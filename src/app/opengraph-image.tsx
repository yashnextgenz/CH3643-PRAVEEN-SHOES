import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { logoPaths } from "@/components/ui/logo";

export const alt = "Praveen Shoes, shoe upper manufacturing in Ambur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const file = await readFile(join(process.cwd(), "src/assets/images/hero-upper-still.webp"));
  const photo = await sharp(file).resize({ height: 570 }).png().toBuffer();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: "#19191a", backgroundImage: "linear-gradient(121deg, #19191a 20%, #3c3c3f 38%, #232325 48%, #6a6a6e 66%, #2a2a2c 82%, #19191a)", color: "#fff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${photo.toString("base64")}`} width={487} height={570} style={{ position: "absolute", right: 60, top: 30 }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            width: "100%",
            padding: 72,
          }}
        >
          <svg viewBox="110 100 690 857" width={129} height={160} style={{ marginBottom: 36 }}>
            {logoPaths.map((path) => (
              <path key={path} d={path} fill="#76a8db" />
            ))}
          </svg>
          <div style={{ display: "flex", fontSize: 84, letterSpacing: -3 }}>Praveen Shoes</div>
          <div style={{ display: "flex", width: 560, fontSize: 34, color: "#c9c9cc", marginTop: 8 }}>Shoe upper manufacturing in Ambur, Tamil Nadu</div>
        </div>
      </div>
    ),
    size,
  );
}
