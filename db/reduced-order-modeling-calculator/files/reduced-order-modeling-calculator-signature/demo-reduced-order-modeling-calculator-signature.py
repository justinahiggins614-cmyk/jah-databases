"""Demo program for the Reduced-Order Modeling Calculator Database (reduced-order-modeling-calculator-signature).
Run: python3 demo-reduced-order-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# reduced-order-modeling-calculator-signature record 1: What A Reduced-Order Modeling Calculator Is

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
    full_order = inp.get("full_order")
    reduced_order = inp.get("reduced_order")
    modes = inp.get("modes")
    err = inp.get("err")
    if not _is_whole(full_order) or full_order < 1 or full_order > 10000:
        return {"error": "The full order must be a whole number from one to ten thousand."}
    if not _is_whole(reduced_order) or reduced_order < 1 or reduced_order > 10000:
        return {"error": "The reduced order must be a whole number from one to ten thousand."}
    if not _is_whole(modes) or modes < 1 or modes > 1000:
        return {"error": "The mode count must be a whole number from one to one thousand."}
    if not _is_num(err) or err < 0 or err > 100:
        return {"error": "The error must be a number from zero to one hundred."}
    reduction_factor = _r5(inp.get("full_order") / inp.get("reduced_order") if inp.get("reduced_order") > 0 else 0)
    kept_pct = _r5(inp.get("reduced_order") / inp.get("full_order") * 100 if inp.get("full_order") > 0 else 0)
    modes_per_order = _r5(inp.get("modes") / inp.get("reduced_order") if inp.get("reduced_order") > 0 else 0)
    error_per_mode = _r5(inp.get("err") / inp.get("modes") if inp.get("modes") > 0 else 0)
    return {"full_order": full_order, "reduced_order": reduced_order, "modes": modes, "err": err, "reduction_factor": reduction_factor, "kept_pct": kept_pct, "modes_per_order": modes_per_order, "error_per_mode": error_per_mode}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('full_order'))}, {_fmt(inp.get('reduced_order'))}, {_fmt(inp.get('modes'))}, and {_fmt(inp.get('err'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reduction factor is {_fmt(res['reduction_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reduction factor is the full order over the reduced order, which is {_fmt(res['reduction_factor'])}." , f"The kept share is the reduced order over the full order, times one hundred, which is {_fmt(res['kept_pct'])}." , f"The modes per order are the modes over the reduced order, which is {_fmt(res['modes_per_order'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the reduction factor times the reduced order gives {_fmt(_r5(res['reduction_factor'] * (inp.get('reduced_order'))))} which is the full order." 
def alt_agrees(inp, res):
    return abs(_r5(res['reduction_factor'] * (inp.get('reduced_order'))) - (inp.get('full_order'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reduction factor {_fmt(res['reduction_factor'])}", f"kept share {_fmt(res['kept_pct'])}", f"modes per order {_fmt(res['modes_per_order'])}", f"error per mode {_fmt(res['error_per_mode'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'full_order': rng.randrange(1, 10001), 'reduced_order': rng.randrange(1, 10001), 'modes': rng.randrange(1, 1001), 'err': rng.randrange(0, 10001) / 100}
        res = calc_compute(vs)
        if "error" not in res and res["reduction_factor"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a reduction factor above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'full_order': 1000, 'reduced_order': 20, 'modes': 10, 'err': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

