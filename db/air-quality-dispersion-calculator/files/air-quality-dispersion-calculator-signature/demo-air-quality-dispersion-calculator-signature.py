"""Demo program for the Air Quality Dispersion Calculator Database (air-quality-dispersion-calculator-signature).
Run: python3 demo-air-quality-dispersion-calculator-signature.py
The calculator computes from the numbers given.
"""
# air-quality-dispersion-calculator-signature record 1: What An Air Quality Dispersion Calculator Is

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
    em = inp.get("emission")
    wn = inp.get("wind")
    ds = inp.get("distance")
    ht = inp.get("height")
    if not _is_num(em) or em < 0 or em > 1000:
        return {"error": "The emission rate must be a number from zero to one thousand."}
    if not _is_num(wn) or wn < 0 or wn > 50:
        return {"error": "The wind speed must be a number from zero to fifty."}
    if not _is_num(ds) or ds < 0 or ds > 10000:
        return {"error": "The distance must be a number from zero to ten thousand."}
    if not _is_num(ht) or ht < 0 or ht > 500:
        return {"error": "The stack height must be a number from zero to five hundred."}
    if wn == 0 or ds == 0:
        return {"emission": em, "wind": wn, "distance": ds, "height": ht,
                "conc": 0, "sigma_y": 0, "sigma_z": 0}
    sigma_y = _r5(0.1 * ds)
    sigma_z = _r5(0.06 * ds)
    conc = _r5(em / (math.pi * wn * sigma_y * sigma_z) * 1000000)
    return {"emission": em, "wind": wn, "distance": ds, "height": ht,
            "conc": conc, "sigma_y": sigma_y, "sigma_z": sigma_z}
def _inputs_phrase(inp):
    return f"an emission rate of {_fmt(inp.get('emission'))}, a wind speed of {_fmt(inp.get('wind'))}, a distance of {_fmt(inp.get('distance'))}, and a stack height of {_fmt(inp.get('height'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The crosswind spread is nought point one times the distance, which is {_fmt(res['sigma_y'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The crosswind spread is nought point one times the distance, which is {_fmt(res['sigma_y'])}." , f"The vertical spread is nought point nought six times the distance, which is {_fmt(res['sigma_z'])}." , f"The concentration is the emission rate over pi times the wind speed times the crosswind spread times the vertical spread times one million, which is {_fmt(res['conc'])}." ]
def alt_line(inp, res):
    return f"Check the concentration the other way: the emission rate over pi times the wind speed times the crosswind spread times the vertical spread times one million is {_fmt(_r5(inp.get('emission') / (math.pi * inp.get('wind') * res['sigma_y'] * res['sigma_z']) * 1000000))}, which is the concentration." 
def alt_agrees(inp, res):
    return (inp["wind"] == 0 or inp["distance"] == 0) or abs(res["conc"] - _r5(inp["emission"] / (math.pi * inp["wind"] * res["sigma_y"] * res["sigma_z"]) * 1000000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"concentration {_fmt(res['conc'])}", f"crosswind spread {_fmt(res['sigma_y'])}", f"vertical spread {_fmt(res['sigma_z'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'emission': 10, 'wind': 5, 'distance': 1000, 'height': 50}
    ref = calc_compute(tb)['conc']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'emission': round(rng.uniform(0, 1000), 2), 'wind': round(rng.uniform(0, 50), 2), 'distance': round(rng.uniform(0, 10000), 2), 'height': round(rng.uniform(0, 500), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['conc'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a concentration above the textbook set and {100 - over} give one at or below it.'

inputs = {'emission': 10, 'wind': 5, 'distance': 1000, 'height': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

