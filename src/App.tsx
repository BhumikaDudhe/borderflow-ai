import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  ShieldCheck,
  Globe,
  KeyRound,
  Ban,
  Send,
  ExternalLink,
  BadgeCheck,
  Wallet,
  Zap,
  CreditCard,
  Lock,
  Activity,
  LayoutDashboard,
  Layers,
  TrendingDown,
  Clock,
  Menu,
  X,
  Film,
  ArrowUpRight,
} from "lucide-react";
import {
  AGENT_WALLET,
  ATTRIBUTION_TAG,
  DEFAULT_FX_RATES,
  REGISTRY_8004,
  SUPPLIER_PRESETS,
  StatusData,
  USDT_CONTRACT,
  fetchLiveMainnetFallback,
} from "./data/borderflowData";
import { ExplainerPlayerCard } from "./remotion/BorderFlowExplainer";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
};

const shortAddr = (addr?: string) =>
  addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : "0xc125...7485";

/* =========================================================
   PAGE 1: OVERVIEW & LANDING (/)
   ========================================================= */
const OverviewPage: React.FC<{ status: StatusData | null }> = ({ status }) => {
  const [calcInvoiceUsd, setCalcInvoiceUsd] = useState<number>(2500);
  const swiftFeeUsd = calcInvoiceUsd * 0.042 + 35;
  const borderFlowFeeUsd = calcInvoiceUsd * 0.0001 + 0.002;
  const netSavingsUsd = Math.max(0, swiftFeeUsd - borderFlowFeeUsd);

  return (
    <main>
      {/* Hero Section */}
      <section className="page-section">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow-pill">
              <span className="live-dot" /> Celo Mainnet (42220) &middot; ERC-8004 #10252
            </div>

            <h1 className="hero-title">
              Autonomous treasury to <span className="accent">settle global suppliers.</span>
            </h1>

            <p className="hero-sub">
              Built for <strong>Rohan&apos;s Export Studio</strong>. BorderFlow AI converts USDT into local
              stablecoins (wBRL, cNGN, wARS, IDRX) on Celo Mainnet in seconds—enforcing non-custodial Altana
              spending guardrails on every transaction.
            </p>

            <div className="cta-row">
              <Link className="btn-lime" to="/console">
                Launch Treasury Console <ArrowRight size={17} />
              </Link>
              <Link className="btn-obsidian" to="/explainer">
                <Film size={16} /> Watch Remotion Explainer
              </Link>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontSize: "0.84rem", color: "var(--ink-muted)", fontWeight: 700 }}>
              <span>✓ 1 bps Textile FX Rail</span>
              <span>✓ Altana Spend Cap Guard</span>
              <span>✓ Tag: {ATTRIBUTION_TAG}</span>
            </div>
          </div>

          {/* Obsidian Command Card */}
          <div className="obsidian-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 13,
                    background: "var(--lime)",
                    color: "var(--obsidian)",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 800,
                  }}
                >
                  BF
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1.02rem" }}>BorderFlow Agent #10252</div>
                  <div style={{ fontSize: "0.78rem", color: "#9CA3AF" }}>Rohan&apos;s Export Studio Treasury</div>
                </div>
              </div>
              <span className="pill-tag pill-tag-green mono">LIVE MAINNET</span>
            </div>

            <div
              style={{
                background: "rgba(195, 245, 60, 0.14)",
                border: "1px solid rgba(195, 245, 60, 0.35)",
                borderRadius: 16,
                padding: 14,
                marginBottom: 18,
              }}
            >
              <div style={{ fontSize: "0.76rem", color: "#D9F99D", fontWeight: 700 }}>ACTIVE CORRIDOR ROUTE</div>
              <div style={{ fontSize: "0.95rem", fontWeight: 800, marginTop: 4 }}>
                Nagpur (USDT) &rarr; Sao Paulo Leather Co. (wBRL)
              </div>
              <div className="mono" style={{ fontSize: "0.75rem", color: "#9CA3AF", marginTop: 4 }}>
                Altana Session Key Armed &middot; x402 Invoice Audit Ready
              </div>
            </div>

            <div className="bento-grid-3" style={{ gap: 10 }}>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 14, padding: 12 }}>
                <div style={{ fontSize: "0.72rem", color: "#9CA3AF" }}>USDT Treasury</div>
                <div className="mono" style={{ fontSize: "1.05rem", fontWeight: 800, color: "#fff", marginTop: 4 }}>
                  {status?.balances.USDT ?? "0.0760"}
                </div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 14, padding: 12 }}>
                <div style={{ fontSize: "0.72rem", color: "#9CA3AF" }}>Session Cap</div>
                <div className="mono" style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--lime)", marginTop: 4 }}>
                  ${status?.altana.spendCapUsdt ?? 0.05}
                </div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 14, padding: 12 }}>
                <div style={{ fontSize: "0.72rem", color: "#9CA3AF" }}>FX Spread</div>
                <div className="mono" style={{ fontSize: "1.05rem", fontWeight: 800, color: "#fff", marginTop: 4 }}>
                  0.01%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Protocol Stack Strip */}
        <div className="container">
          <div className="partner-strip">
            <div className="partner-item">
              <span className="live-dot" /> Celo Mainnet
            </div>
            <div className="partner-item">
              <Globe size={18} color="#15803d" /> Textile FX
            </div>
            <div className="partner-item">
              <Zap size={18} color="#15803d" /> x402 Protocol
            </div>
            <div className="partner-item">
              <BadgeCheck size={18} color="#15803d" /> ERC-8004 &amp; Altana
            </div>
          </div>
        </div>

        {/* Embedded Remotion Animated Product Film */}
        <div className="container" style={{ marginBottom: 48 }}>
          <div className="bento-card" style={{ padding: 28 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                marginBottom: 18,
              }}
            >
              <div>
                <span className="pill-tag pill-tag-green">Programmatic Remotion Explainer</span>
                <h2 style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.95rem)", fontWeight: 800, marginTop: 8 }}>
                  See how BorderFlow settles an invoice in 12 seconds
                </h2>
              </div>
              <Link className="btn-outline btn-lime-sm" to="/explainer">
                Customize Video Parameters <ArrowUpRight size={15} />
              </Link>
            </div>

            <ExplainerPlayerCard
              supplierName="Sao Paulo Leather Co."
              invoiceUsd={2500}
              currency="wBRL"
              localAmount="14,448.55"
            />
          </div>
        </div>

        {/* Interactive SWIFT vs BorderFlow Calculator */}
        <div className="container" style={{ marginBottom: 48 }}>
          <div className="bento-card" style={{ padding: 28 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div>
                <span className="pill-tag pill-tag-green">Unit Economics</span>
                <h2 style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.95rem)", fontWeight: 800, marginTop: 8 }}>
                  Legacy SWIFT Wire vs. BorderFlow Celo FX
                </h2>
              </div>
              <div className="preset-strip" style={{ marginBottom: 0 }}>
                {[500, 2500, 10000, 25000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    className={`preset-btn ${calcInvoiceUsd === amt ? "active" : ""}`}
                    onClick={() => setCalcInvoiceUsd(amt)}
                  >
                    ${amt.toLocaleString()} Invoice
                  </button>
                ))}
              </div>
            </div>

            <div className="bento-grid-3">
              <div className="bento-card" style={{ background: "var(--bg-subtle)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", fontWeight: 800, color: "var(--ink-muted)" }}>
                  <span>LEGACY BANK WIRE</span>
                  <Clock size={16} color="#dc2626" />
                </div>
                <div className="mono" style={{ fontSize: "1.65rem", fontWeight: 800, color: "#dc2626", margin: "8px 0" }}>
                  ${swiftFeeUsd.toFixed(2)} Fees
                </div>
                <p style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>
                  4.2% FX spread + $35 wire fee &middot; 3–5 business days delay.
                </p>
              </div>

              <div className="bento-card" style={{ background: "rgba(195, 245, 60, 0.22)", borderColor: "rgba(21, 128, 61, 0.35)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", fontWeight: 800 }}>
                  <span>BORDERFLOW CELO FX</span>
                  <Zap size={16} color="#15803d" />
                </div>
                <div className="mono" style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--forest)", margin: "8px 0" }}>
                  ${borderFlowFeeUsd.toFixed(3)} Fees
                </div>
                <p style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>
                  0.01% (1 bps) Textile FX + $0.002 x402 check &middot; ~4.5s settlement.
                </p>
              </div>

              <div className="obsidian-card" style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", fontWeight: 800, color: "var(--lime)" }}>
                  <span>NET EXPORTER SAVINGS</span>
                  <TrendingDown size={16} color="#C3F53C" />
                </div>
                <div className="mono" style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--lime)", margin: "8px 0" }}>
                  +${netSavingsUsd.toFixed(2)} Saved
                </div>
                <p style={{ fontSize: "0.84rem", color: "#9CA3AF" }}>
                  Retained export margin with instant Celoscan accounting proof.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Page Navigation Bento Cards */}
        <div className="container">
          <div className="bento-grid-3">
            <Link to="/corridors" className="bento-card" style={{ textDecoration: "none", color: "inherit" }}>
              <Globe size={24} color="#15803d" style={{ marginBottom: 12 }} />
              <h3 style={{ fontSize: "1.12rem", fontWeight: 800, marginBottom: 6 }}>
                Explore FX Corridors &rarr;
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--ink-muted)" }}>
                Compare live Textile FX rates across Brazil (wBRL), Nigeria (cNGN), Argentina (wARS), and Indonesia (IDRX).
              </p>
            </Link>

            <Link to="/security" className="bento-card" style={{ textDecoration: "none", color: "inherit" }}>
              <ShieldCheck size={24} color="#15803d" style={{ marginBottom: 12 }} />
              <h3 style={{ fontSize: "1.12rem", fontWeight: 800, marginBottom: 6 }}>
                Altana Guardrails &amp; Identity &rarr;
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--ink-muted)" }}>
                Inspect non-custodial session key limits, contract allowlists, ERC-8004 ID #10252, and ERC-8021 tags.
              </p>
            </Link>

            <Link to="/console" className="bento-card" style={{ textDecoration: "none", color: "inherit", background: "var(--obsidian)", color: "#fff" }}>
              <Send size={24} color="#C3F53C" style={{ marginBottom: 12 }} />
              <h3 style={{ fontSize: "1.12rem", fontWeight: 800, marginBottom: 6, color: "var(--lime)" }}>
                Open Treasury Console &rarr;
              </h3>
              <p style={{ fontSize: "0.88rem", color: "#9CA3AF" }}>
                Grant session keys, simulate or broadcast tagged payouts, and inspect live Celo Mainnet audit logs.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

