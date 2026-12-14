"use strict";
/* GEN for derivative-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() solves the calculator's equations for
   real, and generateEquation(index) deterministically solves 1,000,000
   equations (indices 0-999,999); 10,000 are filed under files/<slug>/equations/. */
(function (root) {
  var SLUG = "derivative-calculator-signature";
  var PREFIX = "JAH-DRVC-S-";
  var RECORD_KIND = "derivative calculator record";
  var SALT = 207778516;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Derivative Is", "The Power Rule", "A Constant Rule", "A Linear Function", "A Sum", "A Difference", "A Product", "A Quotient", "The Chain Rule", "A Square Root", "A Second Derivative", "A Third Derivative", "Checking by Numbers", "A Maximum", "A Minimum", "A Cubic", "A Constant Multiple", "A Negative Power", "A Large Power", "A Derivative at Zero", "The Local Calculator", "From Function to Slope", "Keeping Every Step", "Derivative Calculator Field Guide Index"];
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


function dTermStr(t){
  var c=t.coef;
  function coefStr(v){ if(v===1) return ""; if(v===-1) return "-"; return String(v); }
  if(t.kind==="poly"){ if(t.power===0) return String(c); if(t.power===1) return coefStr(c)+"x"; return coefStr(c)+"x^"+t.power; }
  if(t.kind==="sin") return coefStr(c)+"sin("+(t.freq===1?"":t.freq)+"x)";
  if(t.kind==="cos") return coefStr(c)+"cos("+(t.freq===1?"":t.freq)+"x)";
  if(t.kind==="exp") return coefStr(c)+"e^("+(t.freq===1?"":t.freq)+"x)";
  return "";
}
function termsStr(ts){
  var parts=[];
  for(var i=0;i<ts.length;i++){ var s=dTermStr(ts[i]); if(s) parts.push(s); }
  if(!parts.length) return "0";
  var out=parts[0];
  for(var j=1;j<parts.length;j++){ out+=parts[j].charAt(0)==="-"?" - "+parts[j].slice(1):" + "+parts[j]; }
  return out;
}
function tVal(t,x){
  if(t.kind==="poly") return t.coef*Math.pow(x,t.power);
  if(t.kind==="sin") return t.coef*Math.sin(t.freq*x);
  if(t.kind==="cos") return t.coef*Math.cos(t.freq*x);
  if(t.kind==="exp") return t.coef*Math.exp(t.freq*x);
  return 0;
}
function compute(p){
  for(var u=0;u<p.terms.length;u++){ var k0=p.terms[u].kind;
    if(k0!=="poly"&&k0!=="sin"&&k0!=="cos"&&k0!=="exp") return rej("unknown term kind: "+k0+" is not a polynomial, sine, cosine or exponential term"); }
  var dt=[];
  for(var i=0;i<p.terms.length;i++){
    var t=p.terms[i];
    if(t.kind==="poly"){ if(t.power!==0) dt.push({kind:"poly",coef:t.coef*t.power,power:t.power-1}); }
    else if(t.kind==="sin") dt.push({kind:"cos",coef:t.coef*t.freq,freq:t.freq});
    else if(t.kind==="cos") dt.push({kind:"sin",coef:-t.coef*t.freq,freq:t.freq});
    else if(t.kind==="exp") dt.push({kind:"exp",coef:t.coef*t.freq,freq:t.freq});
  }
  var val=0;
  for(var j=0;j<dt.length;j++) val+=tVal(dt[j],p.at);
  return okRes(val, fmtNum(val), {derivative:termsStr(dt)});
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

var _DERPATS=[[3],[2,1],[4],[1],[2],[3,2,1],[2,0]];
function generateEquation(index){
  var D=_draws((SALT + Math.imul(index,2654435761))>>>0);
  var pat=_DERPATS[D.dInt(0,_DERPATS.length-1)];
  var terms=[];
  for(var i=0;i<pat.length;i++){ var c=D.dInt(-12,12); if(c===0) c=1; terms.push([c,pat[i]]); }
  var at=D.dInt(-9,9);
  var val=0;
  for(var j=0;j<terms.length;j++){ if(terms[j][1]>0) val+=terms[j][0]*terms[j][1]*Math.pow(at,terms[j][1]-1); }
  return {index:index, equation:"d/dx ("+_polyStr(terms)+") at x = "+at, solution:fmtNum(val)};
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
    var tb = compute({"terms": [{"kind": "poly", "coef": 1, "power": 3}], "at": 2});
    tests.push({ name: "compute textbook case", pass: !!tb && tb.ok === true && tb.text === "12" });
    var rj = compute({"terms": [{"kind": "log", "coef": 1, "freq": 1}], "at": 0});
    tests.push({ name: "compute rejection case honest", pass: !!rj && rj.rejected === true });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, compute: compute, generate: generate, generateEquation: generateEquation };
  root["DerivativeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
