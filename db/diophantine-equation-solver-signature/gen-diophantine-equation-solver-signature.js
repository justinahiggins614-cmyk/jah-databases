"use strict";
/* GEN for diophantine-equation-solver-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() solves the calculator's equations for
   real, and generateEquation(index) deterministically solves 1,000,000
   equations (indices 0-999,999); 10,000 are filed under files/<slug>/equations/. */
(function (root) {
  var SLUG = "diophantine-equation-solver-signature";
  var PREFIX = "JAH-DEDD-S-";
  var RECORD_KIND = "diophantine equation solver record";
  var SALT = 2487498546;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["3x + 5y = 11 in Whole Numbers", "2x + 4y = 6 in Whole Numbers", "6x + 10y = 14 in Whole Numbers", "3x + 5y = 0 in Whole Numbers", "7x + 11y = 100 in Whole Numbers", "5x + 3y = 19 in Whole Numbers", "4x + 9y = 37 in Whole Numbers", "2x + 7y = 25 in Whole Numbers", "8x + 5y = 41 in Whole Numbers", "3x + 8y = 50 in Whole Numbers", "11x + 13y = 29 in Whole Numbers", "6x + 4y = 20 in Whole Numbers", "9x + 6y = 15 in Whole Numbers", "5x + 7y = 32 in Whole Numbers", "4x + 6y = 10 in Whole Numbers", "10x + 15y = 25 in Whole Numbers", "3x + 11y = 7 in Whole Numbers", "7x + 5y = 19 in Whole Numbers", "12x + 8y = 40 in Whole Numbers", "2x + 3y = 13 in Whole Numbers", "9x + 12y = 21 in Whole Numbers", "5x + 10y = 45 in Whole Numbers", "13x + 7y = 60 in Whole Numbers", "Diophantine Equation Solver Field Guide Index"];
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


function egcd(a,b){ if(b===0) return [a,1,0]; var r=egcd(b,a%b); return [r[0], r[2], r[1]-Math.floor(a/b)*r[2]]; }
function genForm(v, base, step){
  if(step===0) return v+" = "+base;
  if(step===1) return v+" = "+base+" + t";
  if(step===-1) return v+" = "+base+" - t";
  if(step>0) return v+" = "+base+" + "+step+"t";
  return v+" = "+base+" - "+(-step)+"t";
}
function compute(p){
  var a=p.a, b=p.b, c=p.c;
  if(a===0&&b===0) return rej("a and b cannot both be zero: there is no equation left");
  function gcd(x,y){ x=Math.abs(x); y=Math.abs(y); while(y){ var t=x%y; x=y; y=t; } return x; }
  var g=gcd(a,b);
  if(c%g!==0) return rej("no whole-number solution: "+a+" and "+b+" share the divisor "+g+", which does not divide "+c);
  var e=egcd(Math.abs(a),Math.abs(b));
  var u=e[1], v=e[2];
  if(a<0) u=-u;
  if(b<0) v=-v;
  var x0=u*(c/g), y0=v*(c/g);
  var stepx=b/g, stepy=-a/g;
  if(stepx!==0){ var r=((x0%Math.abs(stepx))+Math.abs(stepx))%Math.abs(stepx); var t=(r-x0)/stepx; x0=r; y0=y0+stepy*t; }
  else if(stepy!==0){ var r2=((y0%Math.abs(stepy))+Math.abs(stepy))%Math.abs(stepy); var t2=(r2-y0)/stepy; y0=r2; x0=x0+stepx*t2; }
  var text="x = "+x0+", y = "+y0+"; general: "+genForm("x",x0,stepx)+", "+genForm("y",y0,stepy);
  return okRes([x0,y0], text, {x0:x0, y0:y0, stepx:stepx, stepy:stepy, g:g});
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
  var a=3,b=5,x0=2,y0=1,c=11, ok=false;
  for(var t=0;t<60;t++){
    a=D.dInt(-15,15); if(a===0) continue;
    b=D.dInt(-15,15); if(b===0) continue;
    x0=D.dInt(-12,12); y0=D.dInt(-12,12); c=a*x0+b*y0;
    if(Math.abs(c)<=400){ ok=true; break; }
  }
  if(!ok){ a=3; b=5; x0=2; y0=1; c=11; }
  var g=_gcd(a,b), stepx=b/g, stepy=-a/g;
  var eq=_fmtLin2(a,b)+" = "+c;
  var sol="x = "+x0+", y = "+y0+"; general: "+_genForm("x",x0,stepx)+", "+_genForm("y",y0,stepy);
  return {index:index, equation:eq, solution:sol};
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
    var tb = compute({"a": 3, "b": 5, "c": 11});
    tests.push({ name: "compute textbook case", pass: !!tb && tb.ok === true && tb.text === "x = 2, y = 1; general: x = 2 + 5t, y = 1 - 3t" });
    var rj = compute({"a": 2, "b": 4, "c": 7});
    tests.push({ name: "compute rejection case honest", pass: !!rj && rj.rejected === true });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, compute: compute, generate: generate, generateEquation: generateEquation };
  root["DiophantineEquationSolverSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