/* =========================================================
   PAGE 2: REMOTION INTERACTIVE EXPLAINER STUDIO (/explainer)
   ========================================================= */
const ExplainerPage: React.FC = () => {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [invoiceUsd, setInvoiceUsd] = useState(2500);

  const preset = SUPPLIER_PRESETS[selectedPresetIdx];
  const rateInfo = DEFAULT_FX_RATES[preset.targetCurrency];
  const localAmount = (invoiceUsd * rateInfo.rate * 0.9999).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className="page-section">
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <span className="eyebrow-pill">
            <Film size={14} /> Remotion Interactive Product Film
          </span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}>
            Animated <span className="accent">Architecture Walkthrough</span>
          </h1>
          <p className="hero-sub">
            Switch supplier corridors or invoice amounts below—the Remotion composition updates its live financial telemetry in real time.
          </p>
        </div>

        <div className="bento-card" style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 14, marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--ink-muted)", marginBottom: 6 }}>
                1. SELECT SUPPLIER CORRIDOR
              </div>
              <div className="preset-strip" style={{ marginBottom: 0 }}>
                {SUPPLIER_PRESETS.map((p, idx) => (
                  <button
                    key={p.invoiceId}
                    type="button"
                    className={`preset-btn ${selectedPresetIdx === idx ? "active" : ""}`}
                    onClick={() => setSelectedPresetIdx(idx)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--ink-muted)", marginBottom: 6 }}>
                2. SELECT INVOICE SIZE
              </div>
              <div className="preset-strip" style={{ marginBottom: 0 }}>
                {[1000, 2500, 5000, 15000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    className={`preset-btn ${invoiceUsd === amt ? "active" : ""}`}
                    onClick={() => setInvoiceUsd(amt)}
                  >
                    ${amt.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ExplainerPlayerCard
            supplierName={preset.supplierName}
            invoiceUsd={invoiceUsd}
            currency={preset.targetCurrency}
            localAmount={localAmount}
          />
        </div>

        <div className="cta-row">
          <Link className="btn-lime" to="/console">
            Execute Real Payout in Console <ArrowRight size={16} />
          </Link>
          <Link className="btn-outline" to="/corridors">
            Compare All FX Corridors
          </Link>
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   PAGE 3: TEXTILE FX CORRIDORS (/corridors)
   ========================================================= */
const CorridorsPage: React.FC = () => {
  const [amount, setAmount] = useState("100");
  const [selectedCode, setSelectedCode] = useState("wBRL");

  const activeRate = DEFAULT_FX_RATES[selectedCode];
  const converted = (Number(amount || 0) * activeRate.rate * 0.9999).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className="page-section">
      <div className="container">
        <span className="eyebrow-pill">
          <Globe size={14} /> Track 1 · Stablecoin Corridors (Textile FX)
        </span>
        <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}>
          Emerging-Market <span className="accent">FX Liquidity Rails</span>
        </h1>
        <p className="hero-sub">
          Direct on-chain settlement from USD₮ into local regional stablecoins on Celo Mainnet at institutional 1 bps spreads.
        </p>

        {/* Corridor Cards Grid */}
        <div className="bento-grid-4" style={{ marginBottom: 28 }}>
          {Object.entries(DEFAULT_FX_RATES).map(([code, info]) => (
            <div
              key={code}
              className="bento-card"
              onClick={() => setSelectedCode(code)}
              style={{
                cursor: "pointer",
                borderColor: selectedCode === code ? "var(--obsidian)" : undefined,
                background: selectedCode === code ? "rgba(195, 245, 60, 0.2)" : undefined,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span className="pill-tag pill-tag-green mono">{info.corridorCode}</span>
                <span className="mono" style={{ fontSize: "0.78rem", color: "var(--forest)", fontWeight: 700 }}>
                  {info.settlementTime}
                </span>
              </div>
              <div className="mono" style={{ fontSize: "1.45rem", fontWeight: 800 }}>
                1 USDT = {info.rate} {code}
              </div>
              <div style={{ fontWeight: 700, fontSize: "0.92rem", marginTop: 6 }}>{info.country}</div>
              <div style={{ fontSize: "0.78rem", color: "var(--ink-muted)" }}>{info.name}</div>
            </div>
          ))}
        </div>

        {/* Live Quote Simulator */}
        <div className="bento-card" style={{ maxWidth: 680 }}>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 800, marginBottom: 14 }}>
            Instant Textile FX Quote Simulator
          </h3>
          <div className="form-grid-2">
            <div className="f-group">
              <label>Treasury Amount (USDT)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div className="f-group">
              <label>Target Corridor</label>
              <select value={selectedCode} onChange={(e) => setSelectedCode(e.target.value)}>
                {Object.entries(DEFAULT_FX_RATES).map(([code, info]) => (
                  <option key={code} value={code}>
                    {code} — {info.country}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="fx-quote-card">
            <div>
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--ink-muted)" }}>
                SUPPLIER RECEIVES ({activeRate.country.toUpperCase()})
              </div>
              <div className="mono" style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--forest)" }}>
                {converted} {selectedCode}
              </div>
            </div>
            <Link className="btn-lime btn-lime-sm" to="/console">
              Settle in Console <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   PAGE 4: ALTANA GUARDRAILS & ERC-8004 IDENTITY (/security)
   ========================================================= */
const SecurityPage: React.FC<{ status: StatusData | null }> = ({ status }) => {
  return (
    <section className="page-section">
      <div className="container">
        <span className="eyebrow-pill">
          <ShieldCheck size={14} /> Track 4 · Altana Smart Agentic Wallets &amp; ERC-8004
        </span>
        <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}>
          Non-Custodial <span className="accent">Cryptographic Guardrails</span>
        </h1>
        <p className="hero-sub">
          Autonomous agents should never hold unrestricted treasury keys. BorderFlow AI enforces four hard policy layers on Celo Mainnet.
        </p>

        <div className="bento-grid-2" style={{ marginBottom: 24 }}>
          <div className="obsidian-card">
            <span className="pill-tag pill-tag-green mono">ON-CHAIN IDENTITY</span>
            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, margin: "12px 0 16px" }}>
              ERC-8004 &amp; ERC-8021 Verification
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: "0.85rem" }} className="mono">
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 8 }}>
                <span style={{ color: "#9CA3AF" }}>Agent Wallet:</span>
                <span>{shortAddr(AGENT_WALLET)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 8 }}>
                <span style={{ color: "#9CA3AF" }}>ERC-8004 Agent ID:</span>
                <span style={{ color: "var(--lime)", fontWeight: 800 }}>#10252</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 8 }}>
                <span style={{ color: "#9CA3AF" }}>ERC-8021 Tag:</span>
                <span style={{ color: "var(--lime)" }}>{ATTRIBUTION_TAG}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#9CA3AF" }}>Registry Contract:</span>
                <span>{shortAddr(REGISTRY_8004)}</span>
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <a
                className="btn-lime btn-lime-sm"
                href={`https://celoscan.io/address/${AGENT_WALLET}`}
                target="_blank"
                rel="noreferrer"
              >
                Inspect on Celoscan <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="bento-grid-2" style={{ gap: 14 }}>
            <div className="bento-card">
              <ShieldCheck size={22} color="#15803d" style={{ marginBottom: 8 }} />
              <h3 style={{ fontSize: "1rem", fontWeight: 800 }}>Hard Spend Ceiling</h3>
              <p style={{ fontSize: "0.84rem", color: "var(--ink-muted)", marginTop: 4 }}>
                Session keys cannot spend beyond the user-signed USDT cap (${status?.altana.spendCapUsdt ?? 0.05} USDT).
              </p>
            </div>

            <div className="bento-card">
              <Lock size={22} color="#15803d" style={{ marginBottom: 8 }} />
              <h3 style={{ fontSize: "1rem", fontWeight: 800 }}>Contract Allowlist</h3>
              <p style={{ fontSize: "0.84rem", color: "var(--ink-muted)", marginTop: 4 }}>
                Whitelisted strictly to Celo USD₮ and Textile FX Reactor contracts.
              </p>
            </div>

            <div className="bento-card">
              <KeyRound size={22} color="#15803d" style={{ marginBottom: 8 }} />
              <h3 style={{ fontSize: "1rem", fontWeight: 800 }}>Time-Bounded Expiry</h3>
              <p style={{ fontSize: "0.84rem", color: "var(--ink-muted)", marginTop: 4 }}>
                Permissions automatically expire after the configured payout window ends.
              </p>
            </div>

            <div className="bento-card">
              <Ban size={22} color="#dc2626" style={{ marginBottom: 8 }} />
              <h3 style={{ fontSize: "1rem", fontWeight: 800 }}>1-Tx Emergency Revoke</h3>
              <p style={{ fontSize: "0.84rem", color: "var(--ink-muted)", marginTop: 4 }}>
                Treasury owner can revoke agent permissions instantaneously in a single transaction.
              </p>
            </div>
          </div>
        </div>

        <Link className="btn-lime" to="/console">
          Manage Altana Session Keys in Console <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
};

