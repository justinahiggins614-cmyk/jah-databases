"""Demo program for the Drug Concentration Calculator Database (drug-concentration-calculator-signature).
Run: python3 demo-drug-concentration-calculator-signature.py
The calculator computes from the numbers given.
"""
# drug-concentration-calculator-signature record 1: What A Drug Concentration Calculator Is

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
    vol = inp.get("volume_l")
    wt = inp.get("weight_kg")
    if not _is_num(dose) or dose <= 0 or dose > 10000:
        return {"error": "The dose must be a number greater than zero and no more than ten thousand."}
    if not _is_num(vol) or vol <= 0 or vol > 100:
        return {"error": "The volume must be a number greater than zero and no more than one hundred."}
    if not _is_num(wt) or wt <= 0 or wt > 500:
        return {"error": "The weight must be a number greater than zero and no more than five hundred."}
    conc = _r5(dose / vol)
    per_kg = _r5(dose / wt)
    vol_kg = _r5(vol * 1000 / wt)
    return {"dose_mg": dose, "volume_l": vol, "weight_kg": wt,
            "concentration_mg_l": conc, "concentration_mcg_ml": conc,
            "dose_per_kg": per_kg, "volume_per_kg_ml": vol_kg}
def _inputs_phrase(inp):
    return f"a dose of {_fmt(inp.get('dose_mg'))} milligrams in {_fmt(inp.get('volume_l'))} litres for a weight of {_fmt(inp.get('weight_kg'))} kilograms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The concentration is {_fmt(inp.get('dose_mg'))} over {_fmt(inp.get('volume_l'))}, which is {_fmt(res['concentration_mg_l'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The concentration is {_fmt(inp.get('dose_mg'))} over {_fmt(inp.get('volume_l'))}, which is {_fmt(res['concentration_mg_l'])}." , f"The dose per kilogram is {_fmt(inp.get('dose_mg'))} over {_fmt(inp.get('weight_kg'))}, which is {_fmt(res['dose_per_kg'])}." , f"The volume per kilogram is {_fmt(inp.get('volume_l'))} times one thousand over {_fmt(inp.get('weight_kg'))}, which is {_fmt(res['volume_per_kg_ml'])}." ]
def alt_line(inp, res):
    return f"Check the concentration the other way: the dose over the volume is {_fmt(_r5(res['dose_mg'] / res['volume_l']))}, which is the concentration." 
def alt_agrees(inp, res):
    return abs(res["concentration_mg_l"] - res["dose_mg"] / res["volume_l"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"concentration {_fmt(res['concentration_mg_l'])}", f"concentration in micrograms {_fmt(res['concentration_mcg_ml'])}", f"dose per kilogram {_fmt(res['dose_per_kg'])}", f"volume per kilogram {_fmt(res['volume_per_kg_ml'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 1000001) / 100
        v = rng.randrange(1, 10001) / 100
        if d / v > 100:
            over += 1
    return f'100 seeded doses: {over} with a concentration over one hundred and {100 - over} at or under it.'

inputs = {'dose_mg': 500, 'volume_l': 5, 'weight_kg': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

