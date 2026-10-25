import { ImageResponse } from "next/og";

export const alt = "Capstone Survival Guide — from proposal to defense";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const phaseColors = ["#1d4ed8", "#047857", "#b45309", "#be123c"];
const phaseNames = ["Plan", "Build", "Document", "Defend"];

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#fbf9f4",
        color: "#1d1c19",
        padding: "64px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div
          style={{
            width: "52px",
            height: "52px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "14px",
            backgroundColor: "#115e59",
            color: "#f5fffd",
            fontSize: "22px",
            fontWeight: 700,
          }}
        >
          CS
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "22px",
            letterSpacing: "4px",
            color: "#686255",
          }}
        >
          CAPSTONE SURVIVAL GUIDE
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: "76px",
            lineHeight: 1.05,
            letterSpacing: "-2px",
            maxWidth: "960px",
          }}
        >
          Survive capstone. Actually enjoy it.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "26px",
            fontSize: "28px",
            color: "#686255",
          }}
        >
          The practical field guide for capstone students, with an SCC IT edition.
        </div>
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        {phaseNames.map((name, index) => (
          <div
            key={name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid #e3dccd",
              borderRadius: "999px",
              padding: "10px 18px",
              fontSize: "18px",
              color: "#686255",
              backgroundColor: "#fffdf8",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: phaseColors[index],
              }}
            />
            {name}
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
