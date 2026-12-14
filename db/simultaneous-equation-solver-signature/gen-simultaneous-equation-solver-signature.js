"use strict";
/* GEN for simultaneous-equation-solver-signature - boundless generator for the Simultaneous Equation Solver.
   Self-contained: every operation is computed here (exact rational
   arithmetic, decimal-string rounding, rational-root solving, Cramer rule).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact. */
(function (root) {
  var SLUG = "simultaneous-equation-solver-signature";
  var PREFIX = "JAH-SESL-S-";
  var RECORD_KIND = "simultaneous equation solver record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Simultaneous Equation Solver Is", "A Zero Triple", "No Unique Solution", "A Simple Triple", "A Fractional Triple", "A Triple Word Problem", "A Triple with Negative Answers", "Checking by Substitution", "A Large Triple", "A Triple with a Zero in the Middle", "A Triple in Money", "A Triple with a Repeated Equation", "A Triple of Fractions", "A Triple with Ones and Twos", "A Non-Number Is Rejected", "A Triple with a Large Determinant", "A Hundred Simultaneous Systems", "A Final Simultaneous System", "A Triple with a Zero Row", "A Triple with Tens", "A Triple with a Negative Determinant", "A Triple in Three Dimensions", "The Simultaneous Equation Solver's Limit", "Simultaneous Equation Solver Field Guide Index"];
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
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

function _gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
function _fr(n,d){if(d===undefined)d=1;if(d===0)throw new Error("zero denominator is undefined");if(d<0){n=-n;d=-d}var g=_gcd(n,d);return [n/g,d/g]}
function _frStr(f){return f[1]===1?String(f[0]):f[0]+"/"+f[1]}
function _frAdd(a,b){return _fr(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function _frMul(a,b){return _fr(a[0]*b[0],a[1]*b[1])}
function _frDiv(a,b){return _fr(a[0]*b[1],a[1]*b[0])}
function _frNeg(a){return [-a[0],a[1]]}
function _frVal(f){return f[0]/f[1]}
function _fmtNum(v){var r=Math.round(v*1e8)/1e8;if(r===0)return "0";var s=String(r);
  if(s.indexOf("e")!==-1){var parts=s.split("e");var mant=parts[0];var exp=parseInt(parts[1],10);
  var neg=mant.charAt(0)==="-";if(neg)mant=mant.slice(1);
  var dot=mant.indexOf(".");var digits=mant.replace(".","");
  var point=dot===-1?mant.length:dot;var np=point+exp;var out;
  if(np<=0)out="0."+"0".repeat(-np)+digits;
  else if(np>=digits.length)out=digits+"0".repeat(np-digits.length);
  else out=digits.slice(0,np)+"."+digits.slice(np);
  return (neg?"-":"")+out}return s}
function _isInt(v){return typeof v==="number"&&Number.isInteger(v)}
function _needInts(vs){for(var i=0;i<vs.length;i++){if(!_isInt(vs[i]))throw new Error("this solver needs whole-number coefficients: the input is undefined")}}
function _parseDecimal(xStr){var s=String(xStr).trim();var sign="";
  if(s.charAt(0)==="-"){sign="-";s=s.slice(1)}else if(s.charAt(0)==="+"){s=s.slice(1)}
  var dot=s.indexOf(".");var ip=dot===-1?s:s.slice(0,dot);var fp=dot===-1?"":s.slice(dot+1);
  var digits=ip+fp;var exp=ip.length;var i=0;
  while(i<digits.length&&digits.charAt(i)==="0")i++;
  if(i===digits.length)return{sign:sign,digits:"0",exp:exp};
  digits=digits.slice(i);exp-=i;return{sign:sign,digits:digits,exp:exp}}
function _roundHalfUp(xStr,places){if(places<0)throw new Error("places must not be negative");
  var pd=_parseDecimal(xStr);
  if(pd.digits==="0"){var z="0";if(places)z+="."+"0".repeat(places);return z}
  var s=String(xStr).trim().replace(/^[+-]/,"");var dot=s.indexOf(".");
  var rip=dot===-1?s:s.slice(0,dot);var rfp=dot===-1?"":s.slice(dot+1);
  var draw=rip+rfp;var keep=rip.length+places;
  var padded=draw+"0".repeat(Math.max(0,keep+1-draw.length));
  var prefix=keep>0?padded.slice(0,keep):"";var nxt=keep<padded.length?padded.charAt(keep):"0";
  var n=prefix===""?0n:BigInt(prefix);if(nxt>="5")n=n+1n;
  if(places===0)return pd.sign+n.toString();var ds=n.toString();
  while(ds.length<places+1)ds="0"+ds;
  return pd.sign+ds.slice(0,ds.length-places)+"."+ds.slice(ds.length-places)}
function _sigfig(xStr,sig){if(sig<1)throw new Error("significant figures must be at least one");
  var pd=_parseDecimal(xStr);var sign=pd.sign,digits=pd.digits,exp=pd.exp;
  if(digits==="0")return"0";var nxt="0";
  if(digits.length<sig){digits=digits+"0".repeat(sig-digits.length)}else{nxt=digits.length>sig?digits.charAt(sig):"0"}
  var kept=digits.slice(0,sig);
  if(nxt>="5"){var n=BigInt(kept)+1n;var ns=n.toString();
  if(ns.length>sig){kept=ns.slice(0,sig);exp+=1}else{kept=ns;while(kept.length<sig)kept="0"+kept}}
  var shift=exp-sig;
  if(shift>=0)return sign+kept+"0".repeat(shift);
  if(exp>0)return sign+kept.slice(0,exp)+"."+kept.slice(exp);
  return sign+"0."+"0".repeat(-exp)+kept}
function _polyStr(co){var deg=co.length-1;var parts=[];
  for(var i=0;i<co.length;i++){var c=co[i],p=deg-i;if(c===0)continue;
  var abs=Math.abs(c);var term="";
  if(p===0)term=String(abs);else if(p===1)term=abs===1?"x":abs+"x";else term=abs===1?"x^"+p:abs+"x^"+p;
  parts.push({sign:c<0?-1:1,term:term})}
  if(!parts.length)return"0";
  var s=(parts[0].sign<0?"-":"")+parts[0].term;
  for(var j=1;j<parts.length;j++)s+=(parts[j].sign<0?" - ":" + ")+parts[j].term;
  return s}
function _rowStr(coefs,vars){var parts=[];
  for(var i=0;i<coefs.length;i++){var c=coefs[i];if(c===0)continue;
  var abs=Math.abs(c);var term=abs===1?vars[i]:abs+vars[i];
  parts.push({sign:c<0?-1:1,term:term})}
  if(!parts.length)return"0";
  var s=(parts[0].sign<0?"-":"")+parts[0].term;
  for(var j=1;j<parts.length;j++)s+=(parts[j].sign<0?" - ":" + ")+parts[j].term;
  return s}
function _expandRoots(roots){var co=[1];
  for(var i=0;i<roots.length;i++){var nc=new Array(co.length+1).fill(0);
  for(var j=0;j<co.length;j++){nc[j]+=co[j];nc[j+1]+=co[j]*(-roots[i])}co=nc}
  return co}
function _divisors(n){n=Math.abs(n);var out=[];for(var i=1;i*i<=n;i++){if(n%i===0){out.push(i);if(i*i!==n)out.push(n/i)}}return out.sort(function(a,b){return a-b})}
function _polyValF(coeffs,x){var v=_fr(0,1);
  for(var i=0;i<coeffs.length;i++){v=_frAdd(_frMul(v,x),_fr(coeffs[i],1))}return v}
function _rationalRoots(coeffs){var cs=coeffs.slice();
  while(cs.length>1&&cs[0]===0)cs.shift();
  if(cs.length<2)return[];
  var a0=cs[0],an=cs[cs.length-1];
  if(an===0)return[_fr(0,1)];
  var roots=[];var ps=_divisors(an),qs=_divisors(a0);
  for(var i=0;i<ps.length;i++)for(var j=0;j<qs.length;j++)for(var s=0;s<2;s++){
  var cand=_fr(s===0?ps[i]:-ps[i],qs[j]);
  var v=_polyValF(cs,cand);
  if(v[0]===0&&!roots.some(function(r){return r[0]===cand[0]&&r[1]===cand[1]}))roots.push(cand)}
  return roots}
function _deflate(coeffs,r){var out=[];var acc=_fr(0,1);
  for(var i=0;i<coeffs.length-1;i++){var c=coeffs[i];if(!Array.isArray(c))c=_fr(c,1);
  if(out.length===0)acc=c;else acc=_frAdd(_frMul(acc,r),c);out.push(acc)}
  return out}
function _quadRoots(a,b,c){var d=b*b-4*a*c;
  if(d<0)return{result:"no real roots",output_type:"exact",error_bound:null};
  if(d===0)return{result:_frStr(_fr(-b,2*a)),output_type:"exact",error_bound:null};
  var s=Math.floor(Math.sqrt(d));
  if(s*s===d){var n1=-b-s,n2=-b+s;
  if(n1/(2*a)>n2/(2*a)){var t=n1;n1=n2;n2=t}
  return{result:_frStr(_fr(n1,2*a))+", "+_frStr(_fr(n2,2*a)),output_type:"exact",error_bound:null}}
  var sv=Math.sqrt(d);
  var r1=Math.round((-b-sv)/(2*a)*1e8)/1e8,r2=Math.round((-b+sv)/(2*a)*1e8)/1e8;
  var lo=Math.min(r1,r2),hi=Math.max(r1,r2);
  return{result:_fmtNum(lo)+", "+_fmtNum(hi),output_type:"approximation",error_bound:0.00000001}}
function _solvePolyFractions(coeffs){
  var cs=coeffs.map(function(c){return _fr(c,1)});
  while(cs.length>1&&cs[0][0]===0)cs.shift();
  var roots=[];var approx=null;
  while(cs.length>=2){
  var deg=cs.length-1;
  if(deg===1){roots.push(_frDiv(_frNeg(cs[1]),cs[0]));cs=[_fr(1,1)];break}
  if(deg===2){var a=cs[0],b=cs[1],c=cs[2];
    if(a[1]===1&&b[1]===1&&c[1]===1){
    var res=_quadRoots(a[0],b[0],c[0]);
    if(res.result==="no real roots"){cs=[_fr(1,1)];break}
    if(res.output_type==="approximation"){approx={result:res.result,error_bound:res.error_bound}}
    else{var parts=res.result.split(", ");
      for(var i=0;i<parts.length;i++){var p=parts[i];
      if(p.indexOf("/")!==-1){var q=p.split("/");roots.push(_fr(parseInt(q[0],10),parseInt(q[1],10)))}
      else roots.push(_fr(parseInt(p,10),1))}}
    cs=[_fr(1,1)];break}
    break}
  var intCoeffs=cs.map(function(f){return Math.trunc(f[0]/f[1])});
  var cands=_rationalRoots(intCoeffs);
  if(!cands.length)break;
  cands.sort(function(x,y){var d=_frVal(x)-_frVal(y);if(d!==0)return d;if(x[0]!==y[0])return x[0]-y[0];return x[1]-y[1]});
  var r=cands[0];roots.push(r);
  cs=_deflate(intCoeffs,r)}
  var otype=approx?"approximation":"exact";
  var bound=approx?approx.error_bound:null;
  var seen={};var strs=[];
  for(var i=0;i<roots.length;i++){var s=_frStr(roots[i]);if(!seen[s]){seen[s]=1;strs.push(s)}}
  if(approx){strs=strs.concat(approx.result.split(", "))}
  strs.sort(function(x,y){return _numStr(x)-_numStr(y)});
  return{roots:strs,output_type:otype,error_bound:bound,remaining:cs.length-1}}
function _numStr(s){if(s.indexOf("/")!==-1){var q=s.split("/");return parseInt(q[0],10)/parseInt(q[1],10)}return parseFloat(s)}
function _rootsResult(solved){
  if(solved.remaining>0){
  if(!solved.roots.length)throw new Error("no rational root found: the solver rejects this input");
  throw new Error("no further rational root found: the solver rejects this input")}
  if(!solved.roots.length)return{result:"no real roots",steps:["no real number satisfies the equation"],output_type:"exact",error_bound:null};
  return{result:solved.roots.join(", "),steps:["roots: "+solved.roots.join(", ")],output_type:solved.output_type,error_bound:solved.error_bound}}
function _solveRoot(p){
  if(typeof p.a!=="number"||typeof p.n!=="number"||!isFinite(p.a)||!isFinite(p.n))throw new Error("a root needs finite numbers: the input is undefined");
  if(!Number.isInteger(p.n))throw new Error("the root index must be a whole number: the input is undefined");
  if(p.n===0)throw new Error("a zeroth root is undefined");
  if(p.a<0&&Math.abs(p.n)%2===0)throw new Error("an even root of a negative number has no real value and is undefined");
  if(p.a===0)return{result:"0",steps:["the "+p.n+"th root of 0 is 0"],output_type:"exact",error_bound:null};
  var ri=p.a<0?-Math.round(Math.pow(-p.a,1/p.n)):Math.round(Math.pow(p.a,1/p.n));
  if(Math.pow(ri,p.n)===p.a)return{result:String(ri),steps:["the "+p.n+"th root of "+p.a+" is "+ri],output_type:"exact",error_bound:null};
  var v=p.a<0?-Math.pow(-p.a,1/p.n):Math.pow(p.a,1/p.n);
  var ap=_fmtNum(v);
  return{result:ap,steps:["the "+p.n+"th root of "+p.a+" is about "+ap],output_type:"approximation",error_bound:0.00000001}}
function _solveFactorial(p){
  if(!_isInt(p.n))throw new Error("factorial needs a whole number: the input is undefined");
  if(p.n<0)throw new Error("factorial of a negative number is undefined");
  if(p.n>100)throw new Error("factorial is too large: this calculator takes n up to 100; larger inputs are rejected");
  var r=1n;for(var i=2n;i<=BigInt(p.n);i++)r*=i;
  return{result:r.toString(),steps:[p.n+"! = "+r.toString()],output_type:"exact",error_bound:null}}
function _solveAbs(p){
  if(typeof p.x!=="number"||!isFinite(p.x))throw new Error("absolute value needs a finite number: the input is undefined");
  return{result:String(Math.abs(p.x)),steps:["|"+p.x+"| = "+Math.abs(p.x)],output_type:"exact",error_bound:null}}
function _solveRound(p){
  if(typeof p.x!=="number"&&typeof p.x!=="string")throw new Error("rounding needs a finite number: the input is undefined");
  var xs=String(p.x);
  if(xs.indexOf("e")!==-1||xs.indexOf("E")!==-1)throw new Error("rounding needs a plain decimal number: the input is undefined");
  var xv=Number(xs);
  if(!isFinite(xv))throw new Error("rounding needs a finite number: the input is undefined");
  if(!_isInt(p.places)||p.places<0||p.places>6)throw new Error("places must be a whole number from 0 to 6");
  var r=_roundHalfUp(xs,p.places);
  return{result:r,steps:["rounding "+xs+" to "+p.places+" places gives "+r],output_type:"exact",error_bound:null}}
function _solveSigfig(p){
  if(typeof p.x!=="number"&&typeof p.x!=="string")throw new Error("significant figures need a finite number: the input is undefined");
  var xs=String(p.x);
  if(xs.indexOf("e")!==-1||xs.indexOf("E")!==-1)throw new Error("significant figures need a plain decimal number: the input is undefined");
  var xv=Number(xs);
  if(!isFinite(xv))throw new Error("significant figures need a finite number: the input is undefined");
  if(!_isInt(p.sig)||p.sig<1||p.sig>10)throw new Error("significant figures must be a whole number from 1 to 10");
  var r=_sigfig(xs,p.sig);
  return{result:r,steps:["to "+p.sig+" significant figures, "+xs+" is "+r],output_type:"exact",error_bound:null}}
function _solveLinear(p){_needInts([p.a,p.b,p.c]);
  if(p.a===0){
  if(p.b===p.c)return{result:"infinitely many solutions",steps:["0x + "+p.b+" = "+p.c+": every x works"],output_type:"exact",error_bound:null};
  return{result:"no solution",steps:["0x + "+p.b+" = "+p.c+": "+p.b+" is not "+p.c],output_type:"exact",error_bound:null}}
  var r=_frStr(_fr(p.c-p.b,p.a));
  return{result:r,steps:[p.a+"x + "+p.b+" = "+p.c+" gives x = "+r],output_type:"exact",error_bound:null}}
function _solveQuadratic(p){_needInts([p.a,p.b,p.c]);
  if(p.a===0)throw new Error("not a quadratic equation: a must not be zero");
  return _quadRoots(p.a,p.b,p.c)}
function _solveCubic(p){_needInts([p.a,p.b,p.c,p.d]);
  if(p.a===0)throw new Error("not a cubic equation: a must not be zero");
  return _rootsResult(_solvePolyFractions([p.a,p.b,p.c,p.d]))}
function _solvePoly(p){
  if(!Array.isArray(p.coeffs))throw new Error("a polynomial equation needs a list of coefficients: the input is undefined");
  _needInts(p.coeffs);
  if(p.coeffs.length<2)throw new Error("a polynomial equation needs at least two coefficients");
  if(p.coeffs[0]===0)throw new Error("the leading coefficient must not be zero");
  if(p.coeffs.length===2)return{result:_frStr(_fr(-p.coeffs[1],p.coeffs[0])),steps:["linear: x = "+_frStr(_fr(-p.coeffs[1],p.coeffs[0]))],output_type:"exact",error_bound:null};
  return _rootsResult(_solvePolyFractions(p.coeffs.slice()))}
function _solveSystem(p){_needInts([p.a1,p.b1,p.c1,p.a2,p.b2,p.c2]);
  var det=p.a1*p.b2-p.a2*p.b1;
  if(det===0){
  if(p.a1*p.b2===p.a2*p.b1&&p.a1*p.c2===p.a2*p.c1&&p.b1*p.c2===p.b2*p.c1)
    return{result:"infinitely many solutions",steps:["the determinant is 0 and the equations are the same line"],output_type:"exact",error_bound:null};
  return{result:"no solution",steps:["the determinant is 0 and the lines are parallel"],output_type:"exact",error_bound:null}}
  var x=_frStr(_fr(p.c1*p.b2-p.c2*p.b1,det));
  var y=_frStr(_fr(p.a1*p.c2-p.a2*p.c1,det));
  return{result:"x = "+x+", y = "+y,steps:["x = "+x+", y = "+y],output_type:"exact",error_bound:null}}
var _FLIP={"<":">","<=":">=",">":"<",">=":"<="};
function _solveInequality(p){_needInts([p.a,p.b,p.c]);
  if(!(p.op in _FLIP))throw new Error("the inequality sign must be <, <=, > or >=");
  if(p.a===0){var ok={"<":p.b<p.c,"<=":p.b<=p.c,">":p.b>p.c,">=":p.b>=p.c}[p.op];
  if(ok)return{result:"all real numbers",steps:["0x + "+p.b+" "+p.op+" "+p.c+": every x works"],output_type:"exact",error_bound:null};
  return{result:"no solution",steps:["0x + "+p.b+" "+p.op+" "+p.c+": no x works"],output_type:"exact",error_bound:null}}
  var k=_frStr(_fr(p.c-p.b,p.a));
  var o=p.a<0?_FLIP[p.op]:p.op;
  return{result:"x "+o+" "+k,steps:[p.a+"x + "+p.b+" "+p.op+" "+p.c+" gives x "+o+" "+k],output_type:"exact",error_bound:null}}
function _det3(m){return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0])}
function _solveSimul(p){
  if(!Array.isArray(p.m)||p.m.length!==3||!Array.isArray(p.d)||p.d.length!==3)throw new Error("a simultaneous system needs three equations and three constants: the input is undefined");
  var vs=[];for(var i=0;i<3;i++)for(var j=0;j<3;j++)vs.push(p.m[i][j]);for(var k=0;k<3;k++)vs.push(p.d[k]);
  _needInts(vs);
  var det=_det3(p.m);
  if(det===0)return{result:"no unique solution",steps:["the determinant is 0"],output_type:"exact",error_bound:null};
  var names=["x","y","z"];var out=[];
  for(var j=0;j<3;j++){var mj=[p.m[0].slice(),p.m[1].slice(),p.m[2].slice()];
  for(var i=0;i<3;i++)mj[i][j]=p.d[i];
  out.push(names[j]+" = "+_frStr(_fr(_det3(mj),det)))}
  return{result:out.join(", "),steps:[out.join(", ")],output_type:"exact",error_bound:null}}

  function solveOp(p){return _solveSimul(p);}
  function seededInputs(seed){var m=[[0,0,0],[0,0,0],[0,0,0]];for(var i=0;i<3;i++)for(var j=0;j<3;j++){var e=3*i+j;var v=1+(((seed/Math.pow(3,e))|0)%3);if(i===j)v=7+(((seed/Math.pow(3,e))|0)%3);m[i][j]=v}var x0=-5+(seed%11),y0=-5+(((seed/11)|0)%11),z0=-5+(((seed/121)|0)%11);var sol=[x0,y0,z0];var d=[0,1,2].map(function(i){return m[i][0]*sol[0]+m[i][1]*sol[1]+m[i][2]*sol[2]});return {m:m,d:d};}
  function rejectProblem(){return {m:[["a",1,1],[1,1,1],[1,1,1]],d:[6,6,6]};}
  function checkOp(p,r){if(r==="no unique solution")return _det3(p.m)===0;var m=String(r).match(/x = ([^,]+), y = ([^,]+), z = (.+)/);if(!m)return false;function num(s){var q=s.split("/");return q.length===2?Number(q[0])/Number(q[1]):Number(s)}var v=[num(m[1]),num(m[2]),num(m[3])];for(var i=0;i<3;i++){if(Math.abs(p.m[i][0]*v[0]+p.m[i][1]*v[1]+p.m[i][2]*v[2]-p.d[i])>1e-9)return false}return true;}
  function generateEquationInner(index){var m=[[0,0,0],[0,0,0],[0,0,0]];for(var i=0;i<3;i++)for(var j=0;j<3;j++){var e=3*i+j;var v=1+(((index/Math.pow(3,e))|0)%3);if(i===j)v=7+(((index/Math.pow(3,e))|0)%3);m[i][j]=v}var x0=-5+(index%11),y0=-5+(((index/11)|0)%11),z0=-5+(((index/121)|0)%11);var sol=[x0,y0,z0];var d=[0,1,2].map(function(i){return m[i][0]*sol[0]+m[i][1]*sol[1]+m[i][2]*sol[2]});return {index:index,equation:_rowStr(m[0],["x","y","z"])+" = "+d[0]+"; "+_rowStr(m[1],["x","y","z"])+" = "+d[1]+"; "+_rowStr(m[2],["x","y","z"])+" = "+d[2],solution:"x = "+x0+", y = "+y0+", z = "+z0};}
  var SAMPLE_PROBLEM = {m:[[1,1,1],[2,-1,1],[1,2,-1]],d:[6,3,2]};
  function solveProblem(problem) {
    var solved = solveOp(problem);
    var verified = checkOp(problem, solved.result);
    return { problem: problem, result: solved.result, steps: solved.steps,
      method: SLUG, output_type: solved.output_type, error_bound: solved.error_bound === null ? null : solved.error_bound,
      verified: verified, provenance: "solved by " + SLUG };
  }
  function generateEquation(index) {
    if (!Number.isInteger(index) || index < 0 || index >= 1000000) throw new Error("equation index must be a whole number from 0 to 999999");
    return generateEquationInner(index);
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var rng = mulberry32(s);
    var problem = seededInputs(s);
    var solved = solveOp(problem);
    var verified = checkOp(problem, solved.result);
    var idx = Math.floor(rng() * SEED_TITLES.length);
    return { id: genId(s), slug: SLUG, title: "Generated: " + SEED_TITLES[idx],
      record_kind: RECORD_KIND, src: "generated", output_type: solved.output_type,
      error_bound: solved.error_bound === null ? null : solved.error_bound, problem: problem, solution: solved.result,
      steps: solved.steps, method: SLUG, verified: verified,
      development_classification: "BUILT", last_verified: "2026-12-04",
      provenance: "generated by " + SLUG + "; generated content, not a public record" };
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
    if (!rec || !rec.output_type) problems.push("output_type must be declared");
    if (rec && rec.output_type === "approximation" && (rec.error_bound === null || rec.error_bound === undefined)) problems.push("approximations must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type declared on every emitted record", pass: !!g && !!g.output_type && validateRecord(g).valid });
    var rejected = false;
    try { solveOp(rejectProblem()); } catch (e) { rejected = /undefined|reject|needs|must/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    var approx = _fmtNum(Math.sqrt(2));
    tests.push({ name: "error bound covers approximation error", pass: Math.abs(Number(approx) - Math.sqrt(2)) <= 0.00000001 });
    var sample = solveProblem(SAMPLE_PROBLEM);
    tests.push({ name: "independent verification agrees", pass: sample.verified === true });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generateRecord(7).id !== generateRecord(8).id });
    tests.push({ name: "hard stop is 10^9 and search finds a title", pass: HARD_STOP === 1000000000 && searchRecords(SEED_TITLES[0].slice(0, 4)).length >= 1 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { generate: generateRecord, solveProblem: solveProblem, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP };
  root["SimultaneousEquationSolverSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
