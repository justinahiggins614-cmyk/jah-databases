"""Demo program for the Toxicokinetics Calculator Database (toxicokinetics-calculator-signature).
Run: python3 demo-toxicokinetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# toxicokinetics-calculator-signature record 1: What A Toxicokinetics Calculator Is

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
    dose = inp.get("dose_mg")
    vd = inp.get("vd_l")
    ke = inp.get("ke_per_h")
    hrs = inp.get("hours")
    if not _is_num(dose) or dose <= 0 or dose > 10000:
        return {"error": "The dose must be a number greater than zero and no more than ten thousand."}
    if not _is_num(vd) or vd <= 0 or vd > 1000:
        return {"error": "The volume of distribution must be a number greater than zero and no more than one thousand."}
    if not _is_num(ke) or ke <= 0 or ke > 2:
        return {"error": "The elimination rate must be a number greater than zero and no more than two."}
    if not _is_num(hrs) or hrs < 0 or hrs > 240:
        return {"error": "The hours must be a number from zero to two hundred and forty."}
    c0 = _r5(dose / vd)
    conc = _r5(c0 * math.exp(-ke * hrs))
    half = _r5(math.log(2) / ke)
    auc = _r5(c0 / ke)
    return {"dose_mg": dose, "vd_l": vd, "ke_per_h": ke, "hours": hrs,
            "c0_mg_l": c0, "conc_mg_l": conc, "half_life_h": half,
            "auc_mg_h_l": auc}
def _inputs_phrase(inp):
    return f"a dose of {_fmt(inp.get('dose_mg'))} milligrams spread over {_fmt(inp.get('vd_l'))} litres, {_fmt(inp.get('hours'))} hours later" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The starting concentration is {_fmt(inp.get('dose_mg'))} over {_fmt(inp.get('vd_l'))}, which is {_fmt(res['c0_mg_l'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The starting concentration is {_fmt(inp.get('dose_mg'))} over {_fmt(inp.get('vd_l'))}, which is {_fmt(res['c0_mg_l'])}." , f"The concentration after {_fmt(inp.get('hours'))} hours is {_fmt(res['c0_mg_l'])} times e to the minus {_fmt(inp.get('ke_per_h'))} times {_fmt(inp.get('hours'))}, which is {_fmt(res['conc_mg_l'])}." , f"The half-life is the log of two over {_fmt(inp.get('ke_per_h'))}, which is {_fmt(res['half_life_h'])}." ]
def alt_line(inp, res):
    return f"Check the area the other way: the area under the curve times the elimination rate is {_fmt(_r5(res['auc_mg_h_l'] * res['ke_per_h']))}, which is the starting concentration." 
def alt_agrees(inp, res):
    return abs(res["auc_mg_h_l"] * res["ke_per_h"] - res["c0_mg_l"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"starting concentration {_fmt(res['c0_mg_l'])}", f"concentration {_fmt(res['conc_mg_l'])}", f"half-life {_fmt(res['half_life_h'])}", f"area under the curve {_fmt(res['auc_mg_h_l'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ke = rng.randrange(1, 2001) / 1000
        if math.log(2) / ke < 7:
            over += 1
    return f'100 seeded curves: {over} with a half-life under seven hours and {100 - over} at or over it.'

inputs = {'dose_mg': 500, 'vd_l': 50, 'ke_per_h': 0.1, 'hours': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

