"""Demo program for the Pipeline Engineering Calculator Database (pipeline-engineering-calculator-signature).
Run: python3 demo-pipeline-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# pipeline-engineering-calculator-signature record 1: What A Pipeline Engineering Calculator Is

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
    flow = inp.get("flow")
    diam = inp.get("diameter")
    leng = inp.get("length_km")
    if not _is_num(flow) or flow < 1 or flow > 10000:
        return {"error": "The flow must be a number from one to ten thousand."}
    if not _is_num(diam) or diam < 0.1 or diam > 3:
        return {"error": "The diameter must be a number from one tenth to three."}
    if not _is_num(leng) or leng < 1 or leng > 1000:
        return {"error": "The length must be a number from one to one thousand."}
    area = _r5(math.pi * diam * diam / 4)
    vel = _r5(flow / 3600 / area)
    transit = _r5(leng * 1000 / vel / 3600)
    vol = _r5(area * leng * 1000)
    return {"flow": flow, "diameter": diam, "length_km": leng,
            "area": area, "velocity": vel,
            "transit_hours": transit, "volume": vol}
def _inputs_phrase(inp):
    return f"a pipe carrying {_fmt(inp.get('flow'))} cubic metres per hour with diameter {_fmt(inp.get('diameter'))} metres over {_fmt(inp.get('length_km'))} kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The area is pi times {_fmt(inp.get('diameter'))} squared over four, which is {_fmt(res['area'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The area is pi times {_fmt(inp.get('diameter'))} squared over four, which is {_fmt(res['area'])}." , f"The velocity is {_fmt(inp.get('flow'))} over three thousand six hundred over {_fmt(res['area'])}, which is {_fmt(res['velocity'])}." , f"The transit time is {_fmt(inp.get('length_km'))} times one thousand over {_fmt(res['velocity'])} over three thousand six hundred, which is {_fmt(res['transit_hours'])}." ]
def alt_line(inp, res):
    return f"Check the length the other way: the volume over the area over one thousand is {_fmt(_r5(res['volume'] / res['area'] / 1000))}, which is the length." 
def alt_agrees(inp, res):
    return abs(res["length_km"] - res["volume"] / res["area"] / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"area {_fmt(res['area'])}", f"velocity {_fmt(res['velocity'])}", f"transit time {_fmt(res['transit_hours'])}", f"volume {_fmt(res['volume'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"flow": rng.randrange(100, 1000001) / 100, "diameter": rng.randrange(10, 301) / 100, "length_km": rng.randrange(100, 100001) / 100}
        res = calc_compute(inp)
        if res["velocity"] > 1:
            over += 1
    return f'100 seeded pipeline engineering calculators: {over} over one metre per second of velocity and {100 - over} at or under one metre per second of velocity.'

inputs = {'flow': 360, 'diameter': 0.5, 'length_km': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

