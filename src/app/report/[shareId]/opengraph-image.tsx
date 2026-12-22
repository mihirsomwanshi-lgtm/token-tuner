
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
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "90px",
          overflow: "hidden",
          background: "#111827",
          color: "white",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#34d399",
            marginBottom: 32,
          }}
        >
          TOKENTUNER
        </div>

        <div
          style={{
            maxWidth: "100%",
            fontSize: 60,
            lineHeight: 1.15,
            fontWeight: 700,
            marginBottom: 24,
          }}
        >
          Optimize Your LLM Costs
        </div>

        <div
          style={{
            maxWidth: "100%",
            fontSize: 26,
            lineHeight: 1.4,
            color: "#d1d5db",
          }}
        >
          Understand spending. Discover potential savings.
        </div>
      </div>
    ),
    size
  );
}
