"""Demo program for the Brain Connectivity Calculator Database (brain-connectivity-calculator-signature).
Run: python3 demo-brain-connectivity-calculator-signature.py
The calculator computes from the numbers given.
"""
# brain-connectivity-calculator-signature record 1: What A Brain Connectivity Calculator Is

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
    ab = inp.get("corr_ab")
    bc = inp.get("corr_bc")
    ac = inp.get("corr_ac")
    th = inp.get("threshold")
    for k, val, lo, hi in (("link A B", ab, -100, 100), ("link B C", bc, -100, 100), ("link A C", ac, -100, 100), ("threshold", th, 0, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    mean = _r5((ab + bc + ac) / 3)
    strong = max(ab, bc, ac)
    weak = min(ab, bc, ac)
    cnt = (1 if abs(ab) >= th else 0) + (1 if abs(bc) >= th else 0) + (1 if abs(ac) >= th else 0)
    dens = _r5(cnt / 3 * 100)
    return {"corr_ab": ab, "corr_bc": bc, "corr_ac": ac, "threshold": th,
            "mean_connectivity": mean, "strongest_link": strong, "weakest_link": weak, "density_pct": dens}
def _inputs_phrase(inp):
    return f"links {_fmt(inp.get('corr_ab'))}, {_fmt(inp.get('corr_bc'))}, and {_fmt(inp.get('corr_ac'))}, with bar {_fmt(inp.get('threshold'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean link is the three links added over three, which is {_fmt(res['mean_connectivity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean link is the three links added over three, which is {_fmt(res['mean_connectivity'])}." , f"The strongest link is {_fmt(res['strongest_link'])} and the weakest is {_fmt(res['weakest_link'])}." , f"The density is the count that clears the bar over three times one hundred, which is {_fmt(res['density_pct'])}." ]
def alt_line(inp, res):
    return f"Check the strongest the other way: the greatest of the three links is {_fmt(res['strongest_link'])}." 
def alt_agrees(inp, res):
    return max(res["corr_ab"], res["corr_bc"], res["corr_ac"]) == res["strongest_link"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean link {_fmt(res['mean_connectivity'])}", f"strongest link {_fmt(res['strongest_link'])}", f"weakest link {_fmt(res['weakest_link'])}", f"density {_fmt(res['density_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ab = rng.randrange(-100, 101)
        bc = rng.randrange(-100, 101)
        ac = rng.randrange(-100, 101)
        if (ab + bc + ac) / 3 > 0:
            over += 1
    return f'100 seeded brains: {over} carry a positive mean link and {100 - over} carry zero or less.'

inputs = {'corr_ab': 40, 'corr_bc': 30, 'corr_ac': 20, 'threshold': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

