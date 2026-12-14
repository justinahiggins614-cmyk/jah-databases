"""Demo program for the Food Chemistry Calculator Database (food-chemistry-calculator-signature).
Run: python3 demo-food-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-chemistry-calculator-signature record 1: What A Food Chemistry Calculator Is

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
    vol = inp.get("acid_ml")
    norm = inp.get("normality")
    sample = inp.get("sample_g")
    if not _is_num(vol) or vol < 0 or vol > 1000:
        return {"error": "The acid used must be a number from zero to one thousand."}
    if not _is_num(norm) or norm < 0 or norm > 2:
        return {"error": "The normality must be a number from zero to two."}
    if not _is_num(sample) or sample < 0.1 or sample > 1000:
        return {"error": "The sample must be a number from one tenth to one thousand."}
    meq = _r5(vol * norm)
    mg = _r5(meq * 64.04)
    acidity = _r5(vol * norm * 0.06404 * 100 / sample)
    per_g = _r5(mg / sample)
    return {"acid_ml": vol, "normality": norm, "sample_g": sample,
            "acid_meq": meq, "citric_acid_mg": mg,
            "acidity_pct": acidity, "acid_mg_per_g": per_g}
def _inputs_phrase(inp):
    return f"a sample of {_fmt(inp.get('sample_g'))} grams needing {_fmt(inp.get('acid_ml'))} millilitres of acid at normality {_fmt(inp.get('normality'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The acidity is the acid times the normality times sixty-four thousandths times one hundred over the sample, which is {_fmt(res['acidity_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The acid thousandths are {_fmt(inp.get('acid_ml'))} times {_fmt(inp.get('normality'))}, which is {_fmt(res['acid_meq'])}." , f"The citric milligrams are {_fmt(res['acid_meq'])} times sixty-four and four hundredths, which is {_fmt(res['citric_acid_mg'])}." , f"The acidity is {_fmt(inp.get('acid_ml'))} times {_fmt(inp.get('normality'))} times sixty-four thousandths times one hundred over {_fmt(inp.get('sample_g'))}, which is {_fmt(res['acidity_pct'])}." ]
def alt_line(inp, res):
    return f"Check the milligrams per gram the other way: the citric milligrams over the sample is {_fmt(_r5(res['citric_acid_mg'] / res['sample_g']))}, which is the acid per gram." 
def alt_agrees(inp, res):
    return abs(res["acid_mg_per_g"] - res["citric_acid_mg"] / res["sample_g"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"acid thousandths {_fmt(res['acid_meq'])}", f"citric milligrams {_fmt(res['citric_acid_mg'])}", f"acidity {_fmt(res['acidity_pct'])}", f"acid per gram {_fmt(res['acid_mg_per_g'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(0, 10001) / 10
        n = rng.randrange(0, 21) / 10
        w = rng.randrange(1, 10001) / 10
        if v * n * 0.06404 * 100 / w > 1:
            over += 1
    return f'100 seeded samples: {over} with an acidity over one and {100 - over} at or under it.'

inputs = {'acid_ml': 12.5, 'normality': 0.1, 'sample_g': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

