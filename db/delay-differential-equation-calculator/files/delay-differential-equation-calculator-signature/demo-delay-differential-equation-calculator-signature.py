"""Demo program for the Delay Differential Equation Calculator Database (delay-differential-equation-calculator-signature).
Run: python3 demo-delay-differential-equation-calculator-signature.py
The calculator computes from the numbers given.
"""
# delay-differential-equation-calculator-signature record 1: What A Delay Differential Equation Calculator Is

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
    a = inp.get("rate")
    tau = inp.get("delay")
    t = inp.get("time")
    if not _is_num(a) or a <= 0 or a > 5:
        return {"error": "The rate must be a number greater than zero and no more than five."}
    if not _is_num(tau) or tau <= 0 or tau > 10:
        return {"error": "The delay must be a number greater than zero and no more than ten."}
    if not _is_num(t) or t <= 0 or t > 20:
        return {"error": "The time must be a number greater than zero and no more than twenty."}
    if t > 2 * tau:
        return {"error": "The time must be no more than twice the delay."}
    ytau = _r5(1 - a * tau)
    if t <= tau:
        y = _r5(1 - a * t)
        slope = _r5(-a * 1)
        phase = 1
    else:
        u = t - tau
        y = _r5(ytau - a * (u - a * u * u / 2))
        slope = _r5(-a * (1 - a * u))
        phase = 2
    return {"rate": a, "delay": tau, "time": t,
            "value": y, "value_at_delay": ytau, "slope": slope, "phase": phase}
def _inputs_phrase(inp):
    return f"a delayed fall with rate {_fmt(inp.get('rate'))}, delay {_fmt(inp.get('delay'))}, and time {_fmt(inp.get('time'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The value at the delay is one minus the rate times the delay, which is {_fmt(res['value_at_delay'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The value at the delay is one minus the rate times the delay, which is {_fmt(res['value_at_delay'])}." , f"The value follows the method of steps from the value at the delay, which is {_fmt(res['value'])}." , f"The slope is minus the rate times the value one delay earlier, which is {_fmt(res['slope'])}." ]
def alt_line(inp, res):
    return f"Check the value at the delay the other way: one minus the rate times the delay is {_fmt(_r5(1 - res['rate'] * res['delay']))}, which is the value at the delay." 
def alt_agrees(inp, res):
    return abs(res["value_at_delay"] - _r5(1 - res["rate"] * res["delay"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"value {_fmt(res['value'])}", f"value at the delay {_fmt(res['value_at_delay'])}", f"slope {_fmt(res['slope'])}", f"phase {_fmt(res['phase'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 501) / 100
        if 1 - a * 1 < 1:
            over += 1
    return f'100 seeded falls: {over} fall below the start and {100 - over} stay at or above it.'

inputs = {'rate': 0.5, 'delay': 1, 'time': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

