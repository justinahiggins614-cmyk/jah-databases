"""Demo program for the Electroplating Calculator Database (electroplating-calculator-signature).
Run: python3 demo-electroplating-calculator-signature.py
The calculator computes from the numbers given.
"""
# electroplating-calculator-signature record 1: What An Electroplating Calculator Is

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
    cur = inp.get("current_a")
    t = inp.get("time_min")
    mm = inp.get("molar_mass")
    n = inp.get("valence")
    den = inp.get("density")
    area = inp.get("area_cm2")
    if not _is_num(cur) or cur < 0.1 or cur > 100:
        return {"error": "The current must be a number from one tenth to one hundred."}
    if not _is_num(t) or t < 1 or t > 10000:
        return {"error": "The time must be a number from one to ten thousand."}
    if not _is_num(mm) or mm < 1 or mm > 1000:
        return {"error": "The molar mass must be a number from one to one thousand."}
    if not _is_whole(n) or n < 1 or n > 8:
        return {"error": "The valence must be a whole number from one to eight."}
    if not _is_num(den) or den < 0.1 or den > 100:
        return {"error": "The density must be a number from one tenth to one hundred."}
    if not _is_num(area) or area < 0.1 or area > 10000:
        return {"error": "The area must be a number from one tenth to ten thousand."}
    ch = _r5(cur * t * 60)
    mass = _r5(ch * mm / (n * 96485))
    th = _r5(mass / (den * area) * 10000)
    return {"current_a": cur, "time_min": t, "molar_mass": mm, "valence": int(n),
            "density": den, "area_cm2": area, "charge_coulombs": ch, "mass_g": mass,
            "thickness_um": th}
def _inputs_phrase(inp):
    return f"a bath with {_fmt(inp.get('current_a'))} current for {_fmt(inp.get('time_min'))} minutes, molar mass {_fmt(inp.get('molar_mass'))}, valence {_fmt(inp.get('valence'))}, density {_fmt(inp.get('density'))}, and area {_fmt(inp.get('area_cm2'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The charge is the current times the time times sixty, which is {_fmt(res['charge_coulombs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The charge is the current {_fmt(inp.get('current_a'))} times the time {_fmt(inp.get('time_min'))} times sixty, which is {_fmt(res['charge_coulombs'])}." , f"The mass is the charge {_fmt(res['charge_coulombs'])} times the molar mass {_fmt(inp.get('molar_mass'))} over the valence {_fmt(inp.get('valence'))} times the Faraday constant, which is {_fmt(res['mass_g'])}." , f"The thickness is the mass {_fmt(res['mass_g'])} over the density {_fmt(inp.get('density'))} times the area {_fmt(inp.get('area_cm2'))}, times ten thousand, which is {_fmt(res['thickness_um'])}." ]
def alt_line(inp, res):
    return f"Check the mass the other way: the charge times the molar mass over the valence times the constant is {_fmt(_r5(res['charge_coulombs'] * res['molar_mass'] / (res['valence'] * 96485)))}, which is the mass." 
def alt_agrees(inp, res):
    return abs(res["mass_g"] - _r5(res["charge_coulombs"] * res["molar_mass"] / (res["valence"] * 96485))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"charge {_fmt(res['charge_coulombs'])}", f"mass {_fmt(res['mass_g'])}", f"thickness {_fmt(res['thickness_um'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cur = rng.randrange(10, 10001) / 100
        t = rng.randrange(100, 1000001) / 100
        mm = rng.randrange(100, 100001) / 100
        n = rng.randrange(1, 9)
        den = rng.randrange(10, 10001) / 100
        area = rng.randrange(10, 1000001) / 100
        ch = _r5(cur * t * 60)
        mass = _r5(ch * mm / (n * 96485))
        th = _r5(mass / (den * area) * 10000)
        if th > 100:
            over += 1
    return f'100 seeded samples: {over} over one hundred micrometres thick and {100 - over} at or under one hundred.'

inputs = {'current_a': 2, 'time_min': 30, 'molar_mass': 63.55, 'valence': 2, 'density': 8.96, 'area_cm2': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

