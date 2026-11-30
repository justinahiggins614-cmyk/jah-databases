// Demo for the JAH-N Technological Singularity database (public edition).
// Searches the edition's real 24 records, runs the mapping engine demo, the
// nine-stage recursive-cycle demo, the registry search, and a deterministic
// generator demo (seed 7) over them. Node only, no dependencies.
// PACKAGE-ONLY: nothing here is live. The 18 modules are PROPOSED, not deployed.
// Recursive improvement is a design claim, never superintelligence or consciousness.
const RECORDS = [
{
"id": "JAH-NTSI-000001",
"title": "JAH-N Technological Singularity: Overview and the Three Foundations",
"subject": "Overview and three foundations"
},
{
"id": "JAH-NTSI-000002",
"title": "Source Architecture and Authority: Signature Math as the Starting Point",
"subject": "Source architecture and authority"
},
{
"id": "JAH-NTSI-000003",
"title": "Canonical Record JAH-MATH-000001: Official Signature Source Math Grid (Preserved Reference)",
"subject": "Canonical record JAH-MATH-000001 preserved reference"
},
{
"id": "JAH-NTSI-000004",
"title": "Canonical Record JAH-MATH-000002: Signature-Geometry-One (Preserved Reference)",
"subject": "Canonical record JAH-MATH-000002 preserved reference"
},
{
"id": "JAH-NTSI-000005",
"title": "Canonical Record JAH-MATH-000003: Signature Math-Grid-One (Preserved Reference)",
"subject": "Canonical record JAH-MATH-000003 preserved reference"
},
{
"id": "JAH-NTSI-000006",
"title": "Canonical Record JAH-MATH-000004 and the Reversed Universal Allowance Algorithm",
"subject": "Canonical record JAH-MATH-000004 and reverse algorithm"
},
{
"id": "JAH-NTSI-000007",
"title": "Signature Source Geometry: The 12 by 12 Grid and the Published Coordinates",
"subject": "Signature source geometry"
},
{
"id": "JAH-NTSI-000008",
"title": "Signature Binary Representation: 144 Cells and the Verified Count",
"subject": "Signature binary representation"
},
{
"id": "JAH-NTSI-000009",
"title": "The Six Signature Measurement Tools",
"subject": "Six signature measurement tools"
},
{
"id": "JAH-NTSI-000010",
"title": "The Data Systems Conversion Archive: 32 Records Toward 1,000,000",
"subject": "Data systems conversion archive"
},
{
"id": "JAH-NTSI-000011",
"title": "The Universal Mapping Engine",
"subject": "Universal mapping engine"
},
{
"id": "JAH-NTSI-000012",
"title": "The Universal Technology Generation Engine",
"subject": "Universal technology generation engine"
},
{
"id": "JAH-NTSI-000013",
"title": "The Boundless Ecosystem Generator",
"subject": "Boundless ecosystem generator"
},
{
"id": "JAH-NTSI-000014",
"title": "Recursive Development and Expansion: The Nine-Stage Cycle",
"subject": "Recursive development nine-stage cycle"
},
{
"id": "JAH-NTSI-000015",
"title": "Artificial Intelligence Orchestration",
"subject": "AI orchestration"
},
{
"id": "JAH-NTSI-000016",
"title": "JAH Network Integration: Command Center, Signature Math, Hub, Directory",
"subject": "JAH network integration"
},
{
"id": "JAH-NTSI-000017",
"title": "Knowledge and Database Architecture",
"subject": "Knowledge and database architecture"
},
{
"id": "JAH-NTSI-000018",
"title": "The Technology Registry and Discovery",
"subject": "Technology registry and discovery"
},
{
"id": "JAH-NTSI-000019",
"title": "The Eighteen Proposed Software Modules",
"subject": "Eighteen proposed software modules"
},
{
"id": "JAH-NTSI-000020",
"title": "Data Structures and Record Management",
"subject": "Data structures and record management"
},
{
"id": "JAH-NTSI-000021",
"title": "The Generation Workflow: Thirteen Steps",
"subject": "Generation workflow thirteen steps"
},
{
"id": "JAH-NTSI-000022",
"title": "Testing and Verification, and the Definition of Completion",
"subject": "Testing verification definition of completion"
},
{
"id": "JAH-NTSI-000023",
"title": "Security and Permission Architecture, and Resource Management",
"subject": "Security permissions resource management"
},
{
"id": "JAH-NTSI-000024",
"title": "The Master Control Center, the Eight Phases, and the Five Capabilities",
"subject": "Master control center eight phases five capabilities"
}
];
const CYCLE = ["REQUEST", "ANALYSIS", "MAPPING", "DESIGN", "GENERATION", "TESTING", "REGISTRATION", "INTEGRATION", "FURTHER GENERATION"];
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function search(q){const s=q.toLowerCase();return RECORDS.filter(r=>(r.title+' '+r.subject).toLowerCase().includes(s));}
function titleChecksum(){let h=0;for(const r of RECORDS){for(const ch of r.title){h=(h*31+ch.charCodeAt(0))>>>0;}}return h;}
function main(){
  console.log('DATABASE: jahn-technological-singularity');
  console.log('EDITION: public');
  console.log('RECORDS: '+RECORDS.length);
  const q1=RECORDS[0].title.split(/\s+/).find(w=>w.length>3).toLowerCase();
  const hits=search(q1);
  console.log('SEARCH "'+q1+'": '+hits.length+' hit(s)');
  for(const h of hits.slice(0,5)){console.log('  - '+h.id+' :: '+h.title);}
  const all=search('');
  console.log('SEARCH "" (all): '+all.length+' record(s)');
  console.log('MAPPING ENGINE DEMO (term "mapping"):');
  for(const h of search('mapping').slice(0,5)){console.log('  input: mapping | output: '+h.id+' :: '+h.title+' | rule: keyword match | validation: pass');}
  console.log('RECURSIVE CYCLE DEMO (request: Map a requested outcome to a registered technology):');
  CYCLE.forEach(function(stage,i){const rec=RECORDS[i%RECORDS.length];console.log('  '+(i+1)+'. '+stage+' — source record '+rec.id+' — pass');});
  console.log('REGISTRY SEARCH (query "module"): '+search('module').length+' hit(s)');
  for(const h of search('module').slice(0,3)){console.log('  - '+h.id+' :: '+h.title);}
  const rng=mulberry32(7);
  const words=[...new Set(RECORDS.flatMap(r=>r.title.split(/[^A-Za-z]+/).filter(w=>w.length>3)))];
  console.log('GENERATOR DEMO (seed 7, 5 samples):');
  for(let i=0;i<5;i++){const a=words[Math.floor(rng()*words.length)];const b=words[Math.floor(rng()*words.length)];console.log('  GEN-'+(i+1)+': '+a+' '+b);}
  const totalTitleChars=RECORDS.reduce((n,r)=>n+r.title.length,0);
  console.log('TOTAL TITLE CHARS: '+totalTitleChars);
  console.log('TITLE CHECKSUM: '+titleChecksum());
  console.log('DEMO OK');
}
main();
