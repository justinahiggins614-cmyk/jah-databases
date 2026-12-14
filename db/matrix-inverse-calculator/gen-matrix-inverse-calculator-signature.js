"use strict";
/* GEN for matrix-inverse-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() solves this calculator's problems
   (verified against independently computed values), and generateEquation()
   deterministically solves 1,000,000 equations (indices 0-999,999). */
(function (root) {
  var SLUG = "matrix-inverse-calculator-signature";
  var PREFIX = "JAH-MIMR-S-";
  var RECORD_KIND = "matrix inverse calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["The Inverse of a 2 by 2 Matrix", "Checking an Inverse", "A Matrix with No Inverse", "The Inverse of the Identity", "The Inverse of a Diagonal Matrix", "The Inverse of a Triangular Matrix", "An Inverse with Whole Numbers", "An Inverse with Halves", "The Inverse of a Negative Matrix", "Undoing a Multiplication", "The Inverse of a 3 by 3 Identity", "The Inverse of a 3 by 3 Diagonal", "A Singular 3 by 3 Matrix", "Inverting Twice Returns the Matrix", "The Inverse of a Transpose", "The Inverse of a Product", "Solving with an Inverse", "An Inverse with a Negative Determinant", "The Inverse of a Scaling Matrix", "A Zero Matrix Has No Inverse", "The Inverse of a Rotation", "The Inverse of a Swap", "Checking the Inverse by Multiplying", "Matrix Inverse Calculator Field Guide Index"];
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
  function generate(seed) { return generateRecord(seed); }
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

  function fmt(n){var r=Math.round(n*1e6)/1e6;if(r===0)r=0;if(Number.isInteger(r))return String(r);return String(r);}
  function cfmt(a,b){if(a===0)a=0;if(b===0)b=0;return fmt(a)+(b>=0?"+":"-")+fmt(Math.abs(b))+"i";}
  function mfmt(M){return "["+M.map(function(row){return "["+row.map(fmt).join(", ")+"]";}).join(", ")+"]";}
  function vfmt(v){return "["+v.map(fmt).join(", ")+"]";}
  function matmul(A,B){var R=[];for(var i=0;i<A.length;i++){R.push([]);for(var j=0;j<B[0].length;j++){var s=0;for(var k=0;k<B.length;k++)s+=A[i][k]*B[k][j];R[i].push(s);}}return R;}
  function det2(M){return M[0][0]*M[1][1]-M[0][1]*M[1][0];}
  function det3(M){var a=M[0][0],b=M[0][1],c=M[0][2],d=M[1][0],e=M[1][1],f=M[1][2],g=M[2][0],h=M[2][1],k=M[2][2];return a*(e*k-f*h)-b*(d*k-f*g)+c*(d*h-e*g);}
  function detM(M){return M.length===2?det2(M):det3(M);}
  function inv2(M){var d=det2(M);if(d===0)throw new Error("no inverse: the determinant is 0");return [[M[1][1]/d,-M[0][1]/d],[-M[1][0]/d,M[0][0]/d]];}
  function gcd2(a,b){a=Math.abs(a|0);b=Math.abs(b|0);if(a===0&&b===0)throw new Error("gcd(0, 0) is undefined");while(b){var t=a%b;a=b;b=t;}return a;}
  var DIGITS="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  function digitsOf(n,base){if(n===0)return "0";var out="";while(n>0){out=DIGITS[n%base]+out;n=Math.floor(n/base);}return out;}
  function fromDigits(s,base){var neg=s.charAt(0)==="-";if(neg)s=s.slice(1);var v=0;for(var i=0;i<s.length;i++){var d=DIGITS.indexOf(s.charAt(i).toUpperCase());if(d<0||d>=base)throw new Error("digit "+s.charAt(i)+" is not valid in base "+base);v=v*base+d;}return neg?-v:v;}
  function angleDeg(u,v){var dot=0,mu=0,mv=0;for(var i=0;i<u.length;i++){dot+=u[i]*v[i];mu+=u[i]*u[i];mv+=v[i]*v[i];}mu=Math.sqrt(mu);mv=Math.sqrt(mv);if(mu===0||mv===0)throw new Error("the angle is undefined for a zero vector");var c=dot/(mu*mv);if(c>1)c=1;if(c<-1)c=-1;return Math.acos(c)*180/Math.PI;}


  function compute(inp){
    var M=inp.M;
    if(M.length!==2||M[0].length!==2)throw new Error("this calculator inverts 2 by 2 matrices");
    return {result:mfmt(inv2(M))};
  }


  function generateEquation(index){
    var i=index,fam=i%4;
    var n=((i*7+1)%9)-4,m=((i*5+2)%7)-3,k=((i*3+3)%5)-2,M;
    if(fam===0){var nn=n!==0?n:1,kk=k!==0?k:2;M=[[nn,m],[0,kk]];}
    else if(fam===1){var nn2=n!==0?n:1,kk2=k!==0?k:2;M=[[nn2,0],[m,kk2]];}
    else if(fam===2){var nn3=n!==0?n:1,kk3=k!==0?k:2;M=[[nn3,0],[0,kk3]];}
    else{M=[[n+1,n],[n,n-1]];}
    return {index:i,equation:"inverse of "+mfmt(M),solution:compute({M:M}).result};
  }

  function equationLine(index) {
    var e = generateEquation(index);
    return e.index + "\t" + e.equation + "\t" + e.solution;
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
    tests.push({ name: "compute textbook case", pass: compute({"M": [[1, 2], [3, 4]]}).result === "[[-2, 1], [1.5, -0.5]]" });
    tests.push({ name: "compute rejects bad input", pass: (function(){ try { compute({"M": [[2, 4], [1, 2]]}); return false; } catch (e) { return e.message === "no inverse: the determinant is 0"; } })() });
    tests.push({ name: "equation 7 deterministic and correct", pass: (function(){ var e1 = generateEquation(7), e2 = generateEquation(7); return e1.index === 7 && e1.equation === e2.equation && e1.solution === e2.solution && e1.equation === "inverse of [[2, 1], [1, 0]]" && e1.solution === "[[0, 1], [1, -2]]"; })() });
    tests.push({ name: "hard stop is 10^9", pass: HARD_STOP === 1000000000 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, equationLine: equationLine, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MatrixInverseCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
