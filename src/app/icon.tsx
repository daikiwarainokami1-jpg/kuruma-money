import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 7,
          background: "#0f2942",
          color: "#6ee7b7",
          fontSize: 16,
          fontWeight: 900,
        }}
      >
        ¥
      </div>
    ),
    { ...size }
  );
}
