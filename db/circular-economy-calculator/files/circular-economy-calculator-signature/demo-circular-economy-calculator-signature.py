"""Demo program for the Circular Economy Calculator Database (circular-economy-calculator-signature).
Run: python3 demo-circular-economy-calculator-signature.py
The calculator computes from the numbers given.
"""
# circular-economy-calculator-signature record 1: What A Circular Economy Calculator Is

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
    im = inp.get("input_mat")
    rc = inp.get("recycled")
    ws = inp.get("waste")
    ou = inp.get("output")
    if not _is_num(im) or im < 0 or im > 100000:
        return {"error": "The input material must be a number from zero to one hundred thousand."}
    if not _is_num(rc) or rc < 0 or rc > 100000:
        return {"error": "The recycled material must be a number from zero to one hundred thousand."}
    if not _is_num(ws) or ws < 0 or ws > 100000:
        return {"error": "The waste must be a number from zero to one hundred thousand."}
    if not _is_num(ou) or ou < 0 or ou > 100000:
        return {"error": "The output must be a number from zero to one hundred thousand."}
    if im == 0:
        return {"input_mat": im, "recycled": rc, "waste": ws, "output": ou,
                "circularity": 0, "waste_rate": 0, "yield_pct": 0}
    circularity = _r5(rc / im * 100)
    waste_rate = _r5(ws / im * 100)
    yield_pct = _r5(ou / im * 100)
    return {"input_mat": im, "recycled": rc, "waste": ws, "output": ou,
            "circularity": circularity, "waste_rate": waste_rate, "yield_pct": yield_pct}
def _inputs_phrase(inp):
    return f"an input material of {_fmt(inp.get('input_mat'))}, a recycled material of {_fmt(inp.get('recycled'))}, a waste of {_fmt(inp.get('waste'))}, and an output of {_fmt(inp.get('output'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The circularity is the recycled material over the input material times one hundred, which is {_fmt(res['circularity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The circularity is the recycled material over the input material times one hundred, which is {_fmt(res['circularity'])}." , f"The waste rate is the waste over the input material times one hundred, which is {_fmt(res['waste_rate'])}." , f"The yield is the output over the input material times one hundred, which is {_fmt(res['yield_pct'])}." ]
def alt_line(inp, res):
    return f"Check the circularity the other way: the recycled material over the input material times one hundred is {_fmt(_r5(inp.get('recycled') / inp.get('input_mat') * 100))}, which is the circularity." 
def alt_agrees(inp, res):
    return inp["input_mat"] == 0 or abs(res["circularity"] - _r5(inp["recycled"] / inp["input_mat"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"circularity {_fmt(res['circularity'])}", f"waste rate {_fmt(res['waste_rate'])}", f"yield {_fmt(res['yield_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'input_mat': 1000, 'recycled': 400, 'waste': 100, 'output': 800}
    ref = calc_compute(tb)['circularity']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'input_mat': round(rng.uniform(0, 100000), 2), 'recycled': round(rng.uniform(0, 100000), 2), 'waste': round(rng.uniform(0, 100000), 2), 'output': round(rng.uniform(0, 100000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['circularity'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a circularity above the textbook set and {100 - over} give one at or below it.'

inputs = {'input_mat': 1000, 'recycled': 400, 'waste': 100, 'output': 800}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

