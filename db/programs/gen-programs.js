/* ✳ SIGNATURE — The Signature Programs Database generator. Property of Justin Addam Higgins (JAH).
   Boundless generator: produces NEW programs in the exact archive schema
   (NAME, TYPE, CATEGORY, DESCRIPTION, CAPABILITIES, LIMITATIONS, STATUS,
   VERSION, ROLE, RUNTIME, DEMO, VOICE, SIGNATURE_NUMBER, SOURCE, RELATIONSHIPS, HASH, id).
   Deterministic: same seed + version => same record. These are ORIGINAL
   synthetic programs, clearly labeled GENERATED — they describe no real
   deployed program. Every record is re-verified by an INDEPENDENT checker
   before acceptance. GEN gates: record_kind "program" (matches the manifest),
   own ID prefix JAH-PROG-, single "-signature" slug form (programs-signature
   has its own generator file). */
(function () {
  'use strict';
  var VERSION = 'jahdb-programs-1.0';
  var ID_PREFIX = 'JAH-PROG-';

  /* Program kinds offered by the page's Type select; generated records carry
     TYPE 'signature-program' (Signature-original synthetic programs) and one
     of these as CATEGORY. */
  var KINDS = ['software program', 'course', 'workshop', 'training program',
    'camp program', 'reference implementation', 'utility program'];
  var ROLES = ['PROGRAM'];

  var ADJ = ['Hearthside', 'Copperline', 'Brightfield', 'Stonebridge', 'Lumen',
    'Fernhollow', 'Blueharbor', 'Ironbark', 'Silvermere', 'Amberline'];
  var DOM = ['Recipe', 'Garden', 'Ledger', 'Chord', 'Trail', 'Sketch', 'Beacon',
    'Harbor', 'Forge', 'Meadow', 'Compass', 'Lantern'];
  var KINDW = ['Builder', 'Sorter', 'Planner', 'Tracker', 'Converter', 'Checker', 'Maker'];
  var VERB = ['plans', 'tunes', 'maps', 'tends', 'drafts', 'tracks'];
  var OBJ = ['weekly routines', 'small projects', 'daily checklists', 'seasonal tasks',
    'household budgets', 'practice drills', 'reading lists', 'workshop layouts'];

  function ri(rnd, a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(rnd, arr) { return arr[Math.floor(rnd() * arr.length)]; }

  function buildName(adj, dom, kindw) { return adj + ' ' + dom + ' ' + kindw; }
  function buildDesc(name, verb, obj, cat) {
    return 'The ' + name + ' is a ' + cat.toLowerCase() + ' that ' + verb + ' ' +
      obj + '. It runs on-device, explains every step it takes, and keeps its work in plain files.';
  }
  function buildCaps(dom, verb, obj) {
    var d = dom.toLowerCase();
    return [
      'Builds a personal ' + d + ' plan around ' + obj,
      'Explains each ' + d + ' step in plain language',
      'Remembers ' + d + ' preferences within the session',
      'Exports the finished ' + d + ' plan as plain text'
    ];
  }
  function buildLimit() {
    return 'Generated program — describes a synthetic program, not a deployed one. ' +
      'Verify important facts elsewhere.';
  }
  function buildSig(n) {
    return '1-200-' + String(1000000 + (n * 7919) % 9000000);
  }
  function buildHash(s) {
    var h1 = JAHDB.hashStr(s), h2 = JAHDB.hashStr('x' + s);
    function hx(v) {
      var out = '';
      for (var i = 0; i < 8; i++) { out = '0123456789abcdef'[(v >>> (i * 4)) & 15] + out; v = Math.floor(v / 16); }
      return out;
    }
    return 'fnv1a:' + hx(h1) + hx(h2);
  }

  function genProgram(rnd, n, opts) {
    opts = opts || {};
    var adj = pick(rnd, ADJ), dom = pick(rnd, DOM), kindw = pick(rnd, KINDW);
    var name = buildName(adj, dom, kindw);
    var cat = (opts.type && KINDS.indexOf(opts.type) >= 0) ? opts.type : pick(rnd, KINDS);
    var verb = pick(rnd, VERB), obj = pick(rnd, OBJ);
    var desc = buildDesc(name, verb, obj, cat);
    var caps = buildCaps(dom, verb, obj);
    var dlfile = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '.json';
    return {
      NAME: name, TYPE: 'signature-program', CATEGORY: cat, DESCRIPTION: desc,
      CAPABILITIES: caps, LIMITATIONS: buildLimit(),
      STATUS: 'GENERATED', VERSION: '1.0',
      ROLE: 'PROGRAM',
      RUNTIME: {
        what_you_download: 'JSON record file (human-readable) — program data, capabilities, and demo config; runs as data, not executable code',
        what_the_demo_is: 'the program rendered live in the database page from this record',
        what_the_chat_is: 'archive-aware answers generated on-device by the database AI using this program',
        works_offline: 'YES — after the page loads',
        internet_required: 'NO for the record itself; YES once to fetch the page',
        browser_only: 'NO — the JSON record is portable'
      },
      DEMO: { kind: 'synthetic', runs_in: 'database page', note: 'generated program — demo renders from the record data' },
      VOICE: { read_aloud: false, engine: 'none — text only' },
      SIGNATURE_NUMBER: buildSig(n),
      SOURCE: 'JAH Databases boundless generator jahdb-programs-1.0 (synthetic program)',
      RELATIONSHIPS: {},
      ARTIFACTS: { download: dlfile, deep_link: '#file-' + dlfile.replace(/\.json$/, ''), note: 'full record JSON download from this database' },
      _adj: adj, _dom: dom, _kindw: kindw, _verb: verb, _obj: obj,
      _type: 'signature-program', _cat: cat, _role: 'PROGRAM', _dlfile: dlfile
    };
  }

  function generate(seed, opts, rnd) {
    opts = opts || {};
    var n = (opts.baseN || 0) + seed;
    var g = genProgram(rnd, n, opts);
    var canonical = g.NAME + '|' + g.TYPE + '|' + g.CATEGORY + '|' + g.DESCRIPTION;
    var rec = {
      id: ID_PREFIX + String(n).padStart(4, '0'),
      n: n,
      NAME: g.NAME,
      TYPE: g.TYPE,
      CATEGORY: g.CATEGORY,
      DESCRIPTION: g.DESCRIPTION,
      CAPABILITIES: g.CAPABILITIES,
      LIMITATIONS: g.LIMITATIONS,
      STATUS: g.STATUS,
      VERSION: g.VERSION,
      ROLE: g.ROLE,
      RUNTIME: g.RUNTIME,
      DEMO: g.DEMO,
      VOICE: g.VOICE,
      SIGNATURE_NUMBER: g.SIGNATURE_NUMBER,
      SOURCE: g.SOURCE,
      RELATIONSHIPS: g.RELATIONSHIPS,
      ARTIFACTS: g.ARTIFACTS,
      HASH: buildHash(canonical),
      record_kind: 'program'
    };
    g._role = g.ROLE;
    g._canonical = canonical;
    rec._priv = g;
    rec._seed = seed;
    return rec;
  }

  function verify(rec) {
    var errs = [];
    var p = rec._priv;
    if (!p) return ['no private params — cannot independently verify'];
    if (rec.NAME !== buildName(p._adj, p._dom, p._kindw)) errs.push('NAME mismatch');
    if (rec.DESCRIPTION !== buildDesc(rec.NAME, p._verb, p._obj, p._cat)) errs.push('DESCRIPTION mismatch');
    var wantCaps = buildCaps(p._dom, p._verb, p._obj);
    if (!Array.isArray(rec.CAPABILITIES) || rec.CAPABILITIES.length !== 4 ||
        rec.CAPABILITIES.some(function (c, i) { return c !== wantCaps[i]; }))
      errs.push('CAPABILITIES mismatch');
    if (rec.LIMITATIONS !== buildLimit()) errs.push('LIMITATIONS mismatch');
    if (rec.TYPE !== 'signature-program' || rec.TYPE !== p._type) errs.push('bad TYPE');
    if (rec.CATEGORY !== p._cat || KINDS.indexOf(rec.CATEGORY) < 0) errs.push('bad CATEGORY');
    if (rec.SIGNATURE_NUMBER !== buildSig(rec.n)) errs.push('SIGNATURE_NUMBER mismatch');
    if (rec.HASH !== buildHash(p._canonical)) errs.push('HASH mismatch');
    if (rec.STATUS !== 'GENERATED') errs.push('STATUS must be GENERATED for synthetic programs');
    if (rec.ROLE !== 'PROGRAM' || rec.ROLE !== p._role) errs.push('ROLE mismatch');
    if (rec.record_kind !== 'program') errs.push('record_kind must be program');
    if (!rec.RUNTIME || rec.RUNTIME.what_you_download !== p.RUNTIME.what_you_download) errs.push('RUNTIME mismatch');
    if (!rec.DEMO || rec.DEMO.kind !== 'synthetic') errs.push('DEMO mismatch');
    if (!rec.ARTIFACTS || rec.ARTIFACTS.download !== p._dlfile) errs.push('ARTIFACTS mismatch');
    return errs;
  }

  function validate(rec) {
    var errs = [];
    if (!rec || typeof rec !== 'object') return { ok: false, errors: ['not an object'] };
    ['id', 'NAME', 'TYPE', 'CATEGORY', 'DESCRIPTION', 'CAPABILITIES', 'LIMITATIONS',
     'STATUS', 'VERSION', 'ROLE', 'RUNTIME', 'DEMO', 'VOICE', 'SIGNATURE_NUMBER',
     'SOURCE', 'RELATIONSHIPS', 'ARTIFACTS', 'HASH', 'record_kind'].forEach(function (k) {
      if (rec[k] === undefined || rec[k] === null || rec[k] === '') errs.push('missing field: ' + k);
    });
    if (rec.id && !/^JAH-PROG-\d{4}$/.test(rec.id)) errs.push('bad id format');
    if (!Array.isArray(rec.CAPABILITIES) || rec.CAPABILITIES.length === 0)
      errs.push('CAPABILITIES must be a non-empty array');
    if (rec._priv) errs = errs.concat(verify(rec));
    else errs.push('no private params — cannot independently verify');
    return { ok: errs.length === 0, errors: errs };
  }

  function driftCheck(rec, archiveSample) {
    var errs = [];
    (archiveSample || []).forEach(function (a) {
      var nm = a.NAME;
      if (nm && String(nm).toLowerCase().replace(/\s+/g, ' ') === String(rec.NAME).toLowerCase().replace(/\s+/g, ' '))
        errs.push('duplicate of archived program name: ' + rec.NAME);
    });
    return { ok: errs.length === 0, errors: errs };
  }

  function themedGenerate(seed, opts, rnd, themeSamples) {
    var rec = generate(seed, opts, rnd);
    if (themeSamples && themeSamples.length) {
      var t = themeSamples[Math.floor(rnd() * themeSamples.length)];
      var nums = String(JSON.stringify(t)).match(/\d+/g);
      if (nums && nums.length) {
        var rec2 = generate(seed + (parseInt(nums[0], 10) % 1000), opts,
          JAHDB.prng(JAHDB.hashStr(String(seed) + nums[0])));
        rec2.id = rec.id; rec2.n = rec.n;
        return rec2;
      }
    }
    return rec;
  }

  JAHDB.registerGenerator('programs', {
    version: VERSION,
    generate: generate,
    validate: validate,
    driftCheck: driftCheck,
    themedGenerate: themedGenerate,
    types: KINDS
  });
})();
