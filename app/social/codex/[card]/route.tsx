import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return ["cover.png", "context.png", "commands.png"].map((card) => ({ card }));
}

function Wordmark() {
  return (
    <div style={{ display: "flex", alignItems: "center", fontSize: 42, letterSpacing: -2, fontWeight: 700 }}>
      <svg width="64" height="60" viewBox="0 0 40 40">
        <path stroke="currentColor" strokeWidth="5" d="M2 16l23-10M5 23l23-10M2 31l23-10" />
      </svg>
      SiliconSaaS
    </div>
  );
}

// An exploded view of the pieces of context behind one short request.
function Stack({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 500 500">
      {["#31255e", "#6552bc", "#bca9ff", "#f9f7ff"].map((fill, i) => (
        <g key={fill} transform={`translate(0 ${252 - i * 78})`}>
          <path d="M32 106v20q0 8 12 14l188 93q18 9 36 0l188-93q12-6 12-14v-20Z" fill={i === 3 ? "#c4afff" : "#221a48"} stroke="#221a48" strokeWidth="4"/>
          <path d="M44 94 232 4q18-8 36 0l188 90q24 12 0 24l-188 93q-18 9-36 0l-188-93q-24-12 0-24Z" fill={fill} stroke="#221a48" strokeWidth="4"/>
          <path d="m81 130 140 69" stroke={i === 3 ? "#8872d5" : "#eeeaff"} strokeWidth="4" strokeLinecap="round"/>
          <path d="m379 166 27-13m9-5 12-6" stroke={i === 3 ? "#221a48" : "#c2ffb1"} strokeWidth="6" strokeLinecap="round"/>
        </g>
      ))}
      <path d="m180 98 66 34-66 34m71-4 65-32" fill="none" stroke="#43318f" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export async function GET(_: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card } = await params;
  const cover = card === "cover.png";
  const dark = card === "commands.png";
  const ink = "#1d1736";
  const dimensions = cover ? { width: 1200, height: 630 } : { width: 1080, height: 1080 };
  return new ImageResponse(
    <div style={{
      ...dimensions, display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: cover ? 68 : 78, color: dark ? "#fff" : ink,
      background: dark ? "linear-gradient(140deg,#19162d,#352462)" : "linear-gradient(130deg,#f9f8ff,#ded4ff)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Wordmark />
        <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 3, color: dark ? "#c8baff" : "#534492" }}>
          {cover ? "AI ENGINEERING" : "CODEX GUIDE"}
        </div>
      </div>
      {cover ? (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 86, lineHeight: 1.04, letterSpacing: -4.5, fontWeight: 700 }}>
            <div>How to reduce</div>
            <div style={{ color: "#5540aa" }}>Codex token</div>
            <div>usage</div>
          </div>
          <Stack size={422} />
        </div>
      ) : dark ? (
        <div style={{ display: "flex", flexDirection: "column", height: 794, justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 87, fontWeight: 700, lineHeight: 1.05, letterSpacing: -4 }}>
            <div>Three Codex CLI</div><div>commands to know</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              ["/status", "Check usage and limits"],
              ["/compact", "Summarize this chat"],
              ["/new", "Start a fresh chat"],
            ].map(([command, label]) => (
              <div key={command} style={{ display: "flex", alignItems: "center", height: 173, borderTop: "2px solid #685893" }}>
                <div style={{ display: "flex", width: 370, fontWeight: 700, fontSize: 64, letterSpacing: -2, color: "#c2ffb1" }}>{command}</div>
                <div style={{ display: "flex", fontSize: 46, letterSpacing: -1 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", height: 794, justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", fontWeight: 700, fontSize: 93, lineHeight: 1.04, letterSpacing: -5 }}>
            <div>What goes into a</div><div>Codex request?</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Stack size={459} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              {["Your prompt", "Project rules", "Relevant code", "Tool output"].map((label, i) => (
                <div key={label} style={{ display: "flex", alignItems: "center", height: 106, fontSize: 47, letterSpacing: -1.5 }}>
                  <div style={{ display: "flex", width: 32, height: 32, border: "2px solid #31255e", borderRadius: 8, marginRight: 22, background: ["#f9f7ff", "#bca9ff", "#6552bc", "#31255e"][i] }} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>,
    dimensions,
  );
}
