import { ImageResponse } from "next/og";

export const alt =
  "Himalaya Products and The Click Eatery in Shama, Bageshwar, Uttarakhand";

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
          position: "relative",
          overflow: "hidden",
          background: "#182d23",
          color: "#f7f1e5",
          padding: "58px 64px 52px",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-140px",
            top: "-160px",
            width: "560px",
            height: "560px",
            borderRadius: "9999px",
            background: "#e4b763",
            opacity: 0.2,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-40px",
            top: "-60px",
            width: "300px",
            height: "300px",
            borderRadius: "9999px",
            background: "#e4b763",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-210px",
            left: "-160px",
            width: "920px",
            height: "430px",
            borderRadius: "50%",
            background: "#315945",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-230px",
            right: "-180px",
            width: "840px",
            height: "420px",
            borderRadius: "50%",
            background: "#203a2d",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-250px",
            left: "170px",
            width: "760px",
            height: "360px",
            borderRadius: "50%",
            background: "#0e1d16",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "64px",
                height: "64px",
                borderRadius: "9999px",
                background: "#f7f1e5",
                color: "#182d23",
                fontSize: "23px",
                fontWeight: 800,
              }}
            >
              HP
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontSize: "30px",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                Himalaya Products
              </div>
              <div
                style={{
                  marginTop: "7px",
                  fontSize: "13px",
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "#dce8de",
                  opacity: 0.8,
                }}
              >
                The Click Eatery · Shama
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(247,241,229,0.22)",
              fontSize: "12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#dce8de",
            }}
          >
            Bageshwar · Uttarakhand
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div
            style={{
              display: "flex",
              width: "54px",
              height: "3px",
              background: "#d29a3d",
              marginBottom: "24px",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "82px",
              lineHeight: 0.92,
              letterSpacing: "-0.055em",
              fontWeight: 700,
              maxWidth: "860px",
            }}
          >
            <span>Mountain pantry.</span>
            <span style={{ color: "#e4b763" }}>Table with a view.</span>
          </div>
          <div
            style={{
              marginTop: "28px",
              display: "flex",
              fontSize: "21px",
              lineHeight: 1.4,
              color: "#dce8de",
              opacity: 0.82,
              maxWidth: "640px",
            }}
          >
            Hill staples from around Shama, packed with care. Simple food,
            mountain air.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
            borderTop: "1px solid rgba(247,241,229,0.16)",
            paddingTop: "22px",
            fontSize: "13px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#dce8de",
            opacity: 0.68,
          }}
        >
          <span>Guest checkout · UPI · WhatsApp</span>
          <span>Shama, Bageshwar</span>
        </div>
      </div>
    ),
    size,
  );
}
