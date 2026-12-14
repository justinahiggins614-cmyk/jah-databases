"""Demo program for the Forest Carbon Calculator Database (forest-carbon-calculator-signature).
Run: python3 demo-forest-carbon-calculator-signature.py
The calculator computes from the numbers given.
"""
# forest-carbon-calculator-signature record 1: What A Forest Carbon Calculator Is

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
    D = inp.get("dbh_cm")
    H = inp.get("height_m")
    trees = inp.get("trees_per_ha")
    if not _is_num(D) or D < 1 or D > 500:
        return {"error": "The diameter must be a number from one to five hundred."}
    if not _is_num(H) or H < 1 or H > 100:
        return {"error": "The height must be a number from one to one hundred."}
    if not _is_whole(trees) or trees < 1 or trees > 10000:
        return {"error": "The trees per hectare must be a whole number from one to ten thousand."}
    vol = _r5(math.pi / 4 * (D / 100) ** 2 * H * 0.5)
    bio = _r5(vol * 600)
    carb = _r5(bio * 0.47)
    co2 = _r5(carb * 44 / 12)
    pha = _r5(co2 * trees / 1000)
    return {"dbh_cm": D, "height_m": H, "trees_per_ha": int(trees),
            "volume_m3": vol, "biomass_kg": bio, "carbon_kg": carb, "co2_kg": co2,
            "co2_per_ha_tonnes": pha}
def _inputs_phrase(inp):
    return f"a stand with trunk diameter {_fmt(inp.get('dbh_cm'))} centimetres, height {_fmt(inp.get('height_m'))} metres, and {_fmt(inp.get('trees_per_ha'))} trees per hectare" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The carbon dioxide is the carbon times forty-four over twelve, which is {_fmt(res['co2_kg'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The volume is pi over four times the diameter {_fmt(inp.get('dbh_cm'))} over one hundred squared times the height {_fmt(inp.get('height_m'))} times one half, which is {_fmt(res['volume_m3'])}." , f"The biomass is the volume {_fmt(res['volume_m3'])} times six hundred, which is {_fmt(res['biomass_kg'])}." , f"The carbon is the biomass {_fmt(res['biomass_kg'])} times forty-seven hundredths, which is {_fmt(res['carbon_kg'])}. The carbon dioxide is {_fmt(res['co2_kg'])}, and the dioxide per hectare is {_fmt(res['co2_per_ha_tonnes'])}." ]
def alt_line(inp, res):
    return f"Check the carbon dioxide the other way: the carbon times forty-four over twelve is {_fmt(_r5(res['carbon_kg'] * 44 / 12))}, which is the carbon dioxide." 
def alt_agrees(inp, res):
    return abs(res["co2_kg"] - _r5(res["carbon_kg"] * 44 / 12)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"volume {_fmt(res['volume_m3'])}", f"biomass {_fmt(res['biomass_kg'])}", f"carbon {_fmt(res['carbon_kg'])}", f"carbon dioxide {_fmt(res['co2_kg'])}", f"dioxide per hectare {_fmt(res['co2_per_ha_tonnes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        D = rng.randrange(100, 50001) / 100
        H = rng.randrange(100, 10001) / 100
        trees = rng.randrange(1, 10001)
        vol = _r5(math.pi / 4 * (D / 100) ** 2 * H * 0.5)
        bio = _r5(vol * 600)
        carb = _r5(bio * 0.47)
        co2 = _r5(carb * 44 / 12)
        if _r5(co2 * trees / 1000) > 100:
            over += 1
    return f'100 seeded stands: {over} with a dioxide store over one hundred tonnes per hectare and {100 - over} at or under it.'

inputs = {'dbh_cm': 30, 'height_m': 20, 'trees_per_ha': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

