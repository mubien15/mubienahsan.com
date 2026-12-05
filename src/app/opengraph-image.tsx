import { ImageResponse } from "next/og";
import { logoDataUri } from "@/lib/logo-shapes";

export const alt = "Mubien · clarity for what comes next";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The card people see when the site is shared. Uses the site's deep blue and
 * orange rather than a screenshot, so it stays right as pages change.
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#081a35",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 26,
              color: "#c8def8",
              letterSpacing: 2,
            }}
          >
            <img
              src={logoDataUri("#ee6a3a", 44)}
              alt=""
              width={44}
              height={44}
            />
            MUBIENAHSAN.COM
          </div>

          <div
            style={{
              marginTop: 40,
              fontSize: 82,
              lineHeight: 1.05,
              color: "#ffffff",
              letterSpacing: -1,
              maxWidth: 980,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            clarity for what comes next
          </div>

          <div
            style={{
              marginTop: 32,
              fontSize: 34,
              lineHeight: 1.4,
              color: "#c8def8",
              maxWidth: 900,
              display: "flex",
            }}
          >
            Independent research. Interactive experiments. Practical education for a changing world.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#ffffff",
              fontWeight: 600,
            }}
          >
            Mubien
          </div>
          <div
            style={{
              display: "flex",
              height: 8,
              width: 8,
              borderRadius: 999,
              background: "#f28b54",
            }}
          />
          <div style={{ display: "flex", fontSize: 30, color: "#c8def8" }}>
            A calm take on a noisy field
          </div>
        </div>

        {/* Blue accent bar, echoing the footer */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 12,
            display: "flex",
          }}
        >
          <div style={{ flex: 1, background: "#174a9c" }} />
          <div style={{ flex: 1, background: "#6296e7" }} />
          <div style={{ flex: 1, background: "#93c5fd" }} />
        </div>
      </div>
    ),
    size
  );
}
