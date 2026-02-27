/**
 * ASIC compliance rules for The Motley Fool Australia.
 * 
 * To add a new region, create a new file in this directory (e.g. ca.js, uk.js)
 * following the same export structure. Then register it in ../regions.js.
 */

export const regionConfig = {
  id: "au",
  name: "Australia",
  regulator: "ASIC",
  primaryGuide: "Regulatory Guide 234",
  licenceType: "AFSL",
};

export const rules = `
### RULE 1: Balance of Benefits vs Risks (RG 234.33-234.46)
- Benefits must not be given "undue prominence" compared to risks
- If a benefit is stated as likely, associated risks must also be stated
- Safety/security of a product must not be overstated
- High-risk features not apparent to the audience must be clearly disclosed
- The TONE of the ad must not undermine the importance of risks
- Flag: Claims that only mention upside with zero risk acknowledgment

### RULE 2: Past Performance Disclaimers (RG 234.87-234.88, RG 53)
- Any reference to past performance MUST include a warning that past performance is not indicative of future performance
- Must not imply that past performance will continue
- Past performance should not be the sole or dominant method of promoting an investment
- Flag: Track record claims, specific stock returns, scorecard data, % gains, "beating the market since 2011" without disclaimer

### RULE 3: General Advice Warning (AFSL obligation, s949A Corporations Act)
- Every piece of client-facing marketing content must include a general advice warning
- Standard form: "This is general advice only and does not take into account your personal objectives, financial situation, or needs. You should consider whether the advice is appropriate for you and read the relevant Product Disclosure Statement before making any investment decision."
- Must be reasonably prominent — not buried in invisible fine print
- Flag: If the entire piece of copy has NO general advice warning present

### RULE 4: Misleading Terms and Phrases (RG 234.91-234.104)
- "Guaranteed" — NEVER for investment returns. Only acceptable for the money-back guarantee on membership fee itself
- "Risk-free" — NEVER for investment products. Acceptable only for the membership fee guarantee
- "Secure" / "Certain" / "Safe" — must not overstate product safety
- "Free" — cannot be used if there are ANY costs associated. Strong word requiring strict accuracy
- "Independent" / "Impartial" — restricted usage under s923A
- Flag: Any use of these terms in an investment return context

### RULE 5: Future Performance Representations (RG 234.89-234.90, s769C)
- Forward-looking statements must have reasonable grounds
- Must include warning that forecasts may not occur
- Cannot imply certainty about future outcomes
- Flag: "Will deliver," "you'll earn," "expect to see," "projected returns" without qualification

### RULE 6: Comparisons (RG 234.72-234.86)
- Comparisons must be between sufficiently similar products
- Must use current, complete, and accurate data
- If comparing products with different risk profiles, the differences must be clearly disclosed
- Ratings must be properly explained and current
- Flag: Comparing Share Advisor returns to savings rates without risk disclosure

### RULE 7: Headlines vs Disclaimers (RG 234.47-234.53)
- Disclaimers must not contradict the headline claim
- Disclaimers must be prominent enough to be noticed on first viewing
- Fine print CANNOT correct a misleading headline — if the headline is misleading, it must be fixed
- Some headline claims are "so strong that any separate qualification will not correct any misleading impression"
- Flag: Bold return claims where a disclaimer is doing all the heavy lifting

### RULE 8: Fees and Pricing Transparency (RG 234.54-234.71)
- Must give realistic impression of overall costs
- Cannot promote intro pricing without disclosing renewal/ongoing costs
- "No fees" claims require strict accuracy — cannot use if ANY fees apply
- Returns should be net of fees where practicable
- Flag: Intro price offers without renewal price, "low cost" claims without context

### RULE 9: Target Audience Appropriateness (RG 234.105-234.117)
- Should not state or imply suitability for a class unless assessed
- Complex products should not be widely advertised to unsophisticated audiences
- Advertising must be understandable by the audience that actually sees it
- Flag: "Perfect for retirees," "ideal for beginners" without qualification

### RULE 10: Consistency with PDS (RG 234.118-234.121)
- Advertising claims must be consistent with the Product Disclosure Statement
- Statements taken out of PDS context can become misleading
- Must indicate consumer should consider PDS before deciding
- Flag: Claims that might overstate what the PDS actually promises

### RULE 11: Endorsements and Testimonials (RG 234.101-234.104)
- Must be authentic and attributed
- Celebrity/authority endorsements seen as "badge of approval" — higher scrutiny
- Must contain reasonably held, informed opinions
- Flag: Unattributed testimonials, implied endorsements
`;

export const requiredElements = [
  {
    key: "general_advice_warning",
    label: "General Advice Warning",
    description: "Required on all client-facing marketing content under AFSL obligations.",
  },
  {
    key: "past_performance_disclaimer",
    label: "Past Performance Disclaimer",
    description: "Required whenever past performance data is referenced (RG 234.87).",
  },
  {
    key: "pds_reference",
    label: "PDS Reference",
    description: "Required for product-specific marketing (s734, s1018A Corporations Act).",
  },
  {
    key: "afsl_reference",
    label: "AFSL / FSG Reference",
    description: "Recommended for formal communications.",
  },
];
