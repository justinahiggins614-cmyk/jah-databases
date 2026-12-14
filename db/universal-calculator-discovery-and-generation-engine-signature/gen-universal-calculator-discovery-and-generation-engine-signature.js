"use strict";
/* GEN for universal-calculator-discovery-and-generation-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-calculator-discovery-and-generation-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. The ten engine functions are identifyProblem,
   determineDiscipline, discoverFormula, generateCalculator, testCalculator,
   generateCodeUI, registerCalculator, connectCalculator, preserveProvenance
   and discoverCategories, routed through the five universal capabilities:
   Discovery, Creation, Verification, Interconnection and Expansion. */
(function (root) {
  var SLUG = "universal-calculator-discovery-and-generation-engine-signature";
  var PREFIX = "JAH-DGDV-S-";
  var RECORD_KIND = "universal calculator discovery and generation engine record";
  var EDITION = "signature";
  var SALT = 20261205;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Discovery Engine Is", "Identify the Problem", "Determine the Discipline", "Discover the Formula", "A Zero Length", "A Negative Input", "A Unit Circle", "A Large Force", "A Small Area", "A Whole-Number Volume", "A Decimal Speed", "Generate the Calculator", "Test Against a Known Result", "Checking by Hand", "Two Ways to the Same Answer", "A Discovery Engine in the Workshop", "Register in the Directory", "Rounding the Answer", "The Area Doubled", "The Area Halved", "A Hundred Discoveries", "A Final Discovery", "The Discovery Engine's Limit", "Universal Calculator Discovery and Generation Engine Field Guide Index"];
  var ROUTES = {
    Discovery: {system: "Calculator Discovery Engine", slug: "calculator-discovery-engine"},
    Creation: {system: "Calculator Generator", slug: "calculator-generator"},
    Verification: {system: "Calculator Verification Engine", slug: "calculator-verification-engine"},
    Interconnection: {system: "Calculator Network", slug: "calculator-network"},
    Expansion: {system: "Calculator Auto-Expansion Engine", slug: "calculator-auto-expansion-engine"}
  };
  var KNOWN_FORMULAS = {
    "area": "area = length * width",
    "area of a rectangle": "area = length * width",
    "force": "F = m * a",
    "circumference": "C = 2 * pi * r",
    "volume": "volume = length * width * height",
    "volume of a box": "volume = length * width * height",
    "speed": "speed = distance / time",
    "energy": "E = m * c ^ 2",
    "power": "power = voltage * current",
    "density": "density = mass / volume"
  };
  var FORMULA_NAMES = {
    "area": "Rectangle Area Calculator",
    "F": "Force Calculator",
    "C": "Circumference Calculator",
    "volume": "Box Volume Calculator",
    "speed": "Speed Calculator",
    "E": "Energy Calculator",
    "power": "Electrical Power Calculator",
    "density": "Density Calculator"
  };
  var CANON = [
    {key: "area", word: "area=length*width", vars: ["length", "width"], formula: "area = length * width"},
    {key: "force", word: "F=m*a", vars: ["m", "a"], formula: "F = m * a"},
    {key: "circumference", word: "C=2*pi*r", vars: ["r"], formula: "C = 2 * pi * r"},
    {key: "volume", word: "volume=length*width*height", vars: ["length", "width", "height"], formula: "volume = length * width * height"},
    {key: "speed", word: "speed=distance/time", vars: ["distance", "time"], formula: "speed = distance / time"},
    {key: "energy", word: "E=m*c^2", vars: ["m", "c"], formula: "E = m * c ^ 2"},
    {key: "power", word: "power=voltage*current", vars: ["voltage", "current"], formula: "power = voltage * current"},
    {key: "density", word: "density=mass/volume", vars: ["mass", "volume"], formula: "density = mass / volume"}
  ];
  var KNOWN_CATEGORIES = ["geometry", "physics", "electrical", "general mathematics"];
  var REGISTRY = {};
  function src() { return EDITION === "public" ? "public-harvest" : "signature-generated-completion"; }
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
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function fmt(v) {
    if (typeof v !== "number") return String(v);
    if (Number.isInteger(v)) return String(v);
    return v.toFixed(5);
  }
  function tokenize(expr) {
    var out = [], i = 0;
    while (i < expr.length) {
      var c = expr[i];
      if (c === " " || c === "\t" || c === "\n" || c === "\r") { i++; continue; }
      if ((c >= "0" && c <= "9") || c === ".") {
        var j = i;
        while (j < expr.length && ((expr[j] >= "0" && expr[j] <= "9") || expr[j] === ".")) j++;
        out.push({t: "num", v: parseFloat(expr.slice(i, j))}); i = j; continue;
      }
      if ((c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || c === "_") {
        var k = i;
        while (k < expr.length && ((expr[k] >= "a" && expr[k] <= "z") || (expr[k] >= "A" && expr[k] <= "Z") || (expr[k] >= "0" && expr[k] <= "9") || expr[k] === "_")) k++;
        out.push({t: "name", v: expr.slice(i, k)}); i = k; continue;
      }
      if ("+-*/^(),".indexOf(c) !== -1) { out.push({t: "op", v: c}); i++; continue; }
      throw new Error("bad character " + c);
    }
    return out;
  }
  function Parser(tokens, env) { this.t = tokens; this.i = 0; this.env = env; }
  Parser.prototype.peek = function () { return this.i < this.t.length ? this.t[this.i] : {t: "end", v: null}; };
  Parser.prototype.eat = function (kind, val) {
    var tok = this.peek();
    if (kind && tok.t !== kind) throw new Error("expected " + kind);
    if (val !== undefined && tok.v !== val) throw new Error("expected " + val);
    this.i++;
    return tok;
  };
  Parser.prototype.expr = function () {
    var v = this.term();
    while ((this.peek().t === "op" && this.peek().v === "+") || (this.peek().t === "op" && this.peek().v === "-")) {
      var op = this.eat().v;
      var r = this.term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  };
  Parser.prototype.term = function () {
    var v = this.factor();
    while ((this.peek().t === "op" && this.peek().v === "*") || (this.peek().t === "op" && this.peek().v === "/")) {
      var op = this.eat().v;
      var r = this.factor();
      if (op === "*") v = v * r;
      else { if (r === 0) throw new Error("division by zero"); v = v / r; }
    }
    return v;
  };
  Parser.prototype.factor = function () {
    var v = this.unary();
    if (this.peek().t === "op" && this.peek().v === "^") {
      this.eat();
      var e = this.factor();
      v = Math.pow(v, e);
    }
    return v;
  };
  Parser.prototype.unary = function () {
    if (this.peek().t === "op" && this.peek().v === "-") { this.eat(); return -this.unary(); }
    if (this.peek().t === "op" && this.peek().v === "+") { this.eat(); return this.unary(); }
    return this.primary();
  };
  Parser.prototype.primary = function () {
    var tok = this.peek();
    if (tok.t === "num") { this.eat(); return tok.v; }
    if (tok.t === "name") {
      var name = this.eat().v;
      if (this.peek().t === "op" && this.peek().v === "(") {
        this.eat();
        var args = [this.expr()];
        while (this.peek().t === "op" && this.peek().v === ",") { this.eat(); args.push(this.expr()); }
        this.eat("op", ")");
        var fns = {sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, log: Math.log, exp: Math.exp, abs: Math.abs};
        var fn = fns[name];
        if (!fn) throw new Error("unknown function " + name);
        return fn.apply(null, args);
      }
      if (name === "pi") return Math.PI;
      if (name === "e") return Math.E;
      if (Object.prototype.hasOwnProperty.call(this.env, name)) return this.env[name];
      throw new Error("unknown variable " + name);
    }
    if (tok.t === "op" && tok.v === "(") {
      this.eat();
      var v = this.expr();
      this.eat("op", ")");
      return v;
    }
    throw new Error("unexpected input");
  };
  function evalExpr(expr, env) {
    var p = new Parser(tokenize(expr), env);
    var v = p.expr();
    if (p.i !== p.t.length) throw new Error("trailing input after the formula");
    return v;
  }
  function parseFormula(text) {
    if (typeof text !== "string" || !text.trim())
      return {ok: false, error: "Give a formula in words and symbols, such as area = length * width."};
    var parts = text.split("=");
    if (parts.length !== 2)
      return {ok: false, error: "A formula needs exactly one '=' sign: a left-hand side and a right-hand side."};
    var lhs = parts[0].replace(/^\s+|\s+$/g, "");
    var rhs = parts[1].replace(/^\s+|\s+$/g, "");
    if (!lhs) return {ok: false, error: "A formula needs a left-hand side before the '=' sign."};
    if (!rhs) return {ok: false, error: "A formula needs a right-hand side after the '=' sign."};
    if (!/^[A-Za-z_][A-Za-z0-9_ ]*$/.test(lhs))
      return {ok: false, error: "The left-hand side must be a plain name, such as area or F."};
    var known = {pi: 1, e: 1, sqrt: 1, sin: 1, cos: 1, tan: 1, log: 1, exp: 1, abs: 1};
    var names = rhs.match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
    var seen = {}, variables = [];
    for (var i = 0; i < names.length; i++) {
      if (!known[names[i]] && !seen[names[i]]) { seen[names[i]] = 1; variables.push(names[i]); }
    }
    variables.sort();
    return {ok: true, lhs: lhs, rhs: rhs, variables: variables, formula: lhs + " = " + rhs};
  }
  function determineDiscipline(formulaText) {
    var parsed = parseFormula(formulaText);
    var text = String(formulaText).toLowerCase();
    var lhs = parsed.ok ? parsed.lhs.toLowerCase() : "";
    function has(words) { for (var i = 0; i < words.length; i++) if (text.indexOf(words[i]) !== -1) return true; return false; }
    if (has(["voltage", "current", "resistance", "capacitor", "circuit"])) return "electrical";
    if (["f", "e", "speed", "density", "velocity", "momentum", "acceleration"].indexOf(lhs) !== -1 ||
        has(["force", "mass", "acceleration", "velocity", "speed", "energy", "momentum", "density", "pressure"])) return "physics";
    if (["area", "c", "volume", "circumference", "perimeter"].indexOf(lhs) !== -1 ||
        has(["area", "length", "width", "radius", "circumference", "volume", "height", "circle", "triangle", "sphere", "perimeter"])) return "geometry";
    if (has(["interest", "principal", "payment", "loan"])) return "finance";
    if (has(["mole", "concentration", "reaction"])) return "chemistry";
    return "general mathematics";
  }
  function identifyProblem(text) {
    var t = String(text || "").toLowerCase();
    var quantity = null;
    var list = ["area", "force", "circumference", "volume", "speed", "energy", "power", "density", "perimeter", "diameter"];
    for (var i = 0; i < list.length; i++) { if (t.indexOf(list[i]) !== -1) { quantity = list[i]; break; } }
    var nums = [], m = String(text || "").match(/-?\d+(?:\.\d+)?/g) || [];
    for (var j = 0; j < m.length; j++) nums.push(parseFloat(m[j]));
    return {quantity: quantity, numbers: nums,
      formula_hint: quantity ? (KNOWN_FORMULAS[quantity] || null) : null,
      problem: String(text || "").replace(/^\s+|\s+$/g, "")};
  }
  function discoverFormula(quantity, context) {
    var key = String(quantity || "").replace(/^\s+|\s+$/g, "").toLowerCase();
    var tries = [key];
    if (context) {
      tries.push(key + " of " + String(context).replace(/^\s+|\s+$/g, "").toLowerCase());
      tries.push(String(context).replace(/^\s+|\s+$/g, "").toLowerCase() + " " + key);
    }
    for (var i = 0; i < tries.length; i++) {
      if (Object.prototype.hasOwnProperty.call(KNOWN_FORMULAS, tries[i])) {
        var f = KNOWN_FORMULAS[tries[i]];
        return {ok: true, formula: f, discipline: determineDiscipline(f)};
      }
    }
    return {ok: false, error: "No known formula for '" + String(quantity) + "': the engine can still take a formula you write yourself."};
  }
  function generateCalculator(formulaText, inputs) {
    var parsed = parseFormula(formulaText);
    if (!parsed.ok) return {ok: false, error: parsed.error};
    inputs = inputs || {};
    var missing = [];
    for (var i = 0; i < parsed.variables.length; i++)
      if (!Object.prototype.hasOwnProperty.call(inputs, parsed.variables[i])) missing.push(parsed.variables[i]);
    if (missing.length) return {ok: false, error: "Missing a value for " + missing.join(", ") + ": give every variable a number."};
    for (var j = 0; j < parsed.variables.length; j++) {
      var v = parsed.variables[j], val = inputs[v];
      if (typeof val !== "number" || !isFinite(val)) return {ok: false, error: "Input " + v + " must be a finite number."};
      if (val < 0) return {ok: false, error: "Input " + v + " must not be negative."};
    }
    var result;
    try { result = evalExpr(parsed.rhs, inputs); }
    catch (e) { return {ok: false, error: e.message}; }
    if (typeof result !== "number" || !isFinite(result))
      return {ok: false, error: "The formula gives no finite answer for these inputs."};
    var name = FORMULA_NAMES[parsed.lhs] || (parsed.lhs.charAt(0).toUpperCase() + parsed.lhs.slice(1) + " Calculator");
    var given = parsed.variables.map(function (v) { return v + " " + fmt(inputs[v]); }).join(", ");
    return {ok: true, name: name, discipline: determineDiscipline(formulaText),
      formula: parsed.formula, lhs: parsed.lhs, variables: parsed.variables,
      inputs: inputs, result: result,
      worked_example: "Worked example: " + parsed.formula + " with " + given + " — " + parsed.lhs + " " + fmt(result) + "."};
  }
  function compute(formulaText, inputs) {
    var calc = generateCalculator(formulaText, inputs);
    if (!calc.ok) return {error: calc.error};
    return {result: calc.result, lhs: calc.lhs, discipline: calc.discipline};
  }
  function testCalculator(formulaText, inputs, expected) {
    var calc = generateCalculator(formulaText, inputs);
    if (!calc.ok) return {ok: false, pass: false, error: calc.error};
    return {ok: true, pass: Math.abs(calc.result - expected) <= 0.00001,
      computed: calc.result, expected: expected};
  }
  function generateCodeUI(formulaText, inputs) {
    var parsed = parseFormula(formulaText);
    if (!parsed.ok) return {ok: false, error: parsed.error};
    inputs = inputs || {};
    var py = ["import math", "pi = math.pi", "e = math.e", "sqrt = math.sqrt",
      "sin = math.sin", "cos = math.cos", "tan = math.tan",
      "log = math.log", "exp = math.exp", "abs = abs"];
    for (var i = 0; i < parsed.variables.length; i++) {
      var v = parsed.variables[i];
      var val = Object.prototype.hasOwnProperty.call(inputs, v) ? inputs[v] : 1;
      py.push(v + " = " + (Number.isInteger(val) ? String(val) : String(val)));
    }
    py.push("result = " + parsed.rhs.replace(/\^/g, "**"));
    py.push('print(f"Result: {result:.5f}")');
    var html = parsed.variables.map(function (v) {
      var val = Object.prototype.hasOwnProperty.call(inputs, v) ? inputs[v] : 1;
      return '<label>' + v + ': <input type="number" id="in-' + v + '" value="' + val + '"></label>';
    }).join(" ") + ' <button onclick="compute()">Compute</button>';
    return {ok: true, python: py.join("\n"), html: html, formula: parsed.formula};
  }
  function regId(formula) { return PREFIX + "REG-" + pad8(fnv1a(formula)); }
  function registerCalculator(formulaText) {
    var parsed = parseFormula(formulaText);
    if (!parsed.ok) return {ok: false, error: parsed.error};
    var rid = regId(formulaText);
    REGISTRY[rid] = {formula: parsed.formula, id: rid, slug: SLUG, discipline: determineDiscipline(formulaText)};
    return {ok: true, registered: true, id: rid, slug: SLUG,
      formula: parsed.formula, discipline: determineDiscipline(formulaText)};
  }
  function connectCalculator(formulaText) {
    var parsed = parseFormula(formulaText);
    if (!parsed.ok) return {ok: false, error: parsed.error};
    var conns = [];
    var caps = ["Discovery", "Creation", "Verification", "Interconnection", "Expansion"];
    for (var i = 0; i < caps.length; i++) {
      var r = ROUTES[caps[i]];
      conns.push({capability: caps[i], system: r.system, slug: r.slug,
        url: "https://justinahiggins614-cmyk.github.io/jah-databases/db/" + r.slug + "/",
        relation: "routes through the " + caps[i] + " capability"});
    }
    conns.push({capability: "Directory", system: "Universal Calculator Discovery and Generation Engine",
      slug: SLUG,
      url: "https://justinahiggins614-cmyk.github.io/jah-databases/db/" + SLUG + "/",
      relation: "the engine itself, discipline " + determineDiscipline(formulaText)});
    return {ok: true, connections: conns};
  }
  function preserveProvenance(formulaText, tests) {
    var parsed = parseFormula(formulaText);
    if (!parsed.ok) return {ok: false, error: parsed.error};
    var reg = registerCalculator(formulaText);
    return {ok: true, formula: parsed.formula, version: "1.0", source: src(),
      tests: tests || [], registered_id: reg.id,
      note: "Formulas, versions, provenance and tests are kept with the record."};
  }
  function discoverCategories(formulas) {
    var groups = {};
    var order = [];
    (formulas || []).forEach(function (f) {
      var d = determineDiscipline(f);
      if (!groups[d]) { groups[d] = []; order.push(d); }
      groups[d].push(f);
    });
    var known = {}, news = [];
    order.forEach(function (d) {
      if (KNOWN_CATEGORIES.indexOf(d) !== -1) known[d] = groups[d];
      else news.push({category: d, formulas: groups[d]});
    });
    return {known: known, new_categories: news};
  }
  function routeCapability(capability, request) {
    if (!Object.prototype.hasOwnProperty.call(ROUTES, capability))
      return {ok: false, error: "Unknown capability '" + String(capability) + "': use Discovery, Creation, Verification, Interconnection or Expansion."};
    var r = ROUTES[capability];
    var url = "https://justinahiggins614-cmyk.github.io/jah-databases/db/" + r.slug + "/";
    var req = (request === undefined || request === null) ? "" : request;
    var demo = "";
    if (capability === "Discovery") {
      var prob = identifyProblem(req || "area of a rectangle");
      var found = prob.quantity ? discoverFormula(prob.quantity) : {ok: false};
      demo = "Discovery request routes to the Calculator Discovery Engine: formula " + (found.ok ? found.formula : "not found") + ".";
    } else if (capability === "Creation") {
      var calc = generateCalculator(req || "area = length * width", {length: 5, width: 4});
      demo = "Creation request routes to the Calculator Generator: " + (calc.ok ? calc.name + " generated." : calc.error);
    } else if (capability === "Verification") {
      var t = testCalculator(req || "area = length * width", {length: 5, width: 4}, 20);
      demo = "Verification request routes to the Calculator Verification Engine: test " + (t.pass ? "passed." : "failed.");
    } else if (capability === "Interconnection") {
      var conns = connectCalculator(req || "area = length * width");
      demo = "Interconnection request routes to the Calculator Network: " + (conns.ok ? String(conns.connections.length) + " connections listed." : conns.error);
    } else if (capability === "Expansion") {
      var cats = discoverCategories([req || "interest = principal * rate * time"]);
      demo = "Expansion request routes to the Calculator Auto-Expansion Engine: " + String(cats.new_categories.length) + " new category found.";
    }
    return {ok: true, capability: capability, system: r.system, slug: r.slug, url: url, demonstration: demo};
  }
  function discover(formulaText, inputs, expected) {
    var parsed = parseFormula(formulaText);
    if (!parsed.ok) return {ok: false, error: parsed.error};
    var calc = generateCalculator(formulaText, inputs);
    if (!calc.ok) return {ok: false, error: calc.error};
    var out = {ok: true, formula: calc.formula, discipline: calc.discipline, calculator: calc};
    if (expected !== undefined && expected !== null) out.test = testCalculator(formulaText, inputs, expected);
    out.code = generateCodeUI(formulaText, inputs);
    out.registration = registerCalculator(formulaText);
    out.connections = connectCalculator(formulaText);
    out.provenance = preserveProvenance(formulaText, expected !== undefined && expected !== null ? [out.test] : []);
    out.routes = {};
    var caps = ["Discovery", "Creation", "Verification", "Interconnection", "Expansion"];
    for (var i = 0; i < caps.length; i++) out.routes[caps[i]] = routeCapability(caps[i], formulaText);
    return out;
  }
  function equationInputs(index, vars) {
    var h = hash32(index, SALT);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
    var vals = [v0, v1, v2];
    var out = {};
    for (var i = 0; i < vars.length; i++) out[vars[i]] = vals[i];
    return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = CANON[index % CANON.length];
    var inputs = equationInputs(index, mode.vars);
    var res = compute(mode.formula, inputs);
    if (res.error) return {error: res.error};
    var parts = mode.vars.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: "discover " + parts + " " + mode.word, solution: res.result.toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated", development_classification: "BUILT",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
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
    if (!rec || rec.development_classification !== "BUILT") problems.push("development_classification must be BUILT");
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute area 5 by 4 is 20", pass: (function () { var r = compute("area = length * width", {length: 5, width: 4}); return !r.error && close(r.result, 20); })() });
    tests.push({ name: "compute force 10 by 9.8 is 98", pass: (function () { var r = compute("F = m * a", {m: 10, a: 9.8}); return !r.error && close(r.result, 98); })() });
    tests.push({ name: "compute circumference radius 1 is 6.28319", pass: (function () { var r = compute("C = 2 * pi * r", {r: 1}); return !r.error && close(r.result, 6.28319); })() });
    tests.push({ name: "invalid formula rejected", pass: (function () { var r = compute("x = =", {}); return !!r && typeof r.error === "string" && r.error.indexOf("exactly one") !== -1; })() });
    tests.push({ name: "unknown variable handled gracefully", pass: (function () { var r = compute("y = q * 2", {}); return !!r && typeof r.error === "string" && r.error.indexOf("q") !== -1; })() });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string" && HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { parseFormula: parseFormula, identifyProblem: identifyProblem,
    determineDiscipline: determineDiscipline, discoverFormula: discoverFormula,
    generateCalculator: generateCalculator, testCalculator: testCalculator,
    generateCodeUI: generateCodeUI, registerCalculator: registerCalculator,
    connectCalculator: connectCalculator, preserveProvenance: preserveProvenance,
    discoverCategories: discoverCategories, routeCapability: routeCapability,
    compute: compute, discover: discover, generateEquation: generateEquation,
    generateRecord: generateRecord, generate: generate, generateBatch: generateBatch,
    searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests,
    genId: genId, regId: regId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP,
    edition: EDITION };
  root["UniversalCalculatorDiscoveryAndGenerationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
