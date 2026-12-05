import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Player } from "@remotion/player";

export type ExplainerProps = {
  supplierName: string;
  invoiceUsd: number;
  currency: string;
  localAmount: string;
};

const SceneBadge: React.FC<{ text: string; bg?: string; color?: string }> = ({
  text,
  bg = "#C3F53C",
  color = "#0D110F",
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      background: bg,
      color,
      padding: "10px 22px",
      borderRadius: 999,
      fontSize: 22,
      fontWeight: 800,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
    }}
  >
    <span
      style={{
        width: 12,
        height: 12,
        borderRadius: "50%",
        background: color,
      }}
    />
    {text}
  </div>
);

const Scene1Problem: React.FC<ExplainerProps> = ({ supplierName, invoiceUsd }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 80% 20%, #1F2E22 0%, #0D110F 65%)",
        color: "#F6F7F2",
        padding: 72,
        justifyContent: "space-between",
        fontFamily: "Plus Jakarta Sans, sans-serif",
        opacity,
      }}
    >
      <SceneBadge text="01 · The Exporter Bottleneck" />

      <div style={{ transform: `translateY(${(1 - enter) * 35}px)` }}>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em", maxWidth: 980 }}>
          Rohan&apos;s Export Studio needs to pay{" "}
          <span style={{ color: "#C3F53C" }}>{supplierName}</span>
        </div>
        <div style={{ fontSize: 30, color: "#9CA3AF", marginTop: 22 }}>
          Legacy SWIFT wires lock <strong style={{ color: "#fff" }}>${invoiceUsd.toLocaleString()}</strong> for 3–5 days and burn 4.2% in hidden FX spreads.
        </div>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        <div
          style={{
            flex: 1,
            background: "rgba(239, 68, 68, 0.14)",
            border: "2px solid rgba(239, 68, 68, 0.45)",
            borderRadius: 24,
            padding: "24px 32px",
          }}
        >
          <div style={{ fontSize: 20, color: "#FCA5A5", fontWeight: 700 }}>SWIFT WIRE DELAY</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#F87171", marginTop: 6 }}>72–120 Hours</div>
        </div>
        <div
          style={{
            flex: 1,
            background: "rgba(195, 245, 60, 0.14)",
            border: "2px solid rgba(195, 245, 60, 0.45)",
            borderRadius: 24,
            padding: "24px 32px",
          }}
        >
          <div style={{ fontSize: 20, color: "#D9F99D", fontWeight: 700 }}>BORDERFLOW CELO RAIL</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#C3F53C", marginTop: 6 }}>~4.5 Seconds · 1 bps</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Guardrails: React.FC<ExplainerProps> = ({ invoiceUsd }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card1 = spring({ frame: frame - 5, fps, config: { damping: 14 } });
  const card2 = spring({ frame: frame - 18, fps, config: { damping: 14 } });
  const card3 = spring({ frame: frame - 30, fps, config: { damping: 14 } });

  const items = [
    {
      scale: card1,
      title: "ERC-8004 Identity #10252",
      desc: "Verifiable agent identity registered on Celo Mainnet",
      tag: "VERIFIED",
    },
    {
      scale: card2,
      title: "Altana Smart Wallet Cap",
      desc: `Session key enforces strict $${invoiceUsd.toLocaleString()} spend ceiling & contract allowlist`,
      tag: "NON-CUSTODIAL",
    },
    {
      scale: card3,
      title: "x402 Compliance Check",
      desc: "$0.002 USDT micropayment verifies invoice & sanctions screening",
      tag: "AUTOMATED",
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 20% 80%, #E7F5C8 0%, #F6F7F2 65%)",
        color: "#0D110F",
        padding: 72,
        justifyContent: "space-between",
        fontFamily: "Plus Jakarta Sans, sans-serif",
      }}
    >
      <SceneBadge text="02 · Policy-Bounded Autonomy" bg="#0D110F" color="#C3F53C" />

      <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
        Cryptographic guardrails <span style={{ color: "#15803D" }}>before a single cent moves.</span>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        {items.map((it, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              background: "#FFFFFF",
              border: "2px solid #DCE3D3",
              borderRadius: 26,
              padding: 32,
              transform: `scale(${Math.max(0.85, it.scale)})`,
              opacity: interpolate(it.scale, [0, 1], [0, 1]),
              boxShadow: "0 20px 45px rgba(13, 17, 15, 0.08)",
            }}
          >
            <div
              style={{
                display: "inline-block",
                background: "#C3F53C",
                padding: "6px 14px",
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 800,
                marginBottom: 18,
              }}
            >
              {it.tag}
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 12 }}>{it.title}</div>
            <div style={{ fontSize: 22, color: "#4B5563", lineHeight: 1.4 }}>{it.desc}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Scene3Settlement: React.FC<ExplainerProps> = ({ supplierName, invoiceUsd, currency, localAmount }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 } });
  const progress = interpolate(frame, [10, 75], [0, 100], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 0%, #243828 0%, #0D110F 70%)",
        color: "#F6F7F2",
        padding: 72,
        justifyContent: "space-between",
        fontFamily: "Plus Jakarta Sans, sans-serif",
      }}
    >
      <SceneBadge text="03 · Textile FX & On-Chain Proof" />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 36 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            Settled in <span style={{ color: "#C3F53C" }}>{currency}</span> with ERC-8021 attribution.
          </div>
          <div style={{ fontSize: 26, color: "#9CA3AF", marginTop: 18 }}>
            Tag <span style={{ color: "#C3F53C", fontFamily: "JetBrains Mono, monospace" }}>celo_9e5ba543f6d4</span>{" "}
            appended on Celo Mainnet (Chain ID 42220).
          </div>
        </div>

        <div
          style={{
            width: 500,
            background: "#161C18",
            border: "2px solid #C3F53C",
            borderRadius: 28,
            padding: 34,
            transform: `scale(${Math.max(0.9, pop)})`,
          }}
        >
          <div style={{ fontSize: 18, color: "#9CA3AF", fontWeight: 700 }}>TEXTILE FX CONVERSION</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: "#fff", marginTop: 6 }}>
            ${invoiceUsd.toLocaleString()} USDT &rarr; <span style={{ color: "#C3F53C" }}>{localAmount} {currency}</span>
          </div>

          <div
            style={{
              height: 12,
              background: "#263029",
              borderRadius: 999,
              overflow: "hidden",
              margin: "24px 0",
            }}
          >
            <div style={{ width: `${progress}%`, height: "100%", background: "#C3F53C" }} />
          </div>

          <div style={{ fontSize: 20, color: "#D1D5DB" }}>
            Recipient: <strong>{supplierName}</strong>
          </div>
          <div style={{ fontSize: 18, color: "#C3F53C", marginTop: 8, fontFamily: "JetBrains Mono, monospace" }}>
            Status: Confirmed on Celoscan ✓
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#9CA3AF" }}>
        <span>BorderFlow AI · Autonomous Cross-Border Treasury</span>
        <span style={{ color: "#C3F53C", fontWeight: 700 }}>Agent ID #10252 · Celo Mainnet</span>
      </div>
    </AbsoluteFill>
  );
};

export const BorderFlowExplainerVideo: React.FC<ExplainerProps> = (props) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D110F" }}>
      <Sequence from={0} durationInFrames={120}>
        <Scene1Problem {...props} />
      </Sequence>
      <Sequence from={120} durationInFrames={120}>
        <Scene2Guardrails {...props} />
      </Sequence>
      <Sequence from={240} durationInFrames={120}>
        <Scene3Settlement {...props} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const ExplainerPlayerCard: React.FC<ExplainerProps> = (props) => {
  return (
    <div className="remotion-shell">
      <Player
        component={BorderFlowExplainerVideo}
        inputProps={props}
        durationInFrames={360}
        compositionWidth={1280}
        compositionHeight={720}
        fps={30}
        controls
        loop
        autoPlay
        style={{
          width: "100%",
          aspectRatio: "16 / 9",
          borderRadius: 18,
          overflow: "hidden",
        }}
      />
    </div>
  );
};