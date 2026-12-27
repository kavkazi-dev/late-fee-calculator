// QA for late-fee-calculator: syntax check + fee math unit tests
// Usage: node test_calculator.js
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) throw new Error("no script found");
const js = m[1];

// 1. Syntax check
new Function(js);
console.log("PASS: script syntax OK");

// 2. Fee math tests (mirror of page logic)
function calcFee(amount, days, type, rate, capPct) {
  let fee;
  if (type === "daily") {
    fee = amount * (rate / 100) * days;
  } else {
    let months = Math.ceil(days / 30);
    if (days === 0) months = 0;
    fee = type === "flat" ? rate * months : amount * (rate / 100) * months;
  }
  if (capPct !== undefined && !isNaN(capPct) && capPct >= 0) fee = Math.min(fee, amount * capPct / 100);
  return Math.round(fee * 100) / 100;
}

const cases = [
  ["0 days overdue -> no fee", calcFee(1000, 0, "pct", 1.5), 0],
  ["1 day, 1.5%/month -> 1 month part", calcFee(1000, 1, "pct", 1.5), 15],
  ["45 days, 1.5%/month -> 2 months", calcFee(1000, 45, "pct", 1.5), 30],
  ["flat $25/mo, 61 days -> 3 x 25", calcFee(1000, 61, "flat", 25), 75],
  ["daily 0.1%, 30 days on 2000", calcFee(2000, 30, "daily", 0.1), 60],
  ["cap 10% on 1000 @ 1.5%/mo, 400 days", calcFee(1000, 400, "pct", 1.5, 10), 100],
  ["cap not hit", calcFee(1000, 31, "pct", 1.5, 10), 30],
  ["rounding: 333.33 @ 1.5%/mo 1 day", calcFee(333.33, 1, "pct", 1.5), 5.0],
];
let fails = 0;
for (const [name, got, want] of cases) {
  const ok = Math.abs(got - want) < 0.005;
  if (!ok) fails++;
  console.log((ok ? "PASS" : "FAIL") + ": " + name + " (got " + got + ", want " + want + ")");
}

// 3. Sanity: all funnel links present and correct
const links = ["kavkazi.gumroad.com/l/weoavb", "kavkazi.gumroad.com/l/cveopd", "kavkazi.gumroad.com/l/phmxsz"];
for (const l of links) {
  const ok = html.includes(l);
  if (!ok) fails++;
  console.log((ok ? "PASS" : "FAIL") + ": link " + l);
}
if (html.includes("kumazi")) { fails++; console.log("FAIL: typo kumazi still present"); }

console.log(fails === 0 ? "ALL TESTS PASSED" : fails + " FAILURES");
process.exit(fails === 0 ? 0 : 1);