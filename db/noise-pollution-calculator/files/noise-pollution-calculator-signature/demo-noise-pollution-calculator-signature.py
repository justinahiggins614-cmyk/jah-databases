"""Demo program for the Noise Pollution Calculator Database (noise-pollution-calculator-signature).
Run: python3 demo-noise-pollution-calculator-signature.py
The calculator computes from the numbers given.
"""
# noise-pollution-calculator-signature record 1: What A Noise Pollution Calculator Is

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
    lv = inp.get("level")
    ds = inp.get("distance")
    rf = inp.get("ref")
    hr = inp.get("hours")
    if not _is_num(lv) or lv < 0 or lv > 200:
        return {"error": "The source level must be a number from zero to two hundred."}
    if not _is_num(ds) or ds < 0 or ds > 10000:
        return {"error": "The distance must be a number from zero to ten thousand."}
    if not _is_num(rf) or rf < 0 or rf > 10000:
        return {"error": "The reference distance must be a number from zero to ten thousand."}
    if not _is_num(hr) or hr < 0 or hr > 24:
        return {"error": "The exposure hours must be a number from zero to twenty-four."}
    if ds == 0 or rf == 0:
        return {"level": lv, "distance": ds, "ref": rf, "hours": hr,
                "attenuation": 0, "level_at": 0, "dose": 0}
    attenuation = _r5(20 * math.log10(ds / rf))
    level_at = _r5(lv - attenuation)
    dose = _r5(hr / 8 * 100)
    return {"level": lv, "distance": ds, "ref": rf, "hours": hr,
            "attenuation": attenuation, "level_at": level_at, "dose": dose}
def _inputs_phrase(inp):
    return f"a source level of {_fmt(inp.get('level'))}, a distance of {_fmt(inp.get('distance'))}, a reference distance of {_fmt(inp.get('ref'))}, and exposure hours of {_fmt(inp.get('hours'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The attenuation is twenty times the logarithm of the distance over the reference distance, which is {_fmt(res['attenuation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The attenuation is twenty times the logarithm of the distance over the reference distance, which is {_fmt(res['attenuation'])}." , f"The level at distance is the source level less the attenuation, which is {_fmt(res['level_at'])}." , f"The noise dose is the exposure hours over eight times one hundred, which is {_fmt(res['dose'])}." ]
def alt_line(inp, res):
    return f"Check the level at distance the other way: the source level less the attenuation is {_fmt(_r5(inp.get('level') - res['attenuation']))}, which is the level at distance." 
def alt_agrees(inp, res):
    return abs(res["level_at"] - _r5(inp["level"] - res["attenuation"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"attenuation {_fmt(res['attenuation'])}", f"level at distance {_fmt(res['level_at'])}", f"noise dose {_fmt(res['dose'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'level': 70, 'distance': 100, 'ref': 1, 'hours': 8}
    ref = calc_compute(tb)['attenuation']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'level': round(rng.uniform(0, 200), 2), 'distance': round(rng.uniform(0, 10000), 2), 'ref': round(rng.uniform(0, 10000), 2), 'hours': round(rng.uniform(0, 24), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['attenuation'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a attenuation above the textbook set and {100 - over} give one at or below it.'

inputs = {'level': 70, 'distance': 100, 'ref': 1, 'hours': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

