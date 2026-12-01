"use strict";
/* demo.js - Node demo over the real creation-walkthroughs-signature records (loaded from files/). */
const fs = require("fs");
const path = require("path");
const RECORDS = JSON.parse(fs.readFileSync(path.join(__dirname, "files", "creation-walkthroughs-signature", "records.json"), "utf-8"));
const Tools = require("./gen-creation-walkthroughs-signature.js");
function search(q) {
  q = String(q || "").toLowerCase();
  return RECORDS.filter(function (r) {
    return (r.title + " " + r.description + " " + r.group).toLowerCase().indexOf(q) !== -1;
  });
}
function countsByGroup() {
  var c = {};
  RECORDS.forEach(function (r) { c[r.group] = (c[r.group] || 0) + 1; });
  return c;
}
if (require.main === module) {
  var q = process.argv[2] || RECORDS[0].group;
  var hits = search(q);
  console.log("records: " + RECORDS.length);
  console.log("by group: " + JSON.stringify(countsByGroup()));
  console.log("search '" + q + "': " + hits.length + " hits, first 5:");
  hits.slice(0, 5).forEach(function (r) { console.log(" - " + r.id + " | " + r.title); });
  var g = Tools.generateRecord(7);
  console.log("generator seed 7: " + g.id + " | " + g.title + " | " + g.record_kind);
  console.log("generator tests: " + JSON.stringify(Tools.runTests()));
}
module.exports = { search: search, countsByGroup: countsByGroup, RECORDS: RECORDS };
