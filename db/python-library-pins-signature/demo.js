/* Demo for python-library-pins-signature (signature edition). Browser: RECORDS is defined by the page
   before this file loads. Node: RECORDS is loaded from ../../files/python-library-pins-signature/records.json. */
(function () {
  var RECORDS;
  if (typeof window !== "undefined" && window.RECORDS) { RECORDS = window.RECORDS; }
  else {
    var fs = require("fs"), path = require("path");
    RECORDS = JSON.parse(fs.readFileSync(path.join(__dirname, "files", "python-library-pins-signature", "records.json"), "utf-8"));
  }
  function search(q) {
    q = String(q || "").toLowerCase();
    return RECORDS.filter(function (r) {
      return (r.title + " " + r.subject + " " + r.description).toLowerCase().indexOf(q) !== -1;
    });
  }
  function out(id, text) {
    if (typeof document !== "undefined") {
      var el = document.getElementById(id);
      if (el) el.textContent = text;
    } else { console.log(text); }
  }
  function doSearch() {
    var q = (typeof document !== "undefined") ? (document.getElementById("q").value || "") : "";
    var hits = search(q);
    var lines = ["DATABASE: python-library-pins-signature", "EDITION: signature", "RECORDS: " + RECORDS.length,
      "SEARCH \"" + q + "\": " + hits.length + " hit(s)"];
    hits.forEach(function (r) { lines.push("  - " + r.id + " :: " + r.title); });
    out("search-out", lines.join("\n"));
  }
  function askAI() {
    var q = (typeof document !== "undefined") ? (document.getElementById("ai-q").value || "").toLowerCase() : "wired";
    var hits = search(q);
    if (!hits.length) { out("ai-out", "This database has no record about '" + q + "'. I answer only from this database's own records."); return; }
    var r = hits[0];
    out("ai-out", r.title + " (" + r.id + "): " + r.description + (hits.length > 1 ? " Also see: " + hits.slice(1, 3).map(function (h) { return h.title; }).join("; ") + "." : ""));
  }
  function runGenerator() {
    var t = (typeof window !== "undefined") ? window["PythonLibraryPinsSignatureTools"] : null;
    if (!t) { out("gen-out", "Generator not loaded in this context (browser only)."); return; }
    var batch = t.generateBatch(5, 7);
    var lines = ["GENERATOR DEMO — seed 7, 5 records, hard stop 1,000,000,000, throttle 100 per call"];
    batch.forEach(function (g) { lines.push(g.id + " :: " + g.title + " | src: " + g.src); });
    lines.push("validation of first record: " + JSON.stringify(t.validateRecord(batch[0])));
    out("gen-out", lines.join("\n"));
  }
  function runAllDemos() {
    var wired = RECORDS.filter(function (r) { return r.subject.indexOf("(WIRED)") !== -1; }).length;
    var lines = ["DATABASE: python-library-pins-signature", "EDITION: signature", "RECORDS: " + RECORDS.length,
      "WIRED records: " + wired, "NOT WIRED records: " + (RECORDS.length - wired)];
    RECORDS.forEach(function (r) { lines.push("  - " + r.id + " :: " + r.title); });
    var totalChars = RECORDS.reduce(function (a, r) { return a + r.title.length; }, 0);
    lines.push("TOTAL TITLE CHARS: " + totalChars);
    out("demo-out", lines.join("\n"));
  }
  if (typeof window !== "undefined") {
    window.doSearch = doSearch; window.askAI = askAI; window.runGenerator = runGenerator; window.runAllDemos = runAllDemos;
  } else {
    doSearch(); askAI(); runAllDemos();
    console.log("DEMO OK");
  }
})();
