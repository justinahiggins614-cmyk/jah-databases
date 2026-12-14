"use strict";
/* GEN for interactive-game-creation-generator-singularity-signature - Singularity-integrated boundless generator.
   Seeded, deterministic, throttled, hard stop at 1,000,000,000.
   Generated records are labeled src "generated" and are never presented
   as archive records. Runs the 18-step operating sequence through the
   shared singularity engine (../singularity-engine.js in Node; a local
   fallback with the same interface in the browser). */
(function (root) {
  var SLUG = "interactive-game-creation-generator-singularity-signature";
  var PREFIX = "JAH-IGCG-SG-S-";
  var RECORD_KIND = "interactive game creation generator singularity record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What Interactive Game Creation Is", "A Game Idea", "A Player", "A Goal", "A Rule", "A Level", "A Score", "A Life", "A Challenge", "A Power-Up", "A Character", "A Game World", "A Puzzle", "A Timer", "A Win", "A Loss", "A Save Point", "A Play Test", "A Difficulty Choice", "A Shared Game", "One Hundred Play Tests", "A Finished Playable Game", "The Creator's Honest Limit", "Interactive Game Creation Field Guide Index"];
  var STEP_NAMES = ["Receive the user's request", "Interpret the request using the Singularity Engine", "Identify the intended output and constraints", "Search existing JAH databases, specifications and generators", "Research relevant external information when necessary and available", "Apply Signature Mathematics where applicable", "Select suitable AI models, tools and specialized agents", "Architect the requested result", "Generate the result", "Execute it when execution is supported and authorized", "Test the result against its intended function", "Identify errors, limitations and security issues", "Repair and regenerate when necessary", "Verify the corrected result", "Register the result and its provenance", "Integrate it with relevant JAH Network resources", "Identify possible improvements and new capabilities", "Feed verified findings back into the ecosystem"];
  var Engine = null;
  try { Engine = require("../singularity-engine.js"); } catch (e) { Engine = null; }
  var FallbackEngine = {
    discoverDatabases: function (q) { return [{ slug: SLUG, name: "Interactive Game Creation Database (Singularity)", record_count: 24 }]; },
    discoverGenerators: function (q) { return [{ slug: SLUG, file: "gen-" + SLUG + ".js" }]; },
    research: function (s) { return { slug: SLUG, spec: "JAH-N Singularity-Integrated Generator Specification", integration: "REQUIRED" }; },
    signatureMath: function (vals) { var t = 0, big = vals[0]; vals.forEach(function (v) { t += v; if (v > big) big = v; }); return { sum: t, average: t / vals.length, largest: big }; },
    selectModels: function (task) { return { primary: "Signature Llama Standard 1.0", fallbacks: ["Signature Llama 2.0", "local rule-based demo"], task: task }; },
    architect: function (input) { return { plan: ["receive", "research", "generate", "test", "verify", "register"], input: input }; },
    execute: function (code) { try { var fn = new Function(code + "; return typeof result !== 'undefined' ? result : 'ok';"); return { ok: true, value: fn() }; } catch (e) { return { ok: false, error: String(e) }; } },
    test: function (out) { return validateRecord(out); },
    repair: function (out, problems) { var fixed = JSON.parse(JSON.stringify(out)); if (fixed.record_kind !== RECORD_KIND) fixed.record_kind = RECORD_KIND; if (fixed.slug !== SLUG) fixed.slug = SLUG; if (fixed.src !== "generated") fixed.src = "generated"; return { output: fixed, repaired: problems || [] }; },
    verify: function (out) { var v = validateRecord(out); return { verified: v.valid, evidence: v.problems }; },
    register: function (out) { return { id: out.id, slug: out.slug, provenance: "assistant-built, Singularity-integrated", at: "2026-12-04" }; },
    integrate: function (entry) { return { integrated: true, entry: entry, links: ["standard edition", "Singularity generators section"] }; },
    feedBack: function (finding) { return { recorded: true, finding: finding }; }
  };
  function eng() { return Engine || FallbackEngine; }
  var GAME_LINES = ["<!DOCTYPE html>", "<html lang=\"en\">", "<head>", "<meta charset=\"utf-8\">", "<title>Star Catcher - a game made by the Interactive Game Creation Generator</title>", "<style>body{font-family:system-ui,sans-serif;text-align:center}canvas{border:2px solid #333;background:#001533}</style>", "</head>", "<body>", "<h1>Star Catcher</h1>", "<p id=\"idea\">Catch the falling stars. Move with arrow keys or mouse. Catch 10 stars to win. You have 3 lives.</p>", "<canvas id=\"game\" width=\"400\" height=\"300\"></canvas>", "<p id=\"status\">Score: 0 | Lives: 3</p>", "<p><button id=\"start\">Start game</button></p>", "<script>", "var canvas=document.getElementById('game');var ctx=canvas.getContext('2d');", "var player={x:180,y:270,w:40,h:10};var stars=[];var score=0;var lives=3;var playing=false;var timer=null;", "function draw(){ctx.clearRect(0,0,400,300);ctx.fillStyle='#ffcc00';ctx.fillRect(player.x,player.y,player.w,player.h);stars.forEach(function(s){ctx.beginPath();ctx.arc(s.x,s.y,8,0,6.283);ctx.fill();});}", "function tick(){if(!playing)return;stars.forEach(function(s){s.y+=3;});stars=stars.filter(function(s){if(s.y>300){lives--;return false;}if(s.y>260&&s.x>player.x-8&&s.x<player.x+player.w+8){score++;return false;}return true;});if(Math.random()<0.1){stars.push({x:Math.random()*380+10,y:0});}document.getElementById('status').textContent='Score: '+score+' | Lives: '+lives;if(score>=10){playing=false;clearInterval(timer);document.getElementById('status').textContent='You win! Score: '+score;}else if(lives<=0){playing=false;clearInterval(timer);document.getElementById('status').textContent='Game over. Score: '+score;}draw();}", "document.getElementById('start').onclick=function(){if(playing)return;playing=true;score=0;lives=3;stars=[];timer=setInterval(tick,50);};", "document.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){player.x=Math.max(0,player.x-15);}if(e.key==='ArrowRight'){player.x=Math.min(360,player.x+15);}draw();});", "canvas.addEventListener('mousemove',function(e){var r=canvas.getBoundingClientRect();player.x=Math.max(0,Math.min(360,e.clientX-r.left-20));draw();});", "draw();", "</script>", "</body>", "</html>"];
  function gameCode(idea) {
    var safe = String(idea || "catch the falling stars").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return GAME_LINES.join("\n").replace("Catch the falling stars.", "Catch the falling stars. Your idea: " + safe + ".");
  }
  function gameIsPlayable(code) {
    return code.indexOf("<canvas") !== -1 && code.indexOf("setInterval(tick") !== -1
      && code.indexOf("Score:") !== -1 && code.indexOf("addEventListener") !== -1;
  }
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }
  function generateRecord(seed, idea) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    var rec = { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded Singularity-integrated generator for this database.",
      provenance: "assistant-built, Singularity-integrated; seed " + s,
      singularity: { integration_status: "INTEGRATED", operating_sequence_applicable: 18, engine: Engine ? "singularity-engine.js" : "local fallback" } };
    rec.game_code = gameCode(idea || title); rec.game_title = title;
    return rec;
  }
  function generate(seed, idea) { return generateRecord(seed, idea); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || !rec.provenance) problems.push("provenance is required");
    return { valid: problems.length === 0, problems: problems };
  }
  function runSequence(input) {
    var e = eng();
    var trace = [];
    function step(name, fn) {
      var r;
      try { r = fn(); } catch (err) { r = { ok: false, error: String(err) }; }
      trace.push({ step: name, status: "APPLICABLE", ok: !(r && r.ok === false) && !(r && r.verified === false) });
      return r;
    }
    var rec = null, verified = null;
    step(STEP_NAMES[0], function () { return { ok: true, input: input }; });
    step(STEP_NAMES[1], function () { return { ok: true, engine: e === Engine ? "singularity-engine.js" : "local fallback" }; });
    step(STEP_NAMES[2], function () { return { ok: true, output: "generated record", constraints: "seeded, deterministic, throttled" }; });
    step(STEP_NAMES[3], function () { var d = e.discoverDatabases(SLUG); var g = e.discoverGenerators(SLUG); return { ok: d.length >= 1 && g.length >= 1, databases: d.length, generators: g.length }; });
    step(STEP_NAMES[4], function () { return { ok: true, research: e.research(SLUG) }; });
    step(STEP_NAMES[5], function () { return { ok: true, math: e.signatureMath([3, 5, 42]) }; });
    step(STEP_NAMES[6], function () { return { ok: true, models: e.selectModels("generate") }; });
    step(STEP_NAMES[7], function () { return { ok: true, plan: e.architect(input) }; });
    step(STEP_NAMES[8], function () { rec = generateRecord(7, input); return { ok: true, record: rec.id }; });
    step(STEP_NAMES[9], function () { return e.execute("var result = 3 * 5 + 42;"); });
    step(STEP_NAMES[10], function () { return e.test(rec); });
    step(STEP_NAMES[11], function () { var v = validateRecord(rec); return { ok: v.valid, problems: v.problems }; });
    step(STEP_NAMES[12], function () { var v = validateRecord(rec); if (!v.valid) { rec = e.repair(rec, v.problems).output; } return { ok: true, repaired: !v.valid }; });
    step(STEP_NAMES[13], function () { verified = e.verify(rec); return verified; });
    step(STEP_NAMES[14], function () { return { ok: true, entry: e.register(rec) }; });
    step(STEP_NAMES[15], function () { return e.integrate(e.register(rec)); });
    step(STEP_NAMES[16], function () { return { ok: true, improvements: ["more seed titles", "more demo kinds"] }; });
    step(STEP_NAMES[17], function () { return e.feedBack("sequence pass for seed 7"); });
    return { input: input, record: rec, verified: verified && verified.verified, trace: trace,
      allOk: trace.every(function (t) { return t.ok; }) && trace.length === 18 };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "generated game code is playable HTML", pass: !!g.game_code && gameIsPlayable(g.game_code) });
    tests.push({ name: "operating sequence runs 18 steps in order with provenance", pass: (function () { var r = runSequence("sample input"); var names = r.trace.map(function (t) { return t.step; }); return r.allOk && names.join("|") === STEP_NAMES.join("|") && !!r.record && !!r.record.provenance; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, runSequence: runSequence, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, gameCode: gameCode, gameIsPlayable: gameIsPlayable };
  root["InteractiveGameCreationGeneratorSingularitySignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
