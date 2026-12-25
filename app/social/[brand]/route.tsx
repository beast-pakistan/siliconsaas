import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function generateStaticParams() {
  return [{ brand: "studio" }, { brand: "vespera" }];
}
export async function GET(
  _: Request,
  { params }: { params: Promise<{ brand: string }> },
) {
  const isProduct = (await params).brand === "vespera";
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 84,
        background: "linear-gradient(120deg,#f7f8fa,#e4daf6)",
        color: "#17191e",
        fontSize: 44,
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <svg width="64" height="64" viewBox="0 0 40 40">
          <path
            stroke="#17191e"
            strokeWidth="5"
            d="M2 16l23-10M5 23l23-10M2 31l23-10"
          />
        </svg>
        SiliconSaaS
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 96,
          letterSpacing: -5,
          lineHeight: 1.02,
        }}
      >
        {isProduct
          ? "Vespera. Know who still has access."
          : "We build software businesses can depend on."}
      </div>
      <div style={{ display: "flex", color: "#5243a0", fontSize: 28 }}>
        {isProduct
          ? "Contractor access reviews for agencies"
          : "Software product studio"}
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
