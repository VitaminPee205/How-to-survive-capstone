import { ImageResponse } from "next/og";

export const alt = "Capstone Survival Guide — from proposal to defense";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const phaseTabs = [
  { code: "01", color: "#5eead4", fg: "#0b2925" },
  { code: "02", color: "#1d2f2b", fg: "#b8f5e8" },
  { code: "03", color: "#24221b", fg: "#ece7dc" },
  { code: "04", color: "#24221b", fg: "#ece7dc" },
];

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#14130f",
        color: "#ece7dc",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "96px",
          height: "100%",
          backgroundColor: "#0e0d0a",
          borderRight: "2px solid #332f26",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "12px",
          paddingLeft: "16px",
        }}
      >
        {phaseTabs.map((tab) => (
          <div
            key={tab.code}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: tab.color,
              color: tab.fg,
              padding: "18px 8px",
              borderRadius: "8px 0 0 8px",
              fontSize: "15px",
              fontWeight: 800,
              letterSpacing: "1px",
            }}
          >
            {tab.code}
          </div>
        ))}
      </div>

      <div
        style={{
          flex: 1,
          height: "100%",
          backgroundColor: "#14130f",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid #332f26",
            paddingBottom: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                backgroundColor: "#1d2f2b",
                color: "#5eead4",
                border: "1px solid #332f26",
                padding: "6px 14px",
                fontSize: "18px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}
            >
              CSG · BINDERY ED.
            </div>
            <div style={{ fontSize: "24px", fontWeight: 800, color: "#ece7dc" }}>
              Capstone Survival Guide
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#5eead4",
              color: "#0b2925",
              padding: "6px 14px",
              fontSize: "16px",
              fontWeight: 800,
              letterSpacing: "1px",
            }}
          >
            SCC IT &amp; IEEE SPECIMENS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "78px",
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-2.5px",
              color: "#ece7dc",
            }}
          >
            Survive capstone.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "78px",
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-2.5px",
              color: "#5eead4",
              marginTop: "6px",
            }}
          >
            Defend with confidence.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "22px",
              fontSize: "26px",
              color: "#b2ab9d",
              maxWidth: "860px",
            }}
          >
            18 practical guides, role playbooks, UML diagrams, and 5 verified BSIT PDF
            specimens.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            borderTop: "2px solid #332f26",
            paddingTop: "20px",
          }}
        >
          {["MOA · 8P", "SRS · 56P", "SDD · 117P", "SPMP · 61P", "STD · 84P"].map(
            (spec, idx) => (
              <div
                key={spec}
                style={{
                  display: "flex",
                  flex: 1,
                  backgroundColor: "#1b1a15",
                  border: "1px solid #332f26",
                  borderTop: idx % 2 === 1 ? "5px solid #2dd4bf" : "5px solid #5eead4",
                  padding: "12px 16px",
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#ece7dc",
                }}
              >
                {spec}
              </div>
            ),
          )}
        </div>
      </div>
    </div>,
    { ...size },
  );
}
