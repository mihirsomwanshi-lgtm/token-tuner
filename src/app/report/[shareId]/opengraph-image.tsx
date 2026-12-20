import { ImageResponse } from "next/og";


export const alt = "TokenTuner LLM Cost Optimization Report";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#111827",
          color: "white",
        }}
      >
        <div style={{ fontSize: 30, color: "#34d399" }}>
          TOKENTUNER
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            marginTop: 35,
          }}
        >
          Optimize Your LLM Costs
        </div>

        <div
          style={{
            fontSize: 30,
            color: "#d1d5db",
            marginTop: 25,
          }}
        >
          Understand spending. Discover potential savings.
        </div>
      </div>
    ),
    size
  );
}
