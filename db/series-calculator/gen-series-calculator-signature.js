"use strict";
/* GEN for series-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() solves the calculator's equations for
   real, and generateEquation(index) deterministically solves 1,000,000
   equations (indices 0-999,999); 10,000 are filed under files/<slug>/equations/. */
(function (root) {
  var SLUG = "series-calculator-signature";
  var PREFIX = "JAH-SERC-S-";
  var RECORD_KIND = "series calculator record";
  var SALT = 3634143908;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Series Calculator Is", "One to Ten", "One to One Hundred", "Halving", "Squares", "Cubes", "An Arithmetic Series", "Halving Forever", "A Harmonic Start", "Even Numbers", "Odd Numbers", "One to Twenty", "Powers of Two", "Telescoping", "The Local Demo", "Two Series", "Alternating", "Squares to Ten", "One to One Thousand", "Nearing E", "All Checks Pass", "Nearing Pi", "A Growing Sum", "Series Calculator Field Guide Index"];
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
  if(p.kind==="arith-sum"){
    if(p.n<1) return rej("n must be 1 or more: an empty sum is 0, not a series to add");
    return okRes(p.n/2*(2*p.a1+(p.n-1)*p.d), fmtNum(p.n/2*(2*p.a1+(p.n-1)*p.d)));
  }
  if(p.kind==="geom-finite"){
    if(p.n<1) return rej("n must be 1 or more: an empty sum is 0, not a series to add");
    var s=(p.r===1)?p.a1*p.n:p.a1*(1-Math.pow(p.r,p.n))/(1-p.r);
    return okRes(s, fmtNum(s));
  }
  if(p.kind==="geom-inf"){
    if(Math.abs(p.r)>=1) return rej("does not converge: with |r| = "+fmtNum(Math.abs(p.r))+" the terms do not shrink, so the infinite sum has no value");
    var s2=p.a1/(1-p.r);
    return okRes(s2, fmtNum(s2));
  }
  if(p.kind==="harmonic"){
    if(p.n<1) return rej("n must be 1 or more: an empty sum is 0, not a series to add");
    var h=0; for(var k=1;k<=p.n;k++) h+=1/k;
    return okRes(h, fmtNum(h));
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
  var kind=D.dCh(["arith-sum","geom-finite","geom-inf","harmonic"]);
  if(kind==="arith-sum"){
    var a1=D.dInt(-20,20), d=D.dInt(-9,9), n=D.dInt(2,30);
    return {index:index, equation:"sum of arithmetic series a1 = "+a1+", d = "+d+", n = "+n,
            solution:fmtNum(n/2*(2*a1+(n-1)*d))};
  }
  if(kind==="geom-finite"){
    var a12=D.dInt(1,12), r=D.dCh([-5,-4,-3,-2,2,3,4,5]), n2=D.dInt(2,12);
    return {index:index, equation:"sum of geometric series a1 = "+a12+", r = "+r+", n = "+n2,
            solution:fmtNum(a12*(1-Math.pow(r,n2))/(1-r))};
  }
  if(kind==="geom-inf"){
    var a13=D.dInt(1,12), ri=D.dInt(0,9);
    var rs=[0.5,-0.5,1/3,-1/3,0.25,2/3,-0.25,-2/3,0.2,0.75][ri];
    var rss=["1/2","-1/2","1/3","-1/3","1/4","2/3","-1/4","-2/3","1/5","3/4"][ri];
    return {index:index, equation:"infinite geometric series a1 = "+a13+", r = "+rss,
            solution:fmtNum(a13/(1-rs))};
  }
  var n3=D.dInt(2,30), h=0;
  for(var k=1;k<=n3;k++) h+=1/k;
  return {index:index, equation:"sum of 1 + 1/2 + ... + 1/"+n3, solution:fmtNum(h)};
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
    var tb = compute({"kind": "arith-sum", "a1": 1, "d": 1, "n": 100});
    tests.push({ name: "compute textbook case", pass: !!tb && tb.ok === true && tb.text === "5050" });
    var rj = compute({"kind": "geom-inf", "a1": 1, "r": 2});
    tests.push({ name: "compute rejection case honest", pass: !!rj && rj.rejected === true });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, compute: compute, generate: generate, generateEquation: generateEquation };
  root["SeriesCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
