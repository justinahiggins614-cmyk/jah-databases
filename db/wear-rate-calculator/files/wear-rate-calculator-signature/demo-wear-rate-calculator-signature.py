"""Demo program for the Wear Rate Calculator Database (wear-rate-calculator-signature).
Run: python3 demo-wear-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# wear-rate-calculator-signature record 1: What A Wear Rate Calculator Is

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
    vol = inp.get("volume_loss_mm3")
    load = inp.get("load_n")
    dist = inp.get("distance_m")
    den = inp.get("density")
    if not _is_num(vol) or vol < 0 or vol > 100000:
        return {"error": "The volume lost must be a number from zero to one hundred thousand."}
    if not _is_num(load) or load < 0.1 or load > 100000:
        return {"error": "The load must be a number from one tenth to one hundred thousand."}
    if not _is_num(dist) or dist < 1 or dist > 100000:
        return {"error": "The sliding distance must be a number from one to one hundred thousand."}
    if not _is_num(den) or den < 0.1 or den > 100:
        return {"error": "The density must be a number from one tenth to one hundred."}
    rate = _r5(vol / dist)
    spec = _r5(vol / (load * dist))
    mass = _r5(vol * den)
    return {"volume_loss_mm3": vol, "load_n": load, "distance_m": dist, "density": den,
            "wear_rate": rate, "specific_wear_rate": spec, "mass_loss_mg": mass}
def _inputs_phrase(inp):
    return f"a part that lost {_fmt(inp.get('volume_loss_mm3'))} cubic millimetres under {_fmt(inp.get('load_n'))} load over {_fmt(inp.get('distance_m'))} metres, density {_fmt(inp.get('density'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wear rate is the volume lost over the sliding distance, which is {_fmt(res['wear_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wear rate is the volume lost {_fmt(inp.get('volume_loss_mm3'))} over the sliding distance {_fmt(inp.get('distance_m'))}, which is {_fmt(res['wear_rate'])}." , f"The specific wear rate is the volume lost {_fmt(inp.get('volume_loss_mm3'))} over the load {_fmt(inp.get('load_n'))} times the sliding distance {_fmt(inp.get('distance_m'))}, which is {_fmt(res['specific_wear_rate'])}." , f"The mass lost is the volume lost {_fmt(inp.get('volume_loss_mm3'))} times the density {_fmt(inp.get('density'))}, which is {_fmt(res['mass_loss_mg'])}." ]
def alt_line(inp, res):
    return f"Check the volume the other way: the mass over the density is {_fmt(_r5(res['mass_loss_mg'] / res['density']))}, which is the volume lost." 
def alt_agrees(inp, res):
    return abs(res["volume_loss_mm3"] - _r5(res["mass_loss_mg"] / res["density"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wear rate {_fmt(res['wear_rate'])}", f"specific wear rate {_fmt(res['specific_wear_rate'])}", f"mass lost {_fmt(res['mass_loss_mg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vol = rng.randrange(0, 10000001) / 100
        load = rng.randrange(10, 10000001) / 100
        dist = rng.randrange(100, 10000001) / 100
        den = rng.randrange(10, 10001) / 100
        rate = _r5(vol / dist)
        if rate > 0.005:
            over += 1
    return f'100 seeded samples: {over} over five thousandths wear rate and {100 - over} at or under five thousandths.'

inputs = {'volume_loss_mm3': 10, 'load_n': 100, 'distance_m': 5000, 'density': 7.8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

