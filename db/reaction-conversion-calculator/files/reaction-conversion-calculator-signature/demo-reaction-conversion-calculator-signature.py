"""Demo program for the Reaction Conversion Calculator Database (reaction-conversion-calculator-signature).
Run: python3 demo-reaction-conversion-calculator-signature.py
The calculator computes from the numbers given.
"""
# reaction-conversion-calculator-signature record 1: What A Reaction Conversion Calculator Is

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
    n0 = inp.get("initial_moles")
    n = inp.get("final_moles")
    t = inp.get("time_min")
    V = inp.get("volume_l")
    if not _is_num(n0) or n0 < 0.1 or n0 > 100:
        return {"error": "The initial moles must be a number from one tenth to one hundred."}
    if not _is_num(n) or n < 0 or n > 100:
        return {"error": "The final moles must be a number from zero to one hundred."}
    if not _is_num(t) or t < 0.1 or t > 10000:
        return {"error": "The time must be a number from one tenth to ten thousand."}
    if not _is_num(V) or V < 0.1 or V > 1000:
        return {"error": "The volume must be a number from one tenth to one thousand."}
    if n > n0:
        return {"error": "The final moles must not exceed the initial moles."}
    X = _r5((n0 - n) / n0)
    reacted = _r5(n0 - n)
    rate = _r5(reacted / t)
    pervol = _r5(rate / V)
    return {"initial_moles": n0, "final_moles": n, "time_min": t,
            "volume_l": V, "conversion": X, "reacted_moles": reacted,
            "reaction_rate": rate, "rate_per_volume": pervol}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('initial_moles'))} initial moles, {_fmt(inp.get('final_moles'))} final moles, {_fmt(inp.get('time_min'))} minutes, and {_fmt(inp.get('volume_l'))} liters" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conversion is {_fmt(res['conversion'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conversion is the initial moles minus the final moles over the initial moles, which is {_fmt(res['conversion'])}." , f"The reacted moles are {_fmt(res['reacted_moles'])}, and the reaction rate is {_fmt(res['reaction_rate'])} moles per minute." , f"The rate per volume is {_fmt(res['rate_per_volume'])} moles per minute per liter." ]
def alt_line(inp, res):
    return f"Check the reacted moles the other way: the initial moles minus the final moles is {_fmt(_r5(inp.get('initial_moles') - inp.get('final_moles')))}, which is the reacted moles." 
def alt_agrees(inp, res):
    return abs(res["reacted_moles"] - (inp.get("initial_moles") - inp.get("final_moles"))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conversion {_fmt(res['conversion'])}", f"reacted moles {_fmt(res['reacted_moles'])}", f"reaction rate {_fmt(res['reaction_rate'])}", f"rate per volume {_fmt(res['rate_per_volume'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n0 = rng.randrange(1, 1001) / 10
        n = rng.randrange(0, 1001) / 10
        if n > n0:
            continue
        if (n0 - n) / n0 > 0.5:
            over += 1
    return f'100 seeded conversions: {over} convert more than half the feed and {100 - over} convert less.'

inputs = {'initial_moles': 10, 'final_moles': 4, 'time_min': 60, 'volume_l': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

