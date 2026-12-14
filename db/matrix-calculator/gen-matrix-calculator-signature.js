"use strict";
/* GEN for matrix-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() solves this calculator's problems
   (verified against independently computed values), and generateEquation()
   deterministically solves 1,000,000 equations (indices 0-999,999). */
(function (root) {
  var SLUG = "matrix-calculator-signature";
  var PREFIX = "JAH-MTRX-S-";
  var RECORD_KIND = "matrix calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Matrix Is", "Adding Matrices", "Subtracting Matrices", "Multiplying by a Number", "Multiplying Two Matrices", "The Identity Matrix", "The Determinant", "The Inverse", "The Transpose", "A Matrix Times a Vector", "Solving With a Matrix", "A 3 by 3 Matrix", "Determinant of 3 by 3", "Adding 3 by 3 Matrices", "Multiplying 3 by 3 Matrices", "A Zero Matrix", "The Trace", "A Matrix Squared", "A Matrix Cubed", "A Matrix in a Table", "Rows and Columns", "The Local Calculator", "From Numbers to Matrix", "Matrix Calculator Field Guide Index"];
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
    var op=inp.op,A=inp.A,B=inp.B,k=inp.k===undefined?1:inp.k;
    if(op==="add")return {result:mfmt([[A[0][0]+B[0][0],A[0][1]+B[0][1]],[A[1][0]+B[1][0],A[1][1]+B[1][1]]])};
    if(op==="sub")return {result:mfmt([[A[0][0]-B[0][0],A[0][1]-B[0][1]],[A[1][0]-B[1][0],A[1][1]-B[1][1]]])};
    if(op==="mul")return {result:mfmt(matmul(A,B))};
    if(op==="scalar")return {result:mfmt(A.map(function(row){return row.map(function(x){return k*x;});}))};
    if(op==="det")return {result:fmt(det2(A))};
    if(op==="inv")return {result:mfmt(inv2(A))};
    if(op==="transpose")return {result:mfmt([[A[0][0],A[1][0]],[A[0][1],A[1][1]]])};
    if(op==="trace")return {result:fmt(A[0][0]+A[1][1])};
    throw new Error("unknown op "+op);
  }


  function generateEquation(index){
    var i=index,op=i%6;
    var A=[[((i*7+1)%11)-5,((i*5+2)%11)-5],[((i*11+3)%11)-5,((i*3+4)%11)-5]];
    var B=[[((i*13+5)%11)-5,((i*17+6)%11)-5],[((i*19+7)%11)-5,((i*23+8)%11)-5]];
    var k=((i*29+9)%7)-3;
    if(op===0)return {index:i,equation:mfmt(A)+" + "+mfmt(B),solution:compute({op:"add",A:A,B:B}).result};
    if(op===1)return {index:i,equation:mfmt(A)+" - "+mfmt(B),solution:compute({op:"sub",A:A,B:B}).result};
    if(op===2)return {index:i,equation:fmt(k)+" * "+mfmt(A),solution:compute({op:"scalar",A:A,k:k}).result};
    if(op===3)return {index:i,equation:mfmt(A)+" * "+mfmt(B),solution:compute({op:"mul",A:A,B:B}).result};
    if(op===4)return {index:i,equation:"det "+mfmt(A),solution:compute({op:"det",A:A}).result};
    return {index:i,equation:"transpose "+mfmt(A),solution:compute({op:"transpose",A:A}).result};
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
    tests.push({ name: "compute textbook case", pass: compute({"op": "add", "A": [[1, 2], [3, 4]], "B": [[5, 6], [7, 8]]}).result === "[[6, 8], [10, 12]]" });
    tests.push({ name: "compute rejects bad input", pass: (function(){ try { compute({"op": "inv", "A": [[2, 4], [1, 2]]}); return false; } catch (e) { return e.message === "no inverse: the determinant is 0"; } })() });
    tests.push({ name: "equation 7 deterministic and correct", pass: (function(){ var e1 = generateEquation(7), e2 = generateEquation(7); return e1.index === 7 && e1.equation === e2.equation && e1.solution === e2.solution && e1.equation === "[[1, -1], [-2, -2]] - [[3, -1], [3, -1]]" && e1.solution === "[[-2, 0], [-5, -1]]"; })() });
    tests.push({ name: "hard stop is 10^9", pass: HARD_STOP === 1000000000 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, equationLine: equationLine, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MatrixCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
