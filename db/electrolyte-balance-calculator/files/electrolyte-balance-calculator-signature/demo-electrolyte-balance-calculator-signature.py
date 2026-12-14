"""Demo program for the Electrolyte Balance Calculator Database (electrolyte-balance-calculator-signature).
Run: python3 demo-electrolyte-balance-calculator-signature.py
The calculator computes from the numbers given.
"""
# electrolyte-balance-calculator-signature record 1: What An Electrolyte Balance Calculator Is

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
    na = inp.get("sodium")
    k = inp.get("potassium")
    cl = inp.get("chloride")
    hc = inp.get("bicarbonate")
    for key, val, lo, hi in (("sodium", na, 50, 300), ("potassium", k, 1, 10), ("chloride", cl, 20, 250), ("bicarbonate", hc, 5, 60)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + key + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    gap = _r5(na - (cl + hc))
    sid = _r5((na + k) - (cl + hc))
    total = _r5(na + k + cl + hc)
    ratio = _r5(na / k)
    return {"sodium": na, "potassium": k, "chloride": cl, "bicarbonate": hc,
            "anion_gap": gap, "sid": sid, "total": total, "na_k_ratio": ratio}
def _inputs_phrase(inp):
    return f"sodium {_fmt(inp.get('sodium'))}, potassium {_fmt(inp.get('potassium'))}, chloride {_fmt(inp.get('chloride'))}, and bicarbonate {_fmt(inp.get('bicarbonate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gap is the sodium less the chloride plus the bicarbonate, which is {_fmt(res['anion_gap'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gap is the sodium less the chloride plus the bicarbonate, which is {_fmt(res['anion_gap'])}." , f"The strong difference is the sodium plus the potassium less the chloride plus the bicarbonate, which is {_fmt(res['sid'])}." , f"The sodium over the potassium is {_fmt(res['na_k_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the four salts added are {_fmt(_r5(res['sodium'] + res['potassium'] + res['chloride'] + res['bicarbonate']))}, which is the total." 
def alt_agrees(inp, res):
    return abs(_r5(res["sodium"] + res["potassium"] + res["chloride"] + res["bicarbonate"]) - res["total"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gap {_fmt(res['anion_gap'])}", f"strong difference {_fmt(res['sid'])}", f"total {_fmt(res['total'])}", f"sodium over potassium {_fmt(res['na_k_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        na = rng.randrange(5000, 30001) / 100
        cl = rng.randrange(2000, 25001) / 100
        hc = rng.randrange(500, 6001) / 100
        if na - (cl + hc) > 16:
            over += 1
    return f'100 seeded salts: {over} leave a gap above sixteen and {100 - over} leave sixteen or less.'

inputs = {'sodium': 140, 'potassium': 4, 'chloride': 100, 'bicarbonate': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

