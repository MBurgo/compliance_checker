"use client";

import { useState, useRef, useEffect } from "react";

const COPY_TYPES = [
  "Email carrier",
  "Bait series email",
  "Advertorial",
  "Sales letter",
  "Ecap page",
  "Order page / value proposition",
  "Headline / subject line variations",
  "Google Ad copy",
  "Social media ad",
  "Landing page",
  "Freemail / Take Stock content",
  "Other",
];

const PRODUCTS = [
  "Share Advisor",
  "ETF Investor",
  "Dividend Investor",
  "Extreme Opportunities",
  "Hidden Gems",
  "Stars and Stripes",
  "Everlasting Income",
  "Silver Pass",
  "Gold Pass",
  "General / multiple products",
];

const SEVERITY_CONFIG = {
  HIGH: { color: "#c0392b", bg: "#fdf0ef", border: "#e6b3ae", icon: "◆", label: "HIGH RISK" },
  MEDIUM: { color: "#d4850a", bg: "#fef9f0", border: "#e6d3a8", icon: "▲", label: "REVIEW" },
  LOW: { color: "#2874a6", bg: "#f0f6fb", border: "#a8c8e6", icon: "●", label: "BEST PRACTICE" },
};

const RISK_COLOR = { HIGH: "#c0392b", MEDIUM: "#d4850a", LOW: "#27864a" };

const LOADING_MESSAGES = [
  "Scanning for misleading terms and phrases...",
  "Checking past performance disclaimers...",
  "Verifying general advice warning presence...",
  "Reviewing headline vs disclaimer balance...",
  "Assessing benefit-risk balance...",
  "Checking future performance representations...",
  "Validating comparison claims...",
  "Generating Raising Response rewrites...",
];

/* ───────────────────────────────────────────── Password Gate */

function PasswordGate({ onAuth }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // We verify server-side — just pass the password through.
    // If the first API call returns 401, we'll show the error.
    onAuth(pw);
  };

  return (
    <div className="password-container">
      <div className="password-box">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: "#c0392b", transform: "rotate(45deg)" }} />
          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#c0392b" }}>
            TMF Internal Tool
          </span>
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1a1a1a", marginBottom: 6 }}>
          Compliance Checker
        </h1>
        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, color: "#888078", marginBottom: 28, lineHeight: 1.5 }}>
          Enter the team password to continue.
        </p>
        <form onSubmit={handleSubmit}>
          <input
            className="input-field"
            type="password"
            placeholder="Team password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(false); }}
            autoFocus
            style={{ marginBottom: 14 }}
          />
          {error && (
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, color: "#c0392b", marginBottom: 14 }}>
              Incorrect password. Please try again.
            </p>
          )}
          <button className="btn-primary" type="submit">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────── Check Icon */

function CheckIcon({ present }) {
  return present ? (
    <span style={{ color: "#27864a", fontWeight: 700, fontSize: 16 }}>✓</span>
  ) : (
    <span style={{ color: "#c0392b", fontWeight: 700, fontSize: 16 }}>✗</span>
  );
}

/* ───────────────────────────────────────────── Main App */