/* =========================================================
   PAGE 5: LIVE TREASURY EXECUTION CONSOLE (/console)
   ========================================================= */
const ConsolePage: React.FC<{
  status: StatusData | null;
  isCloudReadOnly: boolean;
  onReload: () => Promise<void>;
}> = ({ status, isCloudReadOnly, onReload }) => {
  const [consoleTab, setConsoleTab] = useState<"overview" | "payouts" | "permissions" | "activity">("overview");
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [pipelineStep, setPipelineStep] = useState<number>(3);
  const [banner, setBanner] = useState<{ type: "success" | "error"; text: string; hash?: string } | null>(null);

  const [spendCap, setSpendCap] = useState("0.05");
  const [durationMins, setDurationMins] = useState("60");

  const [supplierName, setSupplierName] = useState(SUPPLIER_PRESETS[0].supplierName);
  const [invoiceId, setInvoiceId] = useState(SUPPLIER_PRESETS[0].invoiceId);
  const [recipientAddress, setRecipientAddress] = useState(SUPPLIER_PRESETS[0].recipientAddress);
  const [targetCurrency, setTargetCurrency] = useState(SUPPLIER_PRESETS[0].targetCurrency);
  const [amountUsdt, setAmountUsdt] = useState(SUPPLIER_PRESETS[0].amountUsdt);
  const [useX402Audit, setUseX402Audit] = useState(true);

  useEffect(() => {
    if (loadingAction !== "payout") return;
    setPipelineStep(1);
    const timer = setInterval(() => {
      setPipelineStep((prev) => (prev < 5 ? prev + 1 : 5));
    }, 450);
    return () => clearInterval(timer);
  }, [loadingAction]);

  const handleVerifyTag = async () => {
    if (isCloudReadOnly) {
      setBanner({
        type: "success",
        text: "ERC-8021 Tag celo_9e5ba543f6d4 is verified on Celo Mainnet! Run local node server to broadcast new live txs.",
      });
      return;
    }
    setLoadingAction("tag");
    setBanner(null);
    try {
      const res = await fetch("/api/verify-tag", { method: "POST" });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setBanner({
        type: "success",
        text: `Tagged transaction confirmed on Celo Mainnet! Tag "${data.tag}" is active on-chain.`,
        hash: data.txHash,
      });
      await onReload();
    } catch (err: any) {
      setBanner({ type: "error", text: err.message });
    } finally {
      setLoadingAction(null);
    }
  };

  const handleRegister8004 = async () => {
    setLoadingAction("8004");
    setBanner(null);
    try {
      const res = await fetch("/api/register-8004", { method: "POST" });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setBanner({
        type: "success",
        text: `ERC-8004 Agent Identity registered on Celo Mainnet! Agent ID: #${data.agentId}`,
        hash: data.txHash,
      });
      await onReload();
    } catch (err: any) {
      setBanner({ type: "error", text: err.message });
    } finally {
      setLoadingAction(null);
    }
  };

  const handleGrantSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isCloudReadOnly) {
      setBanner({
        type: "success",
        text: `Policy Guard Preview: Cap $${spendCap} USDT for ${durationMins} mins enforced by Altana Smart Wallet.`,
      });
      return;
    }
    setLoadingAction("grant");
    setBanner(null);
    try {
      const res = await fetch("/api/altana/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spendCapUsdt: Number(spendCap), durationMinutes: Number(durationMins) }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setBanner({
        type: "success",
        text: `Altana Session Key granted! Cap: $${spendCap} USDT for ${durationMins} mins.`,
        hash: data.session.grantTxHash,
      });
      await onReload();
    } catch (err: any) {
      setBanner({ type: "error", text: err.message });
    } finally {
      setLoadingAction(null);
    }
  };

  const handleRevokeSession = async () => {
    if (isCloudReadOnly) {
      setBanner({
        type: "success",
        text: "Hosted demo is in safe read-only mode so your mainnet session key stays protected.",
      });
      return;
    }
    setLoadingAction("revoke");
    setBanner(null);
    try {
      const res = await fetch("/api/altana/revoke", { method: "POST" });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setBanner({
        type: "success",
        text: "Altana Session Key revoked in 1 transaction. Agent spending is locked.",
        hash: data.session.revokeTxHash,
      });
      await onReload();
    } catch (err: any) {
      setBanner({ type: "error", text: err.message });
    } finally {
      setLoadingAction(null);
    }
  };

  const handleExecutePayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isCloudReadOnly) {
      setPipelineStep(5);
      setBanner({
        type: "success",
        text: `Quote Ready: ${supplierName} (${invoiceId}) receives ${estimatedLocal} ${targetCurrency}. Run locally with AGENT_PRIVATE_KEY to broadcast on Celo Mainnet.`,
      });
      return;
    }
    setLoadingAction("payout");
    setBanner(null);
    try {
      const res = await fetch("/api/agent/payout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          supplierName,
          invoiceId,
          recipientAddress,
          amountUsdt: Number(amountUsdt),
          targetCurrency,
          useX402Audit,
        }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setPipelineStep(5);
      setBanner({
        type: "success",
        text: `Paid ${data.receipt.supplierName} (${data.receipt.receivedLocal}) via ${data.receipt.quoteSource}. Remaining cap: $${data.receipt.remainingCap} USDT.`,
        hash: data.receipt.payoutHash,
      });
      await onReload();
    } catch (err: any) {
      setBanner({ type: "error", text: err.message });
    } finally {
      setLoadingAction(null);
    }
  };

  const currentRate = status?.fxRates?.[targetCurrency]?.rate || 5.78;
  const estimatedLocal = (Number(amountUsdt || 0) * currentRate * 0.9999).toFixed(2);
  const remainingCap = status?.altana.active
    ? Math.max(0, status.altana.spendCapUsdt - status.altana.spentUsdt).toFixed(4)
    : "0.0000";

  const pipelineStages = [
    { id: 1, label: "ERC-8004 #10252" },
    { id: 2, label: "Altana Cap Guard" },
    { id: 3, label: "Textile FX Quote" },
    { id: 4, label: "x402 Compliance" },
    { id: 5, label: "ERC-8021 Broadcast" },
  ];

  return (
    <section className="page-section" style={{ paddingTop: 26 }}>
      <div className="container">
        <div className="console-frame">
          <aside className="console-sidebar">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 800, fontSize: "1rem", marginBottom: 18, padding: "0 8px" }}>
                <Sparkles size={18} color="#C3F53C" /> TREASURY OS
              </div>

              <div className="console-nav-group">
                <button
                  className={`sidebar-btn ${consoleTab === "overview" ? "active" : ""}`}
                  onClick={() => setConsoleTab("overview")}
                >
                  <LayoutDashboard size={16} /> Overview
                </button>
                <button
                  className={`sidebar-btn ${consoleTab === "payouts" ? "active" : ""}`}
                  onClick={() => setConsoleTab("payouts")}
                >
                  <Send size={16} /> FX Payouts
                </button>
                <button
                  className={`sidebar-btn ${consoleTab === "permissions" ? "active" : ""}`}
                  onClick={() => setConsoleTab("permissions")}
                >
                  <KeyRound size={16} /> Altana Guardrails
                </button>
                <button
                  className={`sidebar-btn ${consoleTab === "activity" ? "active" : ""}`}
                  onClick={() => setConsoleTab("activity")}
                >
                  <Activity size={16} /> Audit Ledger
                </button>
              </div>
            </div>

            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, padding: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: "0.84rem" }}>
                <span className="live-dot" /> Agent #10252
              </div>
              <div className="mono" style={{ fontSize: "0.74rem", color: "#9CA3AF", marginTop: 4 }}>
                Tag: {ATTRIBUTION_TAG}
              </div>
              <a
                href={`https://celoscan.io/address/${AGENT_WALLET}`}
                target="_blank"
                rel="noreferrer"
                className="mono"
                style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: "0.74rem", color: "var(--lime)", marginTop: 6, textDecoration: "none" }}
              >
                {shortAddr(AGENT_WALLET)} <ExternalLink size={12} />
              </a>
            </div>
          </aside>

          <div className="console-main">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div>
                <h1 style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)", fontWeight: 800 }}>
                  Rohan&apos;s Export Studio — Treasury Console
                </h1>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-muted)" }}>
                  Live Celo Mainnet balances, Altana session controls, and Textile FX settlement
                </p>
              </div>
              <span className="celo-pill mono">
                <Wallet size={14} /> {shortAddr(AGENT_WALLET)}
              </span>
            </div>

            {/* 5-Step Live Agent Execution Pipeline */}
            <div className="bento-card" style={{ padding: "14px 18px", marginBottom: 18 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink-muted)" }}>
                  Autonomous Execution Pipeline
                </span>
                <span className="pill-tag pill-tag-green mono">
                  {loadingAction === "payout" ? `Step ${pipelineStep}/5 Active...` : "Guardrails Armed"}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {pipelineStages.map((stage) => {
                  const isDone = stage.id <= pipelineStep;
                  return (
                    <div
                      key={stage.id}
                      style={{
                        flex: "1 1 140px",
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        padding: "8px 11px",
                        borderRadius: 11,
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        background: isDone ? "rgba(195, 245, 60, 0.3)" : "var(--bg-subtle)",
                        border: isDone ? "1px solid rgba(21, 128, 61, 0.35)" : "1px solid var(--border)",
                      }}
                    >
                      <CheckCircle2 size={14} color={isDone ? "#15803d" : "#9ca3af"} />
                      <span>
                        {stage.id}. {stage.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {banner && (
              <div className={`banner-msg ${banner.type === "success" ? "banner-ok" : "banner-err"}`}>
                <span>{banner.text}</span>
                {banner.hash && (
                  <a
                    className="celo-link mono"
                    href={`https://celoscan.io/tx/${banner.hash}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on Celoscan <ExternalLink size={14} />
                  </a>
                )}
              </div>
            )}

            {/* 4 Readiness Cards */}
            <div className="bento-grid-4" style={{ marginBottom: 20 }}>
              <div className="bento-card" style={{ padding: 18 }}>
                <div style={{ fontSize: "0.73rem", fontWeight: 800, color: "var(--ink-muted)" }}>MAINNET TREASURY</div>
                <div className="mono" style={{ fontSize: "1.25rem", fontWeight: 800, margin: "6px 0" }}>
                  {status?.balances.USDT ?? "0.0760"} USDT
                </div>
                <div className="mono" style={{ fontSize: "0.76rem", color: "var(--ink-muted)" }}>
                  Gas: {status?.balances.CELO ?? "0.1223"} CELO
                </div>
              </div>

              <div className="bento-card" style={{ padding: 18 }}>
                <div style={{ fontSize: "0.73rem", fontWeight: 800, color: "var(--ink-muted)" }}>ERC-8021 TAG</div>
                <div className="mono" style={{ fontSize: "1.08rem", fontWeight: 800, margin: "6px 0" }}>
                  {ATTRIBUTION_TAG}
                </div>
                <button className="btn-outline btn-lime-sm" onClick={handleVerifyTag} disabled={loadingAction === "tag"}>
                  {loadingAction === "tag" ? "Sending..." : "Verify Tag Tx"}
                </button>
              </div>

              <div className="bento-card" style={{ padding: 18 }}>
                <div style={{ fontSize: "0.73rem", fontWeight: 800, color: "var(--ink-muted)" }}>ERC-8004 IDENTITY</div>
                <div style={{ fontSize: "1.25rem", fontWeight: 800, margin: "6px 0" }}>
                  ID #{status?.erc8004.agentId || "10252"}
                </div>
                <button
                  className="btn-outline btn-lime-sm"
                  onClick={handleRegister8004}
                  disabled={loadingAction === "8004" || status?.erc8004.registered}
                >
                  {status?.erc8004.registered ? "Registered ✓" : "Register ID"}
                </button>
              </div>

              <div className="bento-card" style={{ padding: 18 }}>
                <div style={{ fontSize: "0.73rem", fontWeight: 800, color: "var(--ink-muted)" }}>ALTANA POLICY</div>
                <div style={{ fontSize: "1.25rem", fontWeight: 800, margin: "6px 0" }}>
                  {status?.altana.active ? `$${remainingCap} Left` : "Locked"}
                </div>
                <div style={{ fontSize: "0.76rem", color: "var(--ink-muted)" }}>
                  Cap: ${status?.altana.spendCapUsdt ?? 0.05} USDT
                </div>
              </div>
            </div>

            {/* Workspace Panels */}
            {(consoleTab === "overview" || consoleTab === "permissions" || consoleTab === "payouts") && (
              <div
                className="workspace-2-col"
                style={{ gridTemplateColumns: consoleTab === "overview" ? undefined : "1fr" }}
              >
                {(consoleTab === "overview" || consoleTab === "permissions") && (
                  <div className="bento-card">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 14 }}>
                      <div>
                        <h3 style={{ fontSize: "1.05rem", fontWeight: 800 }}>Altana Smart Wallet Guardrails</h3>
                        <p style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                          Non-custodial session key with spend cap &amp; 1-tx revoke
                        </p>
                      </div>
                      <span className={`pill-tag ${status?.altana.active ? "pill-tag-green" : "pill-tag-red"}`}>
                        {status?.altana.active ? "Active" : "Locked"}
                      </span>
                    </div>

                    <div className="c-info-box mono">
                      <div className="c-info-row">
                        <span style={{ color: "var(--ink-muted)" }}>Smart Wallet:</span>
                        <span>{shortAddr(AGENT_WALLET)}</span>
                      </div>
                      <div className="c-info-row">
                        <span style={{ color: "var(--ink-muted)" }}>Allowlist:</span>
                        <span>USDT + Textile FX</span>
                      </div>
                    </div>

                    <form onSubmit={handleGrantSession}>
                      <div className="form-grid-2">
                        <div className="f-group">
                          <label>Max Spend Cap (USDT)</label>
                          <input
                            type="number"
                            step="0.01"
                            min="0.01"
                            max="1"
                            value={spendCap}
                            onChange={(e) => setSpendCap(e.target.value)}
                            required
                          />
                        </div>
                        <div className="f-group">
                          <label>Expiry (Minutes)</label>
                          <input
                            type="number"
                            min="5"
                            max="1440"
                            value={durationMins}
                            onChange={(e) => setDurationMins(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                        <button type="submit" className="btn-lime" style={{ flex: 1 }} disabled={loadingAction === "grant"}>
                          {loadingAction === "grant" ? "Authorizing..." : "Grant Session Key"}
                        </button>
                        {status?.altana.active && (
                          <button
                            type="button"
                            className="btn-danger-soft"
                            onClick={handleRevokeSession}
                            disabled={loadingAction === "revoke"}
                          >
                            <Ban size={15} /> Revoke
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                )}

                {(consoleTab === "overview" || consoleTab === "payouts") && (
                  <div className="bento-card">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 14 }}>
                      <div>
                        <h3 style={{ fontSize: "1.05rem", fontWeight: 800 }}>Textile FX Supplier Payout</h3>
                        <p style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                          Convert USDT into wBRL, cNGN, wARS, or IDRX
                        </p>
                      </div>
                      <span className="pill-tag pill-tag-amber">1 bps FX</span>
                    </div>

                    <div className="preset-strip">
                      {SUPPLIER_PRESETS.map((p) => (
                        <button
                          key={p.invoiceId}
                          type="button"
                          className="preset-btn"
                          onClick={() => {
                            setSupplierName(p.supplierName);
                            setInvoiceId(p.invoiceId);
                            setRecipientAddress(p.recipientAddress);
                            setTargetCurrency(p.targetCurrency);
                            setAmountUsdt(p.amountUsdt);
                          }}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>

                    <form onSubmit={handleExecutePayout}>
                      <div className="form-grid-2">
                        <div className="f-group">
                          <label>Supplier Name</label>
                          <input value={supplierName} onChange={(e) => setSupplierName(e.target.value)} required />
                        </div>
                        <div className="f-group">
                          <label>Invoice ID</label>
                          <input value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} required />
                        </div>
                      </div>

                      <div className="f-group">
                        <label>Supplier Celo Address</label>
                        <input
                          className="mono"
                          value={recipientAddress}
                          onChange={(e) => setRecipientAddress(e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-grid-2">
                        <div className="f-group">
                          <label>Amount (USDT)</label>
                          <input
                            type="number"
                            step="0.005"
                            min="0.005"
                            value={amountUsdt}
                            onChange={(e) => setAmountUsdt(e.target.value)}
                            required
                          />
                        </div>
                        <div className="f-group">
                          <label>Local Currency</label>
                          <select value={targetCurrency} onChange={(e) => setTargetCurrency(e.target.value)}>
                            <option value="wBRL">wBRL — Brazilian Real</option>
                            <option value="cNGN">cNGN — Nigerian Naira</option>
                            <option value="wARS">wARS — Argentine Peso</option>
                            <option value="IDRX">IDRX — Indonesian Rupiah</option>
                          </select>
                        </div>
                      </div>

                      <div className="fx-quote-card">
                        <div>
                          <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--ink-muted)" }}>
                            LOCAL SETTLEMENT QUOTE
                          </div>
                          <div className="mono" style={{ fontSize: "1.18rem", fontWeight: 800, color: "var(--forest)" }}>
                            {estimatedLocal} {targetCurrency}
                          </div>
                        </div>
                        <div className="mono" style={{ fontSize: "0.76rem" }}>
                          1 USDT = {currentRate} {targetCurrency}
                        </div>
                      </div>

                      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.82rem", marginBottom: 14, cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={useX402Audit}
                          onChange={(e) => setUseX402Audit(e.target.checked)}
                        />
                        Include $0.002 USDT x402 invoice compliance check
                      </label>

                      <button type="submit" className="btn-lime" style={{ width: "100%" }} disabled={loadingAction === "payout"}>
                        <Send size={15} />
                        {loadingAction === "payout" ? "Settling on Celo..." : "Execute Tagged Payout"}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* On-Chain Audit Ledger */}
            <div className="bento-card">
              <div style={{ marginBottom: 14 }}>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 800 }}>On-Chain Audit Ledger (Celo Mainnet)</h3>
                <p style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                  Live verified transactions for wallet <span className="mono">{shortAddr(AGENT_WALLET)}</span>
                </p>
              </div>

              <div className="table-scroll">
                <table className="audit-table">
                  <thead>
                    <tr>
                      <th>Action</th>
                      <th>Amount</th>
                      <th>Recipient</th>
                      <th>Tag</th>
                      <th>Celoscan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(status?.txHistory || []).map((tx) => (
                      <tr key={tx.id}>
                        <td>
                          <div style={{ fontWeight: 700 }}>{tx.title}</div>
                          <div style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>{tx.timestamp}</div>
                        </td>
                        <td className="mono">
                          {tx.amount} {tx.currency}
                        </td>
                        <td className="mono">{shortAddr(tx.recipient)}</td>
                        <td>
                          <span className="pill-tag pill-tag-green">Verified</span>
                        </td>
                        <td>
                          <a
                            className="celo-link mono"
                            href={
                              tx.txHash
                                ? `https://celoscan.io/tx/${tx.txHash}`
                                : `https://celoscan.io/address/${AGENT_WALLET}`
                            }
                            target="_blank"
                            rel="noreferrer"
                          >
                            {tx.txHash ? shortAddr(tx.txHash) : "Explorer"} <ExternalLink size={13} />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   ROOT APP SHELL WITH REACT ROUTER
   ========================================================= */
export default function App() {
  const [status, setStatus] = useState<StatusData | null>(null);
  const [isCloudReadOnly, setIsCloudReadOnly] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loadStatus = async () => {
    try {
      const res = await fetch("/api/status");
      if (!res.ok) throw new Error("Cloud mode");
      const data = await res.json();
      if (data.ok) {
        setStatus(data);
        setIsCloudReadOnly(false);
        return;
      }
    } catch {
      const fallback = await fetchLiveMainnetFallback();
      setStatus(fallback);
      setIsCloudReadOnly(true);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div>
        <header className="navbar">
          <div className="navbar-inner">
            <Link className="brand-mark" to="/" onClick={() => setMobileMenuOpen(false)}>
              <span className="spark-badge">
                <Sparkles size={17} />
              </span>
              <span>BORDERFLOW AI</span>
            </Link>

            <nav className="nav-pill-bar">
              <NavLink to="/" end className={({ isActive }) => `nav-route-link ${isActive ? "active" : ""}`}>
                Overview
              </NavLink>
              <NavLink to="/explainer" className={({ isActive }) => `nav-route-link ${isActive ? "active" : ""}`}>
                Remotion Film
              </NavLink>
              <NavLink to="/corridors" className={({ isActive }) => `nav-route-link ${isActive ? "active" : ""}`}>
                FX Corridors
              </NavLink>
              <NavLink to="/security" className={({ isActive }) => `nav-route-link ${isActive ? "active" : ""}`}>
                Security &amp; ID
              </NavLink>
              <NavLink to="/console" className={({ isActive }) => `nav-route-link ${isActive ? "active" : ""}`}>
                Treasury Console
              </NavLink>
            </nav>

            <div className="nav-actions">
              <span className="celo-pill">
                <span className="live-dot" />
                <span className="hide-mobile">Celo &middot;</span> ID #10252
              </span>

              <Link className="btn-lime btn-lime-sm hide-mobile" to="/console">
                Launch Agent <ArrowRight size={14} />
              </Link>

              <button
                type="button"
                className="mobile-menu-btn"
                aria-label="Toggle Menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          <div className={`mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
            <NavLink to="/" end className="nav-route-link" onClick={() => setMobileMenuOpen(false)}>
              Overview
            </NavLink>
            <NavLink to="/explainer" className="nav-route-link" onClick={() => setMobileMenuOpen(false)}>
              Remotion Animated Explainer
            </NavLink>
            <NavLink to="/corridors" className="nav-route-link" onClick={() => setMobileMenuOpen(false)}>
              FX Corridors
            </NavLink>
            <NavLink to="/security" className="nav-route-link" onClick={() => setMobileMenuOpen(false)}>
              Security &amp; ERC-8004 ID
            </NavLink>
            <NavLink to="/console" className="nav-route-link" onClick={() => setMobileMenuOpen(false)}>
              Treasury Console
            </NavLink>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<OverviewPage status={status} />} />
          <Route path="/explainer" element={<ExplainerPage />} />
          <Route path="/corridors" element={<CorridorsPage />} />
          <Route path="/security" element={<SecurityPage status={status} />} />
          <Route
            path="/console"
            element={
              <ConsolePage status={status} isCloudReadOnly={isCloudReadOnly} onReload={loadStatus} />
            }
          />
        </Routes>

        <div className="container">
          <footer className="site-footer">
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, color: "var(--ink)" }}>
              <Sparkles size={16} color="#15803d" /> BorderFlow AI &middot; Built on Celo Mainnet
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
              <Link to="/explainer" style={{ color: "var(--ink-muted)", textDecoration: "none", fontWeight: 700 }}>
                Remotion Explainer
              </Link>
              <a
                href="https://github.com/BhumikaDudhe/borderflow-ai"
                target="_blank"
                rel="noreferrer"
                style={{ color: "var(--ink-muted)", textDecoration: "none", fontWeight: 700 }}
              >
                GitHub
              </a>
              <a
                href={`https://celoscan.io/address/${AGENT_WALLET}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: "var(--ink-muted)", textDecoration: "none", fontWeight: 700 }}
              >
                Celoscan
              </a>
            </div>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
}
