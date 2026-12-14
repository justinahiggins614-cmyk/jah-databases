"""Demo program for the Cloud Microphysics Calculator Database (cloud-microphysics-calculator-signature).
Run: python3 demo-cloud-microphysics-calculator-signature.py
The calculator computes from the numbers given.
"""
# cloud-microphysics-calculator-signature record 1: What A Cloud Microphysics Calculator Is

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
    n = inp.get("droplet_concentration_cm3")
    r = inp.get("droplet_radius_um")
    if not _is_num(n) or n <= 0 or n > 10000:
        return {"error": "The droplets per cubic centimetre must be a number greater than zero and no more than ten thousand."}
    if not _is_num(r) or r <= 0 or r > 100:
        return {"error": "The droplet radius must be a number greater than zero and no more than one hundred."}
    vol = _r5(4 / 3 * math.pi * r ** 3)
    total = _r5(n * 1000000)
    lwc = _r5(4 / 3 * math.pi * (r * 1e-6) ** 3 * (n * 1000000) * 1000 * 1000)
    spacing = _r5((1 / (n * 1000000)) ** (1 / 3) * 1000)
    return {"droplet_concentration_cm3": n, "droplet_radius_um": r,
            "droplet_volume_um3": vol, "droplets_per_m3": total,
            "liquid_water_content_g_m3": lwc, "mean_spacing_mm": spacing}
def _inputs_phrase(inp):
    return f"a cloud with {_fmt(inp.get('droplet_concentration_cm3'))} droplets per cubic centimetre, each {_fmt(inp.get('droplet_radius_um'))} micrometres in radius" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The droplet volume is four over three times pi times {_fmt(inp.get('droplet_radius_um'))} cubed, which is {_fmt(res['droplet_volume_um3'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The droplet volume is four over three times pi times {_fmt(inp.get('droplet_radius_um'))} cubed, which is {_fmt(res['droplet_volume_um3'])}." , f"The droplets per cubic metre are {_fmt(inp.get('droplet_concentration_cm3'))} times one million, which is {_fmt(res['droplets_per_m3'])}." , f"The liquid water content is four over three times pi times {_fmt(inp.get('droplet_radius_um'))} times ten to the minus six cubed times the droplets per cubic metre times one thousand times one thousand, which is {_fmt(res['liquid_water_content_g_m3'])}." ]
def alt_line(inp, res):
    return f"Check the water the other way: the droplet volume times the droplets per cubic metre times ten to the minus twelve is {_fmt(_r5(res['droplet_volume_um3'] * res['droplets_per_m3'] * 1e-12))}, near the liquid water content." 
def alt_agrees(inp, res):
    return abs(res["droplet_volume_um3"] * res["droplets_per_m3"] * 1e-12 - res["liquid_water_content_g_m3"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"droplet volume {_fmt(res['droplet_volume_um3'])}", f"droplets per cubic metre {_fmt(res['droplets_per_m3'])}", f"liquid water content {_fmt(res['liquid_water_content_g_m3'])}", f"mean spacing {_fmt(res['mean_spacing_mm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 1000001) / 100
        r = rng.randrange(1, 10001) / 100
        if 4 / 3 * math.pi * (r * 1e-6) ** 3 * (n * 1000000) * 1000 * 1000 > 0.5:
            over += 1
    return f'100 seeded clouds: {over} with water over one half and {100 - over} at or under it.'

inputs = {'droplet_concentration_cm3': 100, 'droplet_radius_um': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

