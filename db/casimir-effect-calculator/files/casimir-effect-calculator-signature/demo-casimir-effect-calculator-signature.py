"""Demo program for the Casimir Effect Calculator Database (casimir-effect-calculator-signature).
Run: python3 demo-casimir-effect-calculator-signature.py
The calculator computes from the numbers given.
"""
# casimir-effect-calculator-signature record 1: What A Casimir Effect Calculator Is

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
    area = inp.get("area")
    separation = inp.get("separation")
    temp = inp.get("temp")
    if not _is_num(area) or area < 0.1 or area > 100:
        return {"error": "The area must be a number in its working range."}
    if not _is_num(separation) or separation < 0.1 or separation > 100:
        return {"error": "The separation must be a number in its working range."}
    if not _is_num(temp) or temp < 0 or temp > 1000:
        return {"error": "The temperature must be a number in its working range."}
    force = _r5(area / pow(separation, 4) / 1000)
    pressure = _r5(force / area)
    energy = _r5(-force * separation / 3)
    thermal = _r5(temp * area / 1000)
    return {"area": area, "separation": separation, "temp": temp, "force": force, "pressure": pressure, "energy": energy, "thermal": thermal}
def _inputs_phrase(inp):
    return f"a Casimir effect of {_fmt(inp.get('area'))} square units, {_fmt(inp.get('separation'))} units and {_fmt(inp.get('temp'))} kelvin" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The thermal part from these inputs is {_fmt(res['thermal'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The force is {_fmt(inp.get('area'))} over {_fmt(inp.get('separation'))} to the fourth over one thousand, which is {_fmt(res['force'])}." , f"The pressure is {_fmt(res['force'])} over {_fmt(inp.get('area'))}, which is {_fmt(res['pressure'])}." , f"The energy is minus {_fmt(res['force'])} times {_fmt(inp.get('separation'))} over three, which is {_fmt(res['energy'])}." ]
def alt_line(inp, res):
    return f"Check the thermal part the other way: {_fmt(_r5(res['temp'] * res['area'] / 1000))} from the rounded measures, which is the thermal part." 
def alt_agrees(inp, res):
    return abs(res["thermal"] - _r5(res['temp'] * res['area'] / 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"force {_fmt(res['force'])}", f"pressure {_fmt(res['pressure'])}", f"energy {_fmt(res['energy'])}", f"thermal part {_fmt(res['thermal'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(0, 100001) / 100
        r = calc_compute({"area": v0, "separation": v1, "temp": v2})
        if 'force' in r and r['force'] > 0.0001:
            over += 1
    return f'100 seeded casimir effect calculators: {over} with a force over one ten-thousandth and {100 - over} at or under it.'

inputs = {'area': 10, 'separation': 2, 'temp': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

