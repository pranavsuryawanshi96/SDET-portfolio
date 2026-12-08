// Code-style illustration shown on project cards that don't have a screenshot yet.
// Each project gets a small "editor window" with a snippet that matches its framework.

type Tok = [string, string]; // [text, colour]
const C = {
  kw: "#EC4899",   // keywords
  str: "#FDBA74",  // strings
  fn: "#F97316",   // functions
  txt: "#E3C9C0",  // plain text
  dim: "#8C7A82",  // comments / muted
  ok: "#34D399",   // pass
  bad: "#F87171",  // fail
};

const ART: Record<string, { file: string; lines: Tok[][] }> = {
  "02": {
    file: "Login.feature",
    lines: [
      [["Feature: ", C.kw], ["Login", C.txt]],
      [["  Scenario Outline: ", C.kw], ["Login with valid credentials", C.txt]],
      [["    Given ", C.fn], ["I am on the home page", C.txt]],
      [["    When ", C.fn], ["I enter the phone number ", C.txt], ['"<phone>"', C.str]],
      [["    And ", C.fn], ["I enter the retrieved OTP", C.txt]],
      [["    Then ", C.fn], ["I should be logged in", C.txt]],
      [["  # Selenium · Cucumber · TestNG", C.dim]],
    ],
  },
  "03": {
    file: "cart.cy.js",
    lines: [
      [["describe", C.fn], ["(", C.txt], ["'Cart'", C.str], [", () => {", C.txt]],
      [["  it", C.fn], ["(", C.txt], ["'adds a product to the cart'", C.str], [", () => {", C.txt]],
      [["    cy", C.kw], [".visit(", C.txt], ["'/'", C.str], [")", C.txt]],
      [["    cy", C.kw], [".get(", C.txt], ["'#search'", C.str], [").type(", C.txt], ["'laptop{enter}'", C.str], [")", C.txt]],
      [["    cy", C.kw], [".addToCart()", C.txt], ["  // custom command", C.dim]],
      [["    cy", C.kw], [".get(", C.txt], ["'.cart-count'", C.str], [").should(", C.txt], ["'have.text'", C.str], [", ", C.txt], ["'1'", C.str], [")", C.txt]],
      [["  })", C.txt]],
      [["})", C.txt]],
    ],
  },
  "04": {
    file: "test-cases.xlsx",
    lines: [
      [["ID     ", C.dim], ["Scenario                    ", C.dim], ["Status", C.dim]],
      [["TC_01  ", C.str], ["Create a new resume         ", C.txt], ["PASS", C.ok]],
      [["TC_02  ", C.str], ["Add education section       ", C.txt], ["PASS", C.ok]],
      [["TC_03  ", C.str], ["Download resume as PDF      ", C.txt], ["PASS", C.ok]],
      [["TC_04  ", C.str], ["Save with empty name field  ", C.txt], ["FAIL", C.bad]],
      [["TC_05  ", C.str], ["Switch resume template      ", C.txt], ["PASS", C.ok]],
      [["# Functional · Exploratory · Regression", C.dim]],
    ],
  },
};

export default function ProjectArt({ no, glow }: { no: string; glow: string }) {
  const art = ART[no];
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-b border-orange/15"
      style={{
        height: 240,
        padding: "22px 22px 0",
        background: `radial-gradient(circle at 20% 0%, ${glow}55, transparent 60%), #1A0F1C`,
      }}
    >
      {art && (
        <div
          className="transition-transform duration-500 group-hover:-translate-y-1"
          style={{
            height: "100%",
            borderRadius: "14px 14px 0 0",
            border: "1px solid rgba(251,146,60,0.22)",
            borderBottom: "none",
            background: "rgba(10,6,16,0.92)",
            boxShadow: "0 -10px 40px rgba(0,0,0,0.35)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "10px 14px",
              borderBottom: "1px solid rgba(251,146,60,0.14)",
            }}
          >
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#F87171" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FBBF24" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#34D399" }} />
            <span className="font-mono" style={{ marginLeft: 8, fontSize: 12, color: "#C9A89E" }}>
              {art.file}
            </span>
          </div>
          <pre
            className="font-mono"
            style={{ margin: 0, padding: "12px 16px", fontSize: 12.5, lineHeight: 1.75, whiteSpace: "pre", overflow: "hidden" }}
          >
            {art.lines.map((line, i) => (
              <div key={i}>
                <span style={{ color: "#5C4B55", display: "inline-block", width: 22 }}>{i + 1}</span>
                {line.map(([t, c], j) => (
                  <span key={j} style={{ color: c }}>
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </pre>
        </div>
      )}
    </div>
  );
}
