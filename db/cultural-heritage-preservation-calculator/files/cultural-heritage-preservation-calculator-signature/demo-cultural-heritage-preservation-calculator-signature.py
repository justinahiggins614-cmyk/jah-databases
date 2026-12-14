"""Demo program for the Cultural Heritage Preservation Calculator Database (cultural-heritage-preservation-calculator-signature).
Run: python3 demo-cultural-heritage-preservation-calculator-signature.py
The calculator computes from the numbers given.
"""
# cultural-heritage-preservation-calculator-signature record 1: What A Cultural Heritage Preservation Calculator Is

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
    sites = inp.get("sites")
    if not _is_whole(sites) or sites < 1 or sites > 10000:
        return {"error": "The sites must be a whole number from one to ten thousand."}
    artifacts = inp.get("artifacts")
    if not _is_whole(artifacts) or artifacts < 1 or artifacts > 1000000:
        return {"error": "The artifacts must be a whole number from one to one million."}
    budget_k = inp.get("budget_k")
    if not _is_num(budget_k) or budget_k < 1 or budget_k > 100000:
        return {"error": "The budget in thousands must be a number from one to one hundred thousand."}
    aps = _r5(artifacts / sites)
    bps = _r5(budget_k / sites)
    bpa = _r5(budget_k / artifacts)
    aval = _r5(budget_k * 1000 / artifacts)
    return {"sites": int(sites), "artifacts": int(artifacts), "budget_k": budget_k, "artifacts_per_site": aps, "budget_per_site": bps, "budget_per_artifact": bpa, "artifact_value": aval}
def _inputs_phrase(inp):
    return f"a heritage of {_fmt(inp.get('sites'))} sites with {_fmt(inp.get('artifacts'))} artifacts and a budget of {_fmt(inp.get('budget_k'))} thousand" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The artifacts per site are {_fmt(inp.get('artifacts'))} over {_fmt(inp.get('sites'))}, which is {_fmt(res['artifacts_per_site'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The artifacts per site are {_fmt(inp.get('artifacts'))} over {_fmt(inp.get('sites'))}, which is {_fmt(res['artifacts_per_site'])}." , f"The budget per site is {_fmt(inp.get('budget_k'))} over {_fmt(inp.get('sites'))}, which is {_fmt(res['budget_per_site'])}." , f"The artifact value is {_fmt(inp.get('budget_k'))} times one thousand over {_fmt(inp.get('artifacts'))}, which is {_fmt(res['artifact_value'])}." ]
def alt_line(inp, res):
    return f"Check the budget the other way: the budget per artifact times the artifacts are {_fmt(_r5(res['budget_per_artifact'] * res['artifacts']))}, which is the budget." 
def alt_agrees(inp, res):
    return abs(res["budget_per_artifact"] * res["artifacts"] - res["budget_k"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"artifacts per site {_fmt(res['artifacts_per_site'])}", f"budget per site {_fmt(res['budget_per_site'])}", f"budget per artifact {_fmt(res['budget_per_artifact'])}", f"artifact value {_fmt(res['artifact_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001)
        a = rng.randrange(1, 1000001)
        if a / s > 100:
            over += 1
    return f'100 seeded heritages: {over} with over one hundred artifacts per site and {100 - over} at or under one hundred.'

inputs = {'sites': 50, 'artifacts': 5000, 'budget_k': 250}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

