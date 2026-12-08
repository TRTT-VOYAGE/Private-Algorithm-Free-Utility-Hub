(function (root) {
  "use strict";
  const FACTORS = {
    length: { m: 1, km: 1000, cm: 0.01, ft: 0.3048 },
    weight: { kg: 1, g: 0.001, lb: 0.45359237 },
    data: { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3 }
  };
  function finite(value, label) {
    const n = Number(value);
    if (!Number.isFinite(n)) throw new TypeError(label + " must be a finite number");
    return n;
  }
  function calculate(a, b, operation) {
    a = finite(a, "First value"); b = finite(b, "Second value");
    switch (operation) {
      case "add": return a + b;
      case "subtract": return a - b;
      case "multiply": return a * b;
      case "divide": if (b === 0) throw new RangeError("Cannot divide by zero"); return a / b;
      default: throw new RangeError("Unsupported operation");
    }
  }
  function percentage(total, rate) { return finite(total, "Total") * finite(rate, "Rate") / 100; }
  function convert(value, category, from, to) {
    value = finite(value, "Value");
    if (category === "temperature") {
      const toC = { C: v => v, F: v => (v - 32) * 5 / 9, K: v => v - 273.15 };
      const fromC = { C: v => v, F: v => v * 9 / 5 + 32, K: v => v + 273.15 };
      if (!toC[from] || !fromC[to]) throw new RangeError("Unsupported temperature unit");
      const c = toC[from](value);
      if (c < -273.15) throw new RangeError("Temperature is below absolute zero");
      return fromC[to](c);
    }
    const units = FACTORS[category];
    if (!units || !Object.prototype.hasOwnProperty.call(units, from) || !Object.prototype.hasOwnProperty.call(units, to)) {
      throw new RangeError("Unsupported conversion");
    }
    return value * units[from] / units[to];
  }
  function format(value) {
    if (!Number.isFinite(value)) return String(value);
    return new Intl.NumberFormat("bn-BD", { maximumFractionDigits: 8 }).format(Number(value.toFixed(8)));
  }
  const api = { calculate, percentage, convert, format };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root && root.document) {
    const $ = id => root.document.getElementById(id);
    const show = (id, fn) => {
      try { $(id).textContent = format(fn()); }
      catch (error) { $(id).textContent = "সমস্যা: " + error.message; }
    };
    $("calc-run").addEventListener("click", () => show("calc-result", () => calculate($("calc-a").value, $("calc-b").value, $("calc-op").value)));
    $("pct-run").addEventListener("click", () => show("pct-result", () => percentage($("pct-total").value, $("pct-rate").value)));
    [["length", "length"], ["weight", "weight"], ["data", "data"]].forEach(([id, category]) => {
      $(id + "-run").addEventListener("click", () => show(id + "-result", () => convert($(id + "-value").value, category, $(id + "-from").value, $(id + "-to").value)));
    });
    $("temp-run").addEventListener("click", () => show("temp-result", () => convert($("temp-value").value, "temperature", $("temp-from").value, $("temp-to").value)));
    const status = $("connection-status");
    function updateStatus() { status.textContent = root.navigator.onLine ? "অনলাইন · হিসাব ডিভাইসেই হয়" : "অফলাইন · টুল ব্যবহার করা যাচ্ছে"; }
    root.addEventListener("online", updateStatus); root.addEventListener("offline", updateStatus); updateStatus();
    if ("serviceWorker" in root.navigator && root.location.protocol !== "file:") {
      root.addEventListener("load", () => root.navigator.serviceWorker.register("./sw.js").catch(() => { status.textContent += " · অফলাইন ক্যাশ সেটআপ হয়নি"; }));
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
