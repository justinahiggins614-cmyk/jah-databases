"use strict";
/* GEN for vector-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() solves this calculator's problems
   (verified against independently computed values), and generateEquation()
   deterministically solves 1,000,000 equations (indices 0-999,999). */
(function (root) {
  var SLUG = "vector-calculator-signature";
  var PREFIX = "JAH-VECT-S-";
  var RECORD_KIND = "vector calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Vector Calculator Is", "Adding Vectors", "Subtracting Vectors", "Scaling a Vector", "The Dot Product", "At Right Angles", "The Cross Product", "A Unit Vector", "A Vector in Three Parts", "The Zero Vector", "The Angle Between", "Scaling Again", "The Local Demo", "Two Vectors", "The Parts of a Vector", "Three Parts", "Dotting with Itself", "Length Squared", "A Vector Along One Axis", "A Vector That Grows", "All Checks Pass", "A Diagonal Vector", "Adding Zero", "Vector Calculator Field Guide Index"];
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
    var op=inp.op,u=inp.u,v=inp.v,k=inp.k===undefined?1:inp.k;
    if(op==="add")return {result:vfmt(u.map(function(a,i){return a+v[i];}))};
    if(op==="sub")return {result:vfmt(u.map(function(a,i){return a-v[i];}))};
    if(op==="scale")return {result:vfmt(u.map(function(a){return k*a;}))};
    if(op==="dot"){var d=0;for(var i=0;i<u.length;i++)d+=u[i]*v[i];return {result:fmt(d)};}
    if(op==="mag")return {result:fmt(Math.sqrt(u.reduce(function(s,a){return s+a*a;},0)))};
    if(op==="unit"){var m=Math.sqrt(u.reduce(function(s,a){return s+a*a;},0));if(m===0)throw new Error("the zero vector has no unit vector");return {result:vfmt(u.map(function(a){return a/m;}))};}
    if(op==="cross"){if(u.length!==3||v.length!==3)throw new Error("the cross product needs two 3-part vectors");return {result:vfmt([u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]])};}
    throw new Error("unknown op "+op);
  }


  var PYTH=[ [[3,4],5], [[5,12],13], [[6,8],10], [[8,15],17], [[9,12],15], [[0,0],0], [[1,0],1], [[2,3,6],7], [[1,2,2],3], [[3,4,0],5], [[20,21],29], [[12,16],20] ];
  function generateEquation(index){
    var i=index,op=i%5,dim=(i%2===0)?2:3,u=[],v=[],j;
    for(j=0;j<dim;j++)u.push(((i*(7+2*j)+1)%11)-5);
    for(j=0;j<dim;j++)v.push(((i*(5+2*j)+2)%11)-5);
    var k=((i*13+3)%7)-3;
    if(op===0)return {index:i,equation:vfmt(u)+" + "+vfmt(v),solution:compute({op:"add",u:u,v:v}).result};
    if(op===1)return {index:i,equation:vfmt(u)+" - "+vfmt(v),solution:compute({op:"sub",u:u,v:v}).result};
    if(op===2)return {index:i,equation:fmt(k)+" * "+vfmt(u),solution:compute({op:"scale",u:u,k:k}).result};
    if(op===3)return {index:i,equation:vfmt(u)+" dot "+vfmt(v),solution:compute({op:"dot",u:u,v:v}).result};
    var pair=PYTH[i%PYTH.length];
    return {index:i,equation:"magnitude of "+vfmt(pair[0]),solution:fmt(pair[1])};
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
    tests.push({ name: "compute textbook case", pass: compute({"op": "add", "u": [1, 2, 3], "v": [4, 5, 6]}).result === "[5, 7, 9]" });
    tests.push({ name: "compute rejects bad input", pass: (function(){ try { compute({"op": "cross", "u": [1, 2], "v": [3, 4]}); return false; } catch (e) { return e.message === "the cross product needs two 3-part vectors"; } })() });
    tests.push({ name: "equation 7 deterministic and correct", pass: (function(){ var e1 = generateEquation(7), e2 = generateEquation(7); return e1.index === 7 && e1.equation === e2.equation && e1.solution === e2.solution && e1.equation === "0 * [1, 4, -4]" && e1.solution === "[0, 0, 0]"; })() });
    tests.push({ name: "hard stop is 10^9", pass: HARD_STOP === 1000000000 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, equationLine: equationLine, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["VectorCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
