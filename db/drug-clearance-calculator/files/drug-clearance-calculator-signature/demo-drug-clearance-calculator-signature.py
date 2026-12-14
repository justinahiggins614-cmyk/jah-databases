"""Demo program for the Drug Clearance Calculator Database (drug-clearance-calculator-signature).
Run: python3 demo-drug-clearance-calculator-signature.py
The calculator computes from the numbers given.
"""
# drug-clearance-calculator-signature record 1: What A Drug Clearance Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    dose = inp.get("dose_mg")
    auc = inp.get("auc")
    vol = inp.get("volume_l")
    if not _is_num(dose) or dose <= 0 or dose > 10000:
        return {"error": "The dose must be a number greater than zero and no more than ten thousand."}
    if not _is_num(auc) or auc <= 0 or auc > 10000:
        return {"error": "The area under the curve must be a number greater than zero and no more than ten thousand."}
    if not _is_num(vol) or vol <= 0 or vol > 100:
        return {"error": "The volume must be a number greater than zero and no more than one hundred."}
    cl = _r5(dose / auc)
    ke = _r5(cl / vol)
    hl = _r5(0.69315 / ke) if ke > 0 else 0
    ml = _r5(cl * 1000 / 60)
    return {"dose_mg": dose, "auc": auc, "volume_l": vol,
            "clearance_l_h": cl, "elimination_rate_per_h": ke,
            "half_life_h": hl, "clearance_ml_min": ml}
def _inputs_phrase(inp):
    return f"a dose of {_fmt(inp.get('dose_mg'))} milligrams with an area under the curve of {_fmt(inp.get('auc'))} and a volume of {_fmt(inp.get('volume_l'))} litres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The clearance is {_fmt(inp.get('dose_mg'))} over {_fmt(inp.get('auc'))}, which is {_fmt(res['clearance_l_h'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The clearance is {_fmt(inp.get('dose_mg'))} over {_fmt(inp.get('auc'))}, which is {_fmt(res['clearance_l_h'])}." , f"The elimination rate is {_fmt(res['clearance_l_h'])} over {_fmt(inp.get('volume_l'))}, which is {_fmt(res['elimination_rate_per_h'])}." , f"The half-life is zero point six nine three one five over {_fmt(res['elimination_rate_per_h'])}, which is {_fmt(res['half_life_h'])}." ]
def alt_line(inp, res):
    return f"Check the clearance the other way: the clearance times the area under the curve is {_fmt(_r5(res['clearance_l_h'] * res['auc']))}, which is the dose." 
def alt_agrees(inp, res):
    return abs(res["clearance_l_h"] * res["auc"] - res["dose_mg"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"clearance {_fmt(res['clearance_l_h'])}", f"elimination rate {_fmt(res['elimination_rate_per_h'])}", f"half-life {_fmt(res['half_life_h'])}", f"clearance in millilitres {_fmt(res['clearance_ml_min'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 1000001) / 100
        a = rng.randrange(1, 1000001) / 100
        if d / a > 10:
            over += 1
    return f'100 seeded doses: {over} with a clearance over ten and {100 - over} at or under it.'

inputs = {'dose_mg': 500, 'auc': 50, 'volume_l': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

