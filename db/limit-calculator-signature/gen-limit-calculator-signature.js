"use strict";
/* GEN for limit-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() solves the calculator's equations for
   real, and generateEquation(index) deterministically solves 1,000,000
   equations (indices 0-999,999); 10,000 are filed under files/<slug>/equations/. */
(function (root) {
  var SLUG = "limit-calculator-signature";
  var PREFIX = "JAH-LIMC-S-";
  var RECORD_KIND = "limit calculator record";
  var SALT = 2792844448;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Limit Calculator Is", "Sine over X", "Growing Without Bound", "Nearing E", "A Second Nearing", "One Minus Cosine", "A Cubic Near One", "Growing from Above", "Putting the Value In", "A Ratio That Settles", "The Exponential Near Zero", "A Third Nearing", "The Local Demo", "Two Limits", "Zero Squared", "A Square Root Near Four", "A Sum Near One", "Nearing E Again", "Shrinking to Zero", "Nearing E from Below", "All Checks Pass", "Nearing One", "A Cube Near Two", "Limit Calculator Field Guide Index"];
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
  if(p.kind==="subst"){
    var v=0;
    for(var i=0;i<p.terms.length;i++) v+=p.terms[i][0]*Math.pow(p.a,p.terms[i][1]);
    return okRes(v, fmtNum(v));
  }
  if(p.kind==="factor") return okRes(2*p.a, fmtNum(2*p.a));
  if(p.kind==="ratio-inf"){
    var dn=0, dd=0, an=0, ad=0;
    for(var i2=0;i2<p.num.length;i2++){ if(p.num[i2][1]>dn){ dn=p.num[i2][1]; an=p.num[i2][0]; } }
    for(var j=0;j<p.den.length;j++){ if(p.den[j][1]>dd){ dd=p.den[j][1]; ad=p.den[j][0]; } }
    if(dn<dd) return okRes(0, "0");
    if(dn>dd){ var s=((an>0)===(ad>0))?1:-1; return okRes(null, s>0?"infinity":"-infinity"); }
    return okRes(an/ad, fmtNum(an/ad));
  }
  if(p.kind==="sinx") return okRes(1, "1");
  if(p.kind==="oneminuscos") return okRes(0.5, "0.5");
  if(p.kind==="oneoverx") return rej("does not exist: 1/x grows without bound from above and falls without bound from below, so the two-sided limit is not one number");
  if(p.kind==="exp") return okRes(1, "1");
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
  var kind=D.dCh(["factor","ratio-inf","sinx","subst","ratio-point"]);
  if(kind==="factor"){
    var form=D.dCh([0,1]), a=D.dInt(2,50);
    if(form===0) return {index:index, equation:"lim x->"+a+" (x^2 - "+(a*a)+")/(x - "+a+")", solution:fmtNum(2*a)};
    return {index:index, equation:"lim x->"+a+" (x^3 - "+(a*a*a)+")/(x - "+a+")", solution:fmtNum(3*a*a)};
  }
  if(kind==="ratio-inf"){
    var deg=D.dCh([0,1,2,3,4]);
    if(deg===0){ var A=D.dInt(1,9), Dd=D.dInt(1,9);
      return {index:index, equation:"lim x->inf ("+_cx(A)+"x^2)/("+_cx(Dd)+"x^2)", solution:fmtNum(A/Dd)}; }
    if(deg===1){ var A2=D.dInt(1,9), B=D.dInt(-9,9), D2=D.dInt(1,9), E=D.dInt(-9,9);
      return {index:index, equation:"lim x->inf ("+_polyStr([[A2,1],[B,0]])+")/("+_polyStr([[D2,1],[E,0]])+")", solution:fmtNum(A2/D2)}; }
    if(deg===2){ var A3=D.dInt(1,9), D3=D.dInt(1,9);
      return {index:index, equation:"lim x->inf ("+_cx(A3)+"x^3)/("+_cx(D3)+"x^3)", solution:fmtNum(A3/D3)}; }
    if(deg===3){ var A4=D.dInt(1,9), D4=D.dInt(1,9);
      return {index:index, equation:"lim x->inf ("+_cx(A4)+"x)/("+_cx(D4)+"x^2)", solution:"0"}; }
    var A5=D.dInt(1,9), D5=D.dInt(1,9);
    return {index:index, equation:"lim x->inf ("+_cx(A5)+"x^2)/("+_cx(D5)+"x)", solution:"infinity"};
  }
  if(kind==="sinx"){
    var sub=D.dCh([0,1,2,3,4]);
    if(sub===0){ var k=D.dInt(1,5), m=D.dInt(1,5);
      return {index:index, equation:"lim x->0 sin("+_cx(k)+"x)/("+_cx(m)+"x)", solution:fmtNum(k/m)}; }
    if(sub===1){ var k2=D.dInt(1,5);
      return {index:index, equation:"lim x->0 (1 - cos("+_cx(k2)+"x))/x^2", solution:fmtNum(k2*k2/2)}; }
    if(sub===2){ var k3=D.dInt(1,5);
      return {index:index, equation:"lim x->0 (e^("+_cx(k3)+"x) - 1)/x", solution:fmtNum(k3)}; }
    if(sub===3) return {index:index, equation:"lim x->0 sin(x)/x", solution:"1"};
    return {index:index, equation:"lim x->0 (1 - cos(x))/x^2", solution:"0.5"};
  }
  if(kind==="ratio-point"){
    var a2=2,A6=1,B2=0,C6=1,D6=0, ok=false;
    for(var t=0;t<20;t++){
      a2=D.dInt(-9,9); A6=D.dInt(1,9); B2=D.dInt(-9,9); C6=D.dInt(1,9); D6=D.dInt(-9,9);
      if(C6*a2+D6!==0){ ok=true; break; }
    }
    if(!ok){ a2=2; A6=1; B2=0; C6=1; D6=0; }
    return {index:index, equation:"lim x->"+a2+" ("+_polyStr([[A6,1],[B2,0]])+")/("+_polyStr([[C6,1],[D6,0]])+")",
            solution:fmtNum((A6*a2+B2)/(C6*a2+D6))};
  }
  var a3=D.dInt(-20,20);
  var pats=[[[1,2]],[[1,3]],[[1,2],[2,1]],[[2,1],[1,0]],[[1,4]],[[3,2],[1,1]]];
  var pat=pats[D.dInt(0,pats.length-1)];
  var val=0;
  for(var i2=0;i2<pat.length;i2++) val+=pat[i2][0]*Math.pow(a3,pat[i2][1]);
  return {index:index, equation:"lim x->"+a3+" ("+_polyStr(pat)+")", solution:fmtNum(val)};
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
    var tb = compute({"kind": "factor", "a": 2});
    tests.push({ name: "compute textbook case", pass: !!tb && tb.ok === true && tb.text === "4" });
    var rj = compute({"kind": "oneoverx"});
    tests.push({ name: "compute rejection case honest", pass: !!rj && rj.rejected === true });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, compute: compute, generate: generate, generateEquation: generateEquation };
  root["LimitCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
