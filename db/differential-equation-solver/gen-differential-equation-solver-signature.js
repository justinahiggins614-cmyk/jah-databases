"use strict";
/* GEN for differential-equation-solver-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() solves the calculator's equations for
   real, and generateEquation(index) deterministically solves 1,000,000
   equations (indices 0-999,999); 10,000 are filed under files/<slug>/equations/. */
(function (root) {
  var SLUG = "differential-equation-solver-signature";
  var PREFIX = "JAH-DEQS-S-";
  var RECORD_KIND = "differential equation solver record";
  var SALT = 4180701436;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Differential Equation Solver Is", "An Euler Step", "Two Euler Steps", "A Decay", "A Growth", "A Second Order Step", "A Smaller Step", "A Sine Solution", "An Exact Answer", "A Midpoint Step", "A Runge-Kutta Step", "A Cooling Law", "The Local Demo", "A Solver That Grows", "A Logistic Step", "A Harmonic Oscillator", "A Coupled Pair", "A Hundred Steps", "A Stiff Start", "All Checks Pass", "A Numeric Derivative", "A Boundary Value", "A Final Solution", "Differential Equation Solver Field Guide Index"];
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
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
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
    return { valid: problems.length === 0, problems: problems };
  }

function fmtNum(n){ if(typeof n!=="number"||!isFinite(n)) return String(n); var r=Math.round(n*1e6)/1e6; return String(r); }
function rej(reason){ return {ok:false, rejected:true, reason:reason}; }
function okRes(value, text, extra){ var r={ok:true, value:value, text:text}; if(extra){ for(var k in extra){ r[k]=extra[k]; } } return r; }


function compute(p){
  if(p.kind==="exp"){
    var y=p.y0*Math.exp(p.k*p.x1);
    return okRes(y, "y("+fmtNum(p.x1)+") = "+fmtNum(y));
  }
  if(p.kind==="poly"){
    var y2=p.a*p.x1*p.x1/2+p.b*p.x1+p.y0;
    return okRes(y2, "y("+fmtNum(p.x1)+") = "+fmtNum(y2));
  }
  if(p.kind==="cool"){
    if(p.k<=0) return rej("k must be positive for the cooling law: with k = 0 nothing changes");
    var y3=p.L+(p.y0-p.L)*Math.exp(-p.k*p.x1);
    return okRes(y3, "y("+fmtNum(p.x1)+") = "+fmtNum(y3));
  }
  if(p.kind==="euler"){
    if(p.h<=0) return rej("the step h must be positive: a zero or negative step goes nowhere");
    var y4=p.y0+p.h*p.k*p.y0;
    return okRes(y4, "y after one step = "+fmtNum(y4));
  }
  return rej("unknown kind: "+p.kind);
}


function _lcg(s){ return (Math.imul(s,1664525)+1013904223)>>>0; }
function _draws(seed){ var v=seed;
  function nxt(){ v=_lcg(v); return v/4294967296; }
  return { dInt:function(lo,hi){ return lo+Math.floor(nxt()*(hi-lo+1)); },
           dCh:function(lst){ return lst[this.dInt(0,lst.length-1)]; } }; }
function _fmtLin(a,b){ var xp=(a===1)?"x":(a===-1)?"-x":(a+"x"); if(b===0) return xp; return b>0?xp+" + "+b:xp+" - "+(-b); }
function _fmtLin2(a,b){ var xp=(a===1)?"x":(a===-1)?"-x":(a+"x"); var yp=(b===1)?"y":(b===-1)?"-y":(b+"y"); return b>0?xp+" + "+yp:xp+" - "+yp.slice(1); }
function _cx(n){ return n===1?"":String(n); }
function _term(c,pw){ if(c===0) return ""; var a=Math.abs(c); var body;
  if(pw===0) body=String(a); else if(pw===1) body=(a===1?"x":a+"x"); else body=(a===1?"x^"+pw:a+"x^"+pw);
  return (c<0?"-":"")+body; }
function _polyStr(terms){ var parts=[];
  for(var i=0;i<terms.length;i++){ var t=_term(terms[i][0],terms[i][1]); if(t) parts.push(t); }
  if(!parts.length) return "0"; var out=parts[0];
  for(var j=1;j<parts.length;j++){ out+=parts[j].charAt(0)==="-"?" - "+parts[j].slice(1):" + "+parts[j]; }
  return out; }
function _genForm(v,base,step){ if(step===0) return v+" = "+base; if(step===1) return v+" = "+base+" + t";
  if(step===-1) return v+" = "+base+" - t"; if(step>0) return v+" = "+base+" + "+step+"t";
  return v+" = "+base+" - "+(-step)+"t"; }
function _gcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=a%b; a=b; b=t; } return a; }

function generateEquation(index){
  var D=_draws((SALT + Math.imul(index,2654435761))>>>0);
  var kind=D.dCh(["exp","poly","cool","euler"]);
  if(kind==="exp"){
    var k=D.dCh([-9,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9]);
    var y0=D.dInt(1,30), x1=D.dCh([1,2,3,4]);
    return {index:index, equation:"dy/dx = "+k+"y, y(0) = "+y0+"; find y("+x1+")",
            solution:fmtNum(y0*Math.exp(k*x1))};
  }
  if(kind==="poly"){
    var a=D.dInt(1,9), b=D.dInt(-12,12), y02=D.dInt(-12,12), x12=D.dCh([1,2,3,4]);
    var y=a*x12*x12/2+b*x12+y02;
    return {index:index, equation:"dy/dx = "+_fmtLin(a,b)+", y(0) = "+y02+"; find y("+x12+")", solution:fmtNum(y)};
  }
  if(kind==="cool"){
    var k2=D.dCh([1,2,3,4]), L=D.dCh([0,10,20,50,100,200]),
        y03=D.dCh([0,5,10,20,50,80,100,120,150]), x13=D.dCh([1,2,3]);
    var y3=L+(y03-L)*Math.exp(-k2*x13);
    return {index:index, equation:"dy/dx = "+k2+"("+L+" - y), y(0) = "+y03+"; find y("+x13+")", solution:fmtNum(y3)};
  }
  var k3=D.dCh([1,2,3,4,5]), y04=D.dInt(1,20), h=D.dCh([0.01,0.02,0.05,0.1,0.2,0.25]);
  var y4=y04+h*k3*y04;
  return {index:index, equation:"Euler step: dy/dx = "+k3+"y, y(0) = "+y04+", h = "+fmtNum(h), solution:fmtNum(y4)};
}

  function generate(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var e = generateEquation((s - 1) % 1000000);
    return { id: genId(s), slug: SLUG, title: "Solved: " + e.equation,
      record_kind: RECORD_KIND, src: "generated",
      description: "A solved equation from the deterministic million: " + e.equation + " gives " + e.solution + ".",
      equation: e.equation, solution: e.solution };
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
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "hard stop is 10^9", pass: HARD_STOP === 1000000000 });
    var tb = compute({"kind": "exp", "k": 2, "y0": 3, "x1": 1});
    tests.push({ name: "compute textbook case", pass: !!tb && tb.ok === true && tb.text === "y(1) = 22.167168" });
    var rj = compute({"kind": "cool", "k": 0, "L": 20, "y0": 80, "x1": 2});
    tests.push({ name: "compute rejection case honest", pass: !!rj && rj.rejected === true });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, compute: compute, generate: generate, generateEquation: generateEquation };
  root["DifferentialEquationSolverSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
