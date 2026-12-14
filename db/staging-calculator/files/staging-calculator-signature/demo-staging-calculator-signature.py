"""Demo program for the Staging Calculator Database (staging-calculator-signature).
Run: python3 demo-staging-calculator-signature.py
The calculator computes from the numbers given.
"""
# staging-calculator-signature record 1: What A Staging Calculator Is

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
    dv1_ms = inp.get("dv1_ms")
    dv2_ms = inp.get("dv2_ms")
    exhaust_velocity_ms = inp.get("exhaust_velocity_ms")
    structural_pct = inp.get("structural_pct")
    if not _is_whole(dv1_ms) or dv1_ms < 100 or dv1_ms > 10000:
        return {"error": "The first stage delta-v must be a whole number from one hundred to ten thousand."}
    if not _is_whole(dv2_ms) or dv2_ms < 100 or dv2_ms > 10000:
        return {"error": "The second stage delta-v must be a whole number from one hundred to ten thousand."}
    if not _is_num(exhaust_velocity_ms) or exhaust_velocity_ms < 1000 or exhaust_velocity_ms > 10000:
        return {"error": "The exhaust velocity must be a number from one thousand to ten thousand."}
    if not _is_num(structural_pct) or structural_pct < 1 or structural_pct > 50:
        return {"error": "The structural share must be a number from one to fifty."}
    total_dv_ms = _r5(dv1_ms + dv2_ms)
    ratio1 = _r5(math.exp(-dv1_ms / exhaust_velocity_ms))
    ratio2 = _r5(math.exp(-dv2_ms / exhaust_velocity_ms))
    payload_fraction = _r5(ratio1 * ratio2 * (1 - structural_pct / 100))
    return {"dv1_ms": int(dv1_ms), "dv2_ms": int(dv2_ms), "exhaust_velocity_ms": exhaust_velocity_ms, "structural_pct": structural_pct, "total_dv_ms": total_dv_ms, "ratio1": ratio1, "ratio2": ratio2, "payload_fraction": payload_fraction}
def _inputs_phrase(inp):
    return f"a staging calculator with first stage delta-v {_fmt(inp.get('dv1_ms'))} metres per second, second stage delta-v {_fmt(inp.get('dv2_ms'))} metres per second, exhaust velocity {_fmt(inp.get('exhaust_velocity_ms'))} metres per second and structural share {_fmt(inp.get('structural_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From first stage delta-v {_fmt(inp.get('dv1_ms'))} metres per second, second stage delta-v {_fmt(inp.get('dv2_ms'))} metres per second, exhaust velocity {_fmt(inp.get('exhaust_velocity_ms'))} metres per second and structural share {_fmt(inp.get('structural_pct'))} percent, the total delta-v is {_fmt(res['total_dv_ms'])} metres per second." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Total delta-v is the first stage delta-v plus the second stage delta-v, which is {_fmt(res['total_dv_ms'])} metres per second." , f"First stage mass ratio is the exponential of minus the first stage delta-v over the exhaust velocity, which is {_fmt(res['ratio1'])}." , f"Second stage mass ratio is the exponential of minus the second stage delta-v over the exhaust velocity, which is {_fmt(res['ratio2'])}." ]
def alt_line(inp, res):
    return f"Check the total delta-v the other way: the first stage delta-v plus the second stage delta-v, which is {_fmt(res['dv1_ms'] + res['dv2_ms'])}." 
def alt_agrees(inp, res):
    return abs(res["total_dv_ms"] - (res['dv1_ms'] + res['dv2_ms'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total delta-v {_fmt(res['total_dv_ms'])}", f"first stage mass ratio {_fmt(res['ratio1'])}", f"second stage mass ratio {_fmt(res['ratio2'])}", f"payload fraction {_fmt(res['payload_fraction'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(100, 10001)
        if s > 3000:
            over += 1
    return f'100 seeded staging calculators: {over} above 3000 and {100 - over} at or under it.'

inputs = {'dv1_ms': 3000, 'dv2_ms': 4000, 'exhaust_velocity_ms': 3000, 'structural_pct': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

