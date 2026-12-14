"""Demo program for the Metallurgical Phase Transformation Calculator Database (metallurgical-phase-transformation-calculator-signature).
Run: python3 demo-metallurgical-phase-transformation-calculator-signature.py
The calculator computes from the numbers given.
"""
# metallurgical-phase-transformation-calculator-signature record 1: What A Metallurgical Phase Transformation Calculator Is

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
    k = inp.get("rate_constant")
    n = inp.get("avrami_exponent")
    t = inp.get("time")
    if not _is_num(k) or k < 0.01 or k > 0.1:
        return {"error": "The rate constant must be a number from one hundredth to one tenth."}
    if not _is_num(n) or n < 0.5 or n > 5:
        return {"error": "The Avrami exponent must be a number from one half to five."}
    if not _is_num(t) or t < 1 or t > 100:
        return {"error": "The time must be a number from one to one hundred."}
    xf = _r5(1 - math.exp(-k * t ** n))
    rem = _r5(1 - xf)
    half = _r5((math.log(2) / k) ** (1 / n))
    return {"rate_constant": k, "avrami_exponent": n, "time": t,
            "transformed_fraction": xf, "remaining_fraction": rem, "half_time": half}
def _inputs_phrase(inp):
    return f"a metal with rate constant {_fmt(inp.get('rate_constant'))}, Avrami exponent {_fmt(inp.get('avrami_exponent'))}, over {_fmt(inp.get('time'))} time" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The transformed fraction is one minus the exponential of minus the rate constant times the time to the Avrami exponent, which is {_fmt(res['transformed_fraction'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The transformed fraction is one minus the exponential of minus the rate constant {_fmt(inp.get('rate_constant'))} times the time {_fmt(inp.get('time'))} to the Avrami exponent {_fmt(inp.get('avrami_exponent'))}, which is {_fmt(res['transformed_fraction'])}." , f"The remaining fraction is one minus the transformed fraction {_fmt(res['transformed_fraction'])}, which is {_fmt(res['remaining_fraction'])}." , f"The half time is the natural log of two over the rate constant {_fmt(inp.get('rate_constant'))}, to one over the Avrami exponent {_fmt(inp.get('avrami_exponent'))}, which is {_fmt(res['half_time'])}." ]
def alt_line(inp, res):
    return f"Check the fractions the other way: the transformed plus the remaining is {_fmt(_r5(res['transformed_fraction'] + res['remaining_fraction']))}, which is one." 
def alt_agrees(inp, res):
    return abs(1 - _r5(res["transformed_fraction"] + res["remaining_fraction"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"transformed fraction {_fmt(res['transformed_fraction'])}", f"remaining fraction {_fmt(res['remaining_fraction'])}", f"half time {_fmt(res['half_time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(1, 11) / 100
        n = rng.randrange(50, 501) / 100
        t = rng.randrange(100, 10001) / 100
        xf = _r5(1 - math.exp(-k * t ** n))
        if xf > 0.5:
            over += 1
    return f'100 seeded samples: {over} over half transformed and {100 - over} at or under half.'

inputs = {'rate_constant': 0.02, 'avrami_exponent': 2, 'time': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

