"""Demo program for the Harmonic Distortion Calculator Database (harmonic-distortion-calculator-signature).
Run: python3 demo-harmonic-distortion-calculator-signature.py
The calculator computes from the numbers given.
"""
# harmonic-distortion-calculator-signature record 1: What A Harmonic Distortion Calculator Is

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
    fundamental_v = inp.get("fundamental_v")
    third_v = inp.get("third_v")
    fifth_v = inp.get("fifth_v")
    if not _is_num(fundamental_v) or fundamental_v <= 0 or fundamental_v > 10000:
        return {"error": "The fundamental must be a number greater than zero and no more than ten thousand."}
    if not _is_num(third_v) or third_v < 0 or third_v > 10000:
        return {"error": "The third harmonic must be a number from zero to ten thousand."}
    if not _is_num(fifth_v) or fifth_v < 0 or fifth_v > 10000:
        return {"error": "The fifth harmonic must be a number from zero to ten thousand."}
    thd_pct = _r5(math.sqrt(third_v * third_v + fifth_v * fifth_v) / fundamental_v * 100)
    distortion_factor = _r5(1 / math.sqrt(1 + (thd_pct / 100) * (thd_pct / 100)))
    third_pct = _r5(third_v / fundamental_v * 100)
    fifth_pct = _r5(fifth_v / fundamental_v * 100)
    return {"fundamental_v": fundamental_v, "third_v": third_v, "fifth_v": fifth_v, "thd_pct": thd_pct, "distortion_factor": distortion_factor, "third_pct": third_pct, "fifth_pct": fifth_pct}
def _inputs_phrase(inp):
    return f"a harmonic distortion with {_fmt(inp.get('fundamental_v'))} volts, {_fmt(inp.get('third_v'))} volts and {_fmt(inp.get('fifth_v'))} volts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The distortion is the square root of the sum of the harmonic squares over the fundamental times a hundred, which is {_fmt(res['thd_pct'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The distortion is the square root of the sum of the harmonic squares over the fundamental times a hundred, which is {_fmt(res['thd_pct'])}" , f"The distortion factor is one over the square root of one plus the distortion over a hundred squared, which is {_fmt(res['distortion_factor'])}" , f"The third harmonic share is the third harmonic over the fundamental times a hundred, which is {_fmt(res['third_pct'])}" ]
def alt_line(inp, res):
    return f"Check the third harmonic share the other way: the third harmonic over the fundamental times a hundred is {_fmt(_r5(res['third_v'] / res['fundamental_v'] * 100))}, which is the third harmonic share." 
def alt_agrees(inp, res):
    return abs(res["third_pct"] - res["third_v"] / res["fundamental_v"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"distortion {_fmt(res['thd_pct'])}", f"distortion factor {_fmt(res['distortion_factor'])}", f"third harmonic share {_fmt(res['third_pct'])}", f"fifth harmonic share {_fmt(res['fifth_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['fundamental_v'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        d['third_v'] = rng.randrange(int(0 * 100), int(10000 * 100) + 1) / 100.0
        d['fifth_v'] = rng.randrange(int(0 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['thd_pct'] > 5.83095:
            over += 1
    return f'100 seeded harmonic distortion: {over} with distortion over {_fmt(5.83095)} and {100 - over} at or under it.'

inputs = {'fundamental_v': 100, 'third_v': 5, 'fifth_v': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

