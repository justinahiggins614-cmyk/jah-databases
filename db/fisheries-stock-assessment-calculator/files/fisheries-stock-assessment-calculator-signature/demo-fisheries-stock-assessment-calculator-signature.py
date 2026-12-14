"""Demo program for the Fisheries Stock Assessment Calculator Database (fisheries-stock-assessment-calculator-signature).
Run: python3 demo-fisheries-stock-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# fisheries-stock-assessment-calculator-signature record 1: What A Fisheries Stock Assessment Calculator Is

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
    catch = inp.get("catch_tonnes")
    effort = inp.get("effort_days")
    r = inp.get("growth_rate")
    K = inp.get("carrying_capacity")
    if not _is_num(catch) or catch < 1 or catch > 1000000:
        return {"error": "The catch must be a number from one to one million."}
    if not _is_whole(effort) or effort < 1 or effort > 10000:
        return {"error": "The effort must be a whole number from one to ten thousand."}
    if not _is_num(r) or r < 0.01 or r > 2:
        return {"error": "The growth rate must be a number from one hundredth to two."}
    if not _is_num(K) or K < 100 or K > 10000000:
        return {"error": "The carrying capacity must be a number from one hundred to ten million."}
    cpue = _r5(catch / effort)
    msy = _r5(r * K / 4)
    bmsy = _r5(K / 2)
    ratio = _r5(catch / msy * 100)
    return {"catch_tonnes": catch, "effort_days": int(effort), "growth_rate": r,
            "carrying_capacity": K, "cpue": cpue, "msy": msy,
            "bmsy": bmsy, "catch_ratio_pct": ratio}
def _inputs_phrase(inp):
    return f"a fishery catching {_fmt(inp.get('catch_tonnes'))} tonnes over {_fmt(inp.get('effort_days'))} days, with a growth rate of {_fmt(inp.get('growth_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The catch per unit effort is {_fmt(inp.get('catch_tonnes'))} over {_fmt(inp.get('effort_days'))}, which is {_fmt(res['cpue'])} tonnes a day." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The catch per unit effort is {_fmt(inp.get('catch_tonnes'))} over {_fmt(inp.get('effort_days'))}, which is {_fmt(res['cpue'])} tonnes a day." , f"The maximum sustainable yield is {_fmt(inp.get('growth_rate'))} times {_fmt(inp.get('carrying_capacity'))} over four, which is {_fmt(res['msy'])} tonnes." , f"The catch ratio is {_fmt(inp.get('catch_tonnes'))} over {_fmt(res['msy'])} times one hundred, which is {_fmt(res['catch_ratio_pct'])} percent." ]
def alt_line(inp, res):
    return f"Check the yield the other way: the maximum sustainable yield times four is {_fmt(_r5(res['msy'] * 4))}, which is the growth rate times the carrying capacity." 
def alt_agrees(inp, res):
    return abs(res["msy"] * 4 - res["growth_rate"] * res["carrying_capacity"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"catch per unit effort {_fmt(res['cpue'])}", f"maximum sustainable yield {_fmt(res['msy'])}", f"biomass at maximum yield {_fmt(res['bmsy'])}", f"catch ratio {_fmt(res['catch_ratio_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 1000001)
        if c > 500:
            over += 1
    return f'100 seeded fisheries: {over} catching over five hundred tonnes and {100 - over} at or under it.'

inputs = {'catch_tonnes': 500, 'effort_days': 100, 'growth_rate': 0.4, 'carrying_capacity': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

