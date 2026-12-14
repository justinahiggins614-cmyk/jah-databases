"""Demo program for the Intelligence Data Fusion Calculator Database (intelligence-data-fusion-calculator-signature).
Run: python3 demo-intelligence-data-fusion-calculator-signature.py
The calculator computes from the numbers given.
"""
# intelligence-data-fusion-calculator-signature record 1: What An Intelligence Data Fusion Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    sources = inp.get("sources")
    reports = inp.get("reports")
    conflicts = inp.get("conflicts")
    fused = inp.get("fused_outputs")
    if not _is_whole(sources) or sources < 1 or sources > 1000:
        return {"error": "The sources must be a whole number from one to one thousand."}
    if not _is_whole(reports) or reports < 1 or reports > 1000000:
        return {"error": "The reports must be a whole number from one to one million."}
    if not _is_whole(conflicts) or conflicts < 0 or conflicts > reports:
        return {"error": "The conflicts must be a whole number from zero to the reports."}
    if not _is_whole(fused) or fused < 1 or fused > 1000000:
        return {"error": "The fused outputs must be a whole number from one to one million."}
    rps = _r5(reports / sources)
    crate = _r5(conflicts / reports * 100)
    fratio = _r5(fused / reports)
    cps = _r5(conflicts / sources)
    return {"sources": int(sources), "reports": int(reports),
            "conflicts": int(conflicts), "fused_outputs": int(fused),
            "reports_per_source": rps, "conflict_rate_pct": crate,
            "fusion_ratio": fratio, "conflicts_per_source": cps}
def _inputs_phrase(inp):
    return f"a fusion of {_fmt(inp.get('reports'))} reports from {_fmt(inp.get('sources'))} sources with {_fmt(inp.get('conflicts'))} conflicts into {_fmt(inp.get('fused_outputs'))} fused outputs" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reports per source are {_fmt(inp.get('reports'))} over {_fmt(inp.get('sources'))}, which is {_fmt(res['reports_per_source'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reports per source are {_fmt(inp.get('reports'))} over {_fmt(inp.get('sources'))}, which is {_fmt(res['reports_per_source'])}." , f"The conflict rate is {_fmt(inp.get('conflicts'))} over {_fmt(inp.get('reports'))} times one hundred, which is {_fmt(res['conflict_rate_pct'])}." , f"The fusion ratio is {_fmt(inp.get('fused_outputs'))} over {_fmt(inp.get('reports'))}, which is {_fmt(res['fusion_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the rate the other way: the conflict rate over one hundred times the reports is {_fmt(_r5(res['conflict_rate_pct'] / 100 * res['reports']))}, which is the conflicts." 
def alt_agrees(inp, res):
    return abs(_r5(res["conflict_rate_pct"] / 100 * res["reports"]) - res["conflicts"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reports per source {_fmt(res['reports_per_source'])}", f"conflict rate {_fmt(res['conflict_rate_pct'])}", f"fusion ratio {_fmt(res['fusion_ratio'])}", f"conflicts per source {_fmt(res['conflicts_per_source'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 1000001)
        c = rng.randrange(0, r + 1)
        if c / r * 100 > 10:
            over += 1
    return f'100 seeded fusions: {over} with a conflict rate over ten and {100 - over} at or under it.'

inputs = {'sources': 10, 'reports': 1000, 'conflicts': 50, 'fused_outputs': 800}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

