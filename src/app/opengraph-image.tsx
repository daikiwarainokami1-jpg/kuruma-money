import { ImageResponse } from "next/og";

export const alt = "クルマネ｜車のお金・買い替え・タイヤ費用の損得シミュレーター";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          background: "linear-gradient(135deg, #0f2942 0%, #153657 60%, #0e7c5a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 14,
              background: "#ffffff",
              color: "#0f2942",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 900,
            }}
          >
            KM
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 900, letterSpacing: "-0.02em" }}>
              KurumaMoney
            </span>
            <span style={{ fontSize: 18, color: "#a7f3d0", fontWeight: 700 }}>
              Car Cost, Loan &amp; Tire Simulators
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.15 }}>
            Smart Car &amp; Tire Cost Calculators
          </div>
          <div style={{ fontSize: 26, color: "#e2e8f0", lineHeight: 1.4 }}>
            Replace vs Keep · Tire Size &amp; Inspection Check · Loan &amp; Zankure · Gas vs HV vs EV
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Replace vs Keep", "Tire Size Checker", "Loan & Zankure", "Gas / HV / EV"].map(
            (label) => (
              <div
                key={label}
                style={{
                  padding: "10px 20px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.28)",
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                {label}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
