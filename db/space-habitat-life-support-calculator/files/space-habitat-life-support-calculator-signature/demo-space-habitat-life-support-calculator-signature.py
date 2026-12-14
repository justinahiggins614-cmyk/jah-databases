"""Demo program for the Space Habitat Life Support Calculator Database (space-habitat-life-support-calculator-signature).
Run: python3 demo-space-habitat-life-support-calculator-signature.py
The calculator computes from the numbers given.
"""
# space-habitat-life-support-calculator-signature record 1: What A Space Habitat Life Support Calculator Is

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
    crew = inp.get("crew")
    vol = inp.get("volume")
    ch = inp.get("air_changes")
    rate = inp.get("co2_rate")
    for k, val, lo, hi in (("crew", crew, 1, 100), ("volume", vol, 10, 10000), ("air changes", ch, 0.1, 50), ("gas rate", rate, 0.1, 5)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    co2 = _r5(crew * rate * 24)
    air = _r5(vol * ch)
    o2 = _r5(crew * 0.8 * 24)
    per = _r5(vol / crew)
    return {"crew": crew, "volume": vol, "air_changes": ch, "co2_rate": rate,
            "co2_total": co2, "air_volume": air, "oxygen_total": o2, "volume_per_crew": per}
def _inputs_phrase(inp):
    return f"crew {_fmt(inp.get('crew'))}, volume {_fmt(inp.get('volume'))}, air changes {_fmt(inp.get('air_changes'))}, and gas rate {_fmt(inp.get('co2_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gas total is the crew times the gas rate times twenty-four, which is {_fmt(res['co2_total'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gas total is the crew times the gas rate times twenty-four, which is {_fmt(res['co2_total'])}." , f"The air moved is the volume times the air changes, which is {_fmt(res['air_volume'])}." , f"The oxygen is the crew times nought point eight times twenty-four, which is {_fmt(res['oxygen_total'])}." ]
def alt_line(inp, res):
    return f"Check the air moved the other way: the volume times the air changes is {_fmt(res['air_volume'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["volume"] * res["air_changes"]) - res["air_volume"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gas total {_fmt(res['co2_total'])}", f"air moved {_fmt(res['air_volume'])}", f"oxygen {_fmt(res['oxygen_total'])}", f"room per person {_fmt(res['volume_per_crew'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        crew = rng.randrange(1, 101)
        rate = rng.randrange(10, 501) / 100
        if crew * rate * 24 > 100:
            over += 1
    return f'100 seeded homes: {over} make more than a hundred of gas a day and {100 - over} make a hundred or less.'

inputs = {'crew': 6, 'volume': 500, 'air_changes': 5, 'co2_rate': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