export default function Home() {
  const [password, setPassword] = useState(null);
  const [authError, setAuthError] = useState(false);

  // Form state
  const [copyText, setCopyText] = useState("");
  const [copyType, setCopyType] = useState("");
  const [product, setProduct] = useState("");

  // Result state
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [expandedIssue, setExpandedIssue] = useState(null);
  const resultsRef = useRef(null);

  // Loading message rotation
  useEffect(() => {
    if (!loading) return;
    let i = 0;
    setLoadingMessage(LOADING_MESSAGES[0]);
    const interval = setInterval(() => {
      i = (i + 1) % LOADING_MESSAGES.length;
      setLoadingMessage(LOADING_MESSAGES[i]);
    }, 3000);
    return () => clearInterval(interval);
  }, [loading]);

  // Scroll to results
  useEffect(() => {
    if (results && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [results]);

  // Password gate
  if (!password) {
    return <PasswordGate onAuth={setPassword} />;
  }

  const handleSubmit = async () => {
    if (!copyText.trim()) {
      setError("Please paste your copy to check.");
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);
    setAuthError(false);

    try {
      const response = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password,
          copyText,
          copyType,
          product,
          region: "au",
        }),
      });

      if (response.status === 401) {
        setPassword(null);
        setAuthError(true);
        return;
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setResults(data);
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ padding: "44px 32px 36px", borderBottom: "1px solid #e5e0d8", background: "linear-gradient(180deg, #fff 0%, #faf9f7 100%)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: "#c0392b", transform: "rotate(45deg)" }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#c0392b" }}>
              ASIC Compliance Checker
            </span>
          </div>
          <h1 style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.2, color: "#1a1a1a", marginBottom: 8 }}>
            Compliance × Raising Response
          </h1>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: "#888078", lineHeight: 1.6, maxWidth: 600 }}>
            Paste your draft copy below. The checker scans against ASIC RG 234 and AFSL requirements,
            then suggests rewrites that fix compliance issues while keeping the copy persuasive using
            Raising Response principles.
          </p>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, color: "#b0a898", marginTop: 8, fontStyle: "italic" }}>
            Not legal advice. Use as a pre-screening tool before formal legal review.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "36px 32px" }}>
        <div style={{ display: "grid", gap: 22 }}>
          {/* Copy Type & Product */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div>
              <label className="label">Copy type</label>
              <select className="input-field" value={copyType} onChange={(e) => setCopyType(e.target.value)}>
                <option value="">Select type...</option>
                {COPY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Product</label>
              <select className="input-field" value={product} onChange={(e) => setProduct(e.target.value)}>
                <option value="">Select product...</option>
                {PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          {/* Copy Text */}
          <div>
            <label className="label">Paste your draft copy below *</label>
            <textarea
              className="input-field"
              rows={12}
              placeholder="Paste your email carrier, advertorial, headline variations, ad copy, or any marketing content here..."
              value={copyText}
              onChange={(e) => setCopyText(e.target.value)}
              style={{ minHeight: 240 }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: "'Outfit', sans-serif", fontSize: 12, color: "#b0a898" }}>
              <span>{copyText.split(/\s+/).filter(Boolean).length} words</span>
              <span>{copyText.length} characters</span>
            </div>
          </div>

          {/* Submit */}
          <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? "Checking compliance..." : "Run Compliance Check"}
          </button>

          {/* Error */}
          {error && (
            <div style={{ padding: "14px 18px", borderRadius: 6, background: "#fdf0ef", border: "1px solid #e6b3ae", color: "#8b3a2a", fontFamily: "'Outfit', sans-serif", fontSize: 14 }}>
              {error}
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ marginTop: 40, textAlign: "center", padding: "48px 20px", borderRadius: 8, background: "#fff", border: "1px solid #e5e0d8" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 18 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} className="loading-dot" style={{ width: 7, height: 7, borderRadius: "50%", background: "#8b7355", animationDelay: `${i * 0.3}s` }} />
              ))}
            </div>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: "#888078" }}>{loadingMessage}</p>
          </div>
        )}

        {/* Results */}
        {results && (
          <div ref={resultsRef} style={{ marginTop: 40 }} className="fade-in">
            {/* Summary */}
            <div style={{ padding: 28, borderRadius: 10, background: "#fff", border: "1px solid #e5e0d8", marginBottom: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div className="section-title" style={{ color: "#888078", marginBottom: 4 }}>Compliance Verdict</div>
                  <p style={{ fontSize: 17, fontWeight: 600, color: "#1a1a1a", lineHeight: 1.5 }}>
                    {results.summary?.one_line_verdict}
                  </p>
                </div>
                <div style={{
                  padding: "8px 16px", borderRadius: 6,
                  background: results.summary?.overall_risk === "HIGH" ? "#fdf0ef" : results.summary?.overall_risk === "MEDIUM" ? "#fef9f0" : "#f0f8f0",
                  border: `1px solid ${RISK_COLOR[results.summary?.overall_risk] || "#888"}30`,
                }}>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 700, color: RISK_COLOR[results.summary?.overall_risk] || "#888" }}>
                    {results.summary?.overall_risk} RISK
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {[
                  { key: "high_severity", label: "High", sev: "HIGH" },
                  { key: "medium_severity", label: "Medium", sev: "MEDIUM" },
                  { key: "low_severity", label: "Low", sev: "LOW" },
                ].map(({ key, label, sev }) => {
                  const c = SEVERITY_CONFIG[sev];
                  return (
                    <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 5, background: c.bg, border: `1px solid ${c.border}` }}>
                      <span style={{ color: c.color, fontSize: 12 }}>{c.icon}</span>
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 600, color: c.color }}>
                        {results.summary?.[key] || 0} {label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Required Elements */}
            {results.required_elements && (
              <div style={{ padding: "24px 28px", borderRadius: 10, background: "#fff", border: "1px solid #e5e0d8", marginBottom: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="section-title" style={{ color: "#888078", marginBottom: 16 }}>Required Elements Checklist</div>
                <div style={{ display: "grid", gap: 12 }}>
                  {[
                    { key: "general_advice_warning", label: "General Advice Warning" },
                    { key: "past_performance_disclaimer", label: "Past Performance Disclaimer" },
                    { key: "pds_reference", label: "PDS Reference" },
                    { key: "afsl_reference", label: "AFSL / FSG Reference" },
                  ].map(({ key, label }) => {
                    const el = results.required_elements?.[key];
                    if (!el) return null;
                    const isNeeded = el.needed !== false;
                    return (
                      <div key={key} style={{
                        display: "flex", alignItems: "flex-start", gap: 12, padding: "10px 14px", borderRadius: 6,
                        background: el.present ? "#f8fbf8" : isNeeded ? "#fdf8f0" : "#faf9f7",
                        border: `1px solid ${el.present ? "#d4e6d4" : isNeeded ? "#e6d8b8" : "#e5e0d8"}`,
                      }}>
                        <CheckIcon present={el.present} />
                        <div>
                          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 600, color: "#2c2c2c" }}>{label}</span>
                          {el.note && (
                            <p style={{ fontSize: 13, color: "#888078", marginTop: 2, fontFamily: "'Outfit', sans-serif", lineHeight: 1.5 }}>{el.note}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Clean Lines */}
            {results.clean_lines?.length > 0 && (
              <div style={{ padding: "20px 24px", borderRadius: 10, background: "#f0f8f0", border: "1px solid #d4e6d4", marginBottom: 24 }}>
                <div className="section-title" style={{ color: "#27864a", marginBottom: 10 }}>✓ Strong compliant copy</div>
                {results.clean_lines.map((line, i) => (
                  <p key={i} style={{ fontSize: 14, color: "#2c4a2c", lineHeight: 1.6, marginBottom: i < results.clean_lines.length - 1 ? 8 : 0, fontStyle: "italic" }}>
                    &ldquo;{line}&rdquo;
                  </p>
                ))}
              </div>
            )}

            {/* Issues */}
            {results.issues?.length > 0 && (
              <div>
                <div className="section-title" style={{ color: "#888078", marginBottom: 14, marginLeft: 4 }}>
                  Issues Found ({results.issues.length})
                </div>
                {results.issues.map((issue) => {
                  const config = SEVERITY_CONFIG[issue.severity] || SEVERITY_CONFIG.LOW;
                  const isExpanded = expandedIssue === issue.id;
                  return (
                    <div
                      key={issue.id}
                      className="issue-card"
                      style={{ borderColor: isExpanded ? config.border : "#e5e0d8" }}
                      onClick={() => setExpandedIssue(isExpanded ? null : issue.id)}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 14 }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
                            <span className="severity-badge" style={{ background: config.bg, color: config.color, border: `1px solid ${config.border}` }}>
                              {config.icon} {config.label}
                            </span>
                            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, color: "#a09890" }}>
                              {issue.rule}
                            </span>
                          </div>
                          <p style={{ fontSize: 14, color: "#2c2c2c", lineHeight: 1.5, fontFamily: "'Outfit', sans-serif" }}>
                            {issue.explanation}
                          </p>
                        </div>
                        <span style={{
                          color: "#b0a898", fontSize: 18, flexShrink: 0, marginTop: 2,
                          transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s",
                        }}>▾</span>
                      </div>

                      {isExpanded && (
                        <div style={{ marginTop: 18, paddingTop: 18, borderTop: "1px solid #ede8e2" }} className="fade-in">
                          <div style={{ marginBottom: 16 }}>
                            <div className="section-title" style={{ color: "#c0392b" }}>Flagged Text</div>
                            <div className="flagged-text">&ldquo;{issue.flagged_text}&rdquo;</div>
                          </div>
                          <div style={{ marginBottom: 16 }}>
                            <div className="section-title" style={{ color: "#888078" }}>ASIC Reference</div>
                            <p style={{ fontSize: 13, color: "#6a6058", fontFamily: "'Outfit', sans-serif", lineHeight: 1.5 }}>
                              {issue.rule_reference}
                            </p>
                          </div>
                          <div style={{ marginBottom: 16 }}>
                            <div className="section-title" style={{ color: "#27864a" }}>Raising Response Rewrite</div>
                            <div className="rewrite-text">{issue.raising_response_rewrite}</div>
                          </div>
                          <div>
                            <div className="section-title" style={{ color: "#8b7355" }}>Why This Works</div>
                            <p style={{ fontSize: 13, color: "#6a6058", fontFamily: "'Outfit', sans-serif", lineHeight: 1.6, fontStyle: "italic" }}>
                              {issue.why_rewrite_works}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Footer */}
            <div style={{ marginTop: 28, padding: "16px 20px", borderRadius: 8, background: "#f5f3f0", border: "1px solid #e5e0d8" }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, color: "#a09890", lineHeight: 1.6 }}>
                This tool is a pre-screening aid, not legal advice. All HIGH severity issues should be
                reviewed by your legal/compliance team before publication. ASIC&apos;s assessment depends
                on the overall impression of the advertisement in context, which this tool cannot fully replicate.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
