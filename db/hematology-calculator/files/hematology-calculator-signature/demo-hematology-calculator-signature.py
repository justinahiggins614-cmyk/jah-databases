"""Demo program for the Hematology Calculator Database (hematology-calculator-signature).
Run: python3 demo-hematology-calculator-signature.py
The calculator computes from the numbers given.
"""
# hematology-calculator-signature record 1: What A Hematology Calculator Is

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
    rbc = inp.get("rbc")
    hb = inp.get("hb")
    hct = inp.get("hct")
    plt = inp.get("platelets")
    for k, val, lo, hi in (("RBC", rbc, 1, 10), ("haemoglobin", hb, 5, 40), ("haematocrit", hct, 10, 100), ("platelets", plt, 50, 1000)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    mcv = _r5(hct * 10 / rbc)
    mch = _r5(hb * 10 / rbc)
    mchc = _r5(hb / hct * 100)
    o2 = _r5(hb * 1.34)
    return {"rbc": rbc, "hb": hb, "hct": hct, "platelets": plt,
            "mcv": mcv, "mch": mch, "mchc": mchc, "o2_capacity": o2}
def _inputs_phrase(inp):
    return f"red cells {_fmt(inp.get('rbc'))}, haemoglobin {_fmt(inp.get('hb'))}, packed share {_fmt(inp.get('hct'))}, and platelets {_fmt(inp.get('platelets'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cell size is the packed share times ten over the red count, which is {_fmt(res['mcv'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cell size is the packed share times ten over the red count, which is {_fmt(res['mcv'])}." , f"The colour per cell is the haemoglobin times ten over the red count, which is {_fmt(res['mch'])}." , f"The colour share is the haemoglobin over the packed share times one hundred, which is {_fmt(res['mchc'])}." ]
def alt_line(inp, res):
    return f"Check the oxygen the other way: the haemoglobin times one point three four is {_fmt(res['o2_capacity'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["hb"] * 1.34) - res["o2_capacity"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cell size {_fmt(res['mcv'])}", f"colour per cell {_fmt(res['mch'])}", f"colour share {_fmt(res['mchc'])}", f"oxygen capacity {_fmt(res['o2_capacity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rbc = rng.randrange(100, 1001) / 100
        hct = rng.randrange(1000, 10001) / 100
        if hct * 10 / rbc > 90:
            over += 1
    return f'100 seeded counts: {over} have cells larger than ninety and {100 - over} have cells of ninety or smaller.'

inputs = {'rbc': 5, 'hb': 15, 'hct': 45, 'platelets': 250}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

