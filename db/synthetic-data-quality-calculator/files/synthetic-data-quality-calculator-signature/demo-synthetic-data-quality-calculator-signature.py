"""Demo program for the Synthetic Data Quality Calculator Database (synthetic-data-quality-calculator-signature).
Run: python3 demo-synthetic-data-quality-calculator-signature.py
The calculator computes from the numbers given.
"""
# synthetic-data-quality-calculator-signature record 1: What A Synthetic Data Quality Calculator Is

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
    real = inp.get("real_records")
    synth = inp.get("synthetic_records")
    fid = inp.get("fidelity")
    if not _is_whole(real) or real < 100 or real > 1000000:
        return {"error": "The real records must be a whole number from one hundred to one million."}
    if not _is_whole(synth) or synth < 100 or synth > 1000000:
        return {"error": "The synthetic records must be a whole number from one hundred to one million."}
    if not _is_num(fid) or fid < 0 or fid > 1:
        return {"error": "The fidelity must be a number from zero to one."}
    total = _r5(real + synth)
    share = _r5(synth / total * 100)
    score = _r5(fid * share)
    effective = _r5(real + synth * fid)
    return {"real_records": real, "synthetic_records": synth, "fidelity": fid,
            "total_records": total, "synthetic_share": share,
            "quality_score": score, "effective_records": effective}
def _inputs_phrase(inp):
    return f"a dataset with {_fmt(inp.get('real_records'))} real records and {_fmt(inp.get('synthetic_records'))} synthetic records at fidelity {_fmt(inp.get('fidelity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total records are {_fmt(inp.get('real_records'))} plus {_fmt(inp.get('synthetic_records'))}, which is {_fmt(res['total_records'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total records are {_fmt(inp.get('real_records'))} plus {_fmt(inp.get('synthetic_records'))}, which is {_fmt(res['total_records'])}." , f"The synthetic share is {_fmt(inp.get('synthetic_records'))} over {_fmt(res['total_records'])} times one hundred, which is {_fmt(res['synthetic_share'])}." , f"The quality score is {_fmt(inp.get('fidelity'))} times {_fmt(res['synthetic_share'])}, which is {_fmt(res['quality_score'])}." ]
def alt_line(inp, res):
    return f"Check the synthetic records the other way: the effective records minus the real records is {_fmt(_r5(res['effective_records'] - res['real_records']))}, which is the synthetic records times the fidelity." 
def alt_agrees(inp, res):
    return abs(res["synthetic_records"] * res["fidelity"] - (res["effective_records"] - res["real_records"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total records {_fmt(res['total_records'])}", f"synthetic share {_fmt(res['synthetic_share'])}", f"quality score {_fmt(res['quality_score'])}", f"effective records {_fmt(res['effective_records'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"real_records": rng.randrange(100, 1000001), "synthetic_records": rng.randrange(100, 1000001), "fidelity": rng.randrange(0, 101) / 100}
        res = calc_compute(inp)
        if res["total_records"] > 100000:
            over += 1
    return f'100 seeded synthetic data quality calculators: {over} over one hundred thousand records and {100 - over} at or under one hundred thousand records.'

inputs = {'real_records': 10000, 'synthetic_records': 5000, 'fidelity': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

