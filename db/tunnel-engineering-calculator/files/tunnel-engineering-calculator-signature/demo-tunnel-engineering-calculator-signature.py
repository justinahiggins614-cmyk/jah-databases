"""Demo program for the Tunnel Engineering Calculator Database (tunnel-engineering-calculator-signature).
Run: python3 demo-tunnel-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# tunnel-engineering-calculator-signature record 1: What A Tunnel Engineering Calculator Is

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
    d = inp.get("diameter_ft")
    L = inp.get("length_ft")
    r = inp.get("advance_rate_ft_per_day")
    t = inp.get("lining_thickness_in")
    if not _is_num(d) or d < 5 or d > 50:
        return {"error": "The diameter must be a number from five to fifty."}
    if not _is_num(L) or L < 100 or L > 50000:
        return {"error": "The length must be a number from one hundred to fifty thousand."}
    if not _is_num(r) or r < 1 or r > 100:
        return {"error": "The advance rate must be a number from one to one hundred."}
    if not _is_num(t) or t < 6 or t > 36:
        return {"error": "The lining thickness must be a number from six to thirty-six."}
    face = _r5(math.pi * (d / 2) ** 2)
    vol = _r5(face * L)
    days = _r5(L / r)
    lining = _r5(math.pi * d * (t / 12) * L)
    return {"diameter_ft": d, "length_ft": L, "advance_rate_ft_per_day": r,
            "lining_thickness_in": t, "face_area_sqft": face, "volume_cuft": vol,
            "days": days, "lining_volume_cuft": lining}
def _inputs_phrase(inp):
    return f"a diameter of {_fmt(inp.get('diameter_ft'))} feet, a length of {_fmt(inp.get('length_ft'))} feet, an advance rate of {_fmt(inp.get('advance_rate_ft_per_day'))} feet per day, and a lining thickness of {_fmt(inp.get('lining_thickness_in'))} inches" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The volume is {_fmt(res['volume_cuft'])} cubic feet." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The face area is pi times half the diameter squared, which is {_fmt(res['face_area_sqft'])} square feet." , f"The volume is the face area times the length, which is {_fmt(res['volume_cuft'])} cubic feet." , f"The drive takes {_fmt(res['days'])} days, and the lining volume is {_fmt(res['lining_volume_cuft'])} cubic feet." ]
def alt_line(inp, res):
    return f"Check the volume the other way: the face area times the length is {_fmt(_r5(res['face_area_sqft'] * inp.get('length_ft')))}, which is the volume." 
def alt_agrees(inp, res):
    return abs(res["volume_cuft"] - res["face_area_sqft"] * inp.get("length_ft")) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"volume {_fmt(res['volume_cuft'])}", f"face area {_fmt(res['face_area_sqft'])}", f"days {_fmt(res['days'])}", f"lining volume {_fmt(res['lining_volume_cuft'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(5, 51)
        L = rng.randrange(100, 50001)
        r = rng.randrange(1, 101)
        t = rng.randrange(6, 37)
        days = L / r
        if days < 365:
            over += 1
    return f'100 seeded tunnels: {over} are driven in under a year and {100 - over} take longer.'

inputs = {'diameter_ft': 20, 'length_ft': 5000, 'advance_rate_ft_per_day': 25, 'lining_thickness_in': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

