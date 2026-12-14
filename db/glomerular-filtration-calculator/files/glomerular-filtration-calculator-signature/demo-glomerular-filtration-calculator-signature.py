"""Demo program for the Glomerular Filtration Calculator Database (glomerular-filtration-calculator-signature).
Run: python3 demo-glomerular-filtration-calculator-signature.py
The calculator computes from the numbers given.
"""
# glomerular-filtration-calculator-signature record 1: What A Glomerular Filtration Calculator Is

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
    cr = inp.get("creatinine")
    age = inp.get("age")
    w = inp.get("weight")
    h = inp.get("height")
    for k, val, lo, hi in (("creatinine", cr, 0.3, 15), ("body weight", w, 20, 300), ("height", h, 80, 320)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    if not _is_whole(age) or age < 18 or age > 120:
        return {"error": "The age must be a whole number from eighteen to one hundred and twenty."}
    agef = _r5(math.pow(0.9938, age))
    em = _r5(142 * math.pow(min(cr / 0.9, 1), -0.302) * math.pow(max(cr / 0.9, 1), -1.2) * agef)
    ef = _r5(142 * math.pow(min(cr / 0.7, 1), -0.241) * math.pow(max(cr / 0.7, 1), -1.2) * agef * 1.012)
    crcl = _r5((140 - age) * w / (72 * cr))
    bsa = _r5(0.007184 * math.pow(w, 0.425) * math.pow(h, 0.725))
    return {"creatinine": cr, "age": age, "weight": w, "height": h,
            "egfr_male": em, "egfr_female": ef, "crcl": crcl, "bsa": bsa}
def _inputs_phrase(inp):
    return f"creatinine {_fmt(inp.get('creatinine'))}, age {_fmt(inp.get('age'))}, weight {_fmt(inp.get('weight'))}, and height {_fmt(inp.get('height'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The male filter rate is one hundred and forty-two times the smaller of the creatinine over nought point nine and one to the minus nought point three nought two, times the larger to the minus one point two, times the age factor, which is {_fmt(res['egfr_male'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The male filter rate is one hundred and forty-two times the smaller of the creatinine over nought point nine and one to the minus nought point three nought two, times the larger to the minus one point two, times the age factor, which is {_fmt(res['egfr_male'])}." , f"The female filter rate is one hundred and forty-two times the smaller of the creatinine over nought point seven and one to the minus nought point two four one, times the larger to the minus one point two, times the age factor and one point nought one two, which is {_fmt(res['egfr_female'])}." , f"The clearance is one hundred and forty less the age times the weight over seventy-two times the creatinine, which is {_fmt(res['crcl'])}." ]
def alt_line(inp, res):
    return f"Check the body surface the other way: nought point nought nought seven one eight four times the weight to the nought point four two five times the height to the nought point seven two five is {_fmt(res['bsa'])}." 
def alt_agrees(inp, res):
    return abs(_r5(0.007184 * math.pow(res["weight"], 0.425) * math.pow(res["height"], 0.725)) - res["bsa"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"male filter rate {_fmt(res['egfr_male'])}", f"female filter rate {_fmt(res['egfr_female'])}", f"clearance {_fmt(res['crcl'])}", f"body surface {_fmt(res['bsa'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cr = rng.randrange(30, 1501) / 100
        age = rng.randrange(18, 121)
        agef = 0.9938 ** age
        em = 142 * min(cr / 0.9, 1) ** -0.302 * max(cr / 0.9, 1) ** -1.2 * agef
        if em > 90:
            over += 1
    return f'100 seeded filters: {over} filter faster than ninety and {100 - over} filter ninety or slower.'

inputs = {'creatinine': 1, 'age': 60, 'weight': 70, 'height': 160}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

