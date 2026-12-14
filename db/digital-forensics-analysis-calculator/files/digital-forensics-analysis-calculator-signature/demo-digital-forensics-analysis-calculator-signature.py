"""Demo program for the Digital Forensics Analysis Calculator Database (digital-forensics-analysis-calculator-signature).
Run: python3 demo-digital-forensics-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-forensics-analysis-calculator-signature record 1: What A Digital Forensics Analysis Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    files = inp.get("files")
    if not _is_whole(files) or files < 1 or files > 1000000:
        return {"error": "The files must be a whole number from one to one million."}
    files = int(files)
    artifacts_per_file = inp.get("artifacts_per_file")
    if not _is_whole(artifacts_per_file) or artifacts_per_file < 1 or artifacts_per_file > 1000:
        return {"error": "The artifacts per file must be a whole number from one to one thousand."}
    artifacts_per_file = int(artifacts_per_file)
    flagged_pct = inp.get("flagged_pct")
    if not _is_num(flagged_pct) or flagged_pct < 0 or flagged_pct > 100:
        return {"error": "The flagged share must be a number from zero to one hundred."}
    total_artifacts = _r5(files * artifacts_per_file)
    flagged = _r5(total_artifacts * flagged_pct / 100)
    clean = _r5(total_artifacts - flagged)
    flagged_per_file = _r5(flagged / files)
    return {"files": files, "artifacts_per_file": artifacts_per_file, "flagged_pct": flagged_pct, "total_artifacts": total_artifacts, "flagged": flagged, "clean": clean, "flagged_per_file": flagged_per_file}
def _inputs_phrase(inp):
    return f"a digital forensics analysis calculator of {_fmt(inp.get('files'))} files, {_fmt(inp.get('artifacts_per_file'))} artifacts, and {_fmt(inp.get('flagged_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total artifacts are {_fmt(inp.get('files'))} times {_fmt(inp.get('artifacts_per_file'))}, which is {_fmt(res['total_artifacts'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total artifacts are {_fmt(inp.get('files'))} times {_fmt(inp.get('artifacts_per_file'))}, which is {_fmt(res['total_artifacts'])}." , f"The flagged artifacts are {_fmt(res['total_artifacts'])} times {_fmt(inp.get('flagged_pct'))} over one hundred, which is {_fmt(res['flagged'])}." , f"The clean artifacts are {_fmt(res['total_artifacts'])} minus {_fmt(res['flagged'])}, which is {_fmt(res['clean'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the flagged plus the clean is {_fmt(_r5(res['flagged'] + res['clean']))}, which is the total artifacts." 
def alt_agrees(inp, res):
    return abs(res["flagged"] + res["clean"] - res["total_artifacts"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total artifacts {_fmt(res['total_artifacts'])}", f"flagged artifacts {_fmt(res['flagged'])}", f"clean artifacts {_fmt(res['clean'])}", f"flagged artifacts per file {_fmt(res['flagged_per_file'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        files = rng.randrange(1, 1000001)
        artifacts_per_file = rng.randrange(1, 1001)
        flagged_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"files": files, "artifacts_per_file": artifacts_per_file, "flagged_pct": flagged_pct})
        if "error" not in res and res["total_artifacts"] > 10000.0:
            over += 1
    return f'100 seeded digital forensics analysis calculators: {over} with total artifacts over 10000 and {100 - over} at or under it.'

inputs = {'files': 1000, 'artifacts_per_file': 10, 'flagged_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

