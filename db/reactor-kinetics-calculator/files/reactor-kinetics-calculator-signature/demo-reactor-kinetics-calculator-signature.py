"""Demo program for the Reactor Kinetics Calculator Database (reactor-kinetics-calculator-signature).
Run: python3 demo-reactor-kinetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# reactor-kinetics-calculator-signature record 1: What A Reactor Kinetics Calculator Is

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
    reactivity = inp.get("reactivity")
    delayed_fraction = inp.get("delayed_fraction")
    time_s = inp.get("time_s")
    if not _is_num(reactivity) or reactivity < -0.01 or reactivity > 0.01:
        return {"error": "The reactivity must be a number from minus one hundredth to one hundredth."}
    if not _is_num(delayed_fraction) or delayed_fraction < 0.001 or delayed_fraction > 0.02:
        return {"error": "The delayed fraction must be a number from one thousandth to two hundredths."}
    if not _is_num(time_s) or time_s < 1 or time_s > 100:
        return {"error": "The time must be a number from one to one hundred."}
    period_s = _r5(0.1 / (abs(reactivity) + delayed_fraction))
    doubling_time_s = _r5(0.693 * period_s)
    power_after = _r5(math.exp(reactivity * time_s / 0.1))
    reactivity_pct = _r5(reactivity * 100)
    return {"reactivity": reactivity, "delayed_fraction": delayed_fraction, "time_s": time_s, "period_s": period_s, "doubling_time_s": doubling_time_s, "power_after": power_after, "reactivity_pct": reactivity_pct}
def _inputs_phrase(inp):
    return f"A reactor kinetics calculator with reactivity {_fmt(inp.get('reactivity'))}, delayed fraction {_fmt(inp.get('delayed_fraction'))}, time {_fmt(inp.get('time_s'))} seconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The period is nought point one over the absolute reactivity plus {_fmt(inp.get('delayed_fraction'))}, which is {_fmt(res['period_s'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The period is nought point one over the absolute reactivity plus {_fmt(inp.get('delayed_fraction'))}, which is {_fmt(res['period_s'])}.", f"The doubling time is nought point six nine three times {_fmt(res['period_s'])}, which is {_fmt(res['doubling_time_s'])}.", f"The power after the time is the exponential of {_fmt(inp.get('reactivity'))} times {_fmt(inp.get('time_s'))} over nought point one, which is {_fmt(res['power_after'])}."]
def alt_line(inp, res):
    return f"Check the period the other way: nought point one over the absolute reactivity plus the delayed fraction is {_fmt(_r5(0.1 / (abs(res['reactivity']) + res['delayed_fraction'])))}, which is the period."
def alt_agrees(inp, res):
    return abs(res['period_s'] - (0.1 / (abs(res['reactivity']) + res['delayed_fraction']))) <= 0.00001 * max(1, abs(res['period_s']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"period {_fmt(res['period_s'])}", f"doubling time {_fmt(res['doubling_time_s'])}", f"power after the time {_fmt(res['power_after'])}", f"reactivity in percent {_fmt(res['reactivity_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"reactivity": rng.randrange(-1, 2) / 100, "delayed_fraction": rng.randrange(0, 3) / 100, "time_s": rng.randrange(100, 10001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['period_s'] > 10:
            over += 1
    return f'100 seeded reactor kinetics calculators: {over} with period over 10 and {100 - over} at or under it.'

inputs = {'reactivity': 0.002, 'delayed_fraction': 0.005, 'time_s': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

