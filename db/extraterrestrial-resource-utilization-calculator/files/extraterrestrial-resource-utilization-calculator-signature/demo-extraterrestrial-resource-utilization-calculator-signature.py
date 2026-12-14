"""Demo program for the Extraterrestrial Resource Utilization Calculator Database (extraterrestrial-resource-utilization-calculator-signature).
Run: python3 demo-extraterrestrial-resource-utilization-calculator-signature.py
The calculator computes from the numbers given.
"""
# extraterrestrial-resource-utilization-calculator-signature record 1: What An Extraterrestrial Resource Utilization Calculator Is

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
    reg = inp.get("regolith")
    wc = inp.get("water_content")
    eff = inp.get("efficiency")
    epk = inp.get("energy_per_kg")
    for k, val, lo, hi in (("regolith", reg, 100, 100000), ("water content", wc, 0.1, 20), ("efficiency", eff, 1, 100), ("energy per kg", epk, 1, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    yld = _r5(reg * wc / 100 * eff / 100)
    energy = _r5(yld * epk)
    oxy = _r5(yld * 0.89)
    rem = _r5(reg - yld)
    return {"regolith": reg, "water_content": wc, "efficiency": eff, "energy_per_kg": epk,
            "water_yield": yld, "energy_needed": energy, "oxygen_yield": oxy, "remaining_regolith": rem}
def _inputs_phrase(inp):
    return f"rock {_fmt(inp.get('regolith'))}, water share {_fmt(inp.get('water_content'))}, yield {_fmt(inp.get('efficiency'))}, and energy {_fmt(inp.get('energy_per_kg'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The water won is the rock times the water share over one hundred times the yield over one hundred, which is {_fmt(res['water_yield'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The water won is the rock times the water share over one hundred times the yield over one hundred, which is {_fmt(res['water_yield'])}." , f"The energy is the water won times the energy per measure, which is {_fmt(res['energy_needed'])}." , f"The oxygen is the water won times nought point eight nine, which is {_fmt(res['oxygen_yield'])}." ]
def alt_line(inp, res):
    return f"Check the energy the other way: the water won times the energy per measure is {_fmt(res['energy_needed'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["water_yield"] * res["energy_per_kg"]) - res["energy_needed"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"water won {_fmt(res['water_yield'])}", f"energy {_fmt(res['energy_needed'])}", f"oxygen {_fmt(res['oxygen_yield'])}", f"rock left {_fmt(res['remaining_regolith'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        reg = rng.randrange(10000, 10000001) / 100
        wc = rng.randrange(10, 2001) / 100
        eff = rng.randrange(100, 10001) / 100
        if reg * wc / 100 * eff / 100 > 50:
            over += 1
    return f'100 seeded digs: {over} win more than fifty of water and {100 - over} win fifty or less.'

inputs = {'regolith': 1000, 'water_content': 5, 'efficiency': 50, 'energy_per_kg': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

