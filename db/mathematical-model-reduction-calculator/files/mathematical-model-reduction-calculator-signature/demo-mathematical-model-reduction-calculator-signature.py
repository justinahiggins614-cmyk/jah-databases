"""Demo program for the Mathematical Model Reduction Calculator Database (mathematical-model-reduction-calculator-signature).
Run: python3 demo-mathematical-model-reduction-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-model-reduction-calculator-signature record 1: What A Mathematical Model Reduction Calculator Is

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
    states = inp.get("states")
    reduced = inp.get("reduced")
    inputs_n = inp.get("inputs_n")
    outputs_n = inp.get("outputs_n")
    if not _is_whole(states) or states < 1 or states > 10000:
        return {"error": "The state count must be a whole number from one to ten thousand."}
    if not _is_whole(reduced) or reduced < 1 or reduced > 10000:
        return {"error": "The reduced state count must be a whole number from one to ten thousand."}
    if not _is_whole(inputs_n) or inputs_n < 1 or inputs_n > 1000:
        return {"error": "The input count must be a whole number from one to one thousand."}
    if not _is_whole(outputs_n) or outputs_n < 1 or outputs_n > 1000:
        return {"error": "The output count must be a whole number from one to one thousand."}
    reduction_ratio = _r5(inp.get("states") / inp.get("reduced") if inp.get("reduced") > 0 else 0)
    kept_pct = _r5(inp.get("reduced") / inp.get("states") * 100 if inp.get("states") > 0 else 0)
    saved = _r5(max(0, inp.get("states") - inp.get("reduced")))
    total_io = _r5(inp.get("inputs_n") + inp.get("outputs_n"))
    return {"states": states, "reduced": reduced, "inputs_n": inputs_n, "outputs_n": outputs_n, "reduction_ratio": reduction_ratio, "kept_pct": kept_pct, "saved": saved, "total_io": total_io}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('states'))}, {_fmt(inp.get('reduced'))}, {_fmt(inp.get('inputs_n'))}, and {_fmt(inp.get('outputs_n'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reduction ratio is {_fmt(res['reduction_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reduction ratio is the states over the reduced states, which is {_fmt(res['reduction_ratio'])}." , f"The kept share is the reduced states over the states, times one hundred, which is {_fmt(res['kept_pct'])}." , f"The saved states are the states less the reduced states, never below zero, which is {_fmt(res['saved'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the reduction ratio times the reduced states gives {_fmt(_r5(res['reduction_ratio'] * (inp.get('reduced'))))} which is the state count." 
def alt_agrees(inp, res):
    return abs(_r5(res['reduction_ratio'] * (inp.get('reduced'))) - (inp.get('states'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reduction ratio {_fmt(res['reduction_ratio'])}", f"kept share {_fmt(res['kept_pct'])}", f"saved states {_fmt(res['saved'])}", f"total inputs and outputs {_fmt(res['total_io'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'states': rng.randrange(1, 10001), 'reduced': rng.randrange(1, 10001), 'inputs_n': rng.randrange(1, 1001), 'outputs_n': rng.randrange(1, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["reduction_ratio"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a reduction ratio above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'states': 1000, 'reduced': 50, 'inputs_n': 10, 'outputs_n': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

