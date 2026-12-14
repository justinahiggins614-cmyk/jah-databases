"""Demo program for the Adaptive Control Calculator Database (adaptive-control-calculator-signature).
Run: python3 demo-adaptive-control-calculator-signature.py
The calculator computes from the numbers given.
"""
# adaptive-control-calculator-signature record 1: What An Adaptive Control Calculator Is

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
    K = inp.get("gain")
    e = inp.get("control_error")
    z = inp.get("damping")
    w = inp.get("frequency")
    if not _is_num(K) or K <= 0 or K > 100:
        return {"error": "The gain must be a number greater than zero and no more than one hundred."}
    if not _is_num(e) or e <= 0 or e > 100:
        return {"error": "The error must be a number greater than zero and no more than one hundred."}
    if not _is_num(z) or z <= 0 or z >= 1:
        return {"error": "The damping ratio must be a number greater than zero and less than one."}
    if not _is_num(w) or w <= 0 or w > 100:
        return {"error": "The natural frequency must be a number greater than zero and no more than one hundred."}
    u = _r5(K * e)
    os_ = _r5(100 * math.exp(-math.pi * z / math.sqrt(1 - z * z)))
    ts = _r5(4 / (z * w))
    tp = _r5(math.pi / (w * math.sqrt(1 - z * z)))
    return {"gain": K, "control_error": e, "damping": z, "frequency": w,
            "control_effort": u, "overshoot": os_,
            "settling_time": ts, "peak_time": tp}
def _inputs_phrase(inp):
    return f"a loop with a gain of {_fmt(inp.get('gain'))}, an error of {_fmt(inp.get('control_error'))}, a damping ratio of {_fmt(inp.get('damping'))}, and a natural frequency of {_fmt(inp.get('frequency'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The control effort is {_fmt(inp.get('gain'))} times {_fmt(inp.get('control_error'))}, which is {_fmt(res['control_effort'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The control effort is {_fmt(inp.get('gain'))} times {_fmt(inp.get('control_error'))}, which is {_fmt(res['control_effort'])}." , f"The settling time is four over {_fmt(inp.get('damping'))} times {_fmt(inp.get('frequency'))}, which is {_fmt(res['settling_time'])}." , f"The peak time is pi over {_fmt(inp.get('frequency'))} times the root of one minus {_fmt(inp.get('damping'))} squared, which is {_fmt(res['peak_time'])}." ]
def alt_line(inp, res):
    return f"Check the settling time the other way: four over the damping ratio times the natural frequency is {_fmt(_r5(4 / (res['damping'] * res['frequency'])))}." 
def alt_agrees(inp, res):
    return abs(res["settling_time"] - 4 / (res["damping"] * res["frequency"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"control effort {_fmt(res['control_effort'])}", f"overshoot {_fmt(res['overshoot'])}", f"settling time {_fmt(res['settling_time'])}", f"peak time {_fmt(res['peak_time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        z = rng.randrange(10, 91) / 100
        if 100 * math.exp(-math.pi * z / math.sqrt(1 - z * z)) > 10:
            over += 1
    return f'100 seeded loops: {over} with an overshoot over ten percent and {100 - over} at or under it.'

inputs = {'gain': 2, 'control_error': 5, 'damping': 0.4, 'frequency': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

