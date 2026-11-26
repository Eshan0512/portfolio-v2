import { ImageResponse } from "next/og";

export const alt = "Eshan Raikar | Developer & IT Professional";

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
          backgroundColor: "#0b1018",
          color: "#f1f5f9",
          padding: "60px 70px",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: "#60a5fa",
            }}
          >
            ER.
          </div>

          <div
            style={{
              fontSize: 18,
              letterSpacing: 4,
              color: "#94a3b8",
            }}
          >
            PERSONAL PORTFOLIO
          </div>
        </div>

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -3,
            }}
          >
            Eshan Raikar
          </div>

          <div
            style={{
              fontSize: 40,
              fontWeight: 600,
              color: "#60a5fa",
              marginTop: 12,
            }}
          >
            Developer &amp; IT Professional
          </div>

          <div
            style={{
              fontSize: 23,
              color: "#94a3b8",
              marginTop: 30,
            }}
          >
            Software Development · IT Systems · Automation · AI
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            borderTop: "1px solid #293548",
            paddingTop: 24,
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          esraikar.netlify.app
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}