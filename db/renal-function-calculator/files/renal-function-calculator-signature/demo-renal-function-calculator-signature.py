"""Demo program for the Renal Function Calculator Database (renal-function-calculator-signature).
Run: python3 demo-renal-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# renal-function-calculator-signature record 1: What A Renal Function Calculator Is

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
    bun = inp.get("bun")
    for k, val, lo, hi in (("creatinine", cr, 0.3, 15), ("body weight", w, 20, 300), ("BUN", bun, 1, 150)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    if not _is_whole(age) or age < 18 or age > 120:
        return {"error": "The age must be a whole number from eighteen to one hundred and twenty."}
    crcl = _r5((140 - age) * w / (72 * cr))
    ratio = _r5(bun / cr)
    egfr = _r5(175 * math.pow(cr, -1.154) * math.pow(age, -0.203))
    excr = _r5(w * 20)
    return {"creatinine": cr, "age": age, "weight": w, "bun": bun,
            "crcl": crcl, "bun_cr_ratio": ratio, "egfr": egfr, "excretion": excr}
def _inputs_phrase(inp):
    return f"creatinine {_fmt(inp.get('creatinine'))}, age {_fmt(inp.get('age'))}, weight {_fmt(inp.get('weight'))}, and BUN {_fmt(inp.get('bun'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The clearance is one hundred and forty less the age times the weight over seventy-two times the creatinine, which is {_fmt(res['crcl'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The clearance is one hundred and forty less the age times the weight over seventy-two times the creatinine, which is {_fmt(res['crcl'])}." , f"The waste ratio is the BUN over the creatinine, which is {_fmt(res['bun_cr_ratio'])}." , f"The filtration estimate is one hundred and seventy-five times the creatinine to the minus one point one five four times the age to the minus nought point two nought three, which is {_fmt(res['egfr'])}." ]
def alt_line(inp, res):
    return f"Check the excretion the other way: the daily excretion over the weight is {_fmt(_r5(res['excretion'] / res['weight']))}, which is twenty." 
def alt_agrees(inp, res):
    return abs(_r5(res["excretion"] / res["weight"]) - 20) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"clearance {_fmt(res['crcl'])}", f"waste ratio {_fmt(res['bun_cr_ratio'])}", f"filtration estimate {_fmt(res['egfr'])}", f"daily excretion {_fmt(res['excretion'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cr = rng.randrange(30, 1501) / 100
        age = rng.randrange(18, 121)
        w = rng.randrange(2000, 30001) / 100
        crcl = (140 - age) * w / (72 * cr)
        if crcl > 90:
            over += 1
    return f'100 seeded kidneys: {over} clear more than ninety and {100 - over} clear ninety or less.'

inputs = {'creatinine': 1, 'age': 60, 'weight': 70, 'bun': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

