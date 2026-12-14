"""Demo program for the Water Quality Index Calculator Database (water-quality-index-calculator-signature).
Run: python3 demo-water-quality-index-calculator-signature.py
The calculator computes from the numbers given.
"""
# water-quality-index-calculator-signature record 1: What A Water Quality Index Calculator Is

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
    do = inp.get("do")
    ph = inp.get("ph")
    tb = inp.get("turbidity")
    ni = inp.get("nitrate")
    if not _is_num(do) or do < 0 or do > 20:
        return {"error": "The dissolved oxygen must be a number from zero to twenty."}
    if not _is_num(ph) or ph < 0 or ph > 14:
        return {"error": "The acidity must be a number from zero to fourteen."}
    if not _is_num(tb) or tb < 0 or tb > 1000:
        return {"error": "The turbidity must be a number from zero to one thousand."}
    if not _is_num(ni) or ni < 0 or ni > 100:
        return {"error": "The nitrate must be a number from zero to one hundred."}
    do_score = _r5(do / 8 * 100)
    ph_score = _r5(100 - abs(ph - 7) * 10)
    turb_score = _r5(max(0, 100 - tb))
    nitrate_score = _r5(100 - ni * 2)
    wqi = _r5((do_score + ph_score + turb_score + nitrate_score) / 4)
    return {"do": do, "ph": ph, "turbidity": tb, "nitrate": ni,
            "do_score": do_score, "ph_score": ph_score, "wqi": wqi}
def _inputs_phrase(inp):
    return f"a dissolved oxygen of {_fmt(inp.get('do'))}, an acidity of {_fmt(inp.get('ph'))}, a turbidity of {_fmt(inp.get('turbidity'))}, and a nitrate of {_fmt(inp.get('nitrate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The oxygen score is the dissolved oxygen over eight times one hundred, which is {_fmt(res['do_score'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The oxygen score is the dissolved oxygen over eight times one hundred, which is {_fmt(res['do_score'])}." , f"The acidity score is one hundred less the distance of the acidity from seven times ten, which is {_fmt(res['ph_score'])}." , f"The water quality index is the four scores added and divided by four, which is {_fmt(res['wqi'])}." ]
def alt_line(inp, res):
    return f"Check the water quality index the other way: the oxygen score plus the acidity score plus the turbidity score plus the nitrate score, divided by four, is {_fmt(_r5((res['do_score'] + res['ph_score'] + _r5(max(0, 100 - inp.get('turbidity'))) + _r5(100 - inp.get('nitrate') * 2)) / 4))}, which is the water quality index." 
def alt_agrees(inp, res):
    return abs(res["wqi"] - _r5((res["do_score"] + res["ph_score"] + _r5(max(0, 100 - inp["turbidity"])) + _r5(100 - inp["nitrate"] * 2)) / 4)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"oxygen score {_fmt(res['do_score'])}", f"acidity score {_fmt(res['ph_score'])}", f"water quality index {_fmt(res['wqi'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'do': 8, 'ph': 7, 'turbidity': 5, 'nitrate': 2}
    ref = calc_compute(tb)['do_score']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'do': round(rng.uniform(0, 20), 2), 'ph': round(rng.uniform(0, 14), 2), 'turbidity': round(rng.uniform(0, 1000), 2), 'nitrate': round(rng.uniform(0, 100), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['do_score'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a oxygen score above the textbook set and {100 - over} give one at or below it.'

inputs = {'do': 8, 'ph': 7, 'turbidity': 5, 'nitrate': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

