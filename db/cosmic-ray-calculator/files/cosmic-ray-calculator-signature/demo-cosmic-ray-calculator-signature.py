"""Demo program for the Cosmic Ray Calculator Database (cosmic-ray-calculator-signature).
Run: python3 demo-cosmic-ray-calculator-signature.py
The calculator computes from the numbers given.
"""
# cosmic-ray-calculator-signature record 1: What A Cosmic Ray Calculator Is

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
    energy = inp.get("energy")
    area = inp.get("area")
    time = inp.get("time")
    if not _is_num(energy) or energy < 1 or energy > 10000:
        return {"error": "The energy must be a number in its working range."}
    if not _is_num(area) or area < 0.1 or area > 100:
        return {"error": "The area must be a number in its working range."}
    if not _is_num(time) or time < 1 or time > 1000:
        return {"error": "The time must be a number in its working range."}
    flux = _r5(1000 / energy)
    events = _r5(flux * area * time / 1000)
    rate = _r5(events / time)
    total_energy = _r5(events * energy)
    return {"energy": energy, "area": area, "time": time, "flux": flux, "events": events, "rate": rate, "total_energy": total_energy}
def _inputs_phrase(inp):
    return f"a cosmic ray of {_fmt(inp.get('energy'))} units, {_fmt(inp.get('area'))} square units and {_fmt(inp.get('time'))} time units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total energy from these inputs is {_fmt(res['total_energy'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The flux is one thousand over {_fmt(inp.get('energy'))}, which is {_fmt(res['flux'])}." , f"The events are {_fmt(res['flux'])} times {_fmt(inp.get('area'))} times {_fmt(inp.get('time'))} over one thousand, which is {_fmt(res['events'])}." , f"The rate is {_fmt(res['events'])} over {_fmt(inp.get('time'))}, which is {_fmt(res['rate'])}." ]
def alt_line(inp, res):
    return f"Check the total energy the other way: {_fmt(_r5(res['events'] * res['energy']))} from the rounded measures, which is the total energy." 
def alt_agrees(inp, res):
    return abs(res["total_energy"] - _r5(res['events'] * res['energy'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"flux {_fmt(res['flux'])}", f"events {_fmt(res['events'])}", f"rate {_fmt(res['rate'])}", f"total energy {_fmt(res['total_energy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 1000001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(100, 100001) / 100
        r = calc_compute({"energy": v0, "area": v1, "time": v2})
        if 'flux' in r and r['flux'] > 1:
            over += 1
    return f'100 seeded cosmic ray calculators: {over} with a flux over one and {100 - over} at or under it.'

inputs = {'energy': 100, 'area': 10, 'time': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

