"""Demo program for the Endocrinology Calculator Database (endocrinology-calculator-signature).
Run: python3 demo-endocrinology-calculator-signature.py
The calculator computes from the numbers given.
"""
# endocrinology-calculator-signature record 1: What An Endocrinology Calculator Is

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
    tsh = inp.get("tsh")
    f4 = inp.get("ft4")
    f3 = inp.get("ft3")
    cor = inp.get("cortisol")
    for k, val, lo, hi in (("TSH", tsh, 0.01, 50), ("free thyroxine", f4, 0.1, 10), ("free triiodothyronine", f3, 0.1, 10), ("cortisol", cor, 1, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    ratio = _r5(f4 / f3)
    index = _r5(f4 / tsh)
    total = _r5(f4 + f3)
    cort = _r5(cor / tsh)
    return {"tsh": tsh, "ft4": f4, "ft3": f3, "cortisol": cor,
            "t4_t3_ratio": ratio, "tsh_ft4_index": index, "total_thyroid": total, "cortisol_tsh": cort}
def _inputs_phrase(inp):
    return f"signal {_fmt(inp.get('tsh'))}, free T4 {_fmt(inp.get('ft4'))}, free T3 {_fmt(inp.get('ft3'))}, and cortisol {_fmt(inp.get('cortisol'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The thyroid ratio is the free T4 over the free T3, which is {_fmt(res['t4_t3_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The thyroid ratio is the free T4 over the free T3, which is {_fmt(res['t4_t3_ratio'])}." , f"The signal index is the free T4 over the signal, which is {_fmt(res['tsh_ft4_index'])}." , f"The thyroid total is the free thyroxine plus the free triiodothyronine, which is {_fmt(res['total_thyroid'])}." ]
def alt_line(inp, res):
    return f"Check the cortisol the other way: the cortisol over the signal is {_fmt(res['cortisol_tsh'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["cortisol"] / res["tsh"]) - res["cortisol_tsh"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thyroid ratio {_fmt(res['t4_t3_ratio'])}", f"signal index {_fmt(res['tsh_ft4_index'])}", f"thyroid total {_fmt(res['total_thyroid'])}", f"cortisol over signal {_fmt(res['cortisol_tsh'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f4 = rng.randrange(10, 1001) / 100
        f3 = rng.randrange(10, 1001) / 100
        if f4 / f3 > 3:
            over += 1
    return f'100 seeded glands: {over} carry a thyroid ratio above three and {100 - over} carry three or less.'

inputs = {'tsh': 2, 'ft4': 1.2, 'ft3': 0.3, 'cortisol': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

